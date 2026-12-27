<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
define('TOOKYS_SMIPC_CONTEXT',true);
require __DIR__.'/monetization-lib.php';
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store, private, max-age=0');
header('Referrer-Policy: no-referrer');
header('X-Frame-Options: DENY');
header('X-Robots-Tag: noindex, nofollow, noarchive');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
function sm_h(mixed $s):string{return htmlspecialchars((string)$s,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');}
function sm_page(string $body,int $status=200):never{
 http_response_code($status);
 echo '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TOOKYS — SMIPC | Administração</title><style>
 :root{color-scheme:dark;font:15px system-ui,sans-serif;background:#0e1219;color:#f1f5f9}*{box-sizing:border-box}body{max-width:1480px;margin:0 auto;padding:clamp(16px,3vw,40px)}header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:24px}h1{margin:0;font-size:clamp(23px,3vw,36px)}h2{margin:0 0 12px;font-size:19px}a{color:#b7f86b;text-decoration:none}.card{background:#141b25;border:1px solid #303b48;border-radius:16px;padding:20px;margin:0 0 18px}p{color:#acb7c5;line-height:1.55;margin:8px 0}code{overflow-wrap:anywhere;color:#cbdfd2;font-size:12px}label{display:block;font-weight:600;margin:10px 0 5px}input,select{background:#101720;border:1px solid #41505d;border-radius:9px;padding:10px;color:inherit;font:inherit;min-width:0}button,.btn{display:inline-block;background:#b7f86b;color:#152118;border:0;border-radius:10px;padding:10px 14px;font:inherit;font-weight:750;cursor:pointer;text-decoration:none}button.secondary,.btn.secondary{background:#283443;color:#f4f6fa}.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:820px;text-align:left;font-size:13px}td,th{padding:12px;border-bottom:1px solid #2e3945;vertical-align:top}th{background:#202a36;color:#c3f69e}td{overflow-wrap:anywhere}.status{font-weight:800;color:#b7f86b}.off{color:#aab5c2}.warning{color:#ffca99}.alert{padding:13px;border-radius:9px;background:#25392b;margin-bottom:16px}.error{background:#43262b}.counts{font-variant-numeric:tabular-nums}.nav{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.goal{color:#b7f86b}small{color:#aebccc}</style></head><body><header><h1><span style="color:#b7f86b">TOOKYS.</span> SMIPC</h1><a href="admin.php" class="btn secondary">Voltar ao administrador</a></header>'.$body.'</body></html>';
 exit;
}
if(($_SERVER['HTTPS']??'')!=='on'&&($_SERVER['HTTPS']??'')!=='1'&&($_SERVER['SERVER_PORT']??'')!=='443')sm_page('<div class="card">O painel exige HTTPS.</div>',403);
try{
 if(!federation_canonical())sm_page('<div class="card">Painel disponível somente no diretório oficial.</div>',404);
 $db=database();sm_schema($db);
 $vault=$GLOBALS['tookys_vault'];$hash=tk_admin_hash($vault);
 session_save_path($vault['sessions']);ini_set('session.use_strict_mode','1');ini_set('session.use_only_cookies','1');
 session_name('TOOKYSADMIN');session_set_cookie_params(['lifetime'=>0,'path'=>rtrim(dirname($_SERVER['SCRIPT_NAME']??'/monetization-admin.php'),'/').'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
 if(!session_start())throw new RuntimeException('Sessão indisponível.');
 $now=time();$auth=$hash!==''&&isset($_SESSION['admin_at'],$_SESSION['admin_key'])&&$now-(int)$_SESSION['admin_at']<1200&&hash_equals(hash('sha256',$hash),(string)$_SESSION['admin_key']);
 if(!$auth)sm_page('<div class="card"><h2>Acesso administrativo</h2><p>Entre no painel principal com sua senha existente.</p><a class="btn" href="admin.php">Entrar</a></div>',403);
 if(!isset($_SESSION['csrf']))$_SESSION['csrf']=bin2hex(random_bytes(32));
 $csrf=(string)$_SESSION['csrf'];$_SESSION['admin_at']=$now;session_write_close();
 $token='<input type="hidden" name="csrf" value="'.sm_h($csrf).'">';
 $message='';$error=false;$method=$_SERVER['REQUEST_METHOD']??'GET';
 if(!in_array($method,['GET','POST'],true))sm_page('<div class="card">Método inválido.</div>',405);
 if($method==='POST'){
  if(!is_string($_POST['csrf']??null)||!hash_equals($csrf,$_POST['csrf']))sm_page('<div class="card">Sessão inválida.</div>',403);
  try{
   $id=$_POST['id']??null;$action=$_POST['action']??'mode';
   if(!idok($id)||!is_string($action))throw new InvalidArgumentException('Dados inválidos.');
   if($action==='mode'){
    $mode=$_POST['mode']??null;if(!is_string($mode))throw new InvalidArgumentException('Dados inválidos.');
    sm_set_mode($db,$id,$mode);$message='Monetização atualizada.';
   }else{
    if($action==='credit')sm_credit($db,$id,$_POST['amount']??null,$_POST['reference']??null,($_POST['checked']??null)==='yes');
    else if($action==='reserve')sm_reserve_payout($db,$id,$_POST['amount']??null,($_POST['checked']??null)==='yes');
    else if($action==='paid'||$action==='cancel'){
     $entry=$_POST['entry']??null;if(!is_string($entry))throw new InvalidArgumentException('Pagamento inválido.');
     if($action==='paid')sm_finish_payout($db,$id,$entry,$_POST['amount']??null,$_POST['reference']??null,($_POST['checked']??null)==='yes');
     else sm_cancel_payout($db,$id,$entry,($_POST['checked']??null)==='yes');
    }else throw new InvalidArgumentException('Ação inválida.');
    $message='Registro financeiro atualizado. Nenhuma transferência foi enviada pelo painel.';
   }
  }catch(InvalidArgumentException|DomainException $e){$message=$e->getMessage();$error=true;}
 }
 $channel=$_GET['channel']??'';
 if(is_string($channel)&&idok($channel)){
  $record=run($db,'SELECT handle,name FROM profiles WHERE id=?',[$channel])->fetch();
  $finance=sm_finance_public($db,$channel);$status=sm_status($db,$channel);
  $totals=$finance['totals'];
  $base=$token.'<input type="hidden" name="id" value="'.sm_h($channel).'">';
  $body='<p><a href="monetization-admin.php">← Canais e monetização</a></p>';
  if($message!=='')$body.='<div class="alert'.($error?' error':'').'">'.sm_h($message).'</div>';
  $body.='<section class="card"><h2>Financeiro · @'.sm_h($record['handle']??'perfil excluído').'</h2><code>'.sm_h($channel).'</code><p>Conta PayPal cadastrada: <strong>'.sm_h($finance['email']?:'não cadastrada').'</strong></p><p>Receita apurada: <strong>US$ '.sm_h($totals['credit']).'</strong> · Pago: <strong>US$ '.sm_h($totals['paid']).'</strong> · Reservado: <strong>US$ '.sm_h($totals['pending']).'</strong></p><p class="status">Saldo disponível: US$ '.sm_h($totals['available']).'</p><p>Registre somente valores efetivamente apurados de anunciantes e atribuídos ao produtor. Não use contadores simulados. O saldo está em USD; confira as tarifas e conversões da operação real do PayPal. Este painel nunca inicia transferências.</p></section>';
  if($status['monetized']){
   $body.='<section class="card"><h2>Lançar receita comprovada</h2><form method="post">'.$base.'<label>Valor da receita do produtor (USD)</label><input name="amount" inputmode="decimal" required placeholder="0.00"><label>Referência única da receita (fatura, apuração ou comprovante)</label><input name="reference" maxlength="120" required><label class="row"><input type="checkbox" name="checked" value="yes" required> Conferi a receita efetivamente apurada e a parcela atribuída a este canal. Este valor não foi lançado anteriormente.</label><button name="action" value="credit">Registrar receita</button></form></section>';
  }
  $pending=run($db,"SELECT * FROM tookys_smipc_payouts WHERE creator=? AND status='pending'",[$channel])->fetch();
  if($pending){
   $body.='<section class="card"><h2>Pagamento reservado</h2><p>Valor: <strong>US$ '.sm_h(sm_usd((int)$pending['cents'])).'</strong> · Destino fixado: <strong>'.sm_h($pending['email']).'</strong></p><p>Envie manualmente pelo PayPal para a conta indicada na reserva, de acordo com as modalidades disponíveis para sua conta. Só confirme após verificar no PayPal o destinatário, o valor quitado em USD (ou equivalente documentado) e a conclusão efetiva. A alteração posterior do e-mail do produtor não modifica esta reserva.</p><form method="post">'.$base.'<input type="hidden" name="entry" value="'.sm_h($pending['entry']).'"><label>Valor quitado (USD)</label><input name="amount" inputmode="decimal" required value="'.sm_h(sm_usd((int)$pending['cents'])).'"><label>ID da transação PayPal concluída</label><input name="reference" maxlength="120" required><label class="row"><input type="checkbox" name="checked" value="yes" required> Conferi o crédito concluído, destinatário, valor e ausência de reversão ou retenção no PayPal.</label><button name="action" value="paid">Registrar pagamento concluído</button></form><hr><form method="post">'.$base.'<input type="hidden" name="entry" value="'.sm_h($pending['entry']).'"><label class="row"><input type="checkbox" name="checked" value="yes" required> Confirmei que não houve transferência ou que foi integralmente devolvida.</label><button class="secondary" name="action" value="cancel">Cancelar reserva</button></form></section>';
  }else if($finance['email']!==''&&(float)$totals['available']>0){
   $body.='<section class="card"><h2>Reservar pagamento PayPal</h2><form method="post">'.$base.'<label>Valor do pagamento (USD)</label><input name="amount" inputmode="decimal" required value="'.sm_h($totals['available']).'"><label class="row"><input type="checkbox" name="checked" value="yes" required> Conferi saldo, conta de destino e capacidade de pagamento.</label><button name="action" value="reserve">Reservar valor</button></form></section>';
  }
  $body.='<section class="card"><h2>Últimos 30 registros financeiros</h2><div class="scroll"><table><thead><tr><th>Data UTC</th><th>Tipo</th><th>Valor USD</th><th>Status</th><th>Referência</th></tr></thead><tbody>';
  $names=['credited'=>'Receita registrada','pending'=>'Reservado','paid'=>'Pago','cancelled'=>'Cancelado'];
  foreach($finance['history'] as $row)$body.='<tr><td>'.sm_h(gmdate('Y-m-d H:i:s',(int)$row['created'])).'</td><td>'.($row['kind']==='credit'?'Receita':'Pagamento').'</td><td>US$ '.sm_h($row['amount']).'</td><td>'.sm_h($names[$row['status']]??$row['status']).'</td><td>'.sm_h($row['reference']??'—').'</td></tr>';
  $body.='</tbody></table></div></section>';
  sm_page($body);
 }
 $q=$_GET['q']??'';if(!is_string($q)||strlen($q)>160)$q='';$q=ltrim(trim($q),'@');
 $page=filter_input(INPUT_GET,'page',FILTER_VALIDATE_INT,['options'=>['min_range'=>1,'max_range'=>10000000]])?:1;
 $like='%'.strtr($q,['\\'=>'\\\\','%'=>'\\%','_'=>'\\_']).'%';
 $where=$q===''?'':" WHERE (id=? OR handle LIKE ? ESCAPE '\\' OR name LIKE ? ESCAPE '\\')";
 $params=$q===''?[]:[$q,$like,$like];$params[]=($page-1)*30;
 $rows=run($db,'SELECT id,handle,name FROM profiles'.$where.' ORDER BY last_seen DESC,id LIMIT 31 OFFSET ?',$params)->fetchAll();$more=count($rows)>30;if($more)array_pop($rows);
 $body=$message!==''?'<div class="alert'.($error?' error':'').'" role="status">'.sm_h($message).'</div>':'';
 $body.='<section class="card"><h2>Sistema de Monetização Imediata do Produtor de Conteúdo</h2><p><strong class="goal">150 seguidores aceitos · 25 vídeos públicos distintos</strong></p><p>O modo automático libera a elegibilidade ao atingir os dois requisitos sincronizados e deixa de liberar quando eles não forem atendidos. O modo manual permite ativar ou bloquear a monetização. Contas suspensas não recebem o selo ativo.</p><p>CPM de referência informado: US$ 1,28 a US$ 2,95. As receitas comprovadas e os pagamentos manuais via PayPal são registrados no painel financeiro de cada canal. Nenhum pagamento é enviado automaticamente.</p></section>';
 $body.='<section class="card"><h2>Canais e monetização</h2><form method="get" class="row"><label for="q">Pesquisar</label><input id="q" name="q" placeholder="@usuário, nome ou ID" value="'.sm_h($q).'"><button class="secondary">Buscar</button></form><p>Contagens de eventos assinados recebidos pelo diretório, não de métricas de demonstração. Canais offline podem precisar sincronizar seus eventos.</p><div class="scroll"><table><thead><tr><th>Canal</th><th>Seguidores</th><th>Vídeos</th><th>Elegibilidade</th><th>Monetização</th><th>Controle</th></tr></thead><tbody>';
 foreach($rows as $r){
  $s=sm_status($db,$r['id']);$labels=['auto'=>'Automático','enabled'=>'Ativação manual','blocked'=>'Bloqueio manual'];
  $body.='<tr><td><strong>@'.sm_h($r['handle']).'</strong><p>'.sm_h($r['name']).'</p><code>'.sm_h($r['id']).'</code></td><td class="counts">'.$s['followers'].' / '.SM_FOLLOWERS.'</td><td class="counts">'.$s['videos'].' / '.SM_VIDEOS.'</td><td>'.($s['eligible']?'Requisitos atingidos':($s['known']?'Aguardando requisitos':'Perfil suspenso')).'</td><td><span class="'.($s['monetized']?'status':'off').'">'.($s['monetized']?'Monetizado':'Não monetizado').'</span><p>'.sm_h($labels[$s['mode']]).'</p></td><td><form class="row" method="post">'.$token.'<input type="hidden" name="id" value="'.sm_h($r['id']).'"><select name="mode" aria-label="Modo de monetização">';
  foreach($labels as $k=>$label)$body.='<option value="'.sm_h($k).'"'.($s['mode']===$k?' selected':'').'>'.sm_h($label).'</option>';
  $body.='</select><button type="submit">Salvar</button></form><p><a class="btn secondary" href="?channel='.rawurlencode($r['id']).'">Financeiro · PayPal</a></p></td></tr>';
 }
 $body.='</tbody></table></div>'.(!$rows?'<p>Nenhum perfil encontrado.</p>':'').'<div class="nav" style="margin-top:16px">'.($page>1?'<a href="?page='.($page-1).'&amp;q='.rawurlencode($q).'">← Anterior</a>':'').'<span>Página '.$page.'</span>'.($more?'<a href="?page='.($page+1).'&amp;q='.rawurlencode($q).'">Próxima →</a>':'').'</div></section>';
 sm_page($body);
}catch(Throwable $e){error_log('TOOKYS SMIPC: admin unavailable');sm_page('<div class="card">Painel indisponível. Verifique a configuração do administrador e do SQLite.</div>',503);}
