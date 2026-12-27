<?php
declare(strict_types=1);
if(!defined('TOOKYS_FEDERATION_CONTEXT')){http_response_code(404);exit;}
const TOOKYS_DIRECTORY='https://tookys.com/';
function federation_source(): string {
 $configured=getenv('TOOKYS_INSTANCE_URL');
 if(is_string($configured)&&$configured!=='')return federation_valid_source($configured)?$configured:'';
 $host=strtolower((string)($_SERVER['SERVER_NAME']??''));
 $tls=in_array((string)($_SERVER['HTTPS']??''),['on','1'],true)||(string)($_SERVER['SERVER_PORT']??'')==='443';
 $path=rtrim(dirname((string)($_SERVER['SCRIPT_NAME']??'/synk-api.php')),'/').'/';
 $url=($tls?'https://':'http://').$host.$path;
 return federation_valid_source($url)?$url:'';
}
function federation_valid_source(mixed $url): bool {
 if(!is_string($url)||strlen($url)>500||!str_ends_with($url,'/')||preg_match('/[\x00-\x20\x7f|\\\\]/',$url))return false;
 $p=parse_url($url);
 return is_array($p)&&($p['scheme']??'')==='https'&&isset($p['host'])&&preg_match('/^[a-z0-9.-]+$/D',$p['host'])===1&&str_contains($p['host'],'.')&&!isset($p['user'])&&!isset($p['pass'])&&!isset($p['query'])&&!isset($p['fragment'])&&(!isset($p['port'])||$p['port']===443)&&preg_match('~^/(?:[A-Za-z0-9_.-]+/)*$~D',$p['path']??'/')===1&&!preg_match('~/(?:\.|\.\.)/~',$p['path']??'/');
}
function federation_canonical(): bool {return federation_source()===TOOKYS_DIRECTORY;}
function federation_schema(PDO $db): void {
 $db->exec("CREATE TABLE IF NOT EXISTS federation_outbox(id TEXT PRIMARY KEY,body TEXT NOT NULL,kind TEXT NOT NULL,attempts INTEGER NOT NULL DEFAULT 0,next_attempt INTEGER NOT NULL DEFAULT 0,error TEXT NOT NULL DEFAULT '');
 CREATE TABLE IF NOT EXISTS federation_sent(id TEXT PRIMARY KEY,sent_at INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS federation_submitted(id TEXT PRIMARY KEY);
 CREATE TABLE IF NOT EXISTS federation_imports(id TEXT PRIMARY KEY,source TEXT NOT NULL,received INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS federation_revoked(id TEXT PRIMARY KEY,revoked INTEGER NOT NULL);");
}
function federation_enabled(PDO $db): bool {
 return !federation_canonical()&&federation_source()!==''&&run($db,"SELECT v FROM synk_meta WHERE k='federation_enabled'")->fetchColumn()==='1';
}
function federation_setting(PDO $db,bool $enabled): void {
 if(federation_canonical()||federation_source()==='')throw new RuntimeException('Configure a URL HTTPS da instalação.');
 $db->exec('BEGIN IMMEDIATE');
 try{
  run($db,"INSERT INTO synk_meta(k,v) VALUES('federation_enabled',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v",[$enabled?'1':'0']);
  if(!$enabled)run($db,"DELETE FROM federation_outbox WHERE kind='publish'");
  $db->exec('COMMIT');
 }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
}
function federation_proof(array $card,string $source): string {return 'TOOKYS-FEDERATION1|'.$card['author'].'|'.$card['hash'].'|'.$source;}
function federation_queue(PDO $db,array $card,string $pem,array $req): bool {
 if(!federation_enabled($db)||!isset($req['federationProof']))return false;
 $source=federation_source();$proof=$req['federationProof'];
 if(!verify_sig(federation_proof($card,$source),$proof,$pem))return false;
 $body=jsonc(['kind'=>'publish','source'=>$source,'card'=>$card,'proof'=>$proof]);
 run($db,"INSERT INTO federation_outbox(id,body,kind) VALUES(?,?,'publish') ON CONFLICT(id) DO UPDATE SET body=excluded.body,kind=excluded.kind,attempts=0,next_attempt=0,error=''",[$card['author'],$body]);
 return true;
}
function federation_queue_delete(PDO $db,array $card,array $req): bool {
 if(federation_canonical())return false;
 $id=$card['author'];
 $known=run($db,'SELECT 1 FROM federation_sent WHERE id=? UNION SELECT 1 FROM federation_outbox WHERE id=? UNION SELECT 1 FROM federation_submitted WHERE id=?',[$id,$id,$id])->fetchColumn();
 if(!$known)return false;
 // The user's signed irreversible deletion is proof of consent to remove the federation copy.
 $body=jsonc(['kind'=>'withdraw','id'=>$id,'publicKey'=>$card['publicKey'],'nonce'=>$req['nonce'],'signature'=>$req['signature']]);
 run($db,"INSERT INTO federation_outbox(id,body,kind) VALUES(?,?,'withdraw') ON CONFLICT(id) DO UPDATE SET body=excluded.body,kind=excluded.kind,attempts=0,next_attempt=0,error=''",[$id,$body]);
 return true;
}
function federation_send(PDO $db,string $id,bool $force=false): bool {
 $r=run($db,'SELECT * FROM federation_outbox WHERE id=?',[$id])->fetch();
 if(!$r||(!$force&&(int)$r['next_attempt']>time()))return false;
 if($r['kind']==='publish'&&(!federation_enabled($db)||moderation_is_blocked($db,$id)))return false;
 $error='Conexão com tookys.com indisponível.';$success=false;
 if(function_exists('curl_init')){
  if($r['kind']==='publish')run($db,'INSERT OR IGNORE INTO federation_submitted(id) VALUES(?)',[$id]);
  $ch=curl_init(TOOKYS_DIRECTORY.'federation-inbox.php');
  curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_POSTFIELDS=>$r['body'],CURLOPT_HTTPHEADER=>['Content-Type: application/json','Accept: application/json'],CURLOPT_RETURNTRANSFER=>true,CURLOPT_FOLLOWLOCATION=>false,CURLOPT_CONNECTTIMEOUT=>2,CURLOPT_TIMEOUT=>4,CURLOPT_SSL_VERIFYPEER=>true,CURLOPT_SSL_VERIFYHOST=>2,CURLOPT_PROTOCOLS=>CURLPROTO_HTTPS]);
  $response=curl_exec($ch);$status=(int)curl_getinfo($ch,CURLINFO_HTTP_CODE);curl_close($ch);
  $j=is_string($response)?json_decode($response,true):null;
  $success=$status===200&&is_array($j)&&($j['ok']??false)===true&&($j['id']??'')===$id;
  if($status===409)$error='Nome ou identidade em conflito no diretório central.';
  elseif($status===423)$error='Identidade bloqueada no diretório central.';
  elseif($status>0)$error='Diretório central: HTTP '.$status.'.';
 }else $error='Extensão PHP cURL indisponível.';
 if($success){
  $db->exec('BEGIN IMMEDIATE');
  try{
   if($r['kind']==='withdraw'){run($db,'DELETE FROM federation_sent WHERE id=?',[$id]);run($db,'DELETE FROM federation_submitted WHERE id=?',[$id]);}
   else run($db,'INSERT INTO federation_sent(id,sent_at) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET sent_at=excluded.sent_at',[$id,time()]);
   run($db,'DELETE FROM federation_outbox WHERE id=? AND body=?',[$id,$r['body']]);
   $db->exec('COMMIT');
  }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
  return true;
 }
 run($db,'UPDATE federation_outbox SET attempts=attempts+1,next_attempt=?,error=? WHERE id=? AND body=?',[time()+min(3600,30*(2**min(7,(int)$r['attempts']))),$error,$id,$r['body']]);
 return false;
}
function federation_try(PDO $db,string $id): void {try{federation_send($db,$id);}catch(Throwable $e){error_log('TOOKYS: envio de federação pendente.');}}
