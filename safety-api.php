<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
try{
 if(($_SERVER['HTTPS']??'')!=='on'&&($_SERVER['HTTPS']??'')!=='1'&&($_SERVER['SERVER_PORT']??'')!=='443')fail('HTTPS obrigatório.',403);
 if(($_SERVER['REQUEST_METHOD']??'')!=='POST'||($_SERVER['HTTP_X_SYNK_PROTOCOL']??'')!=='4')fail('Solicitação inválida.',405);
 $db=database();$now=time();$ip=$_SERVER['REMOTE_ADDR']??'unknown';rate($db,'safety-ip:'.$ip,60,$now);
 $multipart=str_starts_with(strtolower($_SERVER['CONTENT_TYPE']??''),'multipart/form-data');
 if($multipart){$req=$_POST;if(!isset($req['action']))fail('Upload excede a configuração PHP.',413);}
 else{$raw=file_get_contents('php://input',false,null,0,12001);if($raw===false||strlen($raw)>12000)fail('Solicitação inválida.',413);$req=json_decode($raw,true,16,JSON_THROW_ON_ERROR);}
 $action=$req['action']??null;
 if($action==='quarantine'&&$multipart){
  $id=authorize($db,$now);rate($db,'safety-scan:'.$id,8,$now);
  $f=tk_safety_upload('video',FIRST_VIDEO_MAX);$name=tk_safety_name($f['name']);$title=$req['title']??null;$caption=$req['caption']??null;if(!is_string($title)||strlen($title)<1||strlen($title)>480||!is_string($caption)||strlen($caption)>4000||!preg_match('//u',$title)||!preg_match('//u',$caption))fail('Título ou descrição inválidos.');
  $mime=$req['mime']??null;$hash=$req['hash']??null;if(!first_video_mime($mime)||!idok($hash))fail('Vídeo inválido.');
  $rawEvidence=$req['evidence']??null;
  if(!is_string($rawEvidence)||strlen($rawEvidence)>4096)fail('Indícios inválidos.');
  $evidence=json_decode($rawEvidence,true,8,JSON_THROW_ON_ERROR);
  if(!is_array($evidence)||array_values($evidence)!==$evidence||count($evidence)<1||count($evidence)>5)fail('Indícios inválidos.');
  foreach($evidence as $hit)if(!is_string($hit)||strlen($hit)>512||!preg_match('//u',$hit))fail('Indício inválido.');
  if(!tk_safety_reasons($evidence))fail('Nenhum indício de segurança informado.');
  tk_safety_scan($db,$id,$f['tmp_name'],$name,$title,$caption,$mime,$hash,$evidence);reply(['ok'=>true]);
 }
 $id=$req['id']??null;if(!idok($id))fail('Identidade inválida.',400);
 if($action==='challenge'&&!$multipart){
  $purpose=$req['purpose']??null;if(!in_array($purpose,['status','document'],true))fail('Solicitação inválida.');
  // Dedicated scoped challenge works even after normal account sessions are revoked.
  rate($db,'safety-challenge:'.$id,15,$now);
  run($db,'DELETE FROM tk_safety_nonce WHERE expires<=?',[$now]);
  $nonce=bin2hex(random_bytes(24));run($db,'INSERT INTO tk_safety_nonce(nonce,id,action,expires) VALUES(?,?,?,?)',[$nonce,$id,$purpose,$now+120]);reply(['ok'=>true,'nonce'=>$nonce]);
 }
 if(!in_array($action,['status','document'],true)||($action==='document')!==$multipart)fail('Solicitação inválida.');
 $card=run($db,'SELECT card FROM profiles WHERE id=?',[$id])->fetchColumn();if(!$card)fail('Identidade indisponível.',403);
 [$verified,$pem]=cardcheck(json_decode($card,true,32,JSON_THROW_ON_ERROR));$nonce=$req['nonce']??null;
 if(!is_string($nonce)||!preg_match('/^[a-f0-9]{48}$/D',$nonce)||!verify_sig('TOOKYS-SAFETY1|'.$id.'|'.$action.'|'.$nonce,$req['signature']??null,$pem))fail('Prova de identidade inválida.',403);
 if(run($db,'DELETE FROM tk_safety_nonce WHERE nonce=? AND id=? AND action=? AND expires>?',[$nonce,$id,$action,$now])->rowCount()!==1)fail('Autorização expirada.',403);
 if($action==='status'){
  $birth=run($db,'SELECT birth FROM tk_birth WHERE id=?',[$id])->fetchColumn();$doc=run($db,'SELECT state FROM tk_document WHERE id=?',[$id])->fetchColumn();
  reply(['ok'=>true,'birth'=>$birth?:null,'document'=>$doc?:'none','blocked'=>moderation_is_blocked($db,$id)]);
 }
 rate($db,'safety-document:'.$id,4,$now);
 $f=tk_safety_upload('document',10*1024*1024);$img=@getimagesize($f['tmp_name']);$mime=(new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
 if(!$img||!in_array($mime,['image/jpeg','image/png'],true)||($img['mime']??'')!==$mime||$img[0]<100||$img[1]<100||$img[0]*$img[1]>40000000)fail('Envie uma foto JPG ou PNG legível, até 10 MB.',415);
 $dest=bin2hex(random_bytes(24)).'.doc';$path=tk_safety_dir().'/'.$dest;$data=file_get_contents($f['tmp_name']);if($data===false)fail('Documento indisponível.',400);
 $encrypted=tk_document_encrypt($data,$id);$stored=false;
 $db->exec('BEGIN IMMEDIATE');
 try{
  $row=run($db,'SELECT state FROM tk_document WHERE id=?',[$id])->fetch();
  if(!$row||!in_array($row['state'],['requested','denied'],true)||!run($db,'SELECT 1 FROM profiles WHERE id=?',[$id])->fetchColumn())throw new RuntimeException('Não há solicitação ativa de documento.');
  tk_private_write($path,$encrypted);$stored=true;
  run($db,"UPDATE tk_document SET state='submitted',file=?,mime=?,updated=? WHERE id=?",[$dest,$mime,$now,$id]);$db->exec('COMMIT');
 }catch(Throwable $e){$db->exec('ROLLBACK');if($stored)@unlink($path);throw $e;}
 reply(['ok'=>true,'document'=>'submitted']);
}catch(Throwable $e){if(moderation_error($e))fail(TK_SAFETY_MSG,423);error_log('TOOKYS safety: operation failed');fail('Não foi possível concluir a operação. Contate atm@tookys.com.',503);}
