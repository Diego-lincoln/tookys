<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
define('TOOKYS_CRYPTO_CONTEXT',true);
require __DIR__.'/crypto-lib.php';
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store, private, max-age=0');
header('Referrer-Policy: no-referrer');
header('X-Frame-Options: DENY');
header('X-Robots-Tag: noindex, nofollow, noarchive');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
function tc_h(mixed $s):string{return htmlspecialchars((string)$s,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');}
function tc_admin_page(string $body,int $status=200):never{
 http_response_code($status);
 echo '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TOOKYS — Cripto | Administração</title><style>
 :root{color-scheme:dark;font:15px system-ui,sans-serif;background:#0e1219;color:#f1f5f9}*{box-sizing:border-box}body{max-width:1480px;margin:0 auto;padding:clamp(16px,3vw,40px)}header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:24px}h1{margin:0;font-size:clamp(23px,3vw,36px)}h2{margin:0 0 12px;font-size:19px}a{color:#b7f86b;text-decoration:none}a:hover{text-decoration:underline}.card{background:#141b25;border:1px solid #303b48;border-radius:16px;padding:20px;margin:0 0 18px}p{color:#acb7c5;line-height:1.55;margin:8px 0}code{overflow-wrap:anywhere;color:#cbdfd2}label{display:block;font-weight:600;margin:10px 0 5px}input:not([type=checkbox]),select{background:#101720;border:1px solid #41505d;border-radius:9px;padding:10px;color:inherit;font:inherit;width:100%;min-width:0}button,.btn{display:inline-block;background:#b7f86b;color:#152118;border:0;border-radius:10px;padding:10px 14px;font:inherit;font-weight:750;cursor:pointer;text-decoration:none}button.secondary,.btn.secondary{background:#283443;color:#f4f6fa}.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:1040px;text-align:left;font-size:13px}td,th{padding:12px;border-bottom:1px solid #2e3945;vertical-align:top}th{background:#202a36;color:#c3f69e}td{overflow-wrap:anywhere}.status{font-weight:800;color:#b7f86b}.meta{font-size:12px;color:#aebccc}.alert{padding:13px;border-radius:9px;background:#25392b;margin-bottom:16px}.error{background:#43262b}.form{display:grid;gap:7px;min-width:240px}.form label{margin:0}.check{display:flex;gap:9px;align-items:flex-start;font-weight:400}.check input{width:18px;height:18px;flex:none}.nav{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.warning{border-color:#72603b;background:#2a241c}.pill{border-radius:999px;border:1px solid #385140;color:#b7f86b;padding:5px 10px}.pill.off{color:#fcc67a;border-color:#755934}</style></head><body><header><h1><span style="color:#b7f86b">TOOKYS.</span> Cripto Tookys</h1><div class="row"><a href="monetization-admin.php" class="btn secondary">Monetização · SMIPC</a><a href="admin.php" class="btn secondary">Voltar ao administrador</a></div></header>'.$body.'</body></html>';
 exit;
}
if(($_SERVER['HTTPS']??'')!=='on'&&($_SERVER['HTTPS']??'')!=='1'&&($_SERVER['SERVER_PORT']??'')!=='443')tc_admin_page('<div class="card warning">O painel exige HTTPS.</div>',403);
try{
 if(!federation_canonical())tc_admin_page('<div class="card">Painel disponível somente no diretório oficial.</div>',404);
 $db=database();tc_schema($db);
 $vault=$GLOBALS['tookys_vault'];$hash=tk_admin_hash($vault);
 session_save_path($vault['sessions']);ini_set('session.use_strict_mode','1');ini_set('session.use_only_cookies','1');
 session_name('TOOKYSADMIN');session_set_cookie_params(['lifetime'=>0,'path'=>rtrim(dirname($_SERVER['SCRIPT_NAME']??'/crypto-admin.php'),'/').'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
 if(!session_start())throw new RuntimeException('Sessão indisponível.');
 $now=time();$auth=$hash!==''&&isset($_SESSION['admin_at'],$_SESSION['admin_key'])&&$now-(int)$_SESSION['admin_at']<1200&&hash_equals(hash('sha256',$hash),(string)$_SESSION['admin_key']);
 if(!$auth)tc_admin_page('<div class="card"><h2>Acesso administrativo</h2><p>Entre no painel principal com a sua senha administrativa existente. Depois retorne a esta página.</p><a class="btn" href="admin.php">Entrar no administrador</a></div>',403);
 if(!isset($_SESSION['csrf']))$_SESSION['csrf']=bin2hex(random_bytes(32));
 $csrf=(string)$_SESSION['csrf'];$_SESSION['admin_at']=$now;session_write_close();
 $token='<input type="hidden" name="csrf" value="'.tc_h($csrf).'">';
 $method=$_SERVER['REQUEST_METHOD']??'GET';if(!in_array($method,['GET','POST'],true))tc_admin_page('<div class="card warning">Método inválido.</div>',405);
 $message='';$error=false;
 if($method==='POST'){
  $given=$_POST['csrf']??'';if(!is_string($given)||!hash_equals($csrf,$given))tc_admin_page('<div class="card warning">Sessão inválida. Atualize a página.</div>',403);
  try{
   $action=$_POST['action']??'';
   if($action==='set_rate'){
    tc_change_rate($db,tc_rate_cents($_POST['rate']??null));
    $message='Cotação atualizada. Os valores dos pedidos existentes foram preservados.';
   }else if($action==='set_pix'){
    tc_pix_settings($db,tc_pix_fx($_POST['pix_fx']??null),($_POST['pix_enabled']??null)==='yes');
    $message='Configuração PIX salva. Pedidos anteriores não foram alterados.';
   }else if($action==='set_paypal'){
    tc_paypal_settings($db,($_POST['paypal_enabled']??null)==='yes',($_POST['paypal_approved']??null)==='yes');
    $message='Configuração PayPal salva. Pedidos anteriores não foram alterados.';
   }else if($action==='enable'||$action==='disable'){
    if($action==='enable'){
     if(($_POST['ready']??null)!=='yes')throw new InvalidArgumentException('Confirme a disponibilidade operacional e das reservas antes de abrir.');
     if(!function_exists('curl_init'))throw new RuntimeException('Habilite a extensão PHP cURL para verificar transferências Solana.');
     run($db,'UPDATE tookys_crypto_config SET enabled=1,opened_at=CASE WHEN opened_at=0 THEN ? ELSE opened_at END WHERE id=1',[time()]);
    }else run($db,'UPDATE tookys_crypto_config SET enabled=0 WHERE id=1');
    $message=$action==='enable'?'Negociações abertas.':'Novos pedidos pausados. Pedidos existentes continuam disponíveis para conferência.';
   }else{
    $id=$_POST['order_id']??'';if(!is_string($id)||!preg_match('/^[a-f0-9]{32}$/D',$id)||!($o=tc_get($db,$id)))throw new InvalidArgumentException('Pedido inválido.');
    if(!is_string($action))throw new InvalidArgumentException('Ação inválida.');
    $note=$_POST['note']??'';$tx=$_POST['txid']??'';
    if(!is_string($note)||strlen($note)>500||!is_string($tx))throw new InvalidArgumentException('Dados inválidos.');
    if($action==='verify_pix')tc_pix_confirm($db,$o,$_POST['received_brl']??null,$_POST['bank_ref']??null,($_POST['bank_checked']??null)==='yes');
    else if($action==='refund_pix')tc_pix_refund($db,$o,$_POST['refund_brl']??null,$_POST['refund_ref']??null,($_POST['refund_checked']??null)==='yes');
    else if($action==='verify_paypal')tc_paypal_confirm($db,$o,$_POST['received_usd']??null,$_POST['paypal_ref']??null,($_POST['paypal_checked']??null)==='yes');
    else if($action==='refund_paypal')tc_paypal_refund($db,$o,$_POST['refund_usd']??null,$_POST['paypal_refund_ref']??null,($_POST['paypal_refund_checked']??null)==='yes');
    else tc_admin_update($db,$o,$action,trim($note),trim($tx));
    $message='Registro atualizado. Nenhum ativo foi enviado por este painel.';
   }
  }catch(InvalidArgumentException|DomainException|RuntimeException $e){$error=true;$message=$e instanceof PDOException?'Armazenamento indisponível.':$e->getMessage();}
  catch(Throwable $e){$error=true;$message='Não foi possível atualizar o registro.';error_log('TOOKYS Crypto: admin update failure');}
 }
 $statusNames=['pending'=>'Aguardando confirmação','review'=>'Em análise','verified'=>'Depósito confirmado','processing'=>'Em processamento','completed'=>'Concluída','refunded'=>'Reembolsada'];
 $cfg=tc_config($db);$enabled=(int)$cfg['enabled']===1;$rateText=tc_rate_text((int)$cfg['rate_cents']);$ratePt=str_replace('.',',',$rateText);
 $body=$message!==''?'<div class="alert'.($error?' error':'').'" role="status">'.tc_h($message).'</div>':'';
 $body.='<section class="card"><div class="row"><h2>Negociação a preço fixo: '.tc_h($ratePt).' USDT / TOOKYS</h2><span class="pill'.($enabled?'':' off').'">'.($enabled?'Aberta':'Pausada').'</span></div><p>Carteira de recebimento e retorno (Solana): <code>'.tc_h(TC_TREASURY).'</code></p>'.($enabled?'<p>Pause as negociações para alterar a cotação.</p>':'<form method="post" class="card" style="margin:16px 0;padding:14px">'.$token.'<label for="tcRate">Valor de 1 TOOKYS (USDT)</label><div class="row"><input id="tcRate" name="rate" value="'.tc_h($ratePt).'" inputmode="decimal" autocomplete="off" maxlength="10" required style="max-width:240px"><button name="action" value="set_rate">Salvar cotação</button></div><p>Altere antes de reabrir. Os pedidos existentes conservam seus valores. Confira eventuais depósitos pendentes de registro antes de mudar a cotação.</p></form>').'<p>O sistema verifica transferências finalizadas. Envie os ativos de retorno na sua carteira externa, somente após conferir o depósito, e registre o TX-ID de retorno. Este painel não tem acesso às chaves de assinatura.</p><form method="post">'.$token.($enabled?'<button name="action" value="disable" class="secondary">Pausar novos pedidos</button>':'<label class="check"><input type="checkbox" name="ready" value="yes" required> Confirmo que controlo a carteira, disponho de reservas suficientes dos dois ativos e estou preparado para validar e liquidar ou devolver todos os recebimentos, incluindo requisitos legais e operacionais aplicáveis.</label><button name="action" value="enable">Abrir negociações</button>').'</form></section>';
 $pixReady=tc_pix_ready($cfg);$fx=(int)$cfg['pix_fx']>0?tc_pix_fx_text((int)$cfg['pix_fx']):'';
 $body.='<section class="card"><div class="row"><h2>Pagamentos PIX — Brasil</h2><span class="pill'.($pixReady?'':' off').'">'.($pixReady?'Configurado':'Desabilitado').'</span></div><p>Chave: <code>'.tc_h(TC_PIX_KEY).'</code> Titular: '.tc_h(TC_PIX_NAME).' · '.tc_h(TC_PIX_BANK).'</p><p>QR Code: '.(tc_pix_qr_ok()?'arquivo conferido':'arquivo ausente ou diferente do QR Code fornecido').'</p>';
 if($enabled){$body.='<p>Cotação USDT/BRL: '.tc_h($fx?:'não configurada').'. Pause as negociações para editar.</p>';}
 else{$body.='<form method="post">'.$token.'<label for="pixFx">Cotação de 1 USDT em reais (BRL)</label><div class="row"><input id="pixFx" name="pix_fx" value="'.tc_h(str_replace('.',',',$fx)).'" inputmode="decimal" maxlength="12" autocomplete="off" placeholder="Ex.: 5,2500" required style="max-width:240px"></div><label class="check"><input type="checkbox" name="pix_enabled" value="yes"'.((int)$cfg['pix_enabled']===1?' checked':'').'> Habilitar compra via PIX após conferir a conta, o QR Code, a capacidade de liquidação e os requisitos aplicáveis.</label><button name="action" value="set_pix">Salvar configuração PIX</button></form>';}
 $body.='<p><strong>Conferência manual:</strong> compare o valor efetivamente creditado, o pagador, a situação da transferência e o EndToEndId no extrato. Valores divergentes, suspeitos, bloqueados ou já utilizados não devem ser aprovados. Nenhum saque ou envio é feito por este painel.</p></section>';
 $paypalReady=tc_paypal_ready($cfg);
 $body.='<section class="card"><div class="row"><h2>Pagamentos PayPal (Internacional)</h2><span class="pill'.($paypalReady?'':' off').'">'.($paypalReady?'Configurado':'Desabilitado').'</span></div><p>Conta de recebimento: <code>'.tc_h(TC_PAYPAL_EMAIL).'</code></p><p>Taxa fixa da plataforma: 1 USDT = 1 USD. Compra de TOOKYS em dólares. Tarifas e conversões do PayPal podem incidir.</p>';
 if($enabled)$body.='<p>Pause as negociações para alterar a habilitação do PayPal.</p>';
 else $body.='<form method="post">'.$token.'<label class="check"><input type="checkbox" name="paypal_enabled" value="yes"'.($paypalReady?' checked':'').'> Habilitar compra via PayPal (Internacional).</label><label class="check"><input type="checkbox" name="paypal_approved" value="yes"> Confirmo que esta conta comercial está autorizada pelo PayPal a receber pagamentos pela venda de criptomoedas e que atende aos requisitos aplicáveis.</label><button name="action" value="set_paypal">Salvar configuração PayPal</button></form>';
 $body.='<p><strong>Conferência manual:</strong> confirme no PayPal o pagamento comercial concluído, titular pagador, moeda USD, valor bruto exato e ID da transação recebido na sua conta. Não libere pedidos pendentes, disputados, revertidos ou suspeitos. Nenhum ativo é enviado pelo painel.</p></section>';
 $filter=$_GET['status']??'';if(!is_string($filter)||!array_key_exists($filter,$statusNames))$filter='';
 $page=filter_input(INPUT_GET,'page',FILTER_VALIDATE_INT,['options'=>['min_range'=>1,'max_range'=>1000000]])?:1;$offset=($page-1)*30;
 $where=$filter===''?'':' WHERE o.status=?';$params=$filter===''?[]:[$filter];$params[]=$offset;
 $rows=run($db,'SELECT o.*,p.handle FROM tookys_crypto_orders o LEFT JOIN profiles p ON p.id=o.actor'.$where.' ORDER BY o.created DESC,o.id DESC LIMIT 31 OFFSET ?',$params)->fetchAll();$more=count($rows)>30;if($more)array_pop($rows);
 $body.='<section class="card"><h2>Livro de negociações</h2><form method="get" class="row"><label for="status">Status</label><select id="status" name="status" style="width:auto"><option value="">Todos</option>';
 foreach($statusNames as $k=>$v)$body.='<option value="'.tc_h($k).'"'.($filter===$k?' selected':'').'>'.tc_h($v).'</option>';
 $body.='</select><button class="secondary">Filtrar</button></form>';
 if(!$rows)$body.='<p>Nenhuma negociação registrada.</p>';
 else{
  $body.='<div class="scroll"><table><thead><tr><th>Pedido / conta</th><th>Operação e valores</th><th>Carteira Solana</th><th>ID da entrada / retorno</th><th>Status</th><th>Conferência e atualização</th></tr></thead><tbody>';
  foreach($rows as $o){
   $r=tc_public($o);$pix=$r['payment_method']==='pix';$paypal=$r['payment_method']==='paypal';$pending=in_array($r['status'],['pending','review'],true);$ok=in_array($r['status'],['verified','processing'],true);
   $txLink=static fn($s)=>'<a target="_blank" rel="noopener noreferrer" href="https://solscan.io/tx/'.rawurlencode((string)$s).'"><code>'.tc_h($s).'</code></a>';
   $ret=$r['side']==='buy'?$r['quantity'].' TOOKYS':$r['usdt'].' USDT';$incoming=$pix?'R$ '.str_replace('.',',',$r['brl']).' (PIX)':($paypal?'US$ '.$r['usd'].' (PayPal)':($r['side']==='buy'?$r['usdt'].' USDT':$r['quantity'].' TOOKYS'));
   $inReference=$pix?'<code>'.tc_h($r['deposit_tx']).'</code><p>Banco: '.tc_h($r['pix_bank']).'</p>'.(!empty($o['pix_e2e'])?'<p>ID bancário conferido: <code>'.tc_h($o['pix_e2e']).'</code></p>':''):($paypal?'<code>'.tc_h($r['deposit_tx']).'</code><p>Pagador PayPal: '.tc_h($r['paypal_payer']).'</p>'.(!empty($o['paypal_ref'])?'<p>ID de recebimento conferido: <code>'.tc_h($o['paypal_ref']).'</code></p>':''):$txLink($r['deposit_tx']));
   $body.='<tr><td><code>'.tc_h($r['id']).'</code><p>@'.tc_h($o['handle']??'identidade excluída').'</p><small class="meta">'.tc_h(gmdate('Y-m-d H:i:s',$r['created'])).' UTC</small></td><td><strong>'.($r['side']==='buy'?'Compra':'Venda').'</strong><p>Entrada: '.tc_h($incoming).'</p><p>Retorno: '.tc_h($ret).'</p></td><td><code>'.tc_h($r['wallet']).'</code></td><td>Entrada: '.$inReference.($r['pix_refund']?'<p>Devolução PIX: <code>'.tc_h($r['pix_refund']).'</code></p>':'').($r['paypal_refund']?'<p>Devolução PayPal: <code>'.tc_h($r['paypal_refund']).'</code></p>':'').($r['payout_tx']?'<p>Retorno: '.$txLink($r['payout_tx']).'</p>':'').'</td><td class="status">'.tc_h($statusNames[$r['status']]).'<p>'.tc_h($r['note']).'</p></td><td>';
   if($pending||$ok){
    $body.='<form class="form" method="post">'.$token.'<input type="hidden" name="order_id" value="'.tc_h($r['id']).'">';
    if($pending){
     if($pix)$body.='<label>Valor efetivamente recebido (R$)<input name="received_brl" inputmode="decimal" placeholder="Valor do extrato" autocomplete="off"></label><label>EndToEndId do PIX no extrato<input name="bank_ref" autocomplete="off" maxlength="32" placeholder="ID de 32 caracteres"></label><label class="check"><input type="checkbox" name="bank_checked" value="yes"> Conferi o crédito efetivo, o pagador, o valor exato e a ausência de dados suspeitos ou bloqueios no extrato.</label><button name="action" value="verify_pix">Confirmar pagamento PIX</button>';
     else if($paypal)$body.='<label>Valor bruto recebido (USD)<input name="received_usd" inputmode="decimal" placeholder="Valor da transação em USD" autocomplete="off"></label><label>ID da transação recebida no PayPal<input name="paypal_ref" autocomplete="off" maxlength="120"></label><label class="check"><input type="checkbox" name="paypal_checked" value="yes"> Conferi na conta PayPal o pagamento comercial concluído, destinatário, pagador, valor bruto e moeda USD exatos, e ausência de retenção, disputa ou reversão.</label><button name="action" value="verify_paypal">Confirmar pagamento PayPal</button>';
     else $body.='<button name="action" value="verify">Verificar depósito na Solana</button>';
     if($r['status']==='pending')$body.='<label>Nota pública (se em análise)<input name="note" maxlength="500"></label><button class="secondary" name="action" value="review">Marcar em análise</button>';
    }else{
     if($r['status']==='verified')$body.='<button name="action" value="processing">Marcar em processamento</button>';
     $body.='<label>TX-ID de retorno<input name="txid" autocomplete="off" maxlength="90" placeholder="Assinatura Solana"></label><label>Nota pública<input name="note" maxlength="500"></label><button name="action" value="complete">Verificar retorno e concluir</button>';
     if(!$pix&&!$paypal)$body.='<button class="secondary" name="action" value="refund">Verificar devolução e reembolsar</button>';
     else if($paypal)$body.='<hr><label>Valor devolvido (USD)<input name="refund_usd" inputmode="decimal" autocomplete="off"></label><label>ID do reembolso no PayPal<input name="paypal_refund_ref" maxlength="120" autocomplete="off"></label><label class="check"><input type="checkbox" name="paypal_refund_checked" value="yes"> Reembolso integral do pagamento original conferido na conta PayPal.</label><button class="secondary" name="action" value="refund_paypal">Registrar devolução PayPal</button>';
     else $body.='<hr><label>Valor devolvido (R$)<input name="refund_brl" inputmode="decimal" autocomplete="off"></label><label>ID da devolução bancária<input name="refund_ref" maxlength="32" autocomplete="off"></label><label class="check"><input type="checkbox" name="refund_checked" value="yes"> Devolução para o pagamento original conferida no banco.</label><button class="secondary" name="action" value="refund_pix">Registrar devolução PIX</button>';
    }
    $body.='</form>';
   }else $body.='<small>'.($pix&&$r['status']==='refunded'?'Devolução PIX conferida no banco.':($paypal&&$r['status']==='refunded'?'Devolução conferida no PayPal.':'Liquidação comprovada na blockchain.')).'</small>';
   $body.='</td></tr>';
  }
  $body.='</tbody></table></div>';
 }
 $body.='<div class="nav" style="margin-top:16px">'.($page>1?'<a href="?page='.($page-1).'&amp;status='.rawurlencode($filter).'">← Anterior</a>':'').'<span>Página '.(int)$page.'</span>'.($more?'<a href="?page='.($page+1).'&amp;status='.rawurlencode($filter).'">Próxima →</a>':'').'</div></section>';
 tc_admin_page($body);
}catch(Throwable $e){error_log('TOOKYS Crypto: admin unavailable');tc_admin_page('<div class="card warning">Painel indisponível. Verifique a configuração do administrador existente e do SQLite.</div>',503);}
