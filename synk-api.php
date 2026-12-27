<?php
/**
 * TOOKYS Online v0.9 — public signed directory, authenticated mailbox.
 * PHP 8.1+, PDO SQLite and OpenSSL. No account passwords or private keys. Optional private future-verification record.
 * Relay messages are ciphertext from clients; temporary, acknowledged and expired.
 */
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
define('TOOKYS_VAULT_CONTEXT',true);
require_once __DIR__.'/private-store.php';
define('TOOKYS_VERIFY_CONTEXT',true);
require_once __DIR__.'/contact-verification.php';
define('TOOKYS_REGISTRATION_CONTEXT',true);
require_once __DIR__.'/registration-guard.php';
define('TOOKYS_MODERATION_CONTEXT',true);
require_once __DIR__.'/moderation-guard.php';
define('TOOKYS_FEDERATION_CONTEXT',true);
require_once __DIR__.'/federation.php';
define('TOOKYS_FIRST_VIDEO_CONTEXT',true);
require_once __DIR__.'/first-video-lib.php';
const MAX_BODY = 2100000;
const ONLINE_SECONDS = 150;
const MAIL_TTL = 180;
const MAX_QUEUE_BYTES = 12582912; // bounded ciphertext per recipient
const MAX_GLOBAL_QUEUE = 134217728;
function reply(array $data, int $status=200): never {http_response_code($status); echo json_encode($data,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_INVALID_UTF8_SUBSTITUTE);exit;}
function fail(string $message,int $code=400): never {reply(['ok'=>false,'error'=>$message],$code);}
function idok(mixed $s): bool {return is_string($s)&&preg_match('/^[a-f0-9]{64}$/D',$s)===1;}
function uuidok(mixed $s): bool {return is_string($s)&&preg_match('/^[a-f0-9-]{36}$/Di',$s)===1;}
function jsonc(mixed $v): string {return json_encode($v,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_LINE_TERMINATORS|JSON_THROW_ON_ERROR);}
function b64url(string $s): string|false {return base64_decode(strtr($s,'-_','+/').str_repeat('=',(4-strlen($s)%4)%4),true);}
function eckey(array $j): string {
 if(($j['kty']??null)!=='EC'||($j['crv']??null)!=='P-256'||isset($j['d'])||!is_string($j['x']??null)||!is_string($j['y']??null)||strlen($j['x'])!==43||strlen($j['y'])!==43) fail('Chave pública inválida.');
 $x=b64url($j['x']);$y=b64url($j['y']);if($x===false||$y===false||strlen($x)!==32||strlen($y)!==32)fail('Chave pública inválida.');
 $der=hex2bin('3059301306072a8648ce3d020106082a8648ce3d03010703420004').$x.$y;
 return "-----BEGIN PUBLIC KEY-----\n".chunk_split(base64_encode($der),64,"\n")."-----END PUBLIC KEY-----\n";
}
function derint(string $v): string {$v=ltrim($v,"\x00");if($v==='')$v="\x00";if(ord($v[0])&0x80)$v="\x00".$v;return "\x02".chr(strlen($v)).$v;}
function verify_sig(string $message,mixed $sig,string $pem): bool {
 if(!is_string($sig)||strlen($sig)>100)return false;$s=base64_decode($sig,true);if($s===false||strlen($s)!==64)return false;
 $body=derint(substr($s,0,32)).derint(substr($s,32,32));$der="\x30".chr(strlen($body)).$body;
 return openssl_verify($message,$der,$pem,OPENSSL_ALGO_SHA256)===1;
}
function cardcheck(mixed $e): array {
 if(!is_array($e)||!in_array($e['v']??null,[1,2],true)||($e['type']??null)!=='profile'||!idok($e['author']??null)||!idok($e['hash']??null)||!is_int($e['seq']??null)||$e['seq']<1||$e['seq']>9007199254740991||!is_int($e['ts']??null)||$e['ts']<0||$e['ts']>(time()+86400)*1000||!array_key_exists('prev',$e)||($e['prev']!==null&&!idok($e['prev']))||!is_array($e['payload']??null)||!is_array($e['publicKey']??null)) fail('Perfil assinado inválido.');
 $p=$e['payload'];$j=$e['publicKey'];
 if(array_diff(array_keys($p),['handle','name','bio','avatar'])||!is_string($p['handle']??null)||!preg_match('/^[a-z0-9_.]{3,24}$/D',$p['handle'])||!is_string($p['name']??null)||strlen($p['name'])<1||strlen($p['name'])>240||!is_string($p['bio']??null)||strlen($p['bio'])>1200)fail('Dados públicos do perfil inválidos.');
 if($e['v']===2){$a=$p['avatar']??null;if(!is_string($a)||strlen($a)>28000||($a!==''&&!preg_match('~^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$~D',$a)))fail('Foto inválida.');}
 elseif(array_key_exists('avatar',$p))fail('Versão do perfil inválida.');
 $pem=eckey($j);$id=hash('sha256',jsonc([$j['crv'],$j['x'],$j['y']]));
 $payload=$e['v']===2?[$p['handle'],$p['name'],$p['bio'],$p['avatar']]:[$p['handle'],$p['name'],$p['bio']];
 $msg=jsonc([$e['v'],$e['author'],[$j['crv'],$j['x'],$j['y']],$e['seq'],$e['prev'],'profile',$e['ts'],$payload]);
 if($id!==$e['author']||!is_string($e['sig']??null)||hash('sha256',$msg.'|'.$e['sig'])!==$e['hash']||!verify_sig($msg,$e['sig'],$pem))fail('Assinatura do perfil inválida.',403);
 // Allowlist all stored fields. Never store contacts, private keys or unsigned extras.
 $pub=['kty'=>'EC','crv'=>'P-256','x'=>$j['x'],'y'=>$j['y']];
 $card=['v'=>$e['v'],'author'=>$id,'publicKey'=>$pub,'seq'=>$e['seq'],'prev'=>$e['prev'],'type'=>'profile','ts'=>$e['ts'],'payload'=>$p,'sig'=>$e['sig'],'hash'=>$e['hash']];
 return [$card,$pem];
}
function database(): PDO {
 if(!extension_loaded('pdo_sqlite')||!extension_loaded('openssl'))fail('Ative as extensões PHP pdo_sqlite e openssl na hospedagem.',503);
 $doc=realpath($_SERVER['DOCUMENT_ROOT']??'')?:null;
 $path=getenv('SYNK_DATA_DIR')?:($doc?dirname($doc).'/.synk-'.substr(hash('sha256',__DIR__),0,16):dirname(__DIR__).'/.synk-'.substr(hash('sha256',__DIR__),0,16));
 if(!is_dir($path)&&!@mkdir($path,0700,true))fail('Não foi possível criar os dados privados. Configure SYNK_DATA_DIR para uma pasta gravável fora de public_html.',503);
 $real=realpath($path);if(!$real||($doc&&($real===$doc||str_starts_with($real,$doc.DIRECTORY_SEPARATOR))))fail('Por segurança, a pasta de dados precisa estar fora da raiz pública.',503);
 $GLOBALS['synk_private_data_dir']=$real;
 $vault=tk_vault($real);$GLOBALS['tookys_vault']=$vault;
 $db=new PDO('sqlite:'.$vault['database'],null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_TIMEOUT=>5]);
 @chmod($vault['database'],0600);
 $db->exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS profiles(id TEXT PRIMARY KEY,handle TEXT NOT NULL,name TEXT NOT NULL,seq INTEGER NOT NULL,card TEXT NOT NULL,last_seen INTEGER NOT NULL DEFAULT 0); CREATE INDEX IF NOT EXISTS profile_handle ON profiles(handle); CREATE TABLE IF NOT EXISTS challenges(nonce TEXT PRIMARY KEY,id TEXT NOT NULL,expires INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,token_hash TEXT UNIQUE NOT NULL,expires INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS mailbox(mid INTEGER PRIMARY KEY AUTOINCREMENT,msg_id TEXT NOT NULL,src TEXT NOT NULL,dst TEXT NOT NULL,kind TEXT NOT NULL,payload TEXT NOT NULL,sz INTEGER NOT NULL,expires INTEGER NOT NULL,UNIQUE(src,msg_id)); CREATE INDEX IF NOT EXISTS mailbox_dst ON mailbox(dst,mid); CREATE INDEX IF NOT EXISTS mailbox_exp ON mailbox(expires); CREATE TABLE IF NOT EXISTS rate(k TEXT PRIMARY KEY,n INTEGER NOT NULL,expires INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS contact_index(id TEXT PRIMARY KEY,email_key TEXT NOT NULL,phone_key TEXT NOT NULL); CREATE INDEX IF NOT EXISTS contact_email ON contact_index(email_key); CREATE INDEX IF NOT EXISTS contact_phone ON contact_index(phone_key); CREATE TABLE IF NOT EXISTS synk_meta(k TEXT PRIMARY KEY,v TEXT NOT NULL);');
 // Keep only the revoked public identity identifier, with no profile or contact data.
 $db->exec("CREATE TABLE IF NOT EXISTS deleted_identities(id TEXT PRIMARY KEY);
 CREATE TABLE IF NOT EXISTS tookys_admin_reviews(id TEXT PRIMARY KEY,fingerprint TEXT NOT NULL,reviewed TEXT NOT NULL,updated INTEGER NOT NULL);
 CREATE TRIGGER IF NOT EXISTS tookys_deleted_review BEFORE INSERT ON tookys_admin_reviews WHEN EXISTS(SELECT 1 FROM deleted_identities WHERE id=NEW.id) BEGIN SELECT RAISE(ABORT,'Identidade excluída'); END;
 CREATE TRIGGER IF NOT EXISTS tookys_deleted_profile BEFORE INSERT ON profiles WHEN EXISTS(SELECT 1 FROM deleted_identities WHERE id=NEW.id) BEGIN SELECT RAISE(ABORT,'Identidade excluída'); END;
 CREATE TRIGGER IF NOT EXISTS tookys_deleted_session BEFORE INSERT ON sessions WHEN EXISTS(SELECT 1 FROM deleted_identities WHERE id=NEW.id) BEGIN SELECT RAISE(ABORT,'Identidade excluída'); END;
 CREATE TRIGGER IF NOT EXISTS tookys_deleted_contact BEFORE INSERT ON contact_index WHEN EXISTS(SELECT 1 FROM deleted_identities WHERE id=NEW.id) BEGIN SELECT RAISE(ABORT,'Identidade excluída'); END;
 CREATE TRIGGER IF NOT EXISTS tookys_deleted_mail AFTER INSERT ON mailbox WHEN EXISTS(SELECT 1 FROM deleted_identities WHERE id=NEW.src OR id=NEW.dst) BEGIN DELETE FROM mailbox WHERE mid=NEW.mid; END;");
 $db->exec("CREATE TABLE IF NOT EXISTS retained_contacts(
  id TEXT PRIMARY KEY,usuario TEXT NOT NULL,email TEXT NOT NULL,telefone TEXT NOT NULL,
  data TEXT NOT NULL,atualizado_em TEXT NOT NULL,codigo_ativacao_email TEXT NOT NULL,
  codigo_ativacao_whatsapp TEXT NOT NULL,status TEXT NOT NULL,review_fingerprint TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS profiles_order ON profiles(last_seen DESC,handle,id);
 CREATE INDEX IF NOT EXISTS mailbox_src ON mailbox(src);
 CREATE INDEX IF NOT EXISTS challenges_id ON challenges(id);
 CREATE INDEX IF NOT EXISTS sessions_expires ON sessions(expires);
 CREATE INDEX IF NOT EXISTS reviews_status ON tookys_admin_reviews(reviewed);
 CREATE TRIGGER IF NOT EXISTS tookys_deleted_retention BEFORE INSERT ON retained_contacts WHEN EXISTS(SELECT 1 FROM deleted_identities WHERE id=NEW.id) BEGIN SELECT RAISE(ABORT,'Identidade excluída'); END;");
 verification_schema($db);
 // Migrate legacy retention lazily, once. A malformed source never replaces or deletes valid data.
 $GLOBALS['retention_migration_ready']=false;$GLOBALS['retention_migration_warning']='';
 try{migrate_retention($db,$real);$GLOBALS['retention_migration_ready']=true;}
 catch(Throwable $e){if($GLOBALS['retention_migration_warning']==='')$GLOBALS['retention_migration_warning']='Migração de contatos pendente. Preserve o arquivo antigo e consulte a hospedagem.';error_log('TOOKYS: migração de contatos pendente (origem preservada).');}
 registration_schema($db);
 moderation_schema($db);
 federation_schema($db);
 first_video_schema($db);
 return $db;
}
function run(PDO $db,string $sql,array $args=[]): PDOStatement {$q=$db->prepare($sql);$q->execute($args);return $q;}
function rate(PDO $db,string $key,int $limit,int $now): void {
 $k=hash('sha256',$key.'|'.intdiv($now,60));run($db,'INSERT INTO rate(k,n,expires) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1',[$k,$now+120]);$n=(int)run($db,'SELECT n FROM rate WHERE k=?',[$k])->fetchColumn();if($n>$limit)fail('Limite temporário de solicitações. Tente novamente.',429);
}
// Contact lookups are opt-in, authenticated, exact and never returned as contact data.
function email_normal(mixed $x): ?string {
 if(!is_string($x)||strlen($x)>254)return null;$x=strtolower(trim($x));return preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/Du',$x)?$x:null;
}
function phone_normal(mixed $x): ?string {
 if(!is_string($x)||strlen($x)>30)return null;
 $x=preg_replace('/[\s().-]+/','',trim($x));if(!preg_match('/^\+?[0-9]{10,15}$/D',$x))return null;
 $hasPlus=str_starts_with($x,'+');$x=ltrim($x,'+');if(!$hasPlus&&(strlen($x)===10||strlen($x)===11))$x='55'.$x;
 return $x;
}
function contact_key(PDO $db,string $type,string $value): string {
 $secret=run($db,"SELECT v FROM synk_meta WHERE k='contact_secret'")->fetchColumn();
 if(!$secret){run($db,"INSERT OR IGNORE INTO synk_meta(k,v) VALUES('contact_secret',?)",[bin2hex(random_bytes(32))]);$secret=run($db,"SELECT v FROM synk_meta WHERE k='contact_secret'")->fetchColumn();}
 return hash_hmac('sha256',$type.'|'.$value,(string)$secret);
}
// Private contact retention: SQLite only, outside public_html. No global contact count limit.
// Reserved activation codes remain inactive; they are not passwords or authentication tokens.
function retention_code(): string {return str_pad((string)random_int(0,999999),6,'0',STR_PAD_LEFT);}
function retained_fingerprint(PDO $db,array $r): string {return contact_key($db,'admin-review',$r['email'].'|'.$r['telefone'].'|'.$r['atualizado_em']);}
function retained_params(PDO $db,array $r): array {return [$r['id'],$r['usuario'],$r['email'],$r['telefone'],$r['data'],$r['atualizado_em'],$r['codigo_ativacao_email'],$r['codigo_ativacao_whatsapp'],$r['status'],retained_fingerprint($db,$r)];}
function retained_upsert_sql(bool $migration=false): string {
 return 'INSERT INTO retained_contacts(id,usuario,email,telefone,data,atualizado_em,codigo_ativacao_email,codigo_ativacao_whatsapp,status,review_fingerprint) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET usuario=excluded.usuario,email=excluded.email,telefone=excluded.telefone,data=excluded.data,atualizado_em=excluded.atualizado_em,codigo_ativacao_email=excluded.codigo_ativacao_email,codigo_ativacao_whatsapp=excluded.codigo_ativacao_whatsapp,status=excluded.status,review_fingerprint=excluded.review_fingerprint'.($migration?' WHERE excluded.atualizado_em>=retained_contacts.atualizado_em':'');
}
function validate_legacy_retention(mixed $r): array {
 if(!is_array($r)||!idok($r['id']??null))throw new RuntimeException('invalid legacy id');
 foreach(['usuario','email','telefone','data','atualizado_em','codigo_ativacao_email','codigo_ativacao_whatsapp','status'] as $k){
  if(!is_string($r[$k]??null))throw new RuntimeException('invalid legacy field');
 }
 if(!preg_match('/^[a-z0-9_.]{3,24}$/D',$r['usuario'])||email_normal($r['email'])===null||phone_normal($r['telefone'])===null||strlen($r['data'])>64||strlen($r['atualizado_em'])>64||!preg_match('/^[0-9]{6}$/D',$r['codigo_ativacao_email'])||!preg_match('/^[0-9]{6}$/D',$r['codigo_ativacao_whatsapp'])||strlen($r['status'])>100)throw new RuntimeException('invalid legacy record');
 return $r;
}
function migrate_retention(PDO $db,string $dir): void {
 $path=$GLOBALS['tookys_vault']['legacy'];$lockPath=$GLOBALS['tookys_vault']['retention_lock'];
 $done=run($db,"SELECT v FROM synk_meta WHERE k='retention_sqlite_v1'")->fetchColumn();
 if($done!==false&&!file_exists($path)&&!is_link($path))return;
 if(is_link($path)||is_link($lockPath))throw new RuntimeException('legacy symbolic link');
 $lock=@fopen($lockPath,'c');if(!$lock)throw new RuntimeException('migration lock');
 @chmod($lockPath,0600);$started=false;$in=null;
 try{
  if(!flock($lock,LOCK_EX))throw new RuntimeException('migration lock');
  // Recheck under the lock, because another PHP worker may have completed it.
  $done=run($db,"SELECT v FROM synk_meta WHERE k='retention_sqlite_v1'")->fetchColumn();
  if($done!==false){
   if(is_file($path)){
    $m=json_decode((string)$done,true,8,JSON_THROW_ON_ERROR);
    $digest=hash_file('sha256',$path);
    if(!is_string($digest)||!isset($m['sha256'])||!hash_equals((string)$m['sha256'],$digest)||!@unlink($path)){
     $GLOBALS['retention_migration_warning']='Arquivo legado ainda presente. Confira e remova somente depois de confirmar a migração.';
     // An altered or leftover source would prevent complete account deletion. Fail closed.
     throw new RuntimeException('legacy cleanup pending');
    }
   }
   return;
  }
  if(file_exists($path)&&!is_file($path))throw new RuntimeException('legacy source not regular');
  $db->exec('BEGIN IMMEDIATE');$started=true;$count=0;$skipped=0;$sha=null;
  if(is_file($path)){
   if(is_link($path))throw new RuntimeException('legacy source');
   $in=fopen($path,'rb');if(!$in)throw new RuntimeException('legacy read');
   $h=hash_init('sha256');$write=$db->prepare(retained_upsert_sql(true));
   $revoked=$db->prepare('SELECT 1 FROM deleted_identities WHERE id=?');
   // Stream one record at a time; no 16 MB file limit or count cap.
   while(($line=fgets($in,65537))!==false){
    if(strlen($line)>=65536&&!str_ends_with($line,"\n"))throw new RuntimeException('legacy line too large');
    hash_update($h,$line);if(trim($line)==='')continue;
    $r=validate_legacy_retention(json_decode($line,true,16,JSON_THROW_ON_ERROR));
    $revoked->execute([$r['id']]);$removed=$revoked->fetchColumn();$revoked->closeCursor();
    if($removed){$skipped++;continue;}
    $write->execute(retained_params($db,$r));$count++;
   }
   if(!feof($in))throw new RuntimeException('legacy read failed');
   fclose($in);$in=null;$sha=hash_final($h);
  }
  run($db,"INSERT INTO synk_meta(k,v) VALUES('retention_sqlite_v1',?)",[jsonc(['imported'=>$count,'revoked_skipped'=>$skipped,'sha256'=>$sha,'at'=>gmdate('c')])]);
  $db->exec('COMMIT');$started=false;
  // The source can disappear only after the transaction commits, and only if unchanged.
  if($sha!==null&&is_file($path)){
   $actual=hash_file('sha256',$path);
   if(!is_string($actual)||!hash_equals($sha,$actual)||!@unlink($path)){
    $GLOBALS['retention_migration_warning']='Contatos migrados, mas a origem ainda existe. Verifique e remova o arquivo legado.';
    throw new RuntimeException('legacy cleanup pending');
   }
  }
 }catch(Throwable $e){if($started)try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}throw $e;}
 finally{if(is_resource($in))fclose($in);flock($lock,LOCK_UN);fclose($lock);}
}
function retention_ready(): bool {return ($GLOBALS['retention_migration_ready']??false)===true;}
function retain_record(PDO $db,array $req,string $id,string $ip,int $now): never {
 if(!retention_ready())fail('Migração de contatos pendente. Tente novamente após a conclusão.',503);
 if(($req['consent']??null)!==true)fail('Autorização de registro necessária.',400);
 rate($db,'retention-id:'.$id,20,$now);rate($db,'retention-ip:'.$ip,60,$now);
 [$card,$pem]=cardcheck($req['card']??null);if($card['author']!==$id)fail('Identidade incorreta.',403);
 $email=email_normal($req['email']??null);$phone=phone_normal($req['phone']??null);
 if($email===null||$phone===null)fail('Informe e-mail e telefone válidos.');
 $started=false;
 try{
  $db->exec('BEGIN IMMEDIATE');$started=true;
  if(run($db,'SELECT 1 FROM deleted_identities WHERE id=?',[$id])->fetchColumn())throw new RuntimeException('revoked');
  moderation_assert($db,$id);
  if(!registration_ready($db))throw new RuntimeException('registration unavailable');
  $serverHandle=run($db,'SELECT handle FROM profiles WHERE id=?',[$id])->fetchColumn();
  if($serverHandle===false||$serverHandle!==$card['payload']['handle'])throw new RegistrationConflict('Salve o perfil atualizado antes de alterar os contatos.');
  $r=registration_store($db,$id,$serverHandle,$email,$phone,$now,false);
  $db->exec('COMMIT');$started=false;
 }catch(Throwable $e){if($started)try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}if(moderation_error($e))fail(TOOKYS_BLOCK_MESSAGE,423);if($conflict=registration_conflict($e))fail($conflict,409);fail('Não foi possível salvar o registro privado.',503);}
 reply(['ok'=>true,'saved'=>true,'recordedAt'=>$r['atualizado_em']]);
}

// Signed, irreversible deletion of the user row, sessions and private retention.
function delete_account(PDO $db,array $req,int $now,string $ip): never {
 if(!retention_ready())fail('Migração de contatos pendente. Preserve sua identidade e tente novamente.',503);
 rate($db,'delete-account:'.$ip,10,$now);
 [$card,$pem]=cardcheck($req['card']??null);$id=$card['author'];if(moderation_is_blocked($db,$id))fail(TOOKYS_BLOCK_MESSAGE,423);$nonce=$req['nonce']??null;
 if(!is_string($nonce)||!preg_match('/^[a-f0-9]{48}$/D',$nonce)||!verify_sig('TOOKYS-DELETE1|'.$id.'|'.$nonce,$req['signature']??null,$pem))fail('Prova de exclusão inválida.',403);
 $started=false;
 try{
  $db->exec('PRAGMA secure_delete=ON');
  $db->exec('BEGIN IMMEDIATE');$started=true;
  moderation_assert($db,$id);
  if(run($db,'DELETE FROM challenges WHERE nonce=? AND id=? AND expires>?',[$nonce,$id,$now])->rowCount()!==1)throw new RuntimeException('nonce');
  run($db,'INSERT OR IGNORE INTO deleted_identities(id) VALUES(?)',[$id]);
  $withdraw=federation_queue_delete($db,$card,$req);
  $recommendationFile=first_video_retire($db,$id);
  run($db,'DELETE FROM federation_imports WHERE id=?',[$id]);
  run($db,'DELETE FROM profiles WHERE id=?',[$id]);
  run($db,'DELETE FROM sessions WHERE id=?',[$id]);
  run($db,'DELETE FROM challenges WHERE id=?',[$id]);
  run($db,'DELETE FROM contact_index WHERE id=?',[$id]);
  run($db,'DELETE FROM retained_contacts WHERE id=?',[$id]);
  run($db,'DELETE FROM mailbox WHERE src=? OR dst=?',[$id,$id]);
  run($db,'DELETE FROM tookys_admin_reviews WHERE id=?',[$id]);
  $db->exec('COMMIT');$started=false;
 }catch(Throwable $e){if($started)try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}if(moderation_error($e))fail(TOOKYS_BLOCK_MESSAGE,423);fail('Não foi possível concluir a exclusão. Preserve sua identidade e tente novamente.',503);}
 try{first_video_cleanup($db,$id,$recommendationFile);}catch(Throwable $e){error_log('TOOKYS: limpeza da recomendação pendente.');}
 if($withdraw)federation_try($db,$id);
 reply(['ok'=>true,'deleted'=>true]);
}

