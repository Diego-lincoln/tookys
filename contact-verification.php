<?php
declare(strict_types=1);
if(!defined('TOOKYS_VERIFY_CONTEXT')){http_response_code(404);exit;}
const VERIFY_TTL=1800;
const VERIFY_ATTEMPTS=5;
const VERIFY_COOLDOWN=120;
function verification_schema(PDO $db): void {
 $db->exec("CREATE TABLE IF NOT EXISTS contact_verifications(
  id TEXT NOT NULL, channel TEXT NOT NULL CHECK(channel IN ('email','phone')),
  fingerprint TEXT NOT NULL, requested_at INTEGER NOT NULL, code_hash TEXT,
  issued_at INTEGER, expires INTEGER, attempts INTEGER NOT NULL DEFAULT 0,
  verified_at INTEGER, PRIMARY KEY(id,channel));
 CREATE INDEX IF NOT EXISTS verification_pending ON contact_verifications(verified_at,issued_at,requested_at);
 CREATE TRIGGER IF NOT EXISTS verification_contact_deleted AFTER DELETE ON retained_contacts BEGIN DELETE FROM contact_verifications WHERE id=OLD.id; END;
 CREATE TRIGGER IF NOT EXISTS verification_contact_changed AFTER UPDATE OF email,telefone ON retained_contacts BEGIN
 DELETE FROM contact_verifications WHERE id=NEW.id AND ((channel='email' AND OLD.email<>NEW.email) OR (channel='phone' AND OLD.telefone<>NEW.telefone)); END;");
}
function verification_channel(mixed $c): bool {return in_array($c,['email','phone'],true);}
function verification_contact(PDO $db,string $id,string $channel): ?array {
 $r=run($db,'SELECT email,telefone FROM retained_contacts WHERE id=?',[$id])->fetch();
 if(!$r)return null;
 $value=$channel==='email'?email_normal($r['email']):phone_normal($r['telefone']);
 if($value===null)return null;
 return ['destination'=>$channel==='email'?$value:'+'.$value,'fingerprint'=>contact_key($db,'verification-contact-'.$channel,$value)];
}
function verification_status(PDO $db,string $id,int $now): array {
 $out=[];
 foreach(['email','phone'] as $channel){
  $c=verification_contact($db,$id,$channel);
  $r=run($db,'SELECT fingerprint,requested_at,issued_at,expires,attempts,verified_at FROM contact_verifications WHERE id=? AND channel=?',[$id,$channel])->fetch();
  $status='unverified';$expires=null;
  if($c&&$r&&hash_equals($c['fingerprint'],$r['fingerprint'])){
   if($r['verified_at']!==null){$status='verified';}
   elseif($r['issued_at']===null){$status='requested';}
   elseif((int)$r['attempts']>=VERIFY_ATTEMPTS){$status='locked';}
   elseif((int)$r['expires']<=$now){$status='expired';}
   else{$status='issued';$expires=(int)$r['expires'];}
  }
  $out[$channel]=['state'=>$status,'expires'=>$expires];
 }
 return $out;
}
function verification_hash(PDO $db,string $id,string $channel,string $fp,string $code): string {
 return contact_key($db,'verification-code',jsonc([$id,$channel,$fp,$code]));
}
// The only function that returns the plaintext code. Called solely by authenticated admin POST.
function verification_issue(PDO $db,string $id,string $channel,int $now): array {
 $db->exec('BEGIN IMMEDIATE');
 try{
  $c=verification_contact($db,$id,$channel);
  $r=run($db,'SELECT fingerprint,issued_at,verified_at FROM contact_verifications WHERE id=? AND channel=?',[$id,$channel])->fetch();
  if(!$c||!$r||!hash_equals($c['fingerprint'],$r['fingerprint'])||$r['issued_at']!==null||$r['verified_at']!==null)throw new RuntimeException('No pending request');
  $code=retention_code();
  run($db,'UPDATE contact_verifications SET code_hash=?,issued_at=?,expires=?,attempts=0 WHERE id=? AND channel=?',[verification_hash($db,$id,$channel,$c['fingerprint'],$code),$now,$now+VERIFY_TTL,$id,$channel]);
  $db->exec('COMMIT');
  return ['channel'=>$channel,'destination'=>$c['destination'],'code'=>$code,'expires'=>$now+VERIFY_TTL];
 }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
}
function verification_api(PDO $db,array $req,string $id,string $ip,int $now,string $action): never {
 if(!retention_ready())fail('Migração de contatos pendente.',503);
 if($action==='verification-status')reply(['ok'=>true,'verification'=>verification_status($db,$id,$now)]);
 $channel=$req['channel']??null;
 if(!verification_channel($channel))fail('Canal inválido.');
 rate($db,'verification-id:'.$id,12,$now);rate($db,'verification-ip:'.$ip,50,$now);
 $confirmation=$action==='verification-confirm';
 $code=$req['code']??null;
 if($confirmation&&(!is_string($code)||!preg_match('/^[0-9]{6}$/D',$code)))fail('Informe seis dígitos.');
 $db->exec('BEGIN IMMEDIATE');$error=null;$http=400;
 try{
  $c=verification_contact($db,$id,$channel);
  $r=run($db,'SELECT * FROM contact_verifications WHERE id=? AND channel=?',[$id,$channel])->fetch();
  if(!$c){$error='Salve os dados de contato autorizados antes de continuar.';}
  else{
   $same=$r&&hash_equals($c['fingerprint'],$r['fingerprint']);
   if(!$confirmation){
    if($same&&$r['verified_at']!==null){/* already verified */}
    elseif($same&&$r['issued_at']===null){/* request already pending */}
    elseif($same&&(int)$r['requested_at']>$now-VERIFY_COOLDOWN){$error='Aguarde dois minutos antes de solicitar outro código.';$http=429;}
    elseif($same&&(int)$r['expires']>$now&&(int)$r['attempts']<VERIFY_ATTEMPTS){$error='Existe um código válido. Aguarde sua expiração antes de solicitar outro.';}
    else run($db,'INSERT INTO contact_verifications(id,channel,fingerprint,requested_at) VALUES(?,?,?,?) ON CONFLICT(id,channel) DO UPDATE SET fingerprint=excluded.fingerprint,requested_at=excluded.requested_at,code_hash=NULL,issued_at=NULL,expires=NULL,attempts=0,verified_at=NULL',[$id,$channel,$c['fingerprint'],$now]);
   }elseif(!$same||$r['issued_at']===null){$error='Solicite um código e aguarde o envio pelo administrador.';}
   elseif($r['verified_at']!==null){/* idempotent */}
   elseif((int)$r['expires']<=$now){$error='Código expirado. Solicite outro.';}
   elseif((int)$r['attempts']>=VERIFY_ATTEMPTS){$error='Tentativas esgotadas. Solicite outro código.';$http=429;}
   elseif(!is_string($r['code_hash'])||!hash_equals($r['code_hash'],verification_hash($db,$id,$channel,$c['fingerprint'],$code))){
    run($db,'UPDATE contact_verifications SET attempts=attempts+1 WHERE id=? AND channel=?',[$id,$channel]);$error='Código incorreto.';$http=403;
   }else run($db,'UPDATE contact_verifications SET verified_at=?,code_hash=NULL,attempts=0 WHERE id=? AND channel=?',[$now,$id,$channel]);
  }
  $status=verification_status($db,$id,$now);
  $db->exec('COMMIT');
 }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
 if($error!==null)reply(['ok'=>false,'error'=>$error,'verification'=>$status],$http);
 reply(['ok'=>true,'verification'=>$status]);
}
