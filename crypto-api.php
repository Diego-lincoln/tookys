<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
define('TOOKYS_CRYPTO_CONTEXT',true);
require __DIR__.'/crypto-lib.php';
header('Cache-Control: no-store, private');
try{
 if(!federation_canonical())fail('Negociações disponíveis somente em tookys.com.',404);
 if(($_SERVER['REQUEST_METHOD']??'')!=='POST'||($_SERVER['HTTP_X_SYNK_PROTOCOL']??'')!=='4')fail('Solicitação inválida.',405);
 $origin=$_SERVER['HTTP_ORIGIN']??'';
 if($origin!==''&&!in_array($origin,['https://tookys.com','https://www.tookys.com'],true))fail('Origem inválida.',403);
 $raw=file_get_contents('php://input',false,null,0,4097);if($raw===false||strlen($raw)>4096)fail('Solicitação muito grande.',413);
 try{$r=json_decode($raw,true,16,JSON_THROW_ON_ERROR);}catch(Throwable $e){fail('JSON inválido.');}
 if(!is_array($r))fail('Solicitação inválida.');
 $db=database();tc_schema($db);$now=time();
 $action=$r['action']??'';
 if($action==='config'){
  rate($db,'tookys-crypto-config:'.($_SERVER['REMOTE_ADDR']??'unknown'),60,$now);
  $cfg=tc_config($db);reply(['ok'=>true,'enabled'=>(int)$cfg['enabled']===1,'rate'=>tc_rate_text((int)$cfg['rate_cents']),'mint'=>TC_MINT,'usdt_mint'=>TC_USDT,'treasury'=>TC_TREASURY,'settlement'=>'manual','pix_enabled'=>tc_pix_ready($cfg),'pix_fx'=>(int)$cfg['pix_fx']>0?tc_pix_fx_text((int)$cfg['pix_fx']):null,'pix_key'=>TC_PIX_KEY,'pix_name'=>TC_PIX_NAME,'pix_bank'=>TC_PIX_BANK,'paypal_enabled'=>tc_paypal_ready($cfg),'paypal_email'=>TC_PAYPAL_EMAIL]);
 }
 $actor=authorize($db,$now);rate($db,'tookys-crypto:'.$actor,30,$now);
 if($action==='list'){
  $offset=$r['offset']??0;if(!is_int($offset)||$offset<0)fail('Página inválida.');
  $rows=run($db,'SELECT * FROM tookys_crypto_orders WHERE actor=? ORDER BY created DESC,id DESC LIMIT 51 OFFSET ?',[$actor,$offset])->fetchAll();
  $more=count($rows)>50;if($more)array_pop($rows);
  reply(['ok'=>true,'items'=>array_map('tc_public',$rows),'more'=>$more]);
 }
 if($action==='submit'){
  if(($r['ack']??null)!==true)fail('Confirme a rede, os valores e o processo de liquidação.');
  $o=tc_request($db,$actor,$r);
  // A temporary RPC problem never loses the registered request.
  if($o['status']==='pending'&&tc_method($o)==='solana'){
   try{$o=tc_verify($db,$o);}catch(RuntimeException|DomainException $e){/* admin can retry; status remains pending */}
  }
  reply(['ok'=>true,'order'=>tc_public($o)]);
 }
 fail('Ação inválida.');
}catch(InvalidArgumentException $e){fail($e->getMessage(),400);}
catch(DomainException $e){fail($e->getMessage(),409);}
catch(Throwable $e){error_log('TOOKYS Crypto: API unavailable');fail('Serviço temporariamente indisponível.',503);}
