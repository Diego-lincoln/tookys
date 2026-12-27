<?php
declare(strict_types=1);
if(!defined('TOOKYS_VAULT_CONTEXT')){http_response_code(404);exit;}
function tk_private_write(string $path,string $data): void {
 $temp=dirname($path).'/.'.bin2hex(random_bytes(24));
 $f=fopen($temp,'xb');if(!$f)throw new RuntimeException('private write');
 try{chmod($temp,0600);if(fwrite($f,$data)!==strlen($data)||!fflush($f))throw new RuntimeException('private write');if(function_exists('fsync'))fsync($f);}finally{fclose($f);}
 if(!rename($temp,$path)){@unlink($temp);throw new RuntimeException('private rename');}
}
function tk_vault(string $dir): array {
 // This index contains only randomized filenames and stays outside the web root.
 $index=$dir.'/.tk-vault-index.json';$lockPath=$dir.'/.tk-vault-index.lock';
 if(is_link($index)||is_link($lockPath)||is_link($dir))throw new RuntimeException('unsafe vault');
 @chmod($dir,0700);$lock=fopen($lockPath,'c');if(!$lock)throw new RuntimeException('vault lock');
 chmod($lockPath,0600);
 try{
  if(!flock($lock,LOCK_EX))throw new RuntimeException('vault lock');
  $keys=['database','legacy','retention_lock','admin_hash','setup','sessions'];
  $old=$dir.'/synk.sqlite';$former=$dir.'/_reter.txt';
  if(is_file($index)){
   $v=json_decode(file_get_contents($index),true,8,JSON_THROW_ON_ERROR);
   foreach($keys as $k){if(!is_string($v[$k]??null)||!preg_match('/^\.[a-f0-9]{48}$/D',$v[$k]))throw new RuntimeException('invalid vault index');}
   if(count(array_unique(array_intersect_key($v,array_flip($keys))))!==count($keys))throw new RuntimeException('duplicate vault path');
  }else{
   foreach($keys as $k)$v[$k]='.'.bin2hex(random_bytes(24));
   $v['initialized']=false;
   tk_private_write($index,json_encode($v,JSON_THROW_ON_ERROR));
  }
  $p=[];foreach($keys as $k){$p[$k]=$dir.'/'.$v[$k];if(is_link($p[$k]))throw new RuntimeException('unsafe vault file');}
  if(is_link($old)||is_link($former))throw new RuntimeException('unsafe legacy');
  if(is_file($old)){
   if(file_exists($p['database']))throw new RuntimeException('two databases; stop and review');
   // Deployment MUST be in maintenance mode with old PHP requests drained.
   $legacy=new PDO('sqlite:'.$old,null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>10]);
   $check=$legacy->query('PRAGMA wal_checkpoint(TRUNCATE)')->fetch(PDO::FETCH_NUM);
   if((int)$check[0]!==0)throw new RuntimeException('database busy');
   if(strtolower((string)$legacy->query('PRAGMA journal_mode=DELETE')->fetchColumn())!=='delete')throw new RuntimeException('database busy');
   $legacy=null;
   if(file_exists($old.'-wal')||file_exists($old.'-shm')||file_exists($old.'-journal'))throw new RuntimeException('database sidecars remain');
   if(!rename($old,$p['database']))throw new RuntimeException('database migration');
  }
  if(!is_file($p['database'])){
   if(!empty($v['initialized']))throw new RuntimeException('private database missing; restore backup');
   $f=fopen($p['database'],'xb');if(!$f)throw new RuntimeException('private database create');fclose($f);
  }
  chmod($p['database'],0600);
  $formerLock=$dir.'/_reter.lock';
  if(is_link($formerLock))throw new RuntimeException('unsafe legacy lock');
  if(is_file($formerLock)&&!file_exists($p['retention_lock'])){if(!rename($formerLock,$p['retention_lock']))throw new RuntimeException('legacy lock migration');chmod($p['retention_lock'],0600);}
  if(is_file($former)){
   if(file_exists($p['legacy'])||!rename($former,$p['legacy']))throw new RuntimeException('legacy migration collision');
   chmod($p['legacy'],0600);
  }
  if(!is_dir($p['sessions'])&&!mkdir($p['sessions'],0700))throw new RuntimeException('session directory');
  chmod($p['sessions'],0700);
  if(empty($v['initialized'])){$v['initialized']=true;tk_private_write($index,json_encode($v,JSON_THROW_ON_ERROR));}
  $p['lock']=$lockPath;return $p;
 }finally{flock($lock,LOCK_UN);fclose($lock);}
}
function tk_admin_hash(array $vault): string {
 $path=$vault['admin_hash'];if(!is_file($path))return '';
 $hash=trim(file_get_contents($path));if(empty(password_get_info($hash)['algo']))throw new RuntimeException('invalid admin credential');
 return $hash;
}
function tk_admin_bootstrap(array $vault,?string $token=null,?string $password=null): bool {
 $lock=fopen($vault['lock'],'c');if(!$lock)throw new RuntimeException('vault lock');
 try{
  if(!flock($lock,LOCK_EX))throw new RuntimeException('vault lock');
  if(tk_admin_hash($vault)!=='')return false;
  if(!is_file($vault['setup']))tk_private_write($vault['setup'],bin2hex(random_bytes(32))."\n");
  if($token===null||$password===null)return false;
  if(strlen($password)<12||strlen($password)>72||strlen($token)!==64||!hash_equals(trim(file_get_contents($vault['setup'])),$token))return false;
  tk_private_write($vault['admin_hash'],password_hash($password,PASSWORD_DEFAULT)."\n");
  @unlink($vault['setup']);return true;
 }finally{flock($lock,LOCK_UN);fclose($lock);}
}
