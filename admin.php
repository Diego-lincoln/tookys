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
$vault=$GLOBALS['tookys_vault'];
try{$hash=tk_admin_hash($vault);if($hash==='')tk_admin_bootstrap($vault);session_save_path($vault['sessions']);}catch(Throwable $e){admin_fail('Configuração administrativa privada indisponível.',503);}
ini_set('session.use_strict_mode','1');
ini_set('session.use_only_cookies','1');
session_name('TOOKYSADMIN');
session_set_cookie_params(['lifetime'=>0,'path'=>rtrim(dirname($_SERVER['SCRIPT_NAME']??'/admin.php'),'/').'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
if(!session_start())admin_fail('Sessão administrativa indisponível.',503);
$now=time();
$method=$_SERVER['REQUEST_METHOD']??'GET';
if(!in_array($method,['GET','POST'],true))admin_fail('Método inválido.',405);
if(!isset($_SESSION['csrf']))$_SESSION['csrf']=bin2hex(random_bytes(32));
$csrf=(string)$_SESSION['csrf'];$auth=$hash!==''&&isset($_SESSION['admin_at'],$_SESSION['admin_key'])&&$now-(int)$_SESSION['admin_at']<1200&&hash_equals(hash('sha256',$hash),(string)$_SESSION['admin_key']);
function admin_token(string $csrf): string{return '<input type="hidden" name="csrf" value="'.ae($csrf).'">';}
// Contacts and review fingerprints are in the same private SQLite database.
function admin_read_record(PDO $db,string $id): ?array {$r=run($db,'SELECT * FROM retained_contacts WHERE id=?',[$id])->fetch();return $r?:null;}
function admin_fingerprint(PDO $db,array $r): string {return retained_fingerprint($db,$r);}
function admin_redirect(string $msg): never {$_SESSION['flash']=$msg;header('Location: admin.php',true,303);exit;}
if($method==='POST'){
 if(!is_string($_POST['csrf']??null)||!hash_equals($csrf,$_POST['csrf']))admin_fail('Sessão inválida. Reabra o painel.',403);
 $action=$_POST['action']??'';
 if($action==='setup'){
  if($hash!=='')admin_fail('Administração já configurada.',403);
  rate($db,'tookys-admin-setup:'.($_SERVER['REMOTE_ADDR']??'unknown'),5,$now);
  $token=$_POST['token']??'';$pw=$_POST['password']??'';$confirm=$_POST['confirm']??'';
  if(!is_string($token)||!is_string($pw)||!is_string($confirm)||$pw!==$confirm||!tk_admin_bootstrap($vault,trim($token),$pw))admin_fail('Token ou senha inválidos. Use uma senha nova de 12 a 72 bytes.',403);
  session_regenerate_id(true);admin_redirect('Senha administrativa configurada. Entre com sua nova senha.');
 }
 if($action==='login'){
  $pw=$_POST['password']??'';
  if(!is_string($pw)||strlen($pw)>1024)admin_fail('Credencial inválida.',403);
  // Database-backed rate limit persists across new cookies; no password is logged.
  run($db,'DELETE FROM rate WHERE expires<=?',[$now]);
  rate($db,'tookys-admin-login:'.($_SERVER['REMOTE_ADDR']??'unknown'),5,$now);
  if($hash===''||!password_verify($pw,$hash)){http_response_code(403);admin_page('Acesso restrito','<section class="card login warning">Senha administrativa incorreta. <a href="admin.php">Tentar novamente</a>.</section>');}
  session_regenerate_id(true);$_SESSION=['csrf'=>bin2hex(random_bytes(32)),'admin_at'=>$now,'admin_key'=>hash('sha256',$hash)];admin_redirect('Acesso administrativo autenticado.');
 }
 if(!$auth)admin_fail('Autentique-se antes de realizar esta operação.',403);
 if($action==='logout'){$_SESSION=[];session_destroy();setcookie(session_name(),'',time()-3600,session_get_cookie_params()['path'],'',true,true);header('Location: admin.php',true,303);exit;}
 $_SESSION['admin_at']=$now;
 try{
  if($action==='federation-setting'){
   $mode=$_POST['mode']??'';
   if(federation_canonical()||!in_array($mode,['on','off'],true))admin_redirect('Opção indisponível nesta instalação.');
   federation_setting($db,$mode==='on');
   admin_redirect($mode==='on'?'Vinculação ativada para novos cadastros e edições assinadas.':'Vinculação desativada. Novos perfis não serão enviados.');
  }
  if($action==='federation-retry'){
   if(federation_canonical())admin_redirect('Esta é a instalação principal.');
   $id=$_POST['id']??'';
   if(!idok($id))admin_redirect('Identidade inválida.');
   $sent=federation_send($db,$id,true);
   admin_redirect($sent?'Diretório principal atualizado.':'Envio pendente. Consulte o status abaixo.');
  }
  if(in_array($action,['block-profile','unblock-profile'],true)){
   $id=$_POST['id']??'';if(!idok($id))admin_redirect('Perfil inválido.');
   moderation_change($db,$id,$action==='block-profile',$now);
   admin_redirect($action==='block-profile'?'Perfil bloqueado. Sessões encerradas e conteúdo ocultado no TOOKYS.':'Perfil desbloqueado. O titular poderá conectar e publicar novamente.');
  }
  if($action==='import'){
   if(!registration_ready($db))admin_redirect('Proteção de cadastro indisponível. Resolva a migração antes de importar.');
   $code=trim((string)($_POST['profile_code']??''));
   if(strlen($code)>95000||!str_starts_with($code,'SYNK-PERFIL1.'))admin_redirect('Código de perfil inválido. Cole o código assinado completo.');
   $raw=base64_decode(substr($code,strlen('SYNK-PERFIL1.')),true);if($raw===false)admin_redirect('Código de perfil inválido.');
   [$card,$pem]=cardcheck(json_decode($raw,true,32,JSON_THROW_ON_ERROR));$id=$card['author'];$db->beginTransaction();
   moderation_assert($db,$id);
   $old=run($db,'SELECT seq,handle FROM profiles WHERE id=?',[$id])->fetch();
   if(run($db,'SELECT 1 FROM deleted_identities WHERE id=?',[$id])->fetchColumn()){$db->rollBack();admin_redirect('Identidade excluída definitivamente.');}
   if(!$old||($card['seq']>(int)$old['seq']&&$old['handle']!==$card['payload']['handle']))registration_handle($db,$id,$card['payload']['handle']);
   // Existing, newer records and last_seen are preserved. Imported profiles are offline.
   if(!$old)run($db,'INSERT INTO profiles(id,handle,name,seq,card,last_seen) VALUES(?,?,?,?,?,0)',[$id,$card['payload']['handle'],$card['payload']['name'],$card['seq'],jsonc($card)]);
   elseif($card['seq']>(int)$old['seq'])run($db,'UPDATE profiles SET handle=?,name=?,seq=?,card=? WHERE id=?',[$card['payload']['handle'],$card['payload']['name'],$card['seq'],jsonc($card),$id]);
   $db->commit();admin_redirect($old?'Perfil já conhecido; registro preservado ou atualizado.':'Perfil assinado importado ao diretório (offline até seu proprietário conectar).');
  }
  if($action==='verification-issue'){
   $id=$_POST['id']??'';$channel=$_POST['channel']??'';
   if(!idok($id)||!verification_channel($channel)||!retention_ready())admin_redirect('Solicitação inválida.');
   moderation_assert($db,$id);$delivery=verification_issue($db,$id,$channel,$now);
   $label=$channel==='email'?'E-mail':'WhatsApp';
   admin_page('Enviar código de verificação','<section class="card"><h2>'.ae($label).'</h2><p>Envie manualmente ao contato registrado: <b>'.ae($delivery['destination']).'</b></p><p>Mensagem para copiar e enviar:</p><textarea readonly>'.ae('TOOKYS — seu código de verificação é '.$delivery['code'].'. Válido por 30 minutos. Não compartilhe com ninguém.').'</textarea><p class="warning">Este código é mostrado apenas nesta tela. A conta só será verificada quando o usuário informar o código correto. Não compartilhe com terceiros.</p><a class="btn" href="admin.php">Voltar ao painel</a></section>');
  }
  if($action==='review'){
   $id=$_POST['id']??'';$v=$_POST['review']??'';if(!idok($id)||!in_array($v,['pending','email','phone','both'],true))admin_redirect('Registro inválido.');
   if(!retention_ready())admin_redirect('Migração de contatos pendente.');moderation_assert($db,$id);$r=admin_read_record($db,$id);if(!$r)admin_redirect('Não há registro de contato autorizado para esse ID.');
   // A review is an administrative note, not an identity proof or active verification.
   run($db,'INSERT INTO tookys_admin_reviews(id,fingerprint,reviewed,updated) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET fingerprint=excluded.fingerprint,reviewed=excluded.reviewed,updated=excluded.updated',[$id,admin_fingerprint($db,$r),$v,$now]);admin_redirect('Conferência manual registrada. Nenhum código enviado.');
  }
  admin_fail('Operação inválida.',400);
 }catch(Throwable $e){if($db->inTransaction())$db->rollBack();if(moderation_error($e))admin_redirect(TOOKYS_BLOCK_MESSAGE);if($conflict=registration_conflict($e))admin_redirect($conflict);admin_redirect('Não foi possível executar a operação. Verifique os dados e tente novamente.');}
}
if(!$auth){
 if($hash==='')admin_page('Configuração segura','<section class="card login"><h2>Configure a nova senha administrativa</h2><p>No gerenciador de arquivos da hospedagem, abra a pasta privada indicada no manual. O índice .tk-vault-index.json informa o nome do arquivo setup. Leia o token nesse arquivo privado.</p><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="setup"><label>Token de configuração<input name="token" required autocomplete="off"></label><label>Nova senha (mín. 12 caracteres)<input type="password" name="password" required minlength="12" autocomplete="new-password"></label><label>Confirme a senha<input type="password" name="confirm" required minlength="12" autocomplete="new-password"></label><button type="submit">Configurar senha</button></form></section>');
 unset($_SESSION['admin_at'],$_SESSION['admin_key']);
 admin_page('Acesso restrito','<section class="card login"><h2>Entrar como administrador</h2><p>Este painel contém dados pessoais registrados com consentimento. Use apenas sua credencial administrativa.</p><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="login"><label for="pw">Senha administrativa</label><input id="pw" type="password" name="password" autocomplete="current-password" required maxlength="1024"><p></p><button type="submit">Entrar</button></form></section>');
}
$_SESSION['admin_at']=$now;$flash=$_SESSION['flash']??'';unset($_SESSION['flash']);
try{
 $total=(int)run($db,'SELECT COUNT(*) FROM profiles')->fetchColumn();
 $blockedTotal=(int)run($db,'SELECT COUNT(*) FROM moderated_profiles')->fetchColumn();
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
 $list=run($db,'SELECT p.id,p.handle,p.name,p.seq,p.last_seen,c.id AS contact_id,c.email,c.telefone,c.data,c.atualizado_em,c.status,c.codigo_ativacao_email,c.codigo_ativacao_whatsapp,r.reviewed,m.blocked_at FROM profiles p LEFT JOIN moderated_profiles m ON m.id=p.id LEFT JOIN retained_contacts c ON c.id=p.id LEFT JOIN tookys_admin_reviews r ON r.id=c.id AND r.fingerprint=c.review_fingerprint'.$where.' ORDER BY p.last_seen DESC,p.handle,p.id LIMIT 50 OFFSET '.$offset,$args)->fetchAll();
 $body='<div class="row" style="justify-content:space-between;margin-bottom:16px"><div class="row"><a class="btn secondary" href="./">Abrir rede social</a><a class="btn secondary" href="crypto-admin.php">Cripto Tookys</a></div><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="logout"><button class="secondary">Sair</button></form></div>';
 if($flash!=='')$body.='<div class="alert">'.ae($flash).'</div>';
 $body.='<div class="alert'.(retention_ready()?'':' warning').'">'.(retention_ready()?'Contatos no SQLite • migração concluída • sem teto fixo de perfis.':ae($GLOBALS['retention_migration_warning']??'Migração de contatos pendente.')).'</div>';
 $body.='<div class="stats"><div class="stat"><strong>'.$total.'</strong><span>Perfis conhecidos</span></div><div class="stat"><strong>'.$online.'</strong><span>Online recentemente</span></div><div class="stat"><strong>'.$retainedTotal.'</strong><span>Registros de contato autorizados</span></div><div class="stat"><strong>'.$reviewed.'</strong><span>Contatos conferidos manualmente</span></div><div class="stat"><strong>'.$blockedTotal.'</strong><span>Perfis bloqueados</span></div></div>';
 if(federation_canonical()){
  $federated=(int)run($db,'SELECT COUNT(*) FROM federation_imports')->fetchColumn();
  $body.='<section class="card"><h2>Open Social Network Protocol · Diretório principal</h2><p>Recebe perfis públicos assinados de instalações independentes. Perfis importados não são contabilizados como online sem sessão local.</p><strong>'.ae($federated).' perfis federados recebidos</strong></section>';
 }else{
  $enabled=federation_enabled($db);$source=federation_source();
  $sent=(int)run($db,'SELECT COUNT(*) FROM federation_sent')->fetchColumn();
  $pending=(int)run($db,'SELECT COUNT(*) FROM federation_outbox')->fetchColumn();
  $body.='<section class="card"><h2>Vinculação de nós · TOOKYS</h2><p>Instalação: '.ae($source?:'URL HTTPS não identificada').'<br>Destino: https://tookys.com/</p><p>Vincular replica somente o cartão público assinado (ID, @usuário, nome, bio, foto e chave pública). E-mail, telefone, códigos, chaves privadas e vídeos não são enviados. A desvinculação interrompe novos envios, mas não apaga cópias já enviadas. A exclusão assinada da conta solicita a retirada do perfil federado.</p>';
  if($source!=='')$body.='<form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="federation-setting"><label for="federationMode">Conectar ao diretório principal</label><select id="federationMode" name="mode"><option value="off"'.(!$enabled?' selected':'').'>NÃO VINCULAR NÓS À TOOKYS</option><option value="on"'.($enabled?' selected':'').'>VINCULAR NÓS À TOOKYS</option></select><p><button>Salvar configuração</button></p></form>';
  else $body.='<p class="warning">Configure TOOKYS_INSTANCE_URL com a URL HTTPS base da instalação, terminando em /.</p>';
  $body.='<p>Perfis enviados: '.ae($sent).' · Operações pendentes: '.ae($pending).'</p>';
  if($pending){$body.='<details><summary>Fila de sincronização (primeiras 50)</summary>';
   foreach(run($db,'SELECT id,kind,attempts,error FROM federation_outbox ORDER BY next_attempt LIMIT 50')->fetchAll() as $row){
    $body.='<form method="post" class="row" style="padding:10px 0;border-bottom:1px solid #303b48">'.admin_token($csrf).'<input type="hidden" name="action" value="federation-retry"><input type="hidden" name="id" value="'.ae($row['id']).'"><div><code>'.ae(substr($row['id'],0,16)).'…</code><br><small>'.ae($row['kind']==='withdraw'?'Retirada':'Envio').' · '.ae($row['attempts']).' tentativa(s) · '.ae($row['error']).'</small></div><button class="secondary">Tentar novamente</button></form>';
   }$body.='</details>';
  }
  $body.='</section>';
 }
 $dup=registration_conflict_counts($db);
 $body.='<section class="card"><h2>Proteção de cadastro</h2>';
 if(!$dup)$body.='<p class="warning">Proteção aguardando conclusão da migração privada. Novos cadastros estão bloqueados.</p>';
 else{
  $body.='<p>Novos cadastros e alterações não podem reutilizar usuário, e-mail ou telefone de outra identidade.</p><div class="stats">';
  foreach(['handle'=>'Usuários duplicados','email'=>'E-mails duplicados','phone'=>'Telefones duplicados'] as $k=>$label)$body.='<div class="stat"><strong>'.$dup[$k].'</strong><span>'.ae($label).' (grupos antigos)</span></div>';
  $body.='</div>';
  if(array_sum($dup)>0){
   $body.='<p class="warning">Conflitos anteriores foram preservados. Peça aos titulares que editem seus cadastros e escolham dados exclusivos. Nenhuma conta é apagada automaticamente.</p>';
   $duplicates=run($db,"WITH all_keys AS (SELECT id,email_key AS k,'email' AS kind FROM registration_contacts UNION SELECT id,email_key,'email' FROM contact_index UNION SELECT id,phone_key,'phone' FROM registration_contacts UNION SELECT id,phone_key,'phone' FROM contact_index UNION SELECT id,lower(handle),'handle' FROM profiles UNION SELECT r.id,lower(r.usuario),'handle' FROM retained_contacts r WHERE NOT EXISTS(SELECT 1 FROM profiles p WHERE p.id=r.id)), bad AS (SELECT kind,k FROM all_keys GROUP BY kind,k HAVING COUNT(*)>1) SELECT DISTINCT a.id,p.handle,a.kind FROM all_keys a JOIN bad b ON a.kind=b.kind AND a.k=b.k LEFT JOIN profiles p ON p.id=a.id ORDER BY a.kind,p.handle,a.id LIMIT 100")->fetchAll();
   $body.='<details><summary>Contas em conflito (primeiras 100 ocorrências)</summary><ul>';
   foreach($duplicates as $v)$body.='<li>'.ae($v['kind']).' · <a href="admin.php?q='.rawurlencode($v['id']).'">'.ae('@'.($v['handle']??'sem perfil')).' · '.ae(substr($v['id'],0,12)).'…</a></li>';
   $body.='</ul></details>';
  }else $body.='<p class="online">Nenhuma duplicidade conhecida no diretório privado.</p>';
 }
 $body.='</section>';
 // Pending queue: paginated directory remains available for all accounts.
 $pendingTotal=(int)run($db,"SELECT COUNT(*) FROM contact_verifications v JOIN retained_contacts c ON c.id=v.id WHERE v.issued_at IS NULL AND v.verified_at IS NULL AND v.id NOT IN (SELECT id FROM moderated_profiles)")->fetchColumn();
 $pending=run($db,"SELECT v.id,v.channel,v.requested_at,p.handle,c.email,c.telefone FROM contact_verifications v JOIN retained_contacts c ON c.id=v.id JOIN profiles p ON p.id=v.id WHERE v.issued_at IS NULL AND v.verified_at IS NULL AND v.id NOT IN (SELECT id FROM moderated_profiles) ORDER BY v.requested_at ASC,v.id,v.channel LIMIT 50")->fetchAll();
 $body.='<section class="card"><h2>Solicitações de verificação ('.$pendingTotal.')</h2><p>Gere o código somente quando estiver pronto para enviá-lo ao contato cadastrado. Os primeiros 50 pedidos aguardando envio aparecem aqui. Após gerar um código, o próximo pedido aparece.</p>';
 if(!$pending)$body.='<p>Nenhuma solicitação pendente.</p>';
 foreach($pending as $v){
  $label=$v['channel']==='email'?'E-mail':'WhatsApp';$dest=$v['channel']==='email'?$v['email']:$v['telefone'];
  $body.='<form method="post" class="row" style="border-bottom:1px solid #303b48;padding:12px 0">'.admin_token($csrf).'<input type="hidden" name="action" value="verification-issue"><input type="hidden" name="id" value="'.ae($v['id']).'"><input type="hidden" name="channel" value="'.ae($v['channel']).'"><div><b>@'.ae($v['handle']).' · '.ae($label).'</b><small>'.ae($dest).'</small></div><button>Gerar código</button></form>';
 }
 $body.='</section>';
 $body.='<section class="card"><h2>Importar perfil real</h2><p>Cole o código de perfil assinado, inclusive de um canal do domínio anterior. O ID e a assinatura serão conferidos. Não são criadas contas fictícias nem sessões online.</p><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="import"><label for="code">Código público do perfil</label><textarea id="code" name="profile_code" maxlength="95000" required placeholder="SYNK-PERFIL1.…"></textarea><p></p><button>Importar perfil assinado</button></form></section>';
 $body.='<section class="card"><h2>Diretório e registro privado</h2><p>Dados de contato exibidos somente quando existe registro autorizado no banco privado SQLite. A verificação ativa usa códigos novos de uso único. Não existe senha de usuário armazenada. A conferência manual continua sendo uma anotação separada.</p><form method="get" class="row"><input name="q" value="'.ae($q).'" placeholder="Buscar nome, @usuário ou ID"><button>Buscar</button><a class="btn secondary" href="admin.php">Limpar</a></form><p>'.count($list).' de '.$filtered.' perfis encontrados.</p><div class="scroll"><table><thead><tr><th>Perfil / ID</th><th>Conexão</th><th>E-mail / telefone</th><th>Verificação dos contatos</th><th>Conferência manual</th><th>Controle de perfil</th></tr></thead><tbody>';
 foreach($list as $row){
  $id=$row['id'];$r=$row['contact_id']!==null?$row:null;$review=$r?($row['reviewed']??'pending'):'pending';
  $isBlocked=$row['blocked_at']!==null;$last=(int)$row['last_seen'];$body.='<tr><td><b>'.ae($row['name']).'</b><small>@'.ae($row['handle']).'</small><small><code>'.ae($id).'</code></small></td><td>'.($isBlocked?'<strong style="color:#ff9393">Bloqueado</strong>':($last>$now-ONLINE_SECONDS?'<span class="online">Online</span>':($last>0?'Offline':'Importado'))).'<small>'.($last>0?ae(gmdate('d/m/Y H:i',$last).' UTC'):'Sem sessão registrada').'</small></td>';
  if($r){
   $status=verification_status($db,$id,$now);$labels=['unverified'=>'Não verificado','requested'=>'Aguardando código','issued'=>'Código gerado','verified'=>'Verificado','expired'=>'Expirado','locked'=>'Tentativas esgotadas'];
   $body.='<td>'.ae($r['email']??'—').'<small>'.ae($r['telefone']??'—').'</small></td><td><small>E-mail: <b>'.ae($labels[$status['email']['state']]).'</b></small><small>WhatsApp: <b>'.ae($labels[$status['phone']['state']]).'</b></small><small>'.ae($r['data']??'').'</small></td>';

   $body.='<td><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="review"><input type="hidden" name="id" value="'.ae($id).'"><select name="review" aria-label="Conferência manual">'.implode('',array_map(fn($v,$label)=>'<option value="'.ae($v).'"'.($review===$v?' selected':'').'>'.ae($label).'</option>',['pending','email','phone','both'],['Pendente','E-mail conferido','WhatsApp conferido','Ambos conferidos'])).'</select><button class="secondary">Salvar conferência</button></form></td>';
  }else $body.='<td>—</td><td>Sem registro autorizado</td><td>—</td>';
  $body.='<td><form method="post">'.admin_token($csrf).'<input type="hidden" name="action" value="'.($isBlocked?'unblock-profile':'block-profile').'"><input type="hidden" name="id" value="'.ae($id).'"><button class="'.($isBlocked?'':'secondary').'" type="submit">'.($isBlocked?'Desbloquear perfil':'Bloquear perfil').'</button></form>'.($isBlocked?'<small>Bloqueado em '.ae(gmdate('d/m/Y H:i',(int)$row['blocked_at']).' UTC').'</small>':'').'</td>';
  $body.='</tr>';
 }
 if(!$list)$body.='<tr><td colspan="6">Nenhum perfil encontrado.</td></tr>';
 $body.='</tbody></table></div><div class="row" style="margin-top:18px">';
 if($page>1)$body.='<a class="btn secondary" href="?q='.rawurlencode($q).'&amp;page='.($page-1).'">Anterior</a>';
 $body.='<small>Página '.$page.' / '.$pages.'</small>';
 $body.='<form method="get" class="row"><input type="hidden" name="q" value="'.ae($q).'"><input type="number" name="page" min="1" max="'.$pages.'" value="'.$page.'" aria-label="Ir para página" style="width:110px"><button class="secondary">Ir</button></form>';
 if($page<$pages)$body.='<a class="btn secondary" href="?q='.rawurlencode($q).'&amp;page='.($page+1).'">Próxima</a>';
 $body.='</div></section>';admin_page('Administração da rede',$body);
}catch(Throwable $e){admin_fail('Não foi possível ler o diretório privado. Verifique as permissões e a integridade do banco SQLite.',503);}
