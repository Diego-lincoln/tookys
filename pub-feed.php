<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
function pub_demo_number(string $name,string $kind,int $min,int $max): int {
 return $min+(int)(hexdec(substr(hash('sha256',$kind.'|'.$name),0,8))%($max-$min+1));
}
function pub_reservoir(array &$sample,int &$count,array $item,int $limit=30): void {
 ++$count;if(count($sample)<$limit){$sample[]=$item;return;}
 $i=random_int(1,$count);if($i<=$limit)$sample[$i-1]=$item;
}
try{
 if(($_SERVER['REQUEST_METHOD']??'GET')!=='GET')fail('Método inválido.',405);
 $exclude=$_GET['exclude']??'';if(!is_string($exclude)||strlen($exclude)>2000)fail('Seleção inválida.');
 $excluded=[];foreach(explode(',',$exclude) as $id)if(idok($id))$excluded[$id]=true;
 $db=database();$blocked=[];foreach(moderation_list($db) as $b)$blocked[strtolower($b['handle'])]=true;
 $dir=__DIR__.'/pub';$sample=[];$fallback=[];$freshCount=0;$priorCount=0;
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
   $id=hash('sha256',$name);$item=['id'=>$id,'name'=>$name,'handle'=>$handle,'title'=>$title,'recommendation'=>$recommendation];
   if(isset($excluded[$id]))pub_reservoir($fallback,$priorCount,$item);
   else pub_reservoir($sample,$freshCount,$item);
  }
 }
 shuffle($fallback);
 if(count($sample)<30)$sample=array_merge($sample,array_slice($fallback,0,30-count($sample)));
 shuffle($sample);$out=[];$profiles=[];
 foreach($sample as $f){
  $handle=$f['handle'];$name=$f['name'];
  if($f['recommendation']!==null){
   $r=$f['recommendation'];
   $out[]=['id'=>$f['id'],'handle'=>$handle,'profileId'=>$r['author'],'postId'=>$r['post_hash'],'title'=>$f['title'],'description'=>$f['title'],'url'=>'pub-media.php?file='.rawurlencode($name),'metrics'=>['likes'=>0,'comments'=>0,'views'=>(int)$r['views']],'simulated'=>false];
   continue;
  }
  if(!array_key_exists($handle,$profiles)){
   $ids=run($db,'SELECT id FROM profiles WHERE handle=? COLLATE NOCASE AND id NOT IN (SELECT id FROM moderated_profiles) LIMIT 2',[$handle])->fetchAll(PDO::FETCH_COLUMN);
   $profiles[$handle]=count($ids)===1?$ids[0]:null;
  }
  $out[]=['id'=>$f['id'],'handle'=>$handle,'profileId'=>$profiles[$handle],
   'title'=>$f['title'],'description'=>$f['title'],'url'=>'pub-media.php?file='.rawurlencode($name),
   'metrics'=>['likes'=>pub_demo_number($name,'likes',10000,350000),'comments'=>pub_demo_number($name,'comments',1000,5000),'views'=>pub_demo_number($name,'views',1200000,85000000)],'simulated'=>true];
 }
 $bank=file(__DIR__.'/comentarios-emojis.txt',FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES)?:[];
 reply(['ok'=>true,'items'=>$out,'page'=>1,'hasMore'=>false,'total'=>$freshCount+$priorCount,'emojiBank'=>$bank,'simulated'=>true]);
}catch(Throwable $e){error_log('TOOKYS: public catalog unavailable');fail('Catálogo de vídeos indisponível.',503);}