function authorize(PDO $db,int $now): string {
 $token=$_SERVER['HTTP_X_SYNK_TOKEN']??'';if(!is_string($token)||!preg_match('/^[a-f0-9]{64}$/D',$token))fail('Sessão online não autenticada.',401);
 $id=run($db,'SELECT id FROM sessions WHERE token_hash=? AND expires>?',[hash('sha256',$token),$now])->fetchColumn();if(!$id)fail('Sessão expirada. Atualize a página.',401);
 if(moderation_is_blocked($db,$id))fail(TOOKYS_BLOCK_MESSAGE,423);
 run($db,'UPDATE sessions SET expires=? WHERE id=? AND expires<?',[$now+ONLINE_SECONDS,$id,$now+ONLINE_SECONDS-10]);run($db,'UPDATE profiles SET last_seen=? WHERE id=? AND last_seen<?',[$now,$id,$now-10]);return $id;
}
// The local admin controller reuses the existing database and card signature verifier.
// This constant is defined only inside the server-side admin controller.
if(defined('TOOKYS_ADMIN_CONTEXT')&&TOOKYS_ADMIN_CONTEXT===true)return;
try{
 $method=$_SERVER['REQUEST_METHOD']??'GET';
 if($method==='GET'){
  $db=database();reply(['ok'=>true,'version'=>'0.9','service'=>'TOOKYS PHP','directory'=>true,'encryptedMailbox'=>true,'contactSearch'=>true,'contactRetention'=>true,'contactVerification'=>true,'accountDeletion'=>true,'retentionStorage'=>'sqlite','retentionReady'=>retention_ready(),'directoryLimit'=>null,'uniqueRegistration'=>registration_ready($db),'profileModeration'=>true,'federationEnabled'=>federation_enabled($db),'instanceUrl'=>federation_source(),'canonicalDirectory'=>federation_canonical(),'firstVideoRecommendation'=>federation_canonical(),'firstVideoConversion'=>first_video_ffmpeg()!==null,'activeNodes'=>(int)run($db,'SELECT COUNT(*) FROM sessions WHERE expires>? AND id NOT IN (SELECT id FROM moderated_profiles)',[time()])->fetchColumn()]);
 }
 if($method!=='POST')fail('Método não permitido.',405);
 // Same-origin JS sets a non-simple header. Do not return CORS allow headers.
 if(($_SERVER['HTTP_X_SYNK_PROTOCOL']??'')!=='4'||!str_starts_with(strtolower($_SERVER['CONTENT_TYPE']??''),'application/json'))fail('Solicitação inválida.',415);
 if((int)($_SERVER['CONTENT_LENGTH']??0)>MAX_BODY)fail('Solicitação muito grande.',413);
 $raw=file_get_contents('php://input',false,null,0,MAX_BODY+1);if($raw===false||strlen($raw)>MAX_BODY)fail('Solicitação muito grande.',413);
 $req=json_decode($raw,true,32,JSON_THROW_ON_ERROR);if(!is_array($req)||!is_string($req['action']??null))fail('Solicitação inválida.');
 $db=database();$now=time();$action=$req['action'];$ip=$_SERVER['REMOTE_ADDR']??'unknown';
 // Opportunistic cleanup; messages are also filtered on every poll.
 run($db,'DELETE FROM mailbox WHERE expires<=?',[$now]);
 if(random_int(1,20)===1){run($db,'DELETE FROM challenges WHERE expires<=?',[$now]);run($db,'DELETE FROM sessions WHERE expires<=?',[$now]);run($db,'DELETE FROM rate WHERE expires<=?',[$now]);}
 rate($db,'ip:'.$ip,1500,$now);
 if($action==='challenge'){
  rate($db,'challenge:'.$ip,30,$now);$id=$req['id']??null;if(!idok($id))fail('Identidade inválida.');
  if(moderation_is_blocked($db,$id))fail(TOOKYS_BLOCK_MESSAGE,423);
  $nonce=bin2hex(random_bytes(24));run($db,'INSERT INTO challenges(nonce,id,expires) VALUES(?,?,?)',[$nonce,$id,$now+90]);reply(['ok'=>true,'nonce'=>$nonce]);
 }
 if($action==='delete-account')delete_account($db,$req,$now,$ip);
 if($action==='register'){
  rate($db,'register:'.$ip,30,$now);[$card,$pem]=cardcheck($req['card']??null);$id=$card['author'];$nonce=$req['nonce']??null;
  if(!is_string($nonce)||!preg_match('/^[a-f0-9]{48}$/D',$nonce)||!verify_sig('SYNK-ONLINE1|'.$id.'|'.$nonce,$req['signature']??null,$pem))fail('Prova de identidade inválida.',403);
  $token=bin2hex(random_bytes(32));$db->exec('BEGIN IMMEDIATE');
  try{
   if(run($db,'DELETE FROM challenges WHERE nonce=? AND id=? AND expires>?',[$nonce,$id,$now])->rowCount()!==1){$db->exec('ROLLBACK');fail('Desafio de identidade expirado.',403);}
   if(run($db,'SELECT 1 FROM deleted_identities WHERE id=?',[$id])->fetchColumn()){$db->exec('ROLLBACK');fail('Esta identidade foi excluída definitivamente.',410);}
   moderation_assert($db,$id);
   $old=run($db,'SELECT seq,card,handle FROM profiles WHERE id=?',[$id])->fetch()?:null;
   $explicit=($req['accountSave']??null)===true;
   // Keep the existing session token during an authenticated edit, avoiding disruption to P2P links.
   $presented=$_SERVER['HTTP_X_SYNK_TOKEN']??'';
   if($explicit&&is_string($presented)&&preg_match('/^[a-f0-9]{64}$/D',$presented)&&run($db,'SELECT 1 FROM sessions WHERE id=? AND token_hash=? AND expires>?',[$id,hash('sha256',$presented),$now])->fetchColumn())$token=$presented;
   $enroll=$explicit||!$old||((bool)run($db,'SELECT 1 FROM federation_imports WHERE id=?',[$id])->fetchColumn());
   // An imported directory profile can sign in as before. A new user must claim all three values.
   if($enroll){
    if(!registration_ready($db)){$db->exec('ROLLBACK');fail('Cadastro temporariamente indisponível. Tente novamente.',503);}
    $email=email_normal($req['email']??null);$phone=phone_normal($req['phone']??null);
    if(($req['consent']??null)!==true){$db->exec('ROLLBACK');fail('Confirme a autorização de registro dos dados.',400);}
    if($email===null){$db->exec('ROLLBACK');fail('Informe um e-mail válido, como nome@exemplo.com.',400);}
    if($phone===null){$db->exec('ROLLBACK');fail('Informe um telefone válido com 10 a 15 dígitos, incluindo o DDD e, se necessário, o código do país. Exemplo: +55 (31) 99999-9999.',400);}
    if(!is_bool($req['contactSearch']??null)){$db->exec('ROLLBACK');fail('Não foi possível validar a preferência de busca por contato. Atualize o aplicativo.',400);}
    $handle=$card['payload']['handle'];
    if($old){
     $stored=json_decode($old['card'],true);
     if($card['seq']<(int)$old['seq']||($card['seq']===(int)$old['seq']&&($stored['hash']??null)!==$card['hash'])){$db->exec('ROLLBACK');fail('Seu perfil está desatualizado. Restaure o backup mais recente.',409);}
    }
    registration_handle($db,$id,$handle);
    $r=registration_store($db,$id,$handle,$email,$phone,$now,true);
    registration_search_preference($db,$id,$req['contactSearch'],registration_keys($db,$email,$phone));
   }
   // A legacy session may refresh its existing handle, but renames must use account-save.
   if(!$old||($card['seq']>(int)$old['seq']&&($enroll||$card['payload']['handle']===$old['handle']))){
    run($db,'INSERT INTO profiles(id,handle,name,seq,card,last_seen) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET handle=excluded.handle,name=excluded.name,seq=excluded.seq,card=excluded.card,last_seen=excluded.last_seen',[$id,$card['payload']['handle'],$card['payload']['name'],$card['seq'],jsonc($card),$now]);
   }else run($db,'UPDATE profiles SET last_seen=? WHERE id=?',[$now,$id]);
   run($db,'INSERT INTO sessions(id,token_hash,expires) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET token_hash=excluded.token_hash,expires=excluded.expires',[$id,hash('sha256',$token),$now+ONLINE_SECONDS]);
   if(!$explicit)run($db,'DELETE FROM mailbox WHERE dst=?',[$id]);
   if($enroll)run($db,'DELETE FROM federation_imports WHERE id=?',[$id]);
   $linked=$enroll&&federation_queue($db,$card,$pem,$req);
   $db->exec('COMMIT');
  }catch(Throwable $e){
   $db->exec('ROLLBACK');
   if(moderation_error($e))fail(TOOKYS_BLOCK_MESSAGE,423);
   if($conflict=registration_conflict($e))fail($conflict,409);
   throw $e;
  }
  if($linked||federation_enabled($db))federation_try($db,$id);
  reply(['ok'=>true,'token'=>$token,'id'=>$id,'accountSaved'=>$enroll,'recordedAt'=>$r['atualizado_em']??null]);
 }
 if($action==='search'){
  rate($db,'search:'.$ip,120,$now);if(!is_string($req['term']??''))fail('Busca inválida.');$term=trim($req['term']??'');if(strlen($term)>120)fail('Busca muito longa.');
  $like='%'.str_replace(['\\','%','_'],['\\\\','\\%','\\_'],$term).'%';
  $rows=run($db,"SELECT card,last_seen FROM profiles WHERE id NOT IN (SELECT id FROM moderated_profiles) AND (id=? OR handle LIKE ? ESCAPE '\\' OR name LIKE ? ESCAPE '\\') ORDER BY last_seen DESC LIMIT 25",[$term,$like,$like])->fetchAll();
  $out=[];foreach($rows as $row)$out[]=['card'=>json_decode($row['card'],true),'online'=>(int)$row['last_seen']>$now-ONLINE_SECONDS];
  reply(['ok'=>true,'profiles'=>$out]);
 }
 // Public badge status: exact public IDs only. Do not reveal contact values or OTP status details.
 if($action==='public-verification'){
  rate($db,'public-verification:'.$ip,90,$now);
  if(!retention_ready())fail('Verificação temporariamente indisponível.',503);
  $ids=$req['ids']??null;
  if(!is_array($ids)||!array_is_list($ids)||count($ids)<1||count($ids)>60)fail('Lista de perfis inválida.');
  foreach($ids as $candidate)if(!idok($candidate))fail('Identidade inválida.');
  $ids=array_values(array_unique($ids));
  $result=array_fill_keys($ids,false);
  $marks=implode(',',array_fill(0,count($ids),'?'));
  $rows=run($db,"SELECT v.id FROM contact_verifications v JOIN profiles p ON p.id=v.id JOIN retained_contacts c ON c.id=v.id WHERE v.id IN ($marks) AND v.verified_at IS NOT NULL AND v.id NOT IN (SELECT id FROM moderated_profiles) AND v.id NOT IN (SELECT id FROM deleted_identities) GROUP BY v.id HAVING COUNT(DISTINCT v.channel)=2",$ids)->fetchAll(PDO::FETCH_COLUMN);
  foreach($rows as $candidate){
   $v=verification_status($db,$candidate,$now);
   $result[$candidate]=($v['email']['state']??null)==='verified'&&($v['phone']['state']??null)==='verified';
  }
  reply(['ok'=>true,'verified'=>$result]);
 }
 $id=authorize($db,$now);rate($db,'session:'.$id,450,$now);
 if(in_array($action,['verification-status','verification-request','verification-confirm'],true))verification_api($db,$req,$id,$ip,$now,$action);
 if($action==='retain-record')retain_record($db,$req,$id,$ip,$now);

 if($action==='contact'){
  rate($db,'contact-update:'.$id,20,$now);
  if(!is_bool($req['enabled']??null))fail('Preferência inválida.');
  if(!$req['enabled']){run($db,'DELETE FROM contact_index WHERE id=?',[$id]);reply(['ok'=>true]);}
  $email=email_normal($req['email']??null);$phone=phone_normal($req['phone']??null);
  if($email===null||$phone===null)fail('E-mail ou telefone inválido.');
  if(!registration_ready($db))fail('Cadastro temporariamente indisponível. Tente novamente.',503);
  $db->exec('BEGIN IMMEDIATE');
  try{
   moderation_assert($db,$id);
   $keys=registration_keys($db,$email,$phone);
   $base=run($db,'SELECT email_key,phone_key FROM registration_contacts WHERE id=?',[$id])->fetch();
   if(!$base||!hash_equals($base['email_key'],$keys['email_key'])||!hash_equals($base['phone_key'],$keys['phone_key'])){
    $db->exec('ROLLBACK');fail('Salve o cadastro antes de ativar a busca por contatos.',409);
   }
   registration_search_preference($db,$id,true,$keys);
   $db->exec('COMMIT');
  }catch(Throwable $e){$db->exec('ROLLBACK');if(moderation_error($e))fail(TOOKYS_BLOCK_MESSAGE,423);if($conflict=registration_conflict($e))fail($conflict,409);throw $e;}
  reply(['ok'=>true]);
 }
 if($action==='contact-search'){
  rate($db,'contact-search-id:'.$id,12,$now);rate($db,'contact-search-ip:'.$ip,24,$now);
  $email=email_normal($req['term']??null);$phone=phone_normal($req['term']??null);
  if($email===null&&$phone===null)fail('Digite um e-mail ou telefone completo.');
  $field=$email!==null?'email_key':'phone_key';$key=contact_key($db,$email!==null?'email':'phone',$email??$phone);
  $rows=run($db,'SELECT p.card,p.last_seen FROM contact_index c JOIN profiles p ON p.id=c.id WHERE c.'.$field.'=? AND p.id NOT IN (SELECT id FROM moderated_profiles) ORDER BY p.last_seen DESC LIMIT 25',[$key])->fetchAll();
  $out=[];foreach($rows as $row)$out[]=['card'=>json_decode($row['card'],true),'online'=>(int)$row['last_seen']>$now-ONLINE_SECONDS];
  reply(['ok'=>true,'profiles'=>$out]);
 }
 if($action==='profile'){
  [$card,$pem]=cardcheck($req['card']??null);if($card['author']!==$id)fail('Identidade incorreta.',403);
  // The atomic registration path owns username changes. Legacy clients can update other public fields.
  $q=run($db,'UPDATE profiles SET name=?,seq=?,card=?,last_seen=? WHERE id=? AND handle=? AND seq<?',[$card['payload']['name'],$card['seq'],jsonc($card),$now,$id,$card['payload']['handle'],$card['seq']]);
  if(!$q->rowCount()&&run($db,'SELECT handle FROM profiles WHERE id=?',[$id])->fetchColumn()!==$card['payload']['handle'])fail('Salve o cadastro online para alterar o nome de usuário.',409);
  reply(['ok'=>true]);
 }
 if($action==='presence'){
  $ids=$req['ids']??[];if(!is_array($ids)||!array_is_list($ids)||count($ids)>100||array_filter($ids,fn($x)=>!idok($x)))fail('Lista inválida.');
  $active=[];if($ids){$marks=implode(',',array_fill(0,count($ids),'?'));$rows=run($db,'SELECT id FROM sessions WHERE id IN ('.$marks.') AND expires>? AND id NOT IN (SELECT id FROM moderated_profiles)',[...$ids,$now])->fetchAll();foreach($rows as $row)$active[]=$row['id'];}reply(['ok'=>true,'active'=>$active]);
 }
 if($action==='send'){
  $items=$req['items']??null;if(!is_array($items)||!array_is_list($items)||count($items)<1||count($items)>24)fail('Lote inválido.');
  $valid=[];$sums=[];
  foreach($items as $item){
   if(!is_array($item)||!idok($item['to']??null)||$item['to']===$id||!uuidok($item['mid']??null)||!in_array($item['kind']??null,['handshake','packet'],true)||!is_array($item['payload']??null))fail('Mensagem inválida.');
   $to=$item['to'];$kind=$item['kind'];$payload=$item['payload'];
   if($kind==='packet'){
    // The server accepts only an encrypted envelope, never raw publications or media.
    if(array_diff(array_keys($payload),['link','iv','cipher'])||!uuidok($payload['link']??null)||!is_string($payload['iv']??null)||strlen($payload['iv'])!==16||!is_string($payload['cipher']??null)||strlen($payload['cipher'])>145000||!preg_match('/^[A-Za-z0-9+\/=]+$/D',$payload['cipher']))fail('Envelope criptografado inválido.');
   }else{
    if(array_diff(array_keys($payload),['type','link','from','to','key','ts','card','sig'])||!in_array($payload['type']??null,['hello','welcome'],true)||!uuidok($payload['link']??null)||($payload['from']??null)!==$id||($payload['to']??null)!==$to||!is_array($payload['key']??null)||!is_int($payload['ts']??null)||abs($payload['ts']-$now*1000)>240000)fail('Convite online inválido.');
    [$publicCard,$pem]=cardcheck($payload['card']??null);$key=$payload['key'];eckey($key);
    if($publicCard['author']!==$id||array_diff(array_keys($key),['kty','crv','x','y'])||!verify_sig(jsonc(['SYNK-LINK1',$payload['type'],$payload['link'],$id,$to,$key['crv'],$key['x'],$key['y'],$payload['ts']]),$payload['sig']??null,$pem))fail('Convite sem assinatura válida.',403);
    $payload['card']=$publicCard;
   }
   $encoded=jsonc($payload);$size=strlen($encoded);if($size>150000)fail('Mensagem muito grande.');
   $sums[$to]=($sums[$to]??0)+$size;$valid[]=[$item['mid'],$id,$to,$kind,$encoded,$size,$now+MAIL_TTL];
  }
  $db->exec('BEGIN IMMEDIATE');
  if(moderation_is_blocked($db,$id)){$db->exec('ROLLBACK');fail(TOOKYS_BLOCK_MESSAGE,423);}
  $total=(int)run($db,'SELECT COALESCE(SUM(sz),0) FROM mailbox')->fetchColumn();
  if($total+array_sum($sums)>MAX_GLOBAL_QUEUE){$db->exec('ROLLBACK');fail('Fila temporariamente cheia.',429);}
  foreach($sums as $to=>$size){$q=run($db,'SELECT COALESCE(SUM(sz),0) AS total,COUNT(*) AS n FROM mailbox WHERE dst=?',[$to])->fetch();if((int)$q['total']+$size>MAX_QUEUE_BYTES||(int)$q['n']+count($valid)>600){$db->exec('ROLLBACK');fail('Destinatário ocupado. Reenvio em instantes.',429);}}
  $offline=[];foreach($valid as $v){if(moderation_is_blocked($db,$v[2])||!run($db,'SELECT 1 FROM sessions WHERE id=? AND expires>?',[$v[2],$now])->fetchColumn()){$offline[$v[2]]=true;continue;}run($db,'INSERT OR IGNORE INTO mailbox(msg_id,src,dst,kind,payload,sz,expires) VALUES(?,?,?,?,?,?,?)',$v);}
  $db->exec('COMMIT');reply(['ok'=>true,'offline'=>array_keys($offline)]);
 }
 if($action==='poll'){
  $ack=$req['ack']??[];if(!is_array($ack)||!array_is_list($ack)||count($ack)>48||array_filter($ack,fn($x)=>!is_int($x)||$x<1))fail('Confirmação inválida.');
  if($ack){$marks=implode(',',array_fill(0,count($ack),'?'));run($db,'DELETE FROM mailbox WHERE dst=? AND mid IN ('.$marks.')',[$id,...$ack]);}
  $rows=run($db,'SELECT mid,src,kind,payload FROM mailbox WHERE dst=? AND expires>? AND src NOT IN (SELECT id FROM moderated_profiles) AND dst NOT IN (SELECT id FROM moderated_profiles) ORDER BY mid ASC LIMIT 24',[$id,$now])->fetchAll();$messages=[];
  foreach($rows as $row)$messages[]=['id'=>(int)$row['mid'],'from'=>$row['src'],'kind'=>$row['kind'],'payload'=>json_decode($row['payload'],true)];
  reply(['ok'=>true,'messages'=>$messages]);
 }
 if($action==='logout'){run($db,'DELETE FROM sessions WHERE id=?',[$id]);run($db,'UPDATE profiles SET last_seen=0 WHERE id=?',[$id]);run($db,'DELETE FROM mailbox WHERE dst=?',[$id]);reply(['ok'=>true]);}
 fail('Ação desconhecida.',404);
}catch(JsonException $e){fail('JSON inválido.');}
catch(Throwable $e){if(moderation_error($e))fail(TOOKYS_BLOCK_MESSAGE,423);error_log('TOOKYS API: '.$e->getMessage());fail('Erro interno da hospedagem. Verifique PHP 8.1+, PDO SQLite, OpenSSL e permissões da pasta privada.',503);}
