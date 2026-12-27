<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
function pub_demo_number(string $name,string $kind,int $min,int $max): int {
 return $min+(int)(hexdec(substr(hash('sha256',$kind.'|'.$name),0,8))%($max-$min+1));
}
// Ranking affects selection only. All eligible files retain a non-zero chance.
// Timestamp comes from the server filesystem and existing first-video record.
function pub_priority_published_at(string $path, ?array $recommendation, int $now): int {
    $mtime=@filemtime($path);
    $created=$recommendation!==null?(int)($recommendation['created_at']??0):0;
    return max(0,min($now,max($mtime===false?0:$mtime,$created)));
}
function pub_priority_weight(int $publishedAt,bool $firstVideo,int $now): float {
    $age=$publishedAt>0?max(0,$now-$publishedAt):PHP_INT_MAX;
    $weight=$age<86400?8.0:($age<3*86400?5.0:($age<7*86400?3.0:($age<30*86400?1.5:1.0)));
    return $weight*($firstVideo?($age<7*86400?3.0:1.5):1.0);
}
// Weighted random sampling without replacement, bounded to the existing page size.
function pub_reservoir(array &$sample, int &$count, array $item, float $weight, int $limit=30): void {
    ++$count;
    $item['_priority']=-log(random_int(1,2147483647)/2147483648.0)/$weight;
    if (count($sample)<$limit) { $sample[]=$item; return; }
    $worst=0;
    for ($i=1,$n=count($sample);$i<$n;++$i) if ($sample[$i]['_priority']>$sample[$worst]['_priority']) $worst=$i;
    if ($item['_priority']<$sample[$worst]['_priority']) $sample[$worst]=$item;
}
try{
 if(($_SERVER['REQUEST_METHOD']??'GET')!=='GET')fail('Método inválido.',405);
 $exclude=$_GET['exclude']??'';if(!is_string($exclude)||strlen($exclude)>2000)fail('Seleção inválida.');
 $excluded=[];foreach(explode(',',$exclude) as $id)if(idok($id))$excluded[$id]=true;
 $db=database();$blocked=[];foreach(moderation_list($db) as $b)$blocked[strtolower($b['handle'])]=true;
 $dir=__DIR__.'/pub';$sample=[];$fallback=[];$freshCount=0;$priorCount=0;$now=time();
 if(is_dir($dir)&&!is_link($dir)){
  foreach(new DirectoryIterator($dir) as $file){
   if($file->isDot()||$file->isLink()||!$file->isFile())continue;
   $name=$file->getFilename();
   if(!preg_match('/^([a-z0-9_.]{3,24})-(.+)\.mp4$/iuD',$name,$m))continue;
   $handle=strtolower($m[1]);$recommendation=first_video_info($db,$name);
   if($recommendation!==null){
    if(!first_video_visible($recommendation))continue;
    $handle=$recommendation['current_handle'];
   }elseif(isset($blocked[$handle]))continue;
   $title=trim(preg_replace('/\s+/u',' ',str_replace('_',' ',$m[2]))??'');if($title==='')continue;
   $id=hash('sha256',$name);$publishedAt=pub_priority_published_at($file->getPathname(),$recommendation,$now);
   $firstVideo=$recommendation!==null;
   $item=['id'=>$id,'name'=>$name,'handle'=>$handle,'title'=>$title,'recommendation'=>$recommendation,'publishedAt'=>$publishedAt,'firstVideo'=>$firstVideo];
   $weight=pub_priority_weight($publishedAt,$firstVideo,$now);
   if(isset($excluded[$id]))pub_reservoir($fallback,$priorCount,$item,$weight);
   else pub_reservoir($sample,$freshCount,$item,$weight);
  }
 }
 usort($fallback,static fn($a,$b)=>$a['_priority']<=>$b['_priority']);
 if(count($sample)<30)$sample=array_merge($sample,array_slice($fallback,0,30-count($sample)));
 usort($sample,static fn($a,$b)=>$a['_priority']<=>$b['_priority']);$out=[];$profiles=[];
 foreach($sample as $f){
  $handle=$f['handle'];$name=$f['name'];
  if($f['recommendation']!==null){
   $r=$f['recommendation'];
   $out[]=['id'=>$f['id'],'handle'=>$handle,'profileId'=>$r['author'],'postId'=>$r['post_hash'],'title'=>$f['title'],'description'=>$f['title'],'url'=>'pub-media.php?file='.rawurlencode($name),'metrics'=>['likes'=>0,'comments'=>0,'views'=>(int)$r['views']],'simulated'=>false,'publishedAt'=>$f['publishedAt'],'firstVideo'=>true];
   continue;
  }
  if(!array_key_exists($handle,$profiles)){
   $ids=run($db,'SELECT id FROM profiles WHERE handle=? COLLATE NOCASE AND id NOT IN (SELECT id FROM moderated_profiles) LIMIT 2',[$handle])->fetchAll(PDO::FETCH_COLUMN);
   $profiles[$handle]=count($ids)===1?$ids[0]:null;
  }
  $out[]=['id'=>$f['id'],'handle'=>$handle,'profileId'=>$profiles[$handle],
   'title'=>$f['title'],'description'=>$f['title'],'url'=>'pub-media.php?file='.rawurlencode($name),
   'metrics'=>['likes'=>pub_demo_number($name,'likes',10000,350000),'comments'=>pub_demo_number($name,'comments',1000,5000),'views'=>pub_demo_number($name,'views',1200000,85000000)],'simulated'=>true,'publishedAt'=>$f['publishedAt'],'firstVideo'=>false];
 }
 $bank=file(__DIR__.'/comentarios-emojis.txt',FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES)?:[];
 reply(['ok'=>true,'items'=>$out,'page'=>1,'hasMore'=>false,'total'=>$freshCount+$priorCount,'emojiBank'=>$bank,'simulated'=>true]);
}catch(Throwable $e){error_log('TOOKYS: public catalog unavailable');fail('Catálogo de vídeos indisponível.',503);}
