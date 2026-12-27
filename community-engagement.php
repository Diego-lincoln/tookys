<?php
declare(strict_types=1);
/*
 * TOOKYS community engagement, canonical directory only.
 * True likes are unique per authenticated public profile/video.
 * Demo numbers are explicitly separate from recorded engagement.
 */
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
function tk_ce_preview(string $id): array {
    $n=static fn(string $kind,int $min,int $max):int=>$min+(int)(hexdec(substr(hash('sha256','tookys-demo-v1|'.$kind.'|'.$id),0,8))%($max-$min+1));
    return ['likes'=>$n('likes',10000,500000),'comments'=>$n('comments',3000,12000),'views'=>$n('views',10000000,65000000)];
}
function tk_ce_row(PDO $db,string $id,?string $actor,bool $demo): array {
    $likes=(int)run($db,'SELECT COUNT(*) FROM community_likes WHERE video_id=? AND actor IN (SELECT id FROM profiles) AND actor NOT IN (SELECT id FROM moderated_profiles) AND actor NOT IN (SELECT id FROM deleted_identities)',[$id])->fetchColumn();
    $views=(int)(run($db,'SELECT views FROM community_views WHERE video_id=?',[$id])->fetchColumn()?:0);
    $liked=$actor!==null&&run($db,'SELECT 1 FROM community_likes WHERE video_id=? AND actor=?',[$id,$actor])->fetchColumn()!==false;
    $row=['id'=>$id,'likes'=>$likes,'views'=>$views,'liked'=>$liked];
    if($demo)$row['demo']=tk_ce_preview($id);
    return $row;
}
try {
    if(($_SERVER['REQUEST_METHOD']??'GET')!=='POST'||($_SERVER['HTTP_X_SYNK_PROTOCOL']??'')!=='4')fail('Solicitação inválida.',405);
    // Only use the canonical site. Do not enable cross-origin authenticated writes.
    if(!federation_canonical())fail('Disponível somente em tookys.com.',404);
    $origin=$_SERVER['HTTP_ORIGIN']??'';
    if($origin!==''&&!in_array($origin,['https://tookys.com','https://www.tookys.com'],true))fail('Origem inválida.',403);
    $raw=file_get_contents('php://input',false,null,0,8193);
    if($raw===false||strlen($raw)>8192)fail('Solicitação inválida.',413);
    $req=json_decode($raw,true,32,JSON_THROW_ON_ERROR);
    if(!is_array($req)||!is_string($req['action']??null))fail('Solicitação inválida.');
    $action=$req['action'];$now=time();$ip=(string)($_SERVER['REMOTE_ADDR']??'unknown');$db=database();
    $db->exec("CREATE TABLE IF NOT EXISTS community_likes(video_id TEXT NOT NULL,actor TEXT NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(video_id,actor)); CREATE TABLE IF NOT EXISTS community_views(video_id TEXT PRIMARY KEY,views INTEGER NOT NULL DEFAULT 0); CREATE TABLE IF NOT EXISTS community_view_dedupe(k TEXT PRIMARY KEY,expires INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS community_view_expiry ON community_view_dedupe(expires);");
    // Apply the existing explicitly identified simulation to every remote video.
    $preview=true;
    if($action==='list'){
        rate($db,'community-engagement-list:'.$ip,90,$now);
        $videos=$req['videos']??null;
        if(!is_array($videos)||!array_is_list($videos)||count($videos)<1||count($videos)>30)fail('Lista inválida.');
        $actor=null;$token=$_SERVER['HTTP_X_SYNK_TOKEN']??'';
        if(is_string($token)&&idok($token)){
            $candidate=run($db,'SELECT id FROM sessions WHERE token_hash=? AND expires>?',[hash('sha256',$token),$now])->fetchColumn();
            if(is_string($candidate)&&!moderation_is_blocked($db,$candidate))$actor=$candidate;
        }
        $out=[];$seen=[];
        foreach($videos as $v){
            if(!is_array($v)||!idok($v['id']??null)||!is_bool($v['remote']??null))fail('Vídeo inválido.');
            if(isset($seen[$v['id']]))continue;$seen[$v['id']]=true;
            $out[]=tk_ce_row($db,$v['id'],$actor,$preview&&$v['remote']);
        }
        reply(['ok'=>true,'items'=>$out]);
    }
    $id=$req['id']??null;$remote=$req['remote']??null;
    if(!idok($id)||!is_bool($remote))fail('Vídeo inválido.');
    if($action==='like'){
        if(!is_bool($req['liked']??null))fail('Curtida inválida.');
        $actor=authorize($db,$now);rate($db,'community-like:'.$actor,60,$now);
        if($req['liked'])run($db,'INSERT OR IGNORE INTO community_likes(video_id,actor,created_at) VALUES(?,?,?)',[$id,$actor,$now]);
        else run($db,'DELETE FROM community_likes WHERE video_id=? AND actor=?',[$id,$actor]);
        reply(['ok'=>true,'item'=>tk_ce_row($db,$id,$actor,$preview&&$remote)]);
    }
    if($action==='view'&&$remote){
        rate($db,'community-view:'.$ip,120,$now);
        // Count at most once per IP/file/30-second bucket; store only a hash.
        $key=hash('sha256','community-view|'.$ip.'|'.$id.'|'.intdiv($now,30));
        $db->exec('BEGIN IMMEDIATE');
        try{
            run($db,'DELETE FROM community_view_dedupe WHERE expires<=?',[$now]);
            $q=run($db,'INSERT OR IGNORE INTO community_view_dedupe(k,expires) VALUES(?,?)',[$key,$now+60]);
            if($q->rowCount())run($db,'INSERT INTO community_views(video_id,views) VALUES(?,1) ON CONFLICT(video_id) DO UPDATE SET views=views+1',[$id]);
            $db->exec('COMMIT');
        }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
        $views=(int)(run($db,'SELECT views FROM community_views WHERE video_id=?',[$id])->fetchColumn()?:0);
        reply(['ok'=>true,'views'=>$views]);
    }
    fail('Solicitação inválida.');
}catch(Throwable $e){error_log('TOOKYS: community engagement unavailable');fail('Métricas temporariamente indisponíveis.',503);}
