<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
try{
 $method=$_SERVER['REQUEST_METHOD']??'GET';if(!in_array($method,['GET','HEAD'],true))fail('Método inválido.',405);
 $name=$_GET['file']??null;
 if(!is_string($name)||strlen($name)>255||str_contains($name,'/')||str_contains($name,'\\')||str_contains($name,"\0")||!preg_match('/^([a-z0-9_.]{3,24})-(.+)\.mp4$/iuD',$name,$m))fail('Vídeo não localizado.',404);
 $db=database();$recommendation=first_video_info($db,$name);
 if($recommendation!==null){if(!first_video_visible($recommendation))fail('Vídeo indisponível.',404);}
 elseif(moderation_handle_blocked($db,strtolower($m[1])))fail('Vídeo indisponível.',404);
 $dir=__DIR__.'/pub';$path=$dir.'/'.$name;
 if(!is_dir($dir)||is_link($dir)||is_link($path)||!is_file($path)||!is_readable($path))fail('Vídeo não localizado.',404);
 $fp=fopen($path,'rb');if(!$fp)fail('Vídeo indisponível.',404);
 $size=(int)fstat($fp)['size'];if($size<=0){fclose($fp);fail('Vídeo indisponível.',404);}
 $start=0;$end=$size-1;$partial=false;
 header('Content-Type: video/mp4');header('Accept-Ranges: bytes');header('Cache-Control: no-store, private');header('X-Content-Type-Options: nosniff');
 $range=$_SERVER['HTTP_RANGE']??'';
 if($range!==''){
  $valid=is_string($range)&&preg_match('/^bytes=([0-9]{0,19})-([0-9]{0,19})$/D',$range,$r)&&($r[1]!==''||$r[2]!=='');
  if($valid){
   if($r[1]===''){$suffix=(int)$r[2];$start=max(0,$size-$suffix);$valid=$suffix>0;}
   else{$start=(int)$r[1];$end=$r[2]===''?$size-1:min($size-1,(int)$r[2]);$valid=$start<$size&&$end>=$start;}
  }
  if(!$valid){http_response_code(416);header('Content-Range: bytes */'.$size);header('Content-Length: 0');fclose($fp);exit;}
  $partial=true;http_response_code(206);header("Content-Range: bytes $start-$end/$size");
 }
 $length=$end-$start+1;header('Content-Length: '.$length);
 if($method==='HEAD'){fclose($fp);exit;}
 $db=null;while(ob_get_level()>0){if(!ob_end_clean())break;}@ini_set('zlib.output_compression','0');@set_time_limit(0);
 fseek($fp,$start);$left=$length;
 while($left>0&&!feof($fp)&&!connection_aborted()){$chunk=fread($fp,min(1048576,$left));if($chunk===false||$chunk==='')break;echo $chunk;$left-=strlen($chunk);flush();}
 fclose($fp);exit;
}catch(Throwable $e){if(!headers_sent())fail('Vídeo indisponível.',503);}
