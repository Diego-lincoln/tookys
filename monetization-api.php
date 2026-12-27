<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
define('TOOKYS_SMIPC_CONTEXT',true);
require __DIR__.'/monetization-lib.php';
try{
 if(!federation_canonical())fail('SMIPC disponível no diretório oficial.',404);
 if(($_SERVER['REQUEST_METHOD']??'')!=='POST'||($_SERVER['HTTP_X_SYNK_PROTOCOL']??'')!=='4')fail('Solicitação inválida.',405);
 $origin=$_SERVER['HTTP_ORIGIN']??'';
 if($origin!==''&&!in_array($origin,['https://tookys.com','https://www.tookys.com'],true))fail('Origem inválida.',403);
 $raw=file_get_contents('php://input',false,null,0,500001);
 if($raw===false||strlen($raw)>500000)fail('Solicitação muito grande.',413);
 try{$r=json_decode($raw,true,16,JSON_THROW_ON_ERROR);}catch(Throwable $e){fail('JSON inválido.');}
 if(!is_array($r))fail('Solicitação inválida.');
 $db=database();sm_schema($db);$now=time();
 if(($r['action']??null)==='status'){
  rate($db,'smipc-status:'.($_SERVER['REMOTE_ADDR']??'unknown'),120,$now);
  $ids=$r['ids']??null;if(!is_array($ids)||count($ids)>60)fail('IDs inválidos.');
  $out=[];foreach(array_unique(array_filter($ids,'idok')) as $id){
   $x=sm_status($db,$id);
   // Only the badge status is public. Counts and manual decisions need authentication.
   $out[$id]=['known'=>$x['known'],'monetized'=>$x['monetized']];
  }
  reply(['ok'=>true,'statuses'=>(object)$out]);
 }
 if(in_array($r['action']??null,['finance','save-paypal'],true)){
  $actor=authorize($db,$now);rate($db,'smipc-finance:'.$actor,30,$now);
  if($r['action']==='save-paypal')sm_save_paypal($db,$actor,$r['email']??null);
  reply(['ok'=>true,'status'=>sm_status($db,$actor),'finance'=>sm_finance_public($db,$actor)]);
 }
 if(($r['action']??null)==='sync'){
  $actor=authorize($db,$now);rate($db,'smipc-sync:'.$actor,120,$now);
  $events=$r['events']??null;if(!is_array($events)||count($events)>40)fail('Lote inválido.');
  $accepted=[];
  $db->exec('BEGIN IMMEDIATE');
  try{
   foreach($events as $e)if(is_array($e)&&sm_ingest($db,$actor,$e))$accepted[]=$e['hash'];
   $db->exec('COMMIT');
  }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
  reply(['ok'=>true,'accepted'=>$accepted,'status'=>sm_status($db,$actor)]);
 }
 fail('Ação inválida.');
}catch(InvalidArgumentException $e){fail($e->getMessage(),400);}catch(DomainException $e){fail($e->getMessage(),409);}catch(Throwable $e){error_log('TOOKYS SMIPC: request failed');fail('Serviço temporariamente indisponível.',503);}
