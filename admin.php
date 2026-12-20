<?php
declare(strict_types=1);
// Private administrative controller. No public connection or user password is accepted here.
define('TOOKYS_ADMIN_CONTEXT', true);
require __DIR__.'/synk-api.php';
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store, private, max-age=0');
header('Pragma: no-cache');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
header('X-Frame-Options: DENY');
header('X-Robots-Tag: noindex, nofollow, noarchive');
header('Referrer-Policy: no-referrer');
function ae(mixed $s): string {return htmlspecialchars((string)$s,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');}
function admin_page(string $heading,string $body): never {
 echo '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TOOKYS — Administração</title><style>
 :root{color-scheme:dark;font-family:Inter,system-ui,sans-serif;background:#0b0e14;color:#f4f6fa}*{box-sizing:border-box}body{max-width:1440px;margin:auto;padding:clamp(18px,4vw,42px)}header{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:26px}h1{font-size:clamp(24px,3vw,36px);margin:0}h2{margin:0 0 12px;font-size:19px}.brand{font-size:28px;font-weight:900;color:#b7f86b;letter-spacing:-1px}.card{background:#151b25;border:1px solid #303b48;border-radius:16px;padding:20px;margin:0 0 18px}.login{max-width:520px;margin:8vh auto}p,small{color:#a0aaba;line-height:1.5}.muted{color:#a0aaba}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:20px}.stat{background:#151b25;border:1px solid #303b48;padding:18px;border-radius:14px}.stat strong{display:block;font-size:32px;color:#b7f86b}.stat span{font-size:13px;color:#b9c5d6}input,textarea,select{max-width:100%;width:100%;background:#0d131c;border:1px solid #394655;border-radius:9px;padding:12px;color:inherit;font:inherit}textarea{min-height:90px}button,a.btn{display:inline-block;background:#b7f86b;color:#142019;text-decoration:none;font:inherit;font-size:14px;font-weight:800;border:none;border-radius:9px;padding:11px 15px;cursor:pointer}button.secondary,a.btn.secondary{background:#222d3b;color:#f4f6fa}label{display:block;margin:10px 0 6px;font-size:14px;font-weight:700}.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.row>input{flex:1;min-width:180px}.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;text-align:left;font-size:13px;min-width:920px}th{background:#1c2832;color:#b7f86b}td,th{padding:12px 10px;vertical-align:top;border-bottom:1px solid #2c3744}td{overflow-wrap:anywhere}td small{display:block;max-width:240px}td select{min-width:145px;padding:8px;margin:4px 0}td button{font-size:12px;padding:8px 11px}summary{cursor:pointer;color:#b7f86b}code{font-size:12px;color:#c3e1c8;overflow-wrap:anywhere}.alert{background:#24352b;border:1px solid #476d51;padding:12px;border-radius:9px;color:#d6f5dc;margin-bottom:18px}.warning{background:#322a1e;border-color:#645235;color:#f5d5a4}.online{color:#b7f86b;font-weight:700}footer{color:#a0aaba;font-size:12px;margin:24px 0}a{color:#b7f86b}
 </style></head><body><header><div class="brand">TOOKYS<span style="color:#f4f6fa">.</span></div><h1>'.ae($heading).'</h1></header>'.$body.'<footer>Painel privado • não compartilhe dados pessoais, códigos ou arquivos de registro.</footer></body></html>';exit;
}
function admin_fail(string $message,int $status=400): never {http_response_code($status);admin_page('Administração','<div class="card warning">'.ae($message).'</div>');}
if(($_SERVER['HTTPS']??'')!=='on'&&($_SERVER['HTTPS']??'')!=='1'&&($_SERVER['SERVER_PORT']??'')!=='443')admin_fail('O painel exige HTTPS. Ative o certificado na hospedagem.',403);
try{$db=database();}catch(Throwable $e){admin_fail('Armazenamento indisponível. Confira a configuração privada.',503);}
$dir=$GLOBALS['synk_private_data_dir'];
// Credencial administrativa local: somente o hash bcrypt, jamais a senha em texto.
$hash='$2y$12$oxGeVLntUWE60JvZHXBhjewu7d521rjybB5A0vJaLc/I.7.kMT2uy';
ini_set('session.use_strict_mode','1');
ini_set('session.use_only_cookies','1');
session_name('TOOKYSADMIN');
session_set_cookie_params(['lifetime'=>0,'path'=>rtrim(dirname($_SERVER['SCRIPT_NAME']??'/admin.php'),'/').'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
if(!session_start())admin_fail('Sessão administrativa indisponível.',503);
$now=time();
$method=$_SERVER['REQUEST_METHOD']??'GET';
if(!in_array($method,['GET','POST'],true))admin_fail('Método inválido.',405);
if(!isset($_SESSION['csrf']))$_SESSION['csrf']=bin2hex(random_bytes(32));
$csrf=(string)$_SESSION['csrf'];$auth=isset($_SESSION['admin_at'],$_SESSION['admin_key'])&&$now-(int)$_SESSION['admin_at']<1200&&hash_equals(hash('sha256',$hash),(string)$_SESSION['admin_key']);
function admin_token(string $csrf): string{return '<input type="hidden" name="csrf" value="'.ae($csrf).'">';}
// Contacts and review fingerprints are in the same private SQLite database.
function admin_read_record(PDO $db,string $id): ?array {$r=run($db,'SELECT * FROM retained_contacts WHERE id=?',[$id])->fetch();return $r?:null;}
function admin_fingerprint(PDO $db,array $r): string {return retained_fingerprint($db,$r);}
function admin_redirect(string $msg): never {$_SESSION['flash']=$msg;header('Location: admin.php',true,303);exit;}
if($method==='POST'){
 if(!is_string($_POST['csrf']??null)||!hash_equals($csrf,$_POST['csrf']))admin_fail('Sessão inválida. Reabra o painel.',403);
 $action=$_POST['action']??'';
 if($action==='login'){
  $pw=$_POST['password']??'';
  if(!is_string($pw)||strlen($pw)>1024)admin_fail('Credencial inválida.',403);
  // Database-backed rate limit persists across new cookies; no password is logged.
  run($db,'DELETE FROM rate WHERE expires<=?',[$now]);
  rate($db,'tookys-admin-login:'.($_SERVER['REMOTE_ADDR']??'unknown'),5,$now);
  if(!password_verify($pw,$hash)){http_response_code(403);admin_page('Acesso restrito','<section class="card login warning">Senha administrativa incorreta. <a href="admin.php">Tentar novamente</a>.</section>');}
  session_regenerate_id(true);$_SESSION=['csrf'=>bin2hex(random_bytes(32)),'admin_at'=>$now,'admin_key'=>hash('sha256',$hash)];admin_redirect('Acesso administrativo autenticado.');
 }
 if(!$auth)admin_fail('Autentique-se antes de realizar esta operação.',403);
 if($action==='logout'){$_SESSION=[];session_destroy();setcookie(session_name(),'',time()-3600,session_get_cookie_params()['path'],'',true,true);header('Location: admin.php',true,303);exit;}
 $_SESSION['admin_at']=$now;
 try{
  if($action==='import'){
   $code=trim((string)($_POST['profile_code']??''));
   if(strlen($code)>95000||!str_starts_with($code,'SYNK-PERFIL1.'))admin_redirect('Código de perfil inválido. Cole o código assinado completo.');
   $raw=base64_decode(substr($code,strlen('SYNK-PERFIL1.')),true);if($raw===false)admin_redirect('Código de perfil inválido.');
   [$card,$pem]=cardcheck(json_decode($raw,true,32,JSON_THROW_ON_ERROR));$id=$card['author'];$db->beginTransaction();
   $old=run($db,'SELECT seq FROM profiles WHERE id=?',[$id])->fetch();
   if(run($db,'SELECT 1 FROM deleted_identities WHERE id=?',[$id])->fetchColumn()){$db->rollBack();admin_redirect('Identidade excluída definitivamente.');}
   // Existing, newer records and last_seen are preserved. Imported profiles are offline.
   if(!$old)run($db,'INSERT INTO profiles(id,handle,name,seq,card,last_seen) VALUES(?,?,?,?,?,0)',[$id,$card['payload']['handle'],$card['payload']['name'],$card['seq'],jsonc($card)]);
   elseif($card['seq']>(int)$old['seq'])run($db,'UPDATE profiles SET handle=?,name=?,seq=?,card=? WHERE id=?',[$card['payload']['handle'],$card['payload']['name'],$card['seq'],jsonc($card),$id]);
   $db->commit();admin_redirect($old?'Perfil já conhecido; registro preservado ou atualizado.':'Perfil assinado importado ao diretório (offline até seu proprietário conectar).');
  }
  if($action==='verification-issue'){
   $id=$_POST['id']??'';$channel=$_POST['channel']??'';
   if(!idok($id)||!verification_channel($channel)||!retention_ready())admin_redirect('Solicitação inválida.');
   $delivery=verification_issue($db,$id,$channel,$now);
   $label=$channel==='email'?'E-mail':'WhatsApp';
   admin_page('Enviar código de verificação','<section class="card"><h2>'.ae($label).'</h2><p>Envie manualmente ao contato registrado: <b>'.ae($delivery['destination']).'</b></p><p>Mensagem para copiar e enviar:</p><textarea readonly>'.ae('TOOKYS — seu código de verificação é '.$delivery['code'].'. Válido por 30 minutos. Não compartilhe com ninguém.').'</textarea><p class="warning">Este código é mostrado apenas nesta tela. A conta só será verificada quando o usuário informar o código correto. Não compartilhe com terceiros.</p><a class="btn" href="admin.php">Voltar ao painel</a></section>');
  }
  if($action==='review'){
   $id=$_POST['id']??'';$v=$_POST['review']??'';if(!idok($id)||!in_array($v,['pending','email','phone','both'],true))admin_redirect('Registro inválido.');
   if(!retention_ready())admin_redirect('Migração de contatos pendente.');$r=admin_read_record($db,$id);if(!$r)admin_redirect('Não há registro de contato autorizado para esse ID.');
   // A review is an administrative note, not an identity proof or active verification.
   run($db,'INSERT INTO tookys_admin_reviews(id,fingerprint,reviewed,updated) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET fingerprint=excluded.fingerprint,reviewed=excluded.reviewed,updated=excluded.updated',[$id,admin_fingerprint($db,$r),$v,$now]);admin_redirect('Conferência manual registrada. Nenhum código enviado.');
  }
  admin_fail('Operação inválida.',400);
 }catch(Throwable $e){if($db->inTransaction())$db->rollBack();admin_redirect('Não foi possível executar a operação. Verifique os dados e tente novamente.');}
}
if(!$auth){
 unset($_SESSION['admin_at'],$_SESSION['admin_key']);
 admin_page('Acesso restrito','<section class="card login"><h2>Entrar como administrador</h2><p>Este painel contém dados pessoais registrados com consentimento. Use apenas sua credencial administrativa.</p><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="login"><label for="pw">Senha administrativa</label><input id="pw" type="password" name="password" autocomplete="current-password" required maxlength="1024"><p></p><button type="submit">Entrar</button></form></section>');
}
$_SESSION['admin_at']=$now;$flash=$_SESSION['flash']??'';unset($_SESSION['flash']);
try{
 $total=(int)run($db,'SELECT COUNT(*) FROM profiles')->fetchColumn();
 $retainedTotal=(int)run($db,'SELECT COUNT(*) FROM retained_contacts')->fetchColumn();
 $reviewed=(int)run($db,"SELECT COUNT(*) FROM retained_contacts c JOIN tookys_admin_reviews r ON r.id=c.id AND r.fingerprint=c.review_fingerprint WHERE r.reviewed='both'")->fetchColumn();
 $online=(int)run($db,'SELECT COUNT(*) FROM profiles WHERE last_seen>?',[$now-ONLINE_SECONDS])->fetchColumn();
 $q=trim((string)($_GET['q']??''));$q=substr($q,0,120);$page=max(1,(int)($_GET['page']??1));
 $like='%'.str_replace(['\\','%','_'],['\\\\','\\%','\\_'],$q).'%';
 $filtered=$q===''?$total:(int)run($db,"SELECT COUNT(*) FROM profiles WHERE id=? OR handle LIKE ? ESCAPE '\\' OR name LIKE ? ESCAPE '\\'",[$q,$like,$like])->fetchColumn();
 $pages=max(1,(int)ceil($filtered/50));$page=min($page,$pages);$offset=($page-1)*50;
 // Query only the selected page; deterministic ID tie-break prevents unstable pagination.
 $where=$q===''?'':" WHERE p.id=? OR p.handle LIKE ? ESCAPE '\\' OR p.name LIKE ? ESCAPE '\\'";
 $args=$q===''?[]:[$q,$like,$like];
 $list=run($db,'SELECT p.id,p.handle,p.name,p.seq,p.last_seen,c.id AS contact_id,c.email,c.telefone,c.data,c.atualizado_em,c.status,c.codigo_ativacao_email,c.codigo_ativacao_whatsapp,r.reviewed FROM profiles p LEFT JOIN retained_contacts c ON c.id=p.id LEFT JOIN tookys_admin_reviews r ON r.id=c.id AND r.fingerprint=c.review_fingerprint'.$where.' ORDER BY p.last_seen DESC,p.handle,p.id LIMIT 50 OFFSET '.$offset,$args)->fetchAll();
 $body='<div class="row" style="justify-content:space-between;margin-bottom:16px"><a class="btn secondary" href="./">Abrir rede social</a><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="logout"><button class="secondary">Sair</button></form></div>';
 if($flash!=='')$body.='<div class="alert">'.ae($flash).'</div>';
 $body.='<div class="alert'.(retention_ready()?'':' warning').'">'.(retention_ready()?'Contatos no SQLite • migração concluída • sem teto fixo de perfis.':ae($GLOBALS['retention_migration_warning']??'Migração de contatos pendente.')).'</div>';
 $body.='<div class="stats"><div class="stat"><strong>'.$total.'</strong><span>Perfis conhecidos</span></div><div class="stat"><strong>'.$online.'</strong><span>Online recentemente</span></div><div class="stat"><strong>'.$retainedTotal.'</strong><span>Registros de contato autorizados</span></div><div class="stat"><strong>'.$reviewed.'</strong><span>Contatos conferidos manualmente</span></div></div>';
 // Pending queue: paginated directory remains available for all accounts.
 $pendingTotal=(int)run($db,"SELECT COUNT(*) FROM contact_verifications v JOIN retained_contacts c ON c.id=v.id WHERE v.issued_at IS NULL AND v.verified_at IS NULL")->fetchColumn();
 $pending=run($db,"SELECT v.id,v.channel,v.requested_at,p.handle,c.email,c.telefone FROM contact_verifications v JOIN retained_contacts c ON c.id=v.id JOIN profiles p ON p.id=v.id WHERE v.issued_at IS NULL AND v.verified_at IS NULL ORDER BY v.requested_at ASC,v.id,v.channel LIMIT 50")->fetchAll();
 $body.='<section class="card"><h2>Solicitações de verificação ('.$pendingTotal.')</h2><p>Gere o código somente quando estiver pronto para enviá-lo ao contato cadastrado. Os primeiros 50 pedidos aguardando envio aparecem aqui. Após gerar um código, o próximo pedido aparece.</p>';
 if(!$pending)$body.='<p>Nenhuma solicitação pendente.</p>';
 foreach($pending as $v){
  $label=$v['channel']==='email'?'E-mail':'WhatsApp';$dest=$v['channel']==='email'?$v['email']:$v['telefone'];
  $body.='<form method="post" class="row" style="border-bottom:1px solid #303b48;padding:12px 0">'.admin_token($csrf).'<input type="hidden" name="action" value="verification-issue"><input type="hidden" name="id" value="'.ae($v['id']).'"><input type="hidden" name="channel" value="'.ae($v['channel']).'"><div><b>@'.ae($v['handle']).' · '.ae($label).'</b><small>'.ae($dest).'</small></div><button>Gerar código</button></form>';
 }
 $body.='</section>';
 $body.='<section class="card"><h2>Importar perfil real</h2><p>Cole o código de perfil assinado, inclusive de um canal do domínio anterior. O ID e a assinatura serão conferidos. Não são criadas contas fictícias nem sessões online.</p><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="import"><label for="code">Código público do perfil</label><textarea id="code" name="profile_code" maxlength="95000" required placeholder="SYNK-PERFIL1.…"></textarea><p></p><button>Importar perfil assinado</button></form></section>';
 $body.='<section class="card"><h2>Diretório e registro privado</h2><p>Dados de contato exibidos somente quando existe registro autorizado no banco privado SQLite. A verificação ativa usa códigos novos de uso único. Não existe senha de usuário armazenada. A conferência manual continua sendo uma anotação separada.</p><form method="get" class="row"><input name="q" value="'.ae($q).'" placeholder="Buscar nome, @usuário ou ID"><button>Buscar</button><a class="btn secondary" href="admin.php">Limpar</a></form><p>'.count($list).' de '.$filtered.' perfis encontrados.</p><div class="scroll"><table><thead><tr><th>Perfil / ID</th><th>Conexão</th><th>E-mail / telefone</th><th>Verificação dos contatos</th><th>Conferência manual</th></tr></thead><tbody>';
 foreach($list as $row){
  $id=$row['id'];$r=$row['contact_id']!==null?$row:null;$review=$r?($row['reviewed']??'pending'):'pending';
  $last=(int)$row['last_seen'];$body.='<tr><td><b>'.ae($row['name']).'</b><small>@'.ae($row['handle']).'</small><small><code>'.ae($id).'</code></small></td><td>'.($last>$now-ONLINE_SECONDS?'<span class="online">Online</span>':($last>0?'Offline':'Importado')).'<small>'.($last>0?ae(gmdate('d/m/Y H:i',$last).' UTC'):'Sem sessão registrada').'</small></td>';
  if($r){
   $status=verification_status($db,$id,$now);$labels=['unverified'=>'Não verificado','requested'=>'Aguardando código','issued'=>'Código gerado','verified'=>'Verificado','expired'=>'Expirado','locked'=>'Tentativas esgotadas'];
   $body.='<td>'.ae($r['email']??'—').'<small>'.ae($r['telefone']??'—').'</small></td><td><small>E-mail: <b>'.ae($labels[$status['email']['state']]).'</b></small><small>WhatsApp: <b>'.ae($labels[$status['phone']['state']]).'</b></small><small>'.ae($r['data']??'').'</small></td>';

   $body.='<td><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="review"><input type="hidden" name="id" value="'.ae($id).'"><select name="review" aria-label="Conferência manual">'.implode('',array_map(fn($v,$label)=>'<option value="'.ae($v).'"'.($review===$v?' selected':'').'>'.ae($label).'</option>',['pending','email','phone','both'],['Pendente','E-mail conferido','WhatsApp conferido','Ambos conferidos'])).'</select><button class="secondary">Salvar conferência</button></form></td>';
  }else $body.='<td>—</td><td>Sem registro autorizado</td><td>—</td>';
  $body.='</tr>';
 }
 if(!$list)$body.='<tr><td colspan="5">Nenhum perfil encontrado.</td></tr>';
 $body.='</tbody></table></div><div class="row" style="margin-top:18px">';
 if($page>1)$body.='<a class="btn secondary" href="?q='.rawurlencode($q).'&amp;page='.($page-1).'">Anterior</a>';
 $body.='<small>Página '.$page.' / '.$pages.'</small>';
 $body.='<form method="get" class="row"><input type="hidden" name="q" value="'.ae($q).'"><input type="number" name="page" min="1" max="'.$pages.'" value="'.$page.'" aria-label="Ir para página" style="width:110px"><button class="secondary">Ir</button></form>';
 if($page<$pages)$body.='<a class="btn secondary" href="?q='.rawurlencode($q).'&amp;page='.($page+1).'">Próxima</a>';
 $body.='</div></section>';admin_page('Administração da rede',$body);
}catch(Throwable $e){admin_fail('Não foi possível ler o diretório privado. Verifique as permissões e a integridade do banco SQLite.',503);}
