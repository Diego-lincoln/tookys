<?php
declare(strict_types=1);
// Public catalog; only filenames, stable demo metrics and public profile IDs.
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
function pub_demo_number(string $name,string $kind,int $min,int $max): int {
 return $min+(int)(hexdec(substr(hash('sha256',$kind.'|'.$name),0,8))%($max-$min+1));
}
try{
 if(($_SERVER['REQUEST_METHOD']??'GET')!=='GET')fail('Método inválido.',405);
 $page=filter_var($_GET['page']??1,FILTER_VALIDATE_INT,['options'=>['min_range'=>1,'max_range'=>intdiv(PHP_INT_MAX,48)]]);
 if($page===false)fail('Página inválida.');
 $dir=__DIR__.'/pub';$files=[];
 if(is_dir($dir)&&!is_link($dir)){
  foreach(new DirectoryIterator($dir) as $file){
   if($file->isDot()||$file->isLink()||!$file->isFile())continue;
   $name=$file->getFilename();
   if(!preg_match('/^([a-z0-9_.]{3,24})-(.+)\.mp4$/iuD',$name,$m))continue;
   $title=trim(preg_replace('/\s+/u',' ',str_replace('_',' ',$m[2]))??'');
   if($title==='')continue;
   $files[]=['name'=>$name,'handle'=>strtolower($m[1]),'title'=>$title,'mtime'=>$file->getMTime()];
  }
 }
 usort($files,fn($a,$b)=>($b['mtime']<=>$a['mtime'])?:strcmp($a['name'],$b['name']));
 $db=database();$out=[];$profiles=[];$size=48;
 foreach(array_slice($files,($page-1)*$size,$size) as $f){
  $handle=$f['handle'];$name=$f['name'];
  if(!array_key_exists($handle,$profiles)){
   $ids=run($db,'SELECT id FROM profiles WHERE handle=? LIMIT 2',[$handle])->fetchAll(PDO::FETCH_COLUMN);
   $profiles[$handle]=count($ids)===1?$ids[0]:null;
  }
  $out[]=['id'=>hash('sha256',$name),'handle'=>$handle,'profileId'=>$profiles[$handle],
   'title'=>$f['title'],'description'=>$f['title'],'url'=>'pub/'.rawurlencode($name),
   'metrics'=>['likes'=>pub_demo_number($name,'likes',10000,350000),'comments'=>pub_demo_number($name,'comments',1000,5000),'views'=>pub_demo_number($name,'views',1200000,85000000)],
   'simulated'=>true];
 }
 $bank=file(__DIR__.'/comentarios-emojis.txt',FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES)?:[];
 reply(['ok'=>true,'items'=>$out,'page'=>$page,'hasMore'=>$page*$size<count($files),'total'=>count($files),'emojiBank'=>$bank,'simulated'=>true]);
}catch(Throwable $e){error_log('TOOKYS: public catalog unavailable');fail('Catálogo de vídeos indisponível.',503);}
