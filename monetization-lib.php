<?php
declare(strict_types=1);
if(!defined('TOOKYS_SMIPC_CONTEXT')||TOOKYS_SMIPC_CONTEXT!==true){http_response_code(404);exit;}
const SM_FOLLOWERS=150;
const SM_VIDEOS=25;
function sm_schema(PDO $db):void {
 $db->exec("CREATE TABLE IF NOT EXISTS tookys_smipc_modes(
 id TEXT PRIMARY KEY, mode TEXT NOT NULL CHECK(mode IN ('auto','enabled','blocked')), updated INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS tookys_smipc_videos(
 author TEXT NOT NULL, hash TEXT NOT NULL, media_hash TEXT NOT NULL, PRIMARY KEY(author,hash));
 CREATE INDEX IF NOT EXISTS smipc_video_media ON tookys_smipc_videos(author,media_hash);
 CREATE TABLE IF NOT EXISTS tookys_smipc_deletes(author TEXT NOT NULL,target TEXT NOT NULL,PRIMARY KEY(author,target));
 CREATE TABLE IF NOT EXISTS tookys_smipc_follows(
 follower TEXT NOT NULL, creator TEXT NOT NULL, intent_ts INTEGER NOT NULL DEFAULT 0, intent_hash TEXT NOT NULL DEFAULT '',
 following INTEGER NOT NULL DEFAULT 0, decision_ts INTEGER NOT NULL DEFAULT 0, decision_hash TEXT NOT NULL DEFAULT '',
 decision_ref TEXT NOT NULL DEFAULT '', accepted INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(follower,creator));
 CREATE INDEX IF NOT EXISTS smipc_follows_creator ON tookys_smipc_follows(creator);
 CREATE TRIGGER IF NOT EXISTS smipc_profile_deleted AFTER DELETE ON profiles BEGIN
 DELETE FROM tookys_smipc_modes WHERE id=OLD.id;
 DELETE FROM tookys_smipc_videos WHERE author=OLD.id;
 DELETE FROM tookys_smipc_deletes WHERE author=OLD.id;
 DELETE FROM tookys_smipc_follows WHERE follower=OLD.id OR creator=OLD.id;
 END;");
 sm_finance_schema($db);
}
function sm_known(PDO $db,string $id):bool{
 return (bool)run($db,'SELECT 1 FROM profiles WHERE id=? AND id NOT IN (SELECT id FROM moderated_profiles) AND id NOT IN (SELECT id FROM deleted_identities)',[$id])->fetchColumn();
}
function sm_status(PDO $db,string $id):array{
 $known=sm_known($db,$id);
 $mode=run($db,'SELECT mode FROM tookys_smipc_modes WHERE id=?',[$id])->fetchColumn()?:'auto';
 $videos=(int)run($db,'SELECT COUNT(DISTINCT v.media_hash) FROM tookys_smipc_videos v WHERE v.author=? AND NOT EXISTS(SELECT 1 FROM tookys_smipc_deletes d WHERE d.author=v.author AND d.target=v.hash)',[$id])->fetchColumn();
 $followers=(int)run($db,"SELECT COUNT(*) FROM tookys_smipc_follows f JOIN profiles p ON p.id=f.follower WHERE f.creator=? AND f.following=1 AND f.accepted=1 AND f.decision_ref=f.intent_hash AND f.follower<>f.creator AND f.follower NOT IN (SELECT id FROM moderated_profiles) AND f.follower NOT IN (SELECT id FROM deleted_identities)",[$id])->fetchColumn();
 $eligible=$known&&$videos>=SM_VIDEOS&&$followers>=SM_FOLLOWERS;
 return ['known'=>$known,'followers'=>$followers,'videos'=>$videos,'eligible'=>$eligible,'monetized'=>$known&&($mode==='enabled'||($mode==='auto'&&$eligible)),'mode'=>$mode];
}
function sm_set_mode(PDO $db,string $id,string $mode):void{
 if(!idok($id)||!in_array($mode,['auto','enabled','blocked'],true)||!run($db,'SELECT 1 FROM profiles WHERE id=?',[$id])->fetchColumn())throw new InvalidArgumentException('Perfil ou modo inválido.');
 run($db,'INSERT INTO tookys_smipc_modes(id,mode,updated) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET mode=excluded.mode,updated=excluded.updated',[$id,$mode,time()]);
}
function sm_signature(array $e,string $message):bool{
 $key=$e['publicKey']??null;
 if(!is_array($key)||($key['kty']??null)!=='EC'||($key['crv']??null)!=='P-256'||isset($key['d'])||!is_string($key['x']??null)||!is_string($key['y']??null)||!preg_match('/^[A-Za-z0-9_-]{43}$/D',$key['x'])||!preg_match('/^[A-Za-z0-9_-]{43}$/D',$key['y']))return false;
 if(!idok($e['author']??null)||!idok($e['hash']??null)||!is_string($e['sig']??null)||strlen($e['sig'])>100)return false;
 return hash('sha256',jsonc(['P-256',$key['x'],$key['y']]))===$e['author']&&hash('sha256',$message.'|'.$e['sig'])===$e['hash']&&verify_sig($message,$e['sig'],eckey($key));
}
function sm_key_coords(array $e):array{
 $k=$e['publicKey']??null;
 return is_array($k)?[$k['crv']??null,$k['x']??null,$k['y']??null]:[];
}
function sm_ingest(PDO $db,string $actor,array $e):bool{
 if(($e['v']??null)!==1||!idok($e['author']??null)||!idok($e['hash']??null)||!is_int($e['ts']??null)||$e['ts']<1||$e['ts']>(time()+86400)*1000)return false;
 $author=$e['author'];$hash=$e['hash'];$kind=$e['kind']??null;$type=$e['type']??null;
 if(in_array($kind,['intent','decision'],true)){
  $target=$e['target']??null;$val=$e['value']??null;$ref=$e['ref']??null;
  if(!idok($target)||$author===$target||($actor!==$author&&$actor!==$target)||!is_string($e['nonce']??null)||!preg_match('/^[a-f0-9-]{36}$/Di',$e['nonce'])||!array_key_exists('ref',$e))return false;
  if($kind==='intent'?(!is_bool($val)||$ref!==null):(!in_array($val,['pending','accepted','declined','stopped'],true)||!idok($ref)))return false;
  $msg=jsonc(['SYNK-FOLLOW1',$kind,$author,$target,sm_key_coords($e),$val,$ref,$e['ts'],$e['nonce']]);
  if(!sm_signature($e,$msg)||!sm_known($db,$author)||!sm_known($db,$target))return false;
  if($kind==='intent'){
   run($db,"INSERT INTO tookys_smipc_follows(follower,creator,intent_ts,intent_hash,following) VALUES(?,?,?,?,?) ON CONFLICT(follower,creator) DO UPDATE SET intent_ts=excluded.intent_ts,intent_hash=excluded.intent_hash,following=excluded.following WHERE excluded.intent_ts>intent_ts OR (excluded.intent_ts=intent_ts AND excluded.intent_hash>intent_hash)",[$author,$target,$e['ts'],$hash,$val?1:0]);
  }else{
   run($db,"INSERT INTO tookys_smipc_follows(follower,creator,decision_ts,decision_hash,decision_ref,accepted) VALUES(?,?,?,?,?,?) ON CONFLICT(follower,creator) DO UPDATE SET decision_ts=excluded.decision_ts,decision_hash=excluded.decision_hash,decision_ref=excluded.decision_ref,accepted=excluded.accepted WHERE excluded.decision_ts>decision_ts OR (excluded.decision_ts=decision_ts AND excluded.decision_hash>decision_hash)",[$target,$author,$e['ts'],$hash,$ref,$val==='accepted'?1:0]);
  }
  return true;
 }
 // Only own public posts/deletions; never send private subscription records or media.
 if($author!==$actor||!in_array($type,['video','delete'],true)||!is_int($e['seq']??null)||$e['seq']<1||$e['seq']>9007199254740991||!array_key_exists('prev',$e)||($e['prev']!==null&&!idok($e['prev']))||!is_array($e['payload']??null))return false;
 $p=$e['payload'];
 if($type==='video'){
  if(!is_string($p['title']??null)||strlen($p['title'])<1||strlen($p['title'])>480||!is_string($p['caption']??null)||strlen($p['caption'])>4000||!idok($p['mediaHash']??null)||!is_int($p['size']??null)||$p['size']<1||$p['size']>268435456||!is_string($p['mime']??null)||!preg_match('~^video/(mp4|webm|ogg|quicktime|x-m4v)$~D',$p['mime']))return false;
  $payload=[$p['title'],$p['caption'],$p['mediaHash'],$p['size'],$p['mime']];
 }else{
  if(!idok($p['target']??null))return false;
  $payload=[$p['target']];
 }
 $msg=jsonc([1,$author,sm_key_coords($e),$e['seq'],$e['prev'],$type,$e['ts'],$payload]);
 if(!sm_signature($e,$msg)||!sm_known($db,$author))return false;
 if($type==='video')run($db,'INSERT OR IGNORE INTO tookys_smipc_videos(author,hash,media_hash) VALUES(?,?,?)',[$author,$hash,$p['mediaHash']]);
 else run($db,'INSERT OR IGNORE INTO tookys_smipc_deletes(author,target) VALUES(?,?)',[$author,$p['target']]);
 return true;
}

// Private creator payout details and financial records. All amounts are USD cents.
// No simulated engagement metrics are used, and no transfer is executed by this system.
function sm_finance_schema(PDO $db):void {
 if(PHP_INT_SIZE<8)throw new RuntimeException('PHP 64 bits é necessário.');
 $db->exec("CREATE TABLE IF NOT EXISTS tookys_smipc_paypal(
  id TEXT PRIMARY KEY,email TEXT NOT NULL,updated INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS tookys_smipc_credits(
  entry TEXT PRIMARY KEY,creator TEXT NOT NULL,cents INTEGER NOT NULL CHECK(cents>0),
  reference TEXT NOT NULL COLLATE NOCASE UNIQUE,created INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS smipc_credits_creator ON tookys_smipc_credits(creator,created DESC);
 CREATE TABLE IF NOT EXISTS tookys_smipc_payouts(
  entry TEXT PRIMARY KEY,creator TEXT NOT NULL,cents INTEGER NOT NULL CHECK(cents>0),
  email TEXT NOT NULL,status TEXT NOT NULL CHECK(status IN ('pending','paid','cancelled')),
  paypal_ref TEXT COLLATE NOCASE UNIQUE,created INTEGER NOT NULL,updated INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS smipc_payouts_creator ON tookys_smipc_payouts(creator,created DESC);
 CREATE UNIQUE INDEX IF NOT EXISTS smipc_one_pending_payout ON tookys_smipc_payouts(creator) WHERE status='pending';
 CREATE TRIGGER IF NOT EXISTS smipc_paypal_deleted AFTER DELETE ON profiles BEGIN
  DELETE FROM tookys_smipc_paypal WHERE id=OLD.id;
 END;");
}
function sm_money(mixed $raw):int {
 if(!is_string($raw)||!preg_match('/^(0|[1-9][0-9]{0,9})(?:[.,]([0-9]{1,2}))?$/D',trim($raw),$m))throw new InvalidArgumentException('Informe valor em USD, sem separador de milhares e com até dois decimais.');
 $c=(int)$m[1]*100+(int)str_pad($m[2]??'',2,'0');
 if($c<1)throw new InvalidArgumentException('Valor deve ser positivo.');
 return $c;
}
function sm_usd(int $c):string{return intdiv($c,100).'.'.str_pad((string)($c%100),2,'0',STR_PAD_LEFT);}
function sm_paypal_email(mixed $raw):string{
 if(!is_string($raw)||strlen($raw)>254||!filter_var(trim($raw),FILTER_VALIDATE_EMAIL))throw new InvalidArgumentException('Informe o e-mail válido da conta PayPal.');
 return trim($raw);
}
function sm_reference(mixed $raw):string {
 if(!is_string($raw)||!preg_match('~^[A-Za-z0-9][A-Za-z0-9 ._:/@+-]{2,119}$~D',trim($raw)))throw new InvalidArgumentException('Informe uma referência válida, de 3 a 120 caracteres.');
 return trim($raw);
}
function sm_finance_tx(PDO $db,callable $fn):mixed {
 $db->exec('BEGIN IMMEDIATE');
 try{$r=$fn();$db->exec('COMMIT');return $r;}catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
}
function sm_finance_totals(PDO $db,string $id):array{
 $credit=(int)run($db,'SELECT COALESCE(SUM(cents),0) FROM tookys_smipc_credits WHERE creator=?',[$id])->fetchColumn();
 $paid=(int)run($db,"SELECT COALESCE(SUM(cents),0) FROM tookys_smipc_payouts WHERE creator=? AND status='paid'",[$id])->fetchColumn();
 $pending=(int)run($db,"SELECT COALESCE(SUM(cents),0) FROM tookys_smipc_payouts WHERE creator=? AND status='pending'",[$id])->fetchColumn();
 return ['credit'=>$credit,'paid'=>$paid,'pending'=>$pending,'available'=>$credit-$paid-$pending];
}
function sm_finance_public(PDO $db,string $id):array{
 $totals=sm_finance_totals($db,$id);
 $email=run($db,'SELECT email FROM tookys_smipc_paypal WHERE id=?',[$id])->fetchColumn();
 $rows=run($db,"SELECT entry,created,cents,'credit' AS kind,'credited' AS status,reference FROM tookys_smipc_credits WHERE creator=? UNION ALL SELECT entry,created,cents,'payout' AS kind,status,paypal_ref AS reference FROM tookys_smipc_payouts WHERE creator=? ORDER BY created DESC,entry DESC LIMIT 30",[$id,$id])->fetchAll();
 return ['email'=>$email?:'','totals'=>array_map('sm_usd',$totals),'history'=>array_map(static function($r){$r['amount']=sm_usd((int)$r['cents']);unset($r['cents']);return $r;},$rows)];
}
function sm_save_paypal(PDO $db,string $id,mixed $raw):void{
 $email=sm_paypal_email($raw);
 sm_finance_tx($db,function()use($db,$id,$email){
  if(!sm_status($db,$id)['monetized'])throw new DomainException('O cadastro do PayPal exige canal monetizado.');
  run($db,'INSERT INTO tookys_smipc_paypal(id,email,updated) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET email=excluded.email,updated=excluded.updated',[$id,$email,time()]);
 });
}
function sm_credit(PDO $db,string $id,mixed $raw,mixed $reference,bool $confirmed):void{
 if(!$confirmed)throw new DomainException('Confirme a origem e a apuração efetiva da receita do anunciante.');
 $c=sm_money($raw);$ref=sm_reference($reference);
 sm_finance_tx($db,function()use($db,$id,$c,$ref){
  if(!sm_status($db,$id)['monetized'])throw new DomainException('O canal não está habilitado. Confira a situação antes de lançar receitas.');
  if(sm_finance_totals($db,$id)['credit']>9000000000000000-$c)throw new DomainException('Valor excede a capacidade contábil.');
  if(run($db,'SELECT 1 FROM tookys_smipc_credits WHERE reference=?',[$ref])->fetchColumn())throw new DomainException('Essa referência de receita já foi registrada.');
  run($db,'INSERT INTO tookys_smipc_credits(entry,creator,cents,reference,created) VALUES(?,?,?,?,?)',[bin2hex(random_bytes(16)),$id,$c,$ref,time()]);
 });
}
function sm_reserve_payout(PDO $db,string $id,mixed $raw,bool $confirmed):void{
 if(!$confirmed)throw new DomainException('Confirme a conferência de saldo e destinatário.');
 $c=sm_money($raw);
 sm_finance_tx($db,function()use($db,$id,$c){
  $email=run($db,'SELECT email FROM tookys_smipc_paypal WHERE id=?',[$id])->fetchColumn();
  if(!is_string($email)||$email==='')throw new DomainException('O produtor ainda não cadastrou sua conta PayPal.');
  if(run($db,"SELECT 1 FROM tookys_smipc_payouts WHERE creator=? AND status='pending'",[$id])->fetchColumn())throw new DomainException('Já existe um pagamento reservado. Conclua ou cancele antes de reservar outro.');
  if($c>sm_finance_totals($db,$id)['available'])throw new DomainException('Saldo insuficiente.');
  $now=time();
  run($db,"INSERT INTO tookys_smipc_payouts(entry,creator,cents,email,status,created,updated) VALUES(?,?,?,?,'pending',?,?)",[bin2hex(random_bytes(16)),$id,$c,$email,$now,$now]);
 });
}
function sm_finish_payout(PDO $db,string $creator,string $id,mixed $raw,mixed $reference,bool $confirmed):void{
 if(!$confirmed)throw new DomainException('Confirme que verificou a transferência concluída no PayPal.');
 if(!preg_match('/^[a-f0-9]{32}$/D',$id))throw new InvalidArgumentException('Pagamento inválido.');
 $c=sm_money($raw);$ref=sm_reference($reference);
 sm_finance_tx($db,function()use($db,$creator,$id,$c,$ref){
  $p=run($db,"SELECT * FROM tookys_smipc_payouts WHERE entry=? AND creator=? AND status='pending'",[$id,$creator])->fetch();
  if(!$p)throw new DomainException('Pagamento não está reservado.');
  if($c!==(int)$p['cents'])throw new DomainException('Valor quitado não corresponde à reserva.');
  if(run($db,'SELECT 1 FROM tookys_smipc_payouts WHERE paypal_ref=?',[$ref])->fetchColumn())throw new DomainException('ID de pagamento já utilizado.');
  if(run($db,"UPDATE tookys_smipc_payouts SET status='paid',paypal_ref=?,updated=? WHERE entry=? AND creator=? AND status='pending'",[$ref,time(),$id,$creator])->rowCount()!==1)throw new DomainException('Pagamento foi alterado em outra sessão.');
 });
}
function sm_cancel_payout(PDO $db,string $creator,string $id,bool $confirmed):void{
 if(!$confirmed)throw new DomainException('Confirme que não houve transferência (ou que a devolução integral foi comprovada).');
 sm_finance_tx($db,function()use($db,$creator,$id){
  if(run($db,"UPDATE tookys_smipc_payouts SET status='cancelled',updated=? WHERE entry=? AND creator=? AND status='pending'",[time(),$id,$creator])->rowCount()!==1)throw new DomainException('Pagamento não está reservado.');
 });
}
