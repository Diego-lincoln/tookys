<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
try{
 if(!federation_canonical())fail('Este endpoint pertence ao diretório principal.',404);
 if(($_SERVER['REQUEST_METHOD']??'')!=='POST')fail('Método inválido.',405);
 if(!str_starts_with(strtolower($_SERVER['CONTENT_TYPE']??''),'application/json'))fail('Formato inválido.',415);
 $raw=file_get_contents('php://input',false,null,0,100001);
 if($raw===false||strlen($raw)>100000)fail('Solicitação muito grande.',413);
 $req=json_decode($raw,true,32,JSON_THROW_ON_ERROR);if(!is_array($req))fail('Solicitação inválida.');
 $db=database();$now=time();
 rate($db,'federation:'.($_SERVER['REMOTE_ADDR']??'unknown'),120,$now);
 $kind=$req['kind']??'';
 if($kind==='withdraw'){
  $id=$req['id']??null;$key=$req['publicKey']??null;
  if(!idok($id)||!is_array($key))fail('Identidade inválida.',403);
  $pem=eckey($key);if(hash('sha256',jsonc([$key['crv'],$key['x'],$key['y']]))!==$id)fail('Identidade inválida.',403);
  $nonce=$req['nonce']??null;
  if(!is_string($nonce)||!preg_match('/^[a-f0-9]{48}$/D',$nonce)||!verify_sig('TOOKYS-DELETE1|'.$id.'|'.$nonce,$req['signature']??null,$pem))fail('Prova de exclusão inválida.',403);
  $db->exec('BEGIN IMMEDIATE');
  try{
   run($db,'INSERT OR IGNORE INTO federation_revoked(id,revoked) VALUES(?,?)',[$id,$now]);
   // Do not delete any local account that the owner independently registered on tookys.com.
   if(run($db,'SELECT 1 FROM federation_imports WHERE id=?',[$id])->fetchColumn()&&!run($db,'SELECT 1 FROM retained_contacts WHERE id=?',[$id])->fetchColumn()){
    run($db,'DELETE FROM profiles WHERE id=?',[$id]);
   }
   run($db,'DELETE FROM federation_imports WHERE id=?',[$id]);$db->exec('COMMIT');
  }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
  reply(['ok'=>true,'id'=>$id]);
 }
 [$card,$pem]=cardcheck($req['card']??null);$id=$card['author'];
 $source=$req['source']??null;
 if($kind!=='publish'||!federation_valid_source($source)||$source===TOOKYS_DIRECTORY||!verify_sig(federation_proof($card,$source),$req['proof']??null,$pem))fail('Prova de vinculação inválida.',403);
 $db->exec('BEGIN IMMEDIATE');
 try{
  moderation_assert($db,$id);
  if(run($db,'SELECT 1 FROM deleted_identities WHERE id=? UNION SELECT 1 FROM federation_revoked WHERE id=?',[$id,$id])->fetchColumn()){$db->exec('ROLLBACK');fail('Identidade excluída.',410);}
  if(!registration_ready($db)){$db->exec('ROLLBACK');fail('Diretório indisponível.',503);}
  $old=run($db,'SELECT seq,card FROM profiles WHERE id=?',[$id])->fetch();
  $import=run($db,'SELECT source FROM federation_imports WHERE id=?',[$id])->fetchColumn();
  // Never overwrite a locally registered or manually imported identity.
  if(!$old||$import!==false){
   if($old&&($card['seq']<(int)$old['seq']||($card['seq']===(int)$old['seq']&&json_decode($old['card'],true)['hash']!==$card['hash']))){$db->exec('ROLLBACK');fail('Perfil desatualizado.',409);}
   registration_handle($db,$id,$card['payload']['handle']);
   run($db,'INSERT INTO profiles(id,handle,name,seq,card,last_seen) VALUES(?,?,?,?,?,0) ON CONFLICT(id) DO UPDATE SET handle=excluded.handle,name=excluded.name,seq=excluded.seq,card=excluded.card',[$id,$card['payload']['handle'],$card['payload']['name'],$card['seq'],jsonc($card)]);
   run($db,'INSERT INTO federation_imports(id,source,received) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET source=excluded.source,received=excluded.received',[$id,$source,$now]);
  }
  $db->exec('COMMIT');
 }catch(Throwable $e){$db->exec('ROLLBACK');if(moderation_error($e))fail(TOOKYS_BLOCK_MESSAGE,423);if(registration_conflict($e))fail('Nome já cadastrado no diretório principal.',409);throw $e;}
 reply(['ok'=>true,'id'=>$id]);
}catch(Throwable $e){fail('Diretório de federação indisponível.',503);}
