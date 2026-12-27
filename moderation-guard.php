<?php
declare(strict_types=1);
if(!defined('TOOKYS_MODERATION_CONTEXT')){http_response_code(404);exit;}
const TOOKYS_BLOCK_MESSAGE='Seu cadastro está bloqueado. Envie um e-mail para atm@tookys.com.';
class ModerationBlocked extends RuntimeException {}
function moderation_schema(PDO $db): void {
 if(run($db,"SELECT v FROM synk_meta WHERE k='moderation_schema_v1'")->fetchColumn()!==false)return;
 $db->exec("CREATE TABLE IF NOT EXISTS moderated_profiles(id TEXT PRIMARY KEY,handle TEXT NOT NULL,blocked_at INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS moderated_handle ON moderated_profiles(handle COLLATE NOCASE);
 CREATE TRIGGER IF NOT EXISTS mod_profile_insert BEFORE INSERT ON profiles WHEN EXISTS(SELECT 1 FROM moderated_profiles WHERE id=NEW.id) BEGIN SELECT RAISE(ABORT,'TOOKYS_PROFILE_BLOCKED'); END;
 CREATE TRIGGER IF NOT EXISTS mod_profile_update BEFORE UPDATE OF handle,name,seq,card ON profiles WHEN EXISTS(SELECT 1 FROM moderated_profiles WHERE id=OLD.id) BEGIN SELECT RAISE(ABORT,'TOOKYS_PROFILE_BLOCKED'); END;
 CREATE TRIGGER IF NOT EXISTS mod_deleted_insert BEFORE INSERT ON deleted_identities WHEN EXISTS(SELECT 1 FROM moderated_profiles WHERE id=NEW.id) BEGIN SELECT RAISE(ABORT,'TOOKYS_PROFILE_BLOCKED'); END;
 CREATE TRIGGER IF NOT EXISTS mod_mailbox_insert BEFORE INSERT ON mailbox WHEN EXISTS(SELECT 1 FROM moderated_profiles WHERE id=NEW.src OR id=NEW.dst) BEGIN SELECT RAISE(ABORT,'TOOKYS_PROFILE_BLOCKED'); END;");
 // Keep existing contact/verification records and reservations frozen even for concurrent requests.
 foreach(['retained_contacts','contact_index','contact_verifications','registration_contacts','sessions','tookys_admin_reviews'] as $table){
  if(!run($db,"SELECT 1 FROM sqlite_master WHERE type='table' AND name=?",[$table])->fetchColumn())continue;
  foreach(['INSERT'=>'NEW','UPDATE'=>'OLD'] as $op=>$ref)
   $db->exec("CREATE TRIGGER IF NOT EXISTS mod_{$table}_".strtolower($op)." BEFORE $op ON $table WHEN EXISTS(SELECT 1 FROM moderated_profiles WHERE id=$ref.id) BEGIN SELECT RAISE(ABORT,'TOOKYS_PROFILE_BLOCKED'); END;");
  if(!in_array($table,['sessions'],true))$db->exec("CREATE TRIGGER IF NOT EXISTS mod_{$table}_delete BEFORE DELETE ON $table WHEN EXISTS(SELECT 1 FROM moderated_profiles WHERE id=OLD.id) BEGIN SELECT RAISE(ABORT,'TOOKYS_PROFILE_BLOCKED'); END;");
 }
 if(registration_ready($db))run($db,"INSERT OR IGNORE INTO synk_meta(k,v) VALUES('moderation_schema_v1','1')");
}
function moderation_is_blocked(PDO $db,string $id): bool {return run($db,'SELECT 1 FROM moderated_profiles WHERE id=?',[$id])->fetchColumn()!==false;}
function moderation_assert(PDO $db,string $id): void {if(moderation_is_blocked($db,$id))throw new ModerationBlocked(TOOKYS_BLOCK_MESSAGE);}
function moderation_error(Throwable $e): bool {return $e instanceof ModerationBlocked||str_contains($e->getMessage(),'TOOKYS_PROFILE_BLOCKED');}
function moderation_list(PDO $db): array {return run($db,'SELECT id,handle FROM moderated_profiles ORDER BY id')->fetchAll();}
function moderation_handle_blocked(PDO $db,string $handle): bool {return run($db,'SELECT 1 FROM moderated_profiles WHERE handle=? COLLATE NOCASE LIMIT 1',[$handle])->fetchColumn()!==false;}
function moderation_change(PDO $db,string $id,bool $block,int $now): void {
 $db->exec('BEGIN IMMEDIATE');
 try{
  $p=run($db,'SELECT handle FROM profiles WHERE id=?',[$id])->fetch();
  if(!$p)throw new RuntimeException('profile not found');
  if($block){
   run($db,'INSERT OR IGNORE INTO moderated_profiles(id,handle,blocked_at) VALUES(?,?,?)',[$id,$p['handle'],$now]);
   run($db,'DELETE FROM sessions WHERE id=?',[$id]);
   run($db,'DELETE FROM challenges WHERE id=?',[$id]);
   run($db,'DELETE FROM mailbox WHERE src=? OR dst=?',[$id,$id]);
   run($db,'UPDATE profiles SET last_seen=0 WHERE id=?',[$id]);
  }else run($db,'DELETE FROM moderated_profiles WHERE id=?',[$id]);
  $db->exec('COMMIT');
 }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
}
