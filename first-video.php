<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
try{
 if(!federation_canonical())fail('Recomendações automáticas disponíveis somente em tookys.com.',404);
 if(($_SERVER['REQUEST_METHOD']??'')!=='POST'||($_SERVER['HTTP_X_SYNK_PROTOCOL']??'')!=='4')fail('Solicitação inválida.',405);
 $ct=strtolower($_SERVER['CONTENT_TYPE']??'');
 $multipart=str_starts_with($ct,'multipart/form-data');
 if($multipart){
  if((int)($_SERVER['CONTENT_LENGTH']??0)>FIRST_VIDEO_MAX+65536)fail('Arquivo excede 256 MB.',413);
  if(!isset($_POST['action']))fail('Envio excede a configuração PHP de upload ou está incompleto.',413);
  $req=['action'=>$_POST['action'],'entry'=>json_decode((string)($_POST['entry']??''),true,32,JSON_THROW_ON_ERROR)];
 }else{
  if(!str_starts_with($ct,'application/json'))fail('Formato inválido.',415);
  $raw=file_get_contents('php://input',false,null,0,16001);if($raw===false||strlen($raw)>16000)fail('Solicitação muito grande.',413);
  $req=json_decode($raw,true,32,JSON_THROW_ON_ERROR);
 }
 if(!is_array($req)||!is_string($req['action']??null))fail('Solicitação inválida.');
 $db=database();$now=time();$action=$req['action'];$ip=$_SERVER['REMOTE_ADDR']??'unknown';
 if($action==='view'&&!$multipart){
  $hash=$req['post']??null;if(!idok($hash))fail('Vídeo inválido.');
  rate($db,'first-video-view:'.$ip,60,$now);
  // An actual playback event, not a synthetic metric. Count only currently visible videos.
  $q=run($db,"UPDATE first_video_recommendations SET views=views+1 WHERE post_hash=? AND state='ready' AND author IN (SELECT id FROM profiles) AND author NOT IN (SELECT id FROM moderated_profiles) AND author NOT IN (SELECT id FROM deleted_identities)",[$hash]);
  if(!$q->rowCount())fail('Vídeo indisponível.',404);
  reply(['ok'=>true,'views'=>(int)run($db,'SELECT views FROM first_video_recommendations WHERE post_hash=?',[$hash])->fetchColumn()]);
 }
 $id=authorize($db,$now);rate($db,'first-video:'.$id,12,$now);
 if($action==='remove'&&!$multipart){
  $entry=first_video_entry($req['entry']??null,$id,'delete');$target=$entry['payload']['target'];
  $db->exec('BEGIN IMMEDIATE');
  try{moderation_assert($db,$id);$filename=first_video_retire($db,$id,$target);$db->exec('COMMIT');}catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
  first_video_cleanup($db,$id,$filename);reply(['ok'=>true,'state'=>'removed']);
 }
 if(!in_array($action,['claim','upload'],true)||($action==='upload')!==$multipart)fail('Solicitação inválida.');
 $entry=first_video_entry($req['entry']??null,$id,'video');$p=$entry['payload'];$hash=$entry['hash'];
 if($action==='claim'){
  $db->exec('BEGIN IMMEDIATE');
  try{
   moderation_assert($db,$id);
   $row=first_video_row($db,$id);
   if(!$row){
    $handle=run($db,'SELECT handle FROM profiles WHERE id=?',[$id])->fetchColumn();
    if(!is_string($handle))throw new RuntimeException('Perfil indisponível.');
    $filename=first_video_name($db,$handle,$p['title'],$hash);
    run($db,"INSERT INTO first_video_recommendations(author,post_hash,media_hash,filename,state,created_at) VALUES(?,?,?,?,'pending',?)",[$id,$hash,$p['mediaHash'],$filename,$now]);
    $row=first_video_row($db,$id);
   }
   $db->exec('COMMIT');
  }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
  if($row['post_hash']!==$hash)reply(['ok'=>true,'state'=>'already-claimed','upload'=>false]);
  reply(['ok'=>true,'state'=>$row['state'],'upload'=>$row['state']==='pending'&&first_video_can_upload($p['mime']),'formatSupported'=>first_video_can_upload($p['mime'])]);
 }
 $row=first_video_row($db,$id);
 if(!$row||$row['post_hash']!==$hash)fail('Somente o primeiro vídeo reservado pode ser enviado.',409);
 if($row['state']!=='pending')reply(['ok'=>true,'state'=>$row['state']]);
 if(!first_video_can_upload($p['mime']))fail('Conversão para MP4 indisponível na hospedagem.',415);
 $file=$_FILES['video']??null;
 if(!is_array($file)||($file['error']??null)!==UPLOAD_ERR_OK||!is_string($file['tmp_name']??null)||!is_uploaded_file($file['tmp_name']))fail('Upload incompleto. Confira upload_max_filesize e post_max_size.',413);
 $source=$file['tmp_name'];
 if(filesize($source)!==$p['size']||!hash_equals($p['mediaHash'],hash_file('sha256',$source))||!first_video_validate_file($source,$p['mime']))fail('O arquivo não corresponde ao vídeo público assinado.',400);
 $converted=null;$created=false;$path=null;
 try{
  if($p['mime']!=='video/mp4'){
   $converted=tempnam($GLOBALS['synk_private_data_dir'],'fv-');if($converted===false)throw new RuntimeException('Armazenamento temporário indisponível.');
   @set_time_limit(200);first_video_convert($source,$converted);$source=$converted;
  }
  $db->exec('BEGIN IMMEDIATE');
  try{
   moderation_assert($db,$id);
   if(run($db,'SELECT 1 FROM deleted_identities WHERE id=?',[$id])->fetchColumn())throw new RuntimeException('Perfil excluído.');
   $row=first_video_row($db,$id);
   if(!$row||$row['post_hash']!==$hash||$row['state']!=='pending'){
    $db->exec('COMMIT');$state=$row['state']??'removed';
   }else{
    $path=first_video_dir().'/'.$row['filename'];
    // Recover a file created just before an interrupted SQLite commit only if bytes match.
    if(is_file($path)&&!is_link($path)&&hash_equals(hash_file('sha256',$source),hash_file('sha256',$path))){}
    else{first_video_install_file($source,$path);$created=true;}
    run($db,"UPDATE first_video_recommendations SET state='ready' WHERE author=? AND post_hash=? AND state='pending'",[$id,$hash]);
    $db->exec('COMMIT');$state='ready';
   }
  }catch(Throwable $e){$db->exec('ROLLBACK');if($created&&$path!==null)@unlink($path);throw $e;}
 }finally{if(is_string($converted)&&is_file($converted))@unlink($converted);}
 reply(['ok'=>true,'state'=>$state]);
}catch(Throwable $e){
 if(moderation_error($e))fail(TOOKYS_BLOCK_MESSAGE,423);
 error_log('TOOKYS: first video recommendation operation failed.');
 fail('Não foi possível concluir a recomendação. O vídeo continua disponível no nó P2P.',503);
}
