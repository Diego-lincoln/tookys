<?php
declare(strict_types=1);
if(!defined('TOOKYS_SAFETY_CONTEXT')){http_response_code(404);exit;}
const TK_SAFETY_MSG='Sua conta foi temporariamente suspensa para análise da equipe de segurança da TOOKYS. Dúvidas: atm@tookys.com.';
function tk_safety_schema(PDO $db): void {
 $db->exec("CREATE TABLE IF NOT EXISTS tk_birth(id TEXT PRIMARY KEY,birth TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS tk_document(id TEXT PRIMARY KEY,state TEXT NOT NULL CHECK(state IN ('requested','submitted','approved','denied')),file TEXT,mime TEXT,updated INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS tk_review_video(case_id TEXT PRIMARY KEY,id TEXT NOT NULL,handle TEXT NOT NULL,email TEXT NOT NULL,phone TEXT NOT NULL,name TEXT NOT NULL,reason TEXT NOT NULL,file TEXT NOT NULL,mime TEXT NOT NULL,hash TEXT NOT NULL,created INTEGER NOT NULL,reviewed INTEGER,decision TEXT,context TEXT NOT NULL, UNIQUE(id,hash));
 CREATE INDEX IF NOT EXISTS tk_review_by_id ON tk_review_video(id,created DESC);
 CREATE TABLE IF NOT EXISTS tk_scan_pass(id TEXT NOT NULL,hash TEXT NOT NULL,context TEXT NOT NULL,created INTEGER NOT NULL,PRIMARY KEY(id,hash,context));
 CREATE TABLE IF NOT EXISTS tk_safety_nonce(nonce TEXT PRIMARY KEY,id TEXT NOT NULL,action TEXT NOT NULL,expires INTEGER NOT NULL);
 CREATE TRIGGER IF NOT EXISTS tk_birth_delete AFTER DELETE ON profiles BEGIN DELETE FROM tk_birth WHERE id=OLD.id; DELETE FROM tk_scan_pass WHERE id=OLD.id; DELETE FROM tk_safety_nonce WHERE id=OLD.id; END;");
}
function tk_birth_valid(mixed $s): bool {
 if(!is_string($s)||!preg_match('/^\d{4}-\d{2}-\d{2}$/D',$s))return false;
 $d=DateTimeImmutable::createFromFormat('!Y-m-d',$s);
 $today=new DateTimeImmutable('today',new DateTimeZone('America/Sao_Paulo'));
 return $d!==false&&$d->format('Y-m-d')===$s&&$s<=$today->format('Y-m-d')&&$s>=$today->modify('-125 years')->format('Y-m-d');
}
function tk_age(string $s): ?int {if(!tk_birth_valid($s))return null;return (new DateTimeImmutable($s,new DateTimeZone('America/Sao_Paulo')))->diff(new DateTimeImmutable('today',new DateTimeZone('America/Sao_Paulo')))->y;}
function tk_safety_dir(): string {
 $base=$GLOBALS['synk_private_data_dir'];$dir=$base.'/police';
 if(is_link($dir)||(!is_dir($dir)&&!@mkdir($dir,0700)&&!is_dir($dir))||realpath($dir)!==$dir)throw new RuntimeException('Quarentena privada indisponível.');
 @chmod($dir,0700);return $dir;
}
function tk_safety_path(string $name): string {
 if(!preg_match('/^[a-f0-9]{48}\.(video|doc)$/D',$name))throw new RuntimeException('Arquivo inválido.');
 $p=tk_safety_dir().'/'.$name;if(is_link($p)||!is_file($p))throw new RuntimeException('Arquivo indisponível.');return $p;
}
function tk_safety_upload(string $field,int $max): array {
 $f=$_FILES[$field]??null;
 if(!is_array($f)||($f['error']??null)!==UPLOAD_ERR_OK||!is_string($f['tmp_name']??null)||!is_uploaded_file($f['tmp_name']))fail('Upload incompleto. Confira o limite de envio da hospedagem.',413);
 $size=filesize($f['tmp_name']);if(!$size||$size>$max)fail('Tamanho de arquivo inválido.',413);
 return $f;
}
function tk_safety_name(mixed $s): string {
 if(!is_string($s)||strlen($s)>4000||!preg_match('//u',$s))fail('Nome ou texto inválido.');
 return trim(preg_replace('/[\x00-\x1f\x7f]/u',' ',$s)??'');
}
function tk_safety_reasons(array $texts): array {
 $patterns=[
 'Possível conteúdo sexual explícito'=>'~(?<![\pL\pN])(?:sexo[ _-]+expl[ií]cito|explicit[ _-]+sex|sexo|sex|pornografia|pornography|porn[oô]|porn|xxx|sex[ _-]+tape|sexual[ _-]+intercourse)(?![\pL\pN])~iu',
 'Possível exploração sexual de menores'=>'~(?<![\pL\pN])(?:pedofilia|paedophilia|pedophilia|child[ _-]+pornography|child[ _-]+sexual[ _-]+abuse|abuso[ _-]+sexual[ _-]+infantil)(?![\pL\pN])~iu',
 'Possível referência a drogas'=>'~(?<![\pL\pN])(?:droga|drogas|drug[ _-]+use|drugs|coca[ií]na|cocaine|crack|hero[ií]na|heroin|metanfetamina|methamphetamine|maconha|marijuana|fentanil|fentanyl)(?![\pL\pN])~iu',
 'Possível referência a suicídio ou automutilação'=>'~(?<![\pL\pN])(?:suic[ií]dio|suicide|suicidal|automutila[cç][aã]o|self[ _-]?harm|self[ _-]?injury)(?![\pL\pN])~iu',
 'Possível referência a violência ou terrorismo'=>'~(?<![\pL\pN])(?:viol[eê]ncia|violence|violent[ _-]+attack|assassinato|murder|homic[ií]dio|homicide|terrorismo|terrorism|tortura|torture|massacre|beheading)(?![\pL\pN])~iu'];
 $out=[];foreach($patterns as $reason=>$pattern){foreach($texts as $str){if(is_string($str)&&preg_match($pattern,$str)===1){$out[]=$reason;break;}}}return $out;
}
function tk_scan_context(string $title,string $caption): string {return hash('sha256',jsonc([$title,$caption]));}
function tk_safety_scan(PDO $db,string $id,string $path,string $name,string $title,string $caption,string $mime,string $hash,array $evidence): void {
 if(!first_video_validate_file($path,$mime))fail('Formato de vídeo inválido.',415);
 if(!hash_equals($hash,hash_file('sha256',$path)))fail('Hash do vídeo inválido.',400);
 // The browser reports textual indicators; this is a suspicion, not verified content.
 $reasons=tk_safety_reasons(array_merge([$name,$title,$caption],$evidence));
 if(!$reasons)fail('Nenhum indício de segurança informado.',400);
 $prior=run($db,'SELECT decision,context FROM tk_review_video WHERE id=? AND hash=?',[$id,$hash])->fetch();
 if($prior&&($prior['decision']!=='approved'||!hash_equals($prior['context'],tk_scan_context($title,$caption))))fail('Este vídeo já possui uma ocorrência de segurança. Contate atm@tookys.com.',409);

 $case=bin2hex(random_bytes(24));$filename=$case.'.video';$dest=tk_safety_dir().'/'.$filename;$stored=false;
 $db->exec('BEGIN IMMEDIATE');
 try{
  moderation_assert($db,$id);
  $p=run($db,'SELECT p.handle,c.email,c.telefone FROM profiles p LEFT JOIN retained_contacts c ON c.id=p.id WHERE p.id=?',[$id])->fetch();
  if(!$p)throw new RuntimeException('Perfil indisponível.');
  $old=run($db,'SELECT case_id,reviewed,decision,context FROM tk_review_video WHERE id=? AND hash=?',[$id,$hash])->fetch();
  if($old){
   if($old['decision']==='approved'&&hash_equals($old['context'],tk_scan_context($title,$caption))){
    run($db,'INSERT OR REPLACE INTO tk_scan_pass(id,hash,context,created) VALUES(?,?,?,?)',[$id,$hash,$old['context'],time()]);$db->exec('COMMIT');return;
   }
   $db->exec('COMMIT');fail('Este vídeo já possui uma ocorrência de segurança. Contate atm@tookys.com.',409);
  }
  // A previously reviewed file is not automatically approved for republication.
  if(!move_uploaded_file($path,$dest))throw new RuntimeException('Não foi possível reter o vídeo.');
  $stored=true;chmod($dest,0600);
  run($db,'INSERT INTO tk_review_video(case_id,id,handle,email,phone,name,reason,file,mime,hash,created,context) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',[$case,$id,$p['handle'],$p['email']??'',$p['telefone']??'',$name,implode('; ',$reasons),$filename,$mime,$hash,time(),tk_scan_context($title,$caption)]);
  run($db,'INSERT OR IGNORE INTO moderated_profiles(id,handle,blocked_at) VALUES(?,?,?)',[$id,$p['handle'],time()]);
  run($db,'DELETE FROM sessions WHERE id=?',[$id]);run($db,'DELETE FROM challenges WHERE id=?',[$id]);run($db,'DELETE FROM mailbox WHERE src=? OR dst=?',[$id,$id]);run($db,'UPDATE profiles SET last_seen=0 WHERE id=?',[$id]);
  $db->exec('COMMIT');
 }catch(Throwable $e){$db->exec('ROLLBACK');if($stored)@unlink($dest);throw $e;}
 fail(TK_SAFETY_MSG,423);
}
function tk_document_key(): string {
 $p=tk_safety_dir().'/.document-key';if(is_link($p))throw new RuntimeException('Chave inválida.');
 $f=fopen($p,'c+b');if(!$f)throw new RuntimeException('Chave indisponível.');
 try{chmod($p,0600);if(!flock($f,LOCK_EX))throw new RuntimeException('Chave indisponível.');$k=stream_get_contents($f);if($k===''){$k=random_bytes(32);rewind($f);if(fwrite($f,$k)!==32||!fflush($f))throw new RuntimeException('Chave indisponível.');}if(strlen($k)!==32)throw new RuntimeException('Chave inválida.');return $k;}finally{fclose($f);}
}
function tk_document_encrypt(string $data,string $id): string {
 $iv=random_bytes(12);$tag='';$cipher=openssl_encrypt($data,'aes-256-gcm',tk_document_key(),OPENSSL_RAW_DATA,$iv,$tag,$id);if($cipher===false)throw new RuntimeException('Falha de criptografia.');return $iv.$tag.$cipher;
}
function tk_document_decrypt(string $file,string $id): string {
 $data=file_get_contents(tk_safety_path($file));if($data===false||strlen($data)<28)throw new RuntimeException('Documento inválido.');
 $plain=openssl_decrypt(substr($data,28),'aes-256-gcm',tk_document_key(),OPENSSL_RAW_DATA,substr($data,0,12),substr($data,12,16),$id);if($plain===false)throw new RuntimeException('Documento inválido.');return $plain;
}
