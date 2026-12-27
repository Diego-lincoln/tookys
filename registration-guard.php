<?php
declare(strict_types=1);
if(!defined('TOOKYS_REGISTRATION_CONTEXT')){http_response_code(404);exit;}
class RegistrationConflict extends RuntimeException {}
function registration_schema(PDO $db): void {
 // Run only after all legacy retention is migrated. Keep old collisions for review.
 if(!retention_ready())return;
 if(run($db,"SELECT v FROM synk_meta WHERE k='registration_keys_v1'")->fetchColumn()!==false)return;
 $db->exec('BEGIN IMMEDIATE');
 try {
  if(run($db,"SELECT v FROM synk_meta WHERE k='registration_keys_v1'")->fetchColumn()!==false){$db->exec('COMMIT');return;}
  $db->exec("CREATE TABLE IF NOT EXISTS registration_contacts(id TEXT PRIMARY KEY,email_key TEXT NOT NULL,phone_key TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS registration_email ON registration_contacts(email_key,id);
 CREATE INDEX IF NOT EXISTS registration_phone ON registration_contacts(phone_key,id);
 CREATE INDEX IF NOT EXISTS registration_handle_ci ON profiles(handle COLLATE NOCASE,id);
 CREATE INDEX IF NOT EXISTS registration_orphan_handle ON retained_contacts(usuario COLLATE NOCASE,id);");
  // Backfill canonical HMACs; no new raw copies of phone/email. Duplicate legacy owners are retained.
  $q=run($db,'SELECT id,email,telefone FROM retained_contacts');
  $write=$db->prepare('INSERT INTO registration_contacts(id,email_key,phone_key) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET email_key=excluded.email_key,phone_key=excluded.phone_key');
  while($row=$q->fetch()){
   $email=email_normal($row['email']);$phone=phone_normal($row['telefone']);
   if($email===null||$phone===null)throw new RuntimeException('invalid existing retained contact');
   $write->execute([$row['id'],contact_key($db,'email',$email),contact_key($db,'phone',$phone)]);
  }
  $q->closeCursor();
  $db->exec('INSERT OR IGNORE INTO registration_contacts(id,email_key,phone_key) SELECT id,email_key,phone_key FROM contact_index');
  // SQLite serializes writers; these guards also protect direct SQL and the admin importer.
  // Unchanged historical duplicates can be read/refreshed. New or changed values may never collide.
  $db->exec("CREATE TRIGGER IF NOT EXISTS registration_profile_insert BEFORE INSERT ON profiles WHEN
   (NOT EXISTS(SELECT 1 FROM profiles WHERE id=NEW.id AND handle=NEW.handle COLLATE NOCASE))
   AND (EXISTS(SELECT 1 FROM profiles WHERE handle=NEW.handle COLLATE NOCASE AND id<>NEW.id)
   OR EXISTS(SELECT 1 FROM retained_contacts r WHERE r.usuario=NEW.handle COLLATE NOCASE AND r.id<>NEW.id AND NOT EXISTS(SELECT 1 FROM profiles p WHERE p.id=r.id)))
   BEGIN SELECT RAISE(ABORT,'TOOKYS_DUPLICATE_HANDLE'); END;
 CREATE TRIGGER IF NOT EXISTS registration_profile_update BEFORE UPDATE OF handle ON profiles WHEN
   OLD.handle<>NEW.handle COLLATE NOCASE AND (EXISTS(SELECT 1 FROM profiles WHERE handle=NEW.handle COLLATE NOCASE AND id<>NEW.id)
   OR EXISTS(SELECT 1 FROM retained_contacts r WHERE r.usuario=NEW.handle COLLATE NOCASE AND r.id<>NEW.id AND NOT EXISTS(SELECT 1 FROM profiles p WHERE p.id=r.id)))
   BEGIN SELECT RAISE(ABORT,'TOOKYS_DUPLICATE_HANDLE'); END;
 CREATE TRIGGER IF NOT EXISTS registration_delete_retention AFTER DELETE ON retained_contacts BEGIN DELETE FROM registration_contacts WHERE id=OLD.id; END;
 CREATE TRIGGER IF NOT EXISTS registration_delete_identity AFTER INSERT ON deleted_identities BEGIN DELETE FROM registration_contacts WHERE id=NEW.id; END;");
  foreach(['registration_contacts','contact_index'] as $table){
   foreach(['email','phone'] as $kind){
    $field=$kind.'_key';$tag='TOOKYS_DUPLICATE_'.strtoupper($kind);
    $conflict="(EXISTS(SELECT 1 FROM registration_contacts WHERE $field=NEW.$field AND id<>NEW.id) OR EXISTS(SELECT 1 FROM contact_index WHERE $field=NEW.$field AND id<>NEW.id))";
    $db->exec("CREATE TRIGGER IF NOT EXISTS reg_{$table}_{$kind}_insert BEFORE INSERT ON $table WHEN NOT EXISTS(SELECT 1 FROM $table WHERE id=NEW.id AND $field=NEW.$field) AND $conflict BEGIN SELECT RAISE(ABORT,'$tag'); END;
 CREATE TRIGGER IF NOT EXISTS reg_{$table}_{$kind}_update BEFORE UPDATE OF $field ON $table WHEN OLD.$field<>NEW.$field AND $conflict BEGIN SELECT RAISE(ABORT,'$tag'); END;");
   }
  }
  run($db,"INSERT INTO synk_meta(k,v) VALUES('registration_keys_v1','1')");
  $db->exec('COMMIT');
 }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
}
function registration_ready(PDO $db): bool {
 return retention_ready()&&run($db,"SELECT v FROM synk_meta WHERE k='registration_keys_v1'")->fetchColumn()!==false;
}
function registration_error(string $field): string {
 return ['handle'=>'Este nome de usuário já está cadastrado.','email'=>'Este e-mail já está cadastrado.','phone'=>'Este telefone já está cadastrado.'][$field];
}
function registration_conflict(Throwable $e): ?string {
 if($e instanceof RegistrationConflict)return $e->getMessage();
 foreach(['handle','email','phone'] as $f)if(str_contains($e->getMessage(),'TOOKYS_DUPLICATE_'.strtoupper($f)))return registration_error($f);
 return null;
}
function registration_handle(PDO $db,string $id,string $handle): void {
 $r=run($db,'SELECT id FROM profiles WHERE handle=? COLLATE NOCASE AND id<>? UNION ALL SELECT r.id FROM retained_contacts r WHERE r.usuario=? COLLATE NOCASE AND r.id<>? AND NOT EXISTS(SELECT 1 FROM profiles p WHERE p.id=r.id) LIMIT 1',[$handle,$id,$handle,$id])->fetchColumn();
 if($r!==false)throw new RegistrationConflict(registration_error('handle'));
}
function registration_keys(PDO $db,string $email,string $phone): array {
 return ['email_key'=>contact_key($db,'email',$email),'phone_key'=>contact_key($db,'phone',$phone)];
}
function registration_check(PDO $db,string $id,array $keys,?array $old=null): void {
 foreach(['email','phone'] as $kind){
  $f=$kind.'_key';$value=$keys[$f];
  if($old&&isset($old[$f])&&hash_equals($old[$f],$value))continue;
  if(run($db,"SELECT id FROM registration_contacts WHERE $f=? AND id<>? UNION ALL SELECT id FROM contact_index WHERE $f=? AND id<>? LIMIT 1",[$value,$id,$value,$id])->fetchColumn()!==false)throw new RegistrationConflict(registration_error($kind));
 }
}
// Must be called inside a write transaction. A single account owns all contact changes.
// Verified codes and manual reviews are invalidated by the existing retained-contact triggers/fingerprint.
function registration_store(PDO $db,string $id,string $handle,string $email,string $phone,int $now,bool $strict): array {
 $keys=registration_keys($db,$email,$phone);
 $previousKeys=run($db,'SELECT email_key,phone_key FROM registration_contacts WHERE id=?',[$id])->fetch()?:null;
 registration_check($db,$id,$keys,$strict?null:$previousKeys);
 run($db,'INSERT INTO registration_contacts(id,email_key,phone_key) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET email_key=excluded.email_key,phone_key=excluded.phone_key',[$id,$keys['email_key'],$keys['phone_key']]);
 $old=run($db,'SELECT * FROM retained_contacts WHERE id=?',[$id])->fetch()?:null;
 $phone='+'.$phone;
 if($old&&$old['usuario']===$handle&&$old['email']===$email&&$old['telefone']===$phone)return $old;
 $r=['id'=>$id,'usuario'=>$handle,'email'=>$email,'telefone'=>$phone,'data'=>$old['data']??gmdate('c',$now),'atualizado_em'=>gmdate('c',$now),'codigo_ativacao_email'=>$old&&$old['email']===$email?$old['codigo_ativacao_email']:retention_code(),'codigo_ativacao_whatsapp'=>$old&&$old['telefone']===$phone?$old['codigo_ativacao_whatsapp']:retention_code(),'status'=>'pendente_sem_verificacao'];
 run($db,retained_upsert_sql(),retained_params($db,$r));
 // Never leave an outdated opt-in search index after a contact changes.
 if(!$old||$old['email']!==$email||$old['telefone']!==$phone)run($db,'DELETE FROM contact_index WHERE id=?',[$id]);
 return $r;
}
function registration_search_preference(PDO $db,string $id,bool $enabled,array $keys=[]): void {
 if(!$enabled){run($db,'DELETE FROM contact_index WHERE id=?',[$id]);return;}
 run($db,'INSERT INTO contact_index(id,email_key,phone_key) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET email_key=excluded.email_key,phone_key=excluded.phone_key',[$id,$keys['email_key'],$keys['phone_key']]);
}
function registration_conflict_counts(PDO $db): array {
 if(!registration_ready($db))return [];
 $out=[];
 $out['handle']=(int)run($db,'SELECT COUNT(*) FROM (SELECT k FROM (SELECT id,lower(handle) AS k FROM profiles UNION SELECT r.id,lower(r.usuario) FROM retained_contacts r WHERE NOT EXISTS(SELECT 1 FROM profiles p WHERE p.id=r.id)) GROUP BY k HAVING COUNT(*)>1)')->fetchColumn();
 foreach(['email','phone'] as $kind){$f=$kind.'_key';$out[$kind]=(int)run($db,"SELECT COUNT(*) FROM (SELECT k FROM (SELECT id,$f AS k FROM registration_contacts UNION SELECT id,$f AS k FROM contact_index) GROUP BY k HAVING COUNT(*)>1)")->fetchColumn();}
 return $out;
}
