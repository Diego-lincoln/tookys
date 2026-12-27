<?php
declare(strict_types=1);
/*
 * TOOKYS community catalog 2: public MP4 filenames and recorded metrics.
 * GET lists a weighted-random page; POST records a playback for an existing public file.
 * No synthetic engagement, no account credentials, no new upload endpoint.
 */
ini_set('display_errors', '0');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: no-store');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

function tk_catalog_reply(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function tk_catalog_name(mixed $name): ?array {
    if (!is_string($name) || strlen($name)>255 || str_contains($name,'/') || str_contains($name,'\\') ||
        preg_match('/[\x00-\x1f\x7f]/', $name) || !preg_match('/^([a-z0-9_.]{3,24})-(.+)\.mp4$/iuD',$name,$m)) return null;
    $title=trim(preg_replace('/\s+/u',' ',str_replace('_',' ',$m[2]))??'');
    return $title===''?null:['name'=>$name,'handle'=>strtolower($m[1]),'id'=>hash('sha256',$name)];
}
// Ranking affects selection only. All eligible files retain a non-zero chance.
// Timestamp comes from the server filesystem and existing first-video record.
function tk_catalog_priority_published_at(string $path, ?array $recommendation, int $now): int {
    $mtime=@filemtime($path);
    $created=$recommendation!==null?(int)($recommendation['created_at']??0):0;
    return max(0,min($now,max($mtime===false?0:$mtime,$created)));
}
function tk_catalog_priority_weight(int $publishedAt,bool $firstVideo,int $now): float {
    $age=$publishedAt>0?max(0,$now-$publishedAt):PHP_INT_MAX;
    $weight=$age<86400?8.0:($age<3*86400?5.0:($age<7*86400?3.0:($age<30*86400?1.5:1.0)));
    return $weight*($firstVideo?($age<7*86400?3.0:1.5):1.0);
}
// Weighted random sampling without replacement, bounded to the existing page size.
function tk_catalog_sample(array &$sample, int &$count, array $item, float $weight): void {
    ++$count;
    $item['_priority']=-log(random_int(1,2147483647)/2147483648.0)/$weight;
    if (count($sample)<30) { $sample[]=$item; return; }
    $worst=0;
    for ($i=1,$n=count($sample);$i<$n;++$i) if ($sample[$i]['_priority']>$sample[$worst]['_priority']) $worst=$i;
    if ($item['_priority']<$sample[$worst]['_priority']) $sample[$worst]=$item;
}
// Existing full TOOKYS installations must apply the same server-side block
// and deletion rules as pub-feed.php and pub-media.php.
function tk_catalog_visible(?PDO $db,array $item,?array &$recommendation=null): bool {
    $recommendation=null;
    if ($db===null) return true;
    $recommendation=first_video_info($db,$item['name']);
    return $recommendation!==null?first_video_visible($recommendation):!moderation_handle_blocked($db,$item['handle']);
}
function tk_metrics_directory(): ?string {
    static $done=false,$result=null;
    if ($done) return $result;
    $done=true;
    $install=realpath(__DIR__);
    $web=realpath((string)($_SERVER['DOCUMENT_ROOT']??__DIR__))?:$install;
    if ($install===false||$web===false) return null;
    $configured=getenv('TOOKYS_COMMUNITY_METRICS_DIR');
    $home=getenv('HOME');
    $base=is_string($home)&&$home!==''?realpath($home):false;
    if ($base===false || $base===$web || str_starts_with($base,$web.DIRECTORY_SEPARATOR)) $base=dirname($web);
    $dir=is_string($configured)&&$configured!==''?$configured:$base.'/.tookys-community-'.substr(hash('sha256',$install),0,20);
    if (!str_starts_with($dir,DIRECTORY_SEPARATOR)||is_link($dir)) return null;
    if (!is_dir($dir)&&!@mkdir($dir,0700,true)&&!is_dir($dir)) return null;
    $real=realpath($dir);
    if ($real===false||$real===$web||str_starts_with($real,$web.DIRECTORY_SEPARATOR)||
        $real===$install||str_starts_with($real,$install.DIRECTORY_SEPARATOR)||!is_writable($real)) return null;
    return $result=$real;
}
function tk_metrics_public(int $views): array {
    // Standalone files have no signed social events yet. The catalog does
    // not invent likes or comments. Views are recorded by actual playbacks.
    return ['likes'=>0,'comments'=>0,'views'=>$views];
}
function tk_metrics_standalone(string $id,bool $write): ?array {
    $dir=tk_metrics_directory();
    if ($dir===null) return null;
    $path=$dir.'/'.$id.'.php';
    $lockPath=$dir.'/'.$id.'.lock';
    if (is_link($path)||is_link($lockPath)) return null;
    if (!$write&&!is_file($path)) return tk_metrics_public(0);
    // Readers and writers share the lock; atomic rename avoids partially
    // written records on concurrent requests. Keep storage outside web root.
    $lock=@fopen($lockPath,'c+b');
    if (!$lock) return null;
    @chmod($lockPath,0600);
    try {
        if (!flock($lock,LOCK_EX)) return null;
        $prefix="<?php exit; ?>\n";
        $record=['views'=>0,'salt'=>bin2hex(random_bytes(32)),'recent'=>[]];
        if (is_file($path)) {
            $raw=@file_get_contents($path,false,null,0,131073);
            if (!is_string($raw)||strlen($raw)>131072||!str_starts_with($raw,$prefix)) return null;
            $stored=json_decode(substr($raw,strlen($prefix)),true,16,JSON_THROW_ON_ERROR);
            if (!is_array($stored)||!is_int($stored['views']??null)||$stored['views']<0||
                !is_string($stored['salt']??null)||!is_array($stored['recent']??null)) return null;
            $record=$stored;
        }
        if (!$write) return tk_metrics_public($record['views']);
        $now=time();
        $recent=array_filter($record['recent'],static fn($t)=>is_int($t)&&$t>$now-30);
        $key=hash_hmac('sha256',(string)($_SERVER['REMOTE_ADDR']??'unknown'),$record['salt']);
        // At most one counted view per IP/file in this short time window.
        if (isset($recent[$key])) return tk_metrics_public($record['views']);
        $recent[$key]=$now;
        // Limit transient deduplication data. Raw IPs are never stored.
        if (count($recent)>1024) $recent=array_slice($recent,-1024,null,true);
        $record['recent']=$recent;
        $record['views']=min(9007199254740991,$record['views']+1);
        $tmp=tempnam($dir,'metric-');
        if ($tmp===false) return null;
        try {
            $encoded=$prefix.json_encode($record,JSON_THROW_ON_ERROR);
            if (file_put_contents($tmp,$encoded,LOCK_EX)!==strlen($encoded)) return null;
            @chmod($tmp,0600);
            if (!rename($tmp,$path)) return null;
        } finally { if (is_file($tmp)) @unlink($tmp); }
        return tk_metrics_public($record['views']);
    } catch (Throwable $e) { return null; }
    finally { flock($lock,LOCK_UN);fclose($lock); }
}
function tk_catalog_metrics(?PDO $db,array $item,bool $write=false): ?array {
    if ($db!==null) {
        $r=first_video_info($db,$item['name']);
        if ($r!==null) {
            if (!first_video_visible($r)) return null;
            if ($write) {
                rate($db,'first-video-view:'.($_SERVER['REMOTE_ADDR']??'unknown'),60,time());
                $q=run($db,"UPDATE first_video_recommendations SET views=views+1 WHERE post_hash=? AND state='ready' AND author IN (SELECT id FROM profiles) AND author NOT IN (SELECT id FROM moderated_profiles) AND author NOT IN (SELECT id FROM deleted_identities)",[$r['post_hash']]);
                if (!$q->rowCount()) return null;
                $r=first_video_info($db,$item['name']);
                if ($r===null||!first_video_visible($r)) return null;
            }
            return tk_metrics_public((int)$r['views']);
        }
    }
    return tk_metrics_standalone($item['id'],$write);
}

try {
    $method=$_SERVER['REQUEST_METHOD']??'GET';
    if (!in_array($method,['GET','POST'],true)) {
        header('Allow: GET, POST');tk_catalog_reply(['ok'=>false,'error'=>'Invalid method'],405);
    }
    if ($method==='POST') {
        $allowed=['https://tookys.com','https://celiartificialintelligence.com','https://clickmodels.online','https://criptomoedabolsonaro.com'];
        if (!in_array($_SERVER['HTTP_ORIGIN']??'',$allowed,true)) tk_catalog_reply(['ok'=>false,'error'=>'Origin refused'],403);
        if ((int)($_SERVER['CONTENT_LENGTH']??0)>4096||($_POST['action']??null)!=='view') tk_catalog_reply(['ok'=>false,'error'=>'Invalid request'],400);
    }
    $dir=__DIR__.'/pub';
    if (!is_dir($dir)||is_link($dir)) tk_catalog_reply(['ok'=>false,'error'=>'Public folder unavailable'],503);
    $db=null;
    if (is_file(__DIR__.'/pub-feed.php')&&is_file(__DIR__.'/pub-media.php')&&is_file(__DIR__.'/synk-api.php')) {
        define('TOOKYS_ADMIN_CONTEXT',true);
        require __DIR__.'/synk-api.php';
        $db=database();
    }
    if ($method==='POST') {
        $item=tk_catalog_name($_POST['name']??null);
        if ($item===null) tk_catalog_reply(['ok'=>false,'error'=>'File not found'],404);
        $path=$dir.'/'.$item['name'];
        if (is_link($path)||!is_file($path)||!is_readable($path)||filesize($path)<1||!tk_catalog_visible($db,$item)) tk_catalog_reply(['ok'=>false,'error'=>'File not found'],404);
        $metrics=tk_catalog_metrics($db,$item,true);
        if ($metrics===null) tk_catalog_reply(['ok'=>false,'error'=>'Metrics unavailable'],503);
        tk_catalog_reply(['ok'=>true,'metrics'=>$metrics]);
    }
    $exclude=$_GET['exclude']??'';
    if (!is_string($exclude)||strlen($exclude)>2000) tk_catalog_reply(['ok'=>false,'error'=>'Invalid selection'],400);
    $excluded=[];
    foreach (explode(',',$exclude) as $id) if (preg_match('/^[a-f0-9]{64}$/D',$id)===1) $excluded[$id]=true;
    $fresh=[];$prior=[];$freshCount=0;$priorCount=0;$now=time();
    foreach (new DirectoryIterator($dir) as $file) {
        if ($file->isDot()||$file->isLink()||!$file->isFile()||!$file->isReadable()||$file->getSize()<1) continue;
        $item=tk_catalog_name($file->getFilename());
        $recommendation=null;
        if ($item===null||!tk_catalog_visible($db,$item,$recommendation)) continue;
        $item['publishedAt']=tk_catalog_priority_published_at($file->getPathname(),$recommendation,$now);
        $item['firstVideo']=$recommendation!==null;
        $weight=tk_catalog_priority_weight($item['publishedAt'],$item['firstVideo'],$now);
        if (isset($excluded[$item['id']])) tk_catalog_sample($prior,$priorCount,$item,$weight);
        else tk_catalog_sample($fresh,$freshCount,$item,$weight);
    }
    usort($prior,static fn($a,$b)=>$a['_priority']<=>$b['_priority']);
    if (count($fresh)<30) $fresh=array_merge($fresh,array_slice($prior,0,30-count($fresh)));
    usort($fresh,static fn($a,$b)=>$a['_priority']<=>$b['_priority']);
    $out=[];
    foreach ($fresh as $item) {
        $row=['id'=>$item['id'],'metrics'=>tk_catalog_metrics($db,$item),'metricsKind'=>'recorded','publishedAt'=>$item['publishedAt'],'firstVideo'=>$item['firstVideo']];
        if ($db===null) $row['name']=$item['name'];
        else $row['url']='pub-media.php?file='.rawurlencode($item['name']);
        $out[]=$row;
    }
    tk_catalog_reply(['ok'=>true,'version'=>2,'items'=>$out,'page'=>1,'hasMore'=>false,'total'=>$freshCount+$priorCount]);
} catch (Throwable $e) {
    error_log('TOOKYS: community catalog unavailable');
    tk_catalog_reply(['ok'=>false,'error'=>'Catalog unavailable'],503);
}
