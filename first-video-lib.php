<?php
declare(strict_types=1);
if(!defined('TOOKYS_FIRST_VIDEO_CONTEXT')){http_response_code(404);exit;}
const FIRST_VIDEO_MAX=268435456; // Same 256 MiB maximum as the existing app.
function first_video_schema(PDO $db): void {
 $db->exec("CREATE TABLE IF NOT EXISTS first_video_recommendations(
  author TEXT PRIMARY KEY,post_hash TEXT NOT NULL UNIQUE,media_hash TEXT,filename TEXT UNIQUE,
  state TEXT NOT NULL CHECK(state IN ('pending','ready','removed')),created_at INTEGER NOT NULL,
  views INTEGER NOT NULL DEFAULT 0);
 CREATE INDEX IF NOT EXISTS first_video_state ON first_video_recommendations(state);");
}
function first_video_mime(mixed $mime): bool {
 return is_string($mime)&&in_array($mime,['video/mp4','video/webm','video/ogg','video/quicktime','video/x-m4v'],true);
}
function first_video_entry(mixed $event,string $id,string $kind): array {
 if(!is_array($event)||($event['v']??null)!==1||($event['type']??null)!==$kind||($event['author']??null)!==$id||!idok($event['hash']??null)||!is_int($event['seq']??null)||$event['seq']<2||$event['seq']>9007199254740991||!is_int($event['ts']??null)||$event['ts']<0||$event['ts']>(time()+86400)*1000||!idok($event['prev']??null)||!is_array($event['payload']??null)||!is_array($event['publicKey']??null))fail('Publicação assinada inválida.',400);
 $p=$event['payload'];$j=$event['publicKey'];$pem=eckey($j);
 if(hash('sha256',jsonc([$j['crv'],$j['x'],$j['y']]))!==$id)fail('Identidade incorreta.',403);
 if($kind==='video'){
  if(array_diff(array_keys($p),['title','caption','mediaHash','size','mime'])||!is_string($p['title']??null)||strlen($p['title'])<1||strlen($p['title'])>480||!is_string($p['caption']??null)||strlen($p['caption'])>4000||!idok($p['mediaHash']??null)||!is_int($p['size']??null)||$p['size']<1||$p['size']>FIRST_VIDEO_MAX||!first_video_mime($p['mime']??null))fail('Vídeo público inválido.',400);
  $payload=[$p['title'],$p['caption'],$p['mediaHash'],$p['size'],$p['mime']];
 }else{
  if(array_diff(array_keys($p),['target'])||!idok($p['target']??null))fail('Exclusão inválida.');
  $payload=[$p['target']];
 }
 $body=jsonc([1,$id,[$j['crv'],$j['x'],$j['y']],$event['seq'],$event['prev'],$kind,$event['ts'],$payload]);
 if(!is_string($event['sig']??null)||!hash_equals($event['hash'],hash('sha256',$body.'|'.$event['sig']))||!verify_sig($body,$event['sig'],$pem))fail('Assinatura inválida.',403);
 return $event;
}
function first_video_dir(): string {
 $dir=__DIR__.'/pub';
 if(is_link($dir)||(!is_dir($dir)&&!@mkdir($dir,0755,true))||!is_dir($dir))throw new RuntimeException('Diretório pub indisponível.');
 return $dir;
}
function first_video_name(PDO $db,string $handle,string $title,string $hash): string {
 if(!preg_match('/^[a-z0-9_.]{3,24}$/D',$handle))throw new RuntimeException('Usuário inválido.');
 $slug=trim((string)preg_replace('/[^\p{L}\p{N}]+/u','_',$title),'_');
 if($slug==='')$slug='video';
 // Keep the UTF-8 name below normal filesystem byte limits.
 if(strlen($slug)>175){$slug=substr($slug,0,175);while($slug!==''&&!preg_match('//u',$slug))$slug=substr($slug,0,-1);}
 $dir=first_video_dir();
 $base=$handle.'-'.$slug;$name=$base.'.mp4';$n=0;
 while(file_exists($dir.'/'.$name)||is_link($dir.'/'.$name)||run($db,'SELECT 1 FROM first_video_recommendations WHERE filename=?',[$name])->fetchColumn()){
  $name=$base.'_'.substr($hash,0,12).($n?'_'.$n:'').'.mp4';if(++$n>1000)throw new RuntimeException('Não foi possível reservar o nome.');
 }
 return $name;
}
function first_video_ffmpeg(): ?string {
 if(!function_exists('proc_open')||!function_exists('proc_get_status'))return null;
 $configured=getenv('TOOKYS_FFMPEG');
 $paths=is_string($configured)&&$configured!==''?[$configured]:['/usr/bin/ffmpeg','/usr/local/bin/ffmpeg'];
 foreach($paths as $path)if(str_starts_with($path,'/')&&is_file($path)&&is_executable($path))return $path;
 return null;
}
function first_video_can_upload(string $mime): bool {return $mime==='video/mp4'||first_video_ffmpeg()!==null;}
function first_video_row(PDO $db,string $author): ?array {
 $row=run($db,'SELECT * FROM first_video_recommendations WHERE author=?',[$author])->fetch();return $row?:null;
}
function first_video_info(PDO $db,string $name): ?array {
 $row=run($db,'SELECT r.*,p.handle AS current_handle,m.id AS blocked,d.id AS deleted FROM first_video_recommendations r LEFT JOIN profiles p ON p.id=r.author LEFT JOIN moderated_profiles m ON m.id=r.author LEFT JOIN deleted_identities d ON d.id=r.author WHERE r.filename=?',[$name])->fetch();return $row?:null;
}
function first_video_visible(array $row): bool {
 return $row['state']==='ready'&&$row['current_handle']!==null&&$row['blocked']===null&&$row['deleted']===null;
}
// Must be called inside the caller's write transaction. Never release the one-video reservation.
function first_video_retire(PDO $db,string $id,?string $postHash=null): ?string {
 $row=first_video_row($db,$id);
 if(!$row||($postHash!==null&&$row['post_hash']!==$postHash))return null;
 run($db,"UPDATE first_video_recommendations SET state='removed',media_hash=NULL,views=0 WHERE author=?",[$id]);
 return $row['state']==='ready'?$row['filename']:null;
}
function first_video_cleanup(PDO $db,string $id,?string $filename): void {
 if($filename===null)return;
 // The reserved filename came exclusively from first_video_name().
 $path=__DIR__.'/pub/'.$filename;
 if(!is_link($path)&&(!is_file($path)||@unlink($path)))run($db,"UPDATE first_video_recommendations SET filename=NULL WHERE author=? AND state='removed' AND filename=?",[$id,$filename]);
}
function first_video_validate_file(string $path,string $mime): bool {
 if(!is_file($path)||is_link($path)||!class_exists('finfo'))return false;
 $fi=new finfo(FILEINFO_MIME_TYPE);$type=$fi->file($path);
 $header=file_get_contents($path,false,null,0,64);if(!is_string($header)||strlen($header)<12)return false;
 if($mime==='video/mp4'||$mime==='video/quicktime'||$mime==='video/x-m4v')return in_array($type,['video/mp4','application/mp4','video/quicktime','video/x-m4v'],true)&&substr($header,4,4)==='ftyp';
 if($mime==='video/webm')return in_array($type,['video/webm','video/x-matroska','application/octet-stream'],true)&&substr($header,0,4)===hex2bin('1a45dfa3');
 if($mime==='video/ogg')return in_array($type,['video/ogg','application/ogg','audio/ogg'],true)&&substr($header,0,4)==='OggS';
 return false;
}
function first_video_convert(string $path,string $output): void {
 $binary=first_video_ffmpeg();if($binary===null)throw new RuntimeException('Conversão para MP4 não configurada.');
 // Arguments passed as an array; never invoke a shell or use user-supplied arguments.
 $cmd=[$binary,'-nostdin','-hide_banner','-loglevel','error','-y','-protocol_whitelist','file,pipe','-i',$path,'-map','0:v:0','-map','0:a:0?','-sn','-dn','-threads','2','-c:v','libx264','-preset','veryfast','-crf','24','-c:a','aac','-movflags','+faststart','-fs',(string)FIRST_VIDEO_MAX,'-f','mp4',$output];
 $p=proc_open($cmd,[0=>['file','/dev/null','r'],1=>['file','/dev/null','w'],2=>['file','/dev/null','w']],$pipes,null,null,['bypass_shell'=>true]);
 if(!is_resource($p))throw new RuntimeException('Conversão indisponível.');
 $deadline=microtime(true)+170;$code=-1;
 do{
  $status=proc_get_status($p);if(!$status['running']){$code=(int)$status['exitcode'];break;}
  if(microtime(true)>$deadline){proc_terminate($p,9);break;}
  usleep(150000);
 }while(true);
 $closed=proc_close($p);if($code===-1)$code=$closed;
 clearstatcache(true,$output);
 if($code!==0||!first_video_validate_file($output,'video/mp4')||filesize($output)>=FIRST_VIDEO_MAX-65536)throw new RuntimeException('Não foi possível converter o primeiro vídeo para MP4.');
}
// Final path is reserved in SQLite before publication. Create it without overwriting any existing video.
function first_video_install_file(string $source,string $path): void {
 if(is_link($path)||file_exists($path))throw new RuntimeException('Nome já existente no repositório.');
 if(function_exists('link')&&@link($source,$path)){@chmod($path,0644);return;}
 $in=@fopen($source,'rb');if(!$in)throw new RuntimeException('Vídeo temporário indisponível.');
 $out=@fopen($path,'xb');if(!$out){fclose($in);throw new RuntimeException('Não foi possível gravar em pub/.');}
 $ok=false;
 try{$bytes=stream_copy_to_stream($in,$out);$ok=$bytes===filesize($source)&&fflush($out);}
 finally{fclose($in);fclose($out);if(!$ok)@unlink($path);}
 if(!$ok)throw new RuntimeException('Gravação incompleta.');
 @chmod($path,0644);
}
