<?php
declare(strict_types=1);
// Public, exact-handle directory lookup for community video attribution.
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
function tk_cp_reply(array $response,int $status=200): void {
    http_response_code($status);
    echo json_encode($response,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
try {
    if (($_SERVER['REQUEST_METHOD']??'GET')!=='GET') {
        header('Allow: GET');tk_cp_reply(['ok'=>false,'error'=>'GET only'],405);
    }
    $raw=$_GET['handles']??'';
    if (!is_string($raw)||$raw===''||strlen($raw)>750) tk_cp_reply(['ok'=>false,'error'=>'Invalid handles'],400);
    $handles=array_values(array_unique(explode(',',strtolower($raw))));
    if (count($handles)>30) tk_cp_reply(['ok'=>false,'error'=>'Too many handles'],400);
    foreach ($handles as $handle) if (!preg_match('/^[a-z0-9_.]{3,24}$/D',$handle)) tk_cp_reply(['ok'=>false,'error'=>'Invalid handle'],400);
    // A plain media server has no local profile database. No database is
    // created there; its client can continue with the canonical directory.
    if (!is_file(__DIR__.'/synk-api.php')) tk_cp_reply(['ok'=>true,'directory'=>false,'profiles'=>[]]);
    define('TOOKYS_ADMIN_CONTEXT',true);
    require __DIR__.'/synk-api.php';
    $db=database();
    rate($db,'community-profiles:'.($_SERVER['REMOTE_ADDR']??'unknown'),60,time());
    $out=[];
    foreach ($handles as $handle) {
        if (moderation_handle_blocked($db,$handle)) {
            $out[]=['handle'=>$handle,'status'=>'blocked'];continue;
        }
        $rows=run($db,"SELECT id,card FROM profiles WHERE handle=? COLLATE NOCASE AND id NOT IN (SELECT id FROM moderated_profiles) AND id NOT IN (SELECT id FROM deleted_identities) LIMIT 2",[$handle])->fetchAll();
        if (count($rows)!==1) {
            $out[]=['handle'=>$handle,'status'=>count($rows)===0?'missing':'ambiguous'];continue;
        }
        $card=json_decode($rows[0]['card'],true);
        if (!is_array($card)||($card['type']??null)!=='profile'||($card['author']??null)!==$rows[0]['id']||
            !is_string($card['payload']['handle']??null)||strtolower($card['payload']['handle'])!==$handle) {
            $out[]=['handle'=>$handle,'status'=>'unavailable'];continue;
        }
        // Only the existing signed PUBLIC profile card, never contacts,
        // verification codes, private keys or any registration data.
        $out[]=['handle'=>$handle,'status'=>'found','card'=>$card];
    }
    tk_cp_reply(['ok'=>true,'directory'=>true,'profiles'=>$out]);
} catch (Throwable $e) {
    error_log('TOOKYS: community profile lookup unavailable');
    tk_cp_reply(['ok'=>false,'error'=>'Directory unavailable'],503);
}
