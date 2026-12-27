<?php
declare(strict_types=1);
/* Additive TOOKYS exchange-request ledger. No signing keys or payout execution. */
if(!defined('TOOKYS_CRYPTO_CONTEXT') || TOOKYS_CRYPTO_CONTEXT!==true){http_response_code(404);exit;}
const TC_MINT='9oL71DzpFso5wGj9jNWb9nYATuUT2PWui17JKz7iSBhU';
const TC_USDT='Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB';
const TC_TREASURY='8WntE6G7ptbdvoAgY8WzPMeCJLkokYCnAZcipf6U8Z6S';
const TC_TOKEN_PROGRAM='TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA';
const TC_RPC_DEFAULT='https://api.mainnet-beta.solana.com';
const TC_Q_SCALE=10000;
const TC_DEFAULT_RATE_CENTS=432; // 4.32 USDT / TOOKYS.
const TC_MAX_RATE_CENTS=9000000; // 90,000 USDT; quantity*rate stays inside signed int64.
const TC_PAYPAL_EMAIL='diegolincolncampos@gmail.com';
const TC_PIX_KEY='cripto@tookys.com';
const TC_PIX_NAME='Diego Lincoln Campos';
const TC_PIX_BANK='Nubank';
const TC_PIX_QR_SHA='85615d4031c5680cd7b747f4f8bdb014e68feef11b40c280da7484c313ccecaa';
const TC_PIX_FX_MAX=10000000; // 1,000.0000 BRL/USDT, safe integer arithmetic.
const TC_MAX_Q=1000000000000; // 100 million TOOKYS, well below int64 overflow.
function tc_schema(PDO $db): void {
 if(PHP_INT_SIZE<8)throw new RuntimeException('PHP de 64 bits necessário.');
 $db->exec("CREATE TABLE IF NOT EXISTS tookys_crypto_config(id INTEGER PRIMARY KEY CHECK(id=1),enabled INTEGER NOT NULL DEFAULT 0,opened_at INTEGER NOT NULL DEFAULT 0);
 INSERT OR IGNORE INTO tookys_crypto_config(id,enabled,opened_at) VALUES(1,0,0);
 CREATE TABLE IF NOT EXISTS tookys_crypto_orders(
 id TEXT PRIMARY KEY, actor TEXT NOT NULL, side TEXT NOT NULL CHECK(side IN ('buy','sell')),
 qty INTEGER NOT NULL CHECK(qty>0), usdt INTEGER NOT NULL CHECK(usdt>0), wallet TEXT NOT NULL,
 deposit_tx TEXT NOT NULL UNIQUE,payout_tx TEXT UNIQUE,status TEXT NOT NULL CHECK(status IN ('pending','verified','processing','completed','review','refunded')),
 note TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL, updated INTEGER NOT NULL, verified_at INTEGER DEFAULT NULL, verified_slot TEXT DEFAULT NULL,
 payout_slot TEXT DEFAULT NULL, opened_at INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS tc_orders_actor ON tookys_crypto_orders(actor,created DESC);
 CREATE INDEX IF NOT EXISTS tc_orders_status ON tookys_crypto_orders(status,created DESC);
 CREATE TABLE IF NOT EXISTS tookys_crypto_signatures(signature TEXT PRIMARY KEY,order_id TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('deposit','payout','refund')));
 CREATE TABLE IF NOT EXISTS tookys_crypto_audit(id INTEGER PRIMARY KEY AUTOINCREMENT,order_id TEXT NOT NULL,event TEXT NOT NULL,at INTEGER NOT NULL,note TEXT NOT NULL DEFAULT '');
 CREATE INDEX IF NOT EXISTS tc_audit_order ON tookys_crypto_audit(order_id,at);");
 // Add one column without recreating the existing SQLite tables or touching orders.
 $hasRate=static fn()=>in_array('rate_cents',array_column($db->query('PRAGMA table_info(tookys_crypto_config)')->fetchAll(),'name'),true);
 if(!$hasRate())tc_transaction($db,function()use($db,$hasRate){
  if(!$hasRate())$db->exec('ALTER TABLE tookys_crypto_config ADD COLUMN rate_cents INTEGER NOT NULL DEFAULT 432 CHECK(rate_cents BETWEEN 1 AND 9000000)');
 });
 // Add PIX columns without removing or rewriting the earlier Solana ledger.
 $columns=static fn($table)=>array_column($db->query('PRAGMA table_info('.$table.')')->fetchAll(),'name');
 $migrations=[
 'tookys_crypto_config'=>['pix_fx'=>'INTEGER NOT NULL DEFAULT 0 CHECK(pix_fx BETWEEN 0 AND 10000000)','pix_enabled'=>'INTEGER NOT NULL DEFAULT 0 CHECK(pix_enabled IN (0,1))','paypal_enabled'=>'INTEGER NOT NULL DEFAULT 0 CHECK(paypal_enabled IN (0,1))'],
 'tookys_crypto_orders'=>['payment_method'=>"TEXT NOT NULL DEFAULT 'solana' CHECK(payment_method IN ('solana','pix'))",'pix_fx'=>'INTEGER','pix_brl'=>'INTEGER','pix_bank'=>'TEXT','pix_id'=>'TEXT','pix_e2e'=>'TEXT','pix_refund'=>'TEXT','payment_channel'=>"TEXT NOT NULL DEFAULT '' CHECK(payment_channel IN ('','paypal'))",'paypal_usd'=>'INTEGER','paypal_id'=>'TEXT','paypal_payer'=>'TEXT','paypal_ref'=>'TEXT','paypal_refund'=>'TEXT']
 ];
 $missing=false;foreach($migrations as $table=>$fields)if(array_diff(array_keys($fields),$columns($table)))$missing=true;
 if($missing)tc_transaction($db,function()use($db,$columns,$migrations){
  foreach($migrations as $table=>$fields){$have=$columns($table);foreach($fields as $name=>$type)if(!in_array($name,$have,true))$db->exec('ALTER TABLE '.$table.' ADD COLUMN '.$name.' '.$type);}
 });
 $db->exec("CREATE TABLE IF NOT EXISTS tookys_crypto_pix_refs(reference TEXT PRIMARY KEY, order_id TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('deposit','refund')));
 CREATE TABLE IF NOT EXISTS tookys_crypto_paypal_refs(reference TEXT PRIMARY KEY, order_id TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('deposit','refund')));");
}
function tc_transaction(PDO $db, callable $fn): mixed {
 $db->exec('BEGIN IMMEDIATE');
 try{$r=$fn();$db->exec('COMMIT');return $r;}catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
}
function tc_config(PDO $db): array {return run($db,'SELECT enabled,opened_at,rate_cents,pix_fx,pix_enabled,paypal_enabled FROM tookys_crypto_config WHERE id=1')->fetch();}
function tc_enabled(PDO $db): bool {return (int)tc_config($db)['enabled']===1;}
function tc_rate_cents(mixed $raw): int {
 if(!is_string($raw)||!preg_match('/^(0|[1-9][0-9]{0,4})(?:[.,]([0-9]{1,2}))?$/D',trim($raw),$m))throw new InvalidArgumentException('Informe uma cotação em USDT com até duas casas decimais.');
 $cents=(int)$m[1]*100+(int)str_pad($m[2]??'',2,'0');
 if($cents<1||$cents>TC_MAX_RATE_CENTS)throw new InvalidArgumentException('Cotação fora da faixa segura: 0,01 a 90.000,00 USDT.');
 return $cents;
}
function tc_rate_text(int $cents):string{return intdiv($cents,100).'.'.str_pad((string)($cents%100),2,'0',STR_PAD_LEFT);}
function tc_change_rate(PDO $db,int $cents):void {
 if($cents<1||$cents>TC_MAX_RATE_CENTS)throw new InvalidArgumentException('Cotação inválida.');
 tc_transaction($db,function()use($db,$cents){
  $cfg=tc_config($db);
  if((int)$cfg['enabled']===1)throw new DomainException('Pause as negociações antes de alterar a cotação.');
  if((int)$cfg['rate_cents']===$cents)return;
  run($db,'UPDATE tookys_crypto_config SET rate_cents=? WHERE id=1 AND enabled=0',[$cents]);
  tc_audit($db,'config','rate_changed',tc_rate_text((int)$cfg['rate_cents']).' -> '.tc_rate_text($cents).' USDT');
 });
}
// FX is an operator-set BRL amount per USDT, stored at four decimal places.
function tc_pix_fx(mixed $raw):int {
 if(!is_string($raw)||!preg_match('/^(0|[1-9][0-9]{0,3})(?:[.,]([0-9]{1,4}))?$/D',trim($raw),$m))throw new InvalidArgumentException('Informe a cotação USDT/BRL com até quatro casas decimais.');
 $fx=(int)$m[1]*10000+(int)str_pad($m[2]??'',4,'0');
 if($fx<1||$fx>TC_PIX_FX_MAX)throw new InvalidArgumentException('Cotação USDT/BRL fora da faixa técnica.');
 return $fx;
}
function tc_pix_fx_text(int $n):string{return intdiv($n,10000).'.'.str_pad((string)($n%10000),4,'0',STR_PAD_LEFT);}
function tc_pix_qr_ok():bool {return is_file(__DIR__.'/pix.png')&&hash_file('sha256',__DIR__.'/pix.png')===TC_PIX_QR_SHA;}
function tc_pix_ready(array $cfg):bool{return (int)$cfg['pix_enabled']===1&&(int)$cfg['pix_fx']>0&&tc_pix_qr_ok();}
function tc_pix_settings(PDO $db,int $fx,bool $enabled):void {
 if($fx<1||$fx>TC_PIX_FX_MAX)throw new InvalidArgumentException('Cotação USDT/BRL inválida.');
 if($enabled&&!tc_pix_qr_ok())throw new DomainException('O arquivo pix.png não corresponde ao QR Code fornecido. Instale o arquivo correto antes de habilitar.');
 tc_transaction($db,function()use($db,$fx,$enabled){
  $cfg=tc_config($db);if((int)$cfg['enabled']===1)throw new DomainException('Pause as negociações antes de alterar a cotação e habilitação do PIX.');
  run($db,'UPDATE tookys_crypto_config SET pix_fx=?,pix_enabled=? WHERE id=1 AND enabled=0',[$fx,$enabled?1:0]);
  tc_audit($db,'config','pix_settings',tc_pix_fx_text($fx).' BRL/USDT; '.($enabled?'on':'off'));
 });
}
// USDT micro-units times a 4-decimal BRL quote -> centavos, half-up.
// Split the product to avoid int64 overflow even at the existing quantity limit.
function tc_pix_total(int $usdt,int $fx):int {
 if($usdt<1||$fx<1||$fx>TC_PIX_FX_MAX)throw new InvalidArgumentException('Valores PIX inválidos.');
 $c=intdiv($usdt,100000000)*$fx+intdiv(($usdt%100000000)*$fx+50000000,100000000);
 if($c<1)throw new InvalidArgumentException('O valor PIX deve ser de pelo menos R$ 0,01.');
 return $c;
}
function tc_brl_text(int $c):string{return intdiv($c,100).'.'.str_pad((string)($c%100),2,'0',STR_PAD_LEFT);}
function tc_brl_cents(mixed $raw):int {
 if(!is_string($raw)||!preg_match('/^(0|[1-9][0-9]{0,15})(?:[.,]([0-9]{1,2}))?$/D',trim($raw),$m))throw new InvalidArgumentException('Informe o valor recebido em reais, sem separador de milhares e com até duas casas decimais.');
 $c=(int)$m[1]*100+(int)str_pad($m[2]??'',2,'0');if($c<1)throw new InvalidArgumentException('Valor recebido inválido.');return $c;
}
function tc_pix_id(mixed $raw):string {
 if(!is_string($raw))throw new InvalidArgumentException('Informe o ID da transação PIX.');
 $id=trim($raw);
 if(strlen($id)<3||strlen($id)>120||!preg_match('~^[A-Za-z0-9][A-Za-z0-9 ._:/@+-]*$~D',$id)||strcasecmp($id,'P6dvME4ogM')===0)throw new InvalidArgumentException('ID da transação PIX inválido. Use o ID do comprovante bancário, não o identificador fixo do QR Code.');
 return $id;
}
function tc_pix_bank(mixed $raw):string{
 if(!is_string($raw))throw new InvalidArgumentException('Informe o banco pagador.');
 $bank=trim($raw);if(strlen($bank)<2||strlen($bank)>100||!preg_match('/^[\p{L}\p{N} .&()_-]+$/uD',$bank))throw new InvalidArgumentException('Banco pagador inválido.');
 return $bank;
}
function tc_pix_ref(mixed $raw):string {
 if(!is_string($raw)||!preg_match('/^[ED][A-Za-z0-9]{31}$/D',trim($raw)))throw new InvalidArgumentException('Informe o ID EndToEnd de 32 caracteres identificado no extrato bancário.');
 return strtoupper(trim($raw));
}
function tc_pix_request(PDO $db,string $actor,array $req):array{
 if(($req['side']??null)!=='buy')throw new InvalidArgumentException('PIX disponível somente para compra de TOOKYS.');
 $wallet=$req['wallet']??null;if(!tc_base58($wallet,32)||$wallet===TC_TREASURY)throw new InvalidArgumentException('Carteira Solana de recebimento inválida.');
 $q=tc_qty($req['quantity']??null);$rate=tc_rate_cents($req['rate']??null);$fx=tc_pix_fx($req['pix_fx']??null);
 $bank=tc_pix_bank($req['pix_bank']??null);$reference=tc_pix_id($req['txid']??null);
 // A user-provided bank reference is NOT evidence of a paid transaction.
 // The final unique bank EndToEndId is reserved only during manual approval.
 $deposit='pix:'.hash('sha256',strtolower(preg_replace('/\s+/u','',$bank)).'|'.strtoupper(preg_replace('/\s+/','',$reference)));
 return tc_transaction($db,function()use($db,$actor,$wallet,$q,$rate,$fx,$bank,$reference,$deposit){
  $existing=run($db,'SELECT * FROM tookys_crypto_orders WHERE deposit_tx=?',[$deposit])->fetch();
  if($existing){
   if($existing['actor']===$actor&&$existing['payment_method']==='pix'&&$existing['wallet']===$wallet&&(int)$existing['qty']===$q)return $existing;
   throw new DomainException('Este ID de pagamento PIX já está registrado. Contate a administração se necessário.');
  }
  $cfg=tc_config($db);
  if((int)$cfg['enabled']!==1||!tc_pix_ready($cfg))throw new DomainException('Pagamentos PIX indisponíveis. Não envie ativos.');
  if((int)$cfg['rate_cents']!==$rate||(int)$cfg['pix_fx']!==$fx)throw new DomainException('A cotação mudou. Atualize a página. Se já pagou, não envie novamente: contate a administração.');
  $usdt=$q*$rate;$brl=tc_pix_total($usdt,$fx);$id=bin2hex(random_bytes(16));$now=time();
  run($db,"INSERT INTO tookys_crypto_orders(id,actor,side,qty,usdt,wallet,deposit_tx,status,created,updated,opened_at,payment_method,pix_fx,pix_brl,pix_bank,pix_id) VALUES(?,?,'buy',?,?,?,?,'pending',?,?,?,'pix',?,?,?,?)",[$id,$actor,$q,$usdt,$wallet,$deposit,$now,$now,(int)$cfg['opened_at'],$fx,$brl,$bank,$reference]);
  tc_audit($db,$id,'pix_submitted');return tc_get($db,$id);
 });
}
function tc_pix_confirm(PDO $db,array $o,mixed $received,mixed $ref,bool $confirmed):void {
 if(($o['payment_method']??'solana')!=='pix'||!in_array($o['status'],['pending','review'],true)||!$confirmed)throw new DomainException('Confira o pagamento, o pagador e os riscos diretamente no extrato antes de confirmar.');
 $amount=tc_brl_cents($received);$e2e=tc_pix_ref($ref);
 if($e2e[0]!=='E')throw new InvalidArgumentException('Use o EndToEndId do PIX recebido.');
 if($amount!==(int)$o['pix_brl'])throw new DomainException('Valor recebido diferente do valor registrado. Pagamento não processado.');
 tc_transaction($db,function()use($db,$o,$e2e){
  if(run($db,'SELECT 1 FROM tookys_crypto_pix_refs WHERE reference=?',[$e2e])->fetchColumn())throw new DomainException('Este ID bancário já foi utilizado.');
  if(run($db,"UPDATE tookys_crypto_orders SET status='verified',pix_e2e=?,verified_at=?,updated=?,note='' WHERE id=? AND payment_method='pix' AND status IN ('pending','review')",[$e2e,time(),time(),$o['id']])->rowCount()!==1)throw new DomainException('Status já alterado.');
  run($db,"INSERT INTO tookys_crypto_pix_refs(reference,order_id,role) VALUES(?,?,'deposit')",[$e2e,$o['id']]);tc_audit($db,$o['id'],'pix_manually_confirmed','Extrato bancário conferido.');
 });
}
function tc_pix_refund(PDO $db,array $o,mixed $amount,mixed $ref,bool $confirmed):void {
 if(($o['payment_method']??'solana')!=='pix'||!in_array($o['status'],['verified','processing'],true)||!$confirmed||!is_string($o['pix_e2e']??null))throw new DomainException('Confirme o pagamento e a devolução bancária antes de registrar o reembolso.');
 $c=tc_brl_cents($amount);$key=tc_pix_ref($ref);
 if($key[0]!=='D')throw new InvalidArgumentException('Use o identificador bancário da devolução PIX.');
 if($c!==(int)$o['pix_brl'])throw new DomainException('O valor da devolução precisa corresponder ao pagamento confirmado.');
 tc_transaction($db,function()use($db,$o,$key){
  if(run($db,'SELECT 1 FROM tookys_crypto_pix_refs WHERE reference=?',[$key])->fetchColumn())throw new DomainException('Identificador bancário já utilizado.');
  if(run($db,"UPDATE tookys_crypto_orders SET status='refunded',pix_refund=?,updated=?,note='' WHERE id=? AND payment_method='pix' AND status IN ('verified','processing')",[$key,time(),$o['id']])->rowCount()!==1)throw new DomainException('Status já alterado.');
  run($db,"INSERT INTO tookys_crypto_pix_refs(reference,order_id,role) VALUES(?,?,'refund')",[$key,$o['id']]);tc_audit($db,$o['id'],'pix_refund_manually_confirmed','Devolução bancária conferida.');
 });
}
// PayPal is a commercial-payment option for purchases, manually reconciled.
function tc_method(array $o):string {
 return ($o['payment_channel']??'')==='paypal'?'paypal':(($o['payment_method']??'solana')==='pix'?'pix':'solana');
}
function tc_paypal_ready(array $cfg):bool{return (int)($cfg['paypal_enabled']??0)===1;}
function tc_paypal_settings(PDO $db,bool $enabled,bool $approved):void {
 if($enabled&&!$approved)throw new DomainException('Confirme que a sua conta comercial tem autorização do PayPal para operar com criptomoedas.');
 tc_transaction($db,function()use($db,$enabled){
  if(tc_enabled($db))throw new DomainException('Pause as negociações antes de configurar o PayPal.');
  run($db,'UPDATE tookys_crypto_config SET paypal_enabled=? WHERE id=1 AND enabled=0',[$enabled?1:0]);
  tc_audit($db,'config','paypal_settings',$enabled?'on':'off');
 });
}
// Platform conversion: 1 USDT = 1 USD; cents rounded half-up.
function tc_paypal_total(int $usdt):int {
 $c=intdiv($usdt,10000)+intdiv($usdt%10000+5000,10000);
 if($c<1)throw new InvalidArgumentException('Valor mínimo PayPal: US$ 0,01.');
 return $c;
}
function tc_usd_cents(mixed $raw):int {
 if(!is_string($raw)||!preg_match('/^(0|[1-9][0-9]{0,15})(?:[.,]([0-9]{1,2}))?$/D',trim($raw),$m))throw new InvalidArgumentException('Informe o valor em USD com até duas casas decimais.');
 $c=(int)$m[1]*100+(int)str_pad($m[2]??'',2,'0');
 if($c<1)throw new InvalidArgumentException('Valor USD inválido.');
 return $c;
}
function tc_paypal_id(mixed $raw):string {
 if(!is_string($raw)||!preg_match('/^[A-Za-z0-9][A-Za-z0-9_-]{4,119}$/D',trim($raw)))throw new InvalidArgumentException('Informe o ID da transação no comprovante do PayPal.');
 return strtoupper(trim($raw));
}
function tc_paypal_request(PDO $db,string $actor,array $req):array {
 if(($req['side']??null)!=='buy')throw new InvalidArgumentException('PayPal disponível somente para compra de TOOKYS.');
 $wallet=$req['wallet']??null;if(!tc_base58($wallet,32)||$wallet===TC_TREASURY)throw new InvalidArgumentException('Carteira Solana de recebimento inválida.');
 $q=tc_qty($req['quantity']??null);$rate=tc_rate_cents($req['rate']??null);
 $ref=tc_paypal_id($req['txid']??null);
 $payer=$req['paypal_payer']??null;
 if(!is_string($payer)||strlen($payer)>254||!filter_var(trim($payer),FILTER_VALIDATE_EMAIL))throw new InvalidArgumentException('Informe o e-mail da conta PayPal pagadora.');
 $payer=trim($payer);$deposit='paypal:'.hash('sha256',$ref);
 return tc_transaction($db,function()use($db,$actor,$wallet,$q,$rate,$ref,$payer,$deposit){
  $existing=run($db,'SELECT * FROM tookys_crypto_orders WHERE deposit_tx=?',[$deposit])->fetch();
  if($existing){
   if($existing['actor']===$actor&&tc_method($existing)==='paypal'&&$existing['wallet']===$wallet&&(int)$existing['qty']===$q&&strcasecmp($existing['paypal_payer'],$payer)===0)return $existing;
   throw new DomainException('Este ID de pagamento PayPal já está registrado.');
  }
  $cfg=tc_config($db);
  if((int)$cfg['enabled']!==1||!tc_paypal_ready($cfg))throw new DomainException('PayPal indisponível. Não envie pagamento.');
  if((int)$cfg['rate_cents']!==$rate)throw new DomainException('A cotação mudou. Atualize a página. Se já pagou, não envie novamente: contate a administração.');
  $usdt=$q*$rate;$usd=tc_paypal_total($usdt);$id=bin2hex(random_bytes(16));$now=time();
  run($db,"INSERT INTO tookys_crypto_orders(id,actor,side,qty,usdt,wallet,deposit_tx,status,created,updated,opened_at,payment_channel,paypal_usd,paypal_id,paypal_payer) VALUES(?,?,'buy',?,?,?,?,'pending',?,?,?,'paypal',?,?,?)",[$id,$actor,$q,$usdt,$wallet,$deposit,$now,$now,(int)$cfg['opened_at'],$usd,$ref,$payer]);
  tc_audit($db,$id,'paypal_submitted');return tc_get($db,$id);
 });
}
function tc_paypal_confirm(PDO $db,array $o,mixed $received,mixed $reference,bool $confirmed):void {
 if(tc_method($o)!=='paypal'||!in_array($o['status'],['pending','review'],true)||!$confirmed)throw new DomainException('Confira o pagamento comercial recebido diretamente na sua conta PayPal.');
 $amount=tc_usd_cents($received);$ref=tc_paypal_id($reference);
 if($amount!==(int)$o['paypal_usd'])throw new DomainException('Valor bruto em USD diferente do valor registrado. Pagamento não processado.');
 tc_transaction($db,function()use($db,$o,$ref){
  if(run($db,'SELECT 1 FROM tookys_crypto_paypal_refs WHERE reference=?',[$ref])->fetchColumn())throw new DomainException('Este ID PayPal já foi utilizado.');
  if(run($db,"UPDATE tookys_crypto_orders SET status='verified',paypal_ref=?,verified_at=?,updated=?,note='' WHERE id=? AND payment_channel='paypal' AND status IN ('pending','review')",[$ref,time(),time(),$o['id']])->rowCount()!==1)throw new DomainException('Status já alterado.');
  run($db,"INSERT INTO tookys_crypto_paypal_refs(reference,order_id,role) VALUES(?,?,'deposit')",[$ref,$o['id']]);tc_audit($db,$o['id'],'paypal_manually_confirmed','Pagamento comercial conferido.');
 });
}
function tc_paypal_refund(PDO $db,array $o,mixed $amount,mixed $reference,bool $confirmed):void {
 if(tc_method($o)!=='paypal'||!in_array($o['status'],['verified','processing'],true)||!$confirmed||!is_string($o['paypal_ref']??null))throw new DomainException('Confirme a devolução pelo pagamento original no PayPal.');
 $c=tc_usd_cents($amount);$ref=tc_paypal_id($reference);
 if($c!==(int)$o['paypal_usd'])throw new DomainException('O valor da devolução deve corresponder ao pagamento confirmado.');
 tc_transaction($db,function()use($db,$o,$ref){
  if(run($db,'SELECT 1 FROM tookys_crypto_paypal_refs WHERE reference=?',[$ref])->fetchColumn())throw new DomainException('Este ID PayPal já foi utilizado.');
  if(run($db,"UPDATE tookys_crypto_orders SET status='refunded',paypal_refund=?,updated=?,note='' WHERE id=? AND payment_channel='paypal' AND status IN ('verified','processing')",[$ref,time(),$o['id']])->rowCount()!==1)throw new DomainException('Status já alterado.');
  run($db,"INSERT INTO tookys_crypto_paypal_refs(reference,order_id,role) VALUES(?,?,'refund')",[$ref,$o['id']]);tc_audit($db,$o['id'],'paypal_refund_manually_confirmed','Devolução conferida no PayPal.');
 });
}
function tc_base58(mixed $s,int $length): bool {
 if(!is_string($s)||strlen($s)>90||!preg_match('/^[1-9A-HJ-NP-Za-km-z]+$/D',$s))return false;
 $alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
 $bytes=[];$zeros=strspn($s,'1');
 for($i=$zeros;$i<strlen($s);$i++){
  $carry=strpos($alphabet,$s[$i]);if($carry===false)return false;
  for($j=0;$j<count($bytes);$j++){ $carry+=58*$bytes[$j];$bytes[$j]=$carry&255;$carry>>=8; }
  while($carry){$bytes[]=$carry&255;$carry>>=8;if(count($bytes)+$zeros>$length)return false;}
 }
 return count($bytes)+$zeros===$length;
}
function tc_qty(mixed $raw): int {
 if(!is_string($raw)||!preg_match('/^(0|[1-9][0-9]{0,8})(?:\.([0-9]{1,4}))?$/D',$raw,$m))throw new InvalidArgumentException('Quantidade inválida. Utilize até quatro casas decimais.');
 $q=(int)$m[1]*TC_Q_SCALE+(int)str_pad($m[2]??'',4,'0');
 if($q<1||$q>TC_MAX_Q)throw new InvalidArgumentException('Quantidade fora da faixa aceita.');
 return $q;
}
function tc_decimal(int $n,int $scale): string {
 $base=10**$scale;return intdiv($n,$base).($n%$base?'.'.rtrim(str_pad((string)($n%$base),$scale,'0',STR_PAD_LEFT),'0'):'');
}
function tc_public(array $r): array {
 $method=tc_method($r);$pix=$method==='pix';$paypal=$method==='paypal';
 return ['payment_method'=>$method,'usd'=>$paypal?tc_brl_text((int)$r['paypal_usd']):null,'paypal_payer'=>$paypal?$r['paypal_payer']:null,'paypal_refund'=>$paypal?$r['paypal_refund']:null,'brl'=>$pix?tc_brl_text((int)$r['pix_brl']):null,'pix_fx'=>$pix?tc_pix_fx_text((int)$r['pix_fx']):null,'pix_bank'=>$pix?$r['pix_bank']:null,'pix_refund'=>$pix?$r['pix_refund']:null,'id'=>$r['id'],'side'=>$r['side'],'quantity'=>tc_decimal((int)$r['qty'],4),'usdt'=>tc_decimal((int)$r['usdt'],6),'rate'=>tc_rate_text(intdiv((int)$r['usdt'],(int)$r['qty'])),
 'wallet'=>$r['wallet'],'deposit_tx'=>$pix?$r['pix_id']:($paypal?$r['paypal_id']:$r['deposit_tx']),'payout_tx'=>$r['payout_tx'],'status'=>$r['status'],'note'=>$r['note'],
 'created'=>(int)$r['created'],'updated'=>(int)$r['updated'],'verified_at'=>$r['verified_at']===null?null:(int)$r['verified_at']];
}
function tc_get(PDO $db,string $id): ?array {return run($db,'SELECT * FROM tookys_crypto_orders WHERE id=?',[$id])->fetch()?:null;}
function tc_audit(PDO $db,string $id,string $event,string $note=''):void {run($db,'INSERT INTO tookys_crypto_audit(order_id,event,at,note) VALUES(?,?,?,?)',[$id,$event,time(),$note]);}
function tc_request(PDO $db,string $actor,array $req): array {
 $method=$req['payment_method']??'solana';
 if($method==='pix')return tc_pix_request($db,$actor,$req);
 if($method==='paypal')return tc_paypal_request($db,$actor,$req);
 if($method!=='solana')throw new InvalidArgumentException('Método de pagamento inválido.');
 $side=$req['side']??null;$wallet=$req['wallet']??null;$tx=$req['txid']??null;$q=tc_qty($req['quantity']??null);$quotedRate=tc_rate_cents($req['rate']??null);
 if(!in_array($side,['buy','sell'],true)||!tc_base58($wallet,32)||$wallet===TC_TREASURY||!tc_base58($tx,64))throw new InvalidArgumentException('Operação, carteira Solana ou TX-ID inválido.');
 // Do not allow the same proven deposit or payout signature to be attributed twice.
 return tc_transaction($db,function()use($db,$actor,$side,$wallet,$tx,$q,$quotedRate){
  $existing=run($db,'SELECT * FROM tookys_crypto_orders WHERE deposit_tx=?',[$tx])->fetch();
  if($existing){
   if($existing['actor']===$actor&&$existing['side']===$side&&$existing['wallet']===$wallet&&(int)$existing['qty']===$q)return $existing;
   throw new DomainException('Este TX-ID já está registrado.');
  }
  $cfg=tc_config($db);
  if((int)$cfg['enabled']!==1)throw new DomainException('Novas negociações estão pausadas. Não envie ativos.');
  $currentRate=(int)$cfg['rate_cents'];
  if($quotedRate!==$currentRate)throw new DomainException('A cotação mudou. Atualize a página. Se já enviou ativos, não envie novamente e contate a administração.');
  if(run($db,'SELECT 1 FROM tookys_crypto_signatures WHERE signature=?',[$tx])->fetchColumn())throw new DomainException('Este TX-ID já está registrado.');
  $id=bin2hex(random_bytes(16));$now=time();
  run($db,"INSERT INTO tookys_crypto_orders(id,actor,side,qty,usdt,wallet,deposit_tx,status,created,updated,opened_at) VALUES(?,?,?,?,?,?,?,'pending',?,?,?)",
   [$id,$actor,$side,$q,$q*$currentRate,$wallet,$tx,$now,$now,(int)$cfg['opened_at']]);
  run($db,"INSERT INTO tookys_crypto_signatures(signature,order_id,role) VALUES(?,?,'deposit')",[$tx,$id]);
  tc_audit($db,$id,'submitted');
  return tc_get($db,$id);
 });
}
function tc_rpc_tx(string $signature): array {
 // RPC address is operator configuration only, not a request parameter.
 $url=getenv('TOOKYS_SOLANA_RPC')?:TC_RPC_DEFAULT;
 if(!function_exists('curl_init')||!filter_var($url,FILTER_VALIDATE_URL)||strtolower((string)parse_url($url,PHP_URL_SCHEME))!=='https')throw new RuntimeException('RPC Solana indisponível. Configure cURL e um endpoint HTTPS mainnet.');
 $ch=curl_init($url); if($ch===false)throw new RuntimeException('RPC Solana indisponível.');
 $body='';$payload=json_encode(['jsonrpc'=>'2.0','id'=>1,'method'=>'getTransaction','params'=>[$signature,['encoding'=>'jsonParsed','commitment'=>'finalized','maxSupportedTransactionVersion'=>0]]],JSON_THROW_ON_ERROR);
 curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_POSTFIELDS=>$payload,CURLOPT_HTTPHEADER=>['Content-Type: application/json','Accept: application/json'],CURLOPT_FOLLOWLOCATION=>false,CURLOPT_PROTOCOLS=>CURLPROTO_HTTPS,CURLOPT_CONNECTTIMEOUT=>4,CURLOPT_TIMEOUT=>10,CURLOPT_SSL_VERIFYPEER=>true,CURLOPT_SSL_VERIFYHOST=>2,
 CURLOPT_WRITEFUNCTION=>static function($ch,string $chunk)use(&$body){if(strlen($body)+strlen($chunk)>2097152)return 0;$body.=$chunk;return strlen($chunk);}]);
 $ok=curl_exec($ch);$http=curl_getinfo($ch,CURLINFO_RESPONSE_CODE);curl_close($ch);
 if($ok===false||$http!==200)throw new RuntimeException('RPC Solana temporariamente indisponível.');
 try{$j=json_decode($body,true,128,JSON_THROW_ON_ERROR);}catch(Throwable $e){throw new RuntimeException('Resposta inválida do RPC Solana.');}
 if(!is_array($j)||isset($j['error']))throw new RuntimeException('RPC Solana temporariamente indisponível.');
 if(!is_array($j['result']??null))throw new RuntimeException('Transação ainda não localizada com confirmação final.');
 return $j['result'];
}
function tc_atoms(mixed $a): ?int {
 if(!is_string($a)||!preg_match('/^(0|[1-9][0-9]{0,18})$/D',$a))return null;
 $max=(string)PHP_INT_MAX;if(strlen($a)>strlen($max)||(strlen($a)===strlen($max)&&strcmp($a,$max)>0))return null;
 return (int)$a;
}
// Verify an exact standard SPL transfer, owner signer, mint, token-account
// owners, precision and balance changes. No payment is verified by TX-ID alone.
function tc_check_tx(array $r,string $signature,string $from,string $to,string $mint,int $atoms,int $decimals,int $earliest): string {
 $meta=$r['meta']??null;$tx=$r['transaction']??null;
 if(!is_array($meta)||!array_key_exists('err',$meta)||$meta['err']!==null||!is_array($tx)||($tx['signatures'][0]??null)!==$signature)throw new DomainException('Transação inválida ou com falha.');
 if(!is_int($r['blockTime']??null)||$r['blockTime']<$earliest)throw new DomainException('Transação anterior à abertura da operação ou data não confirmada.');
 $keys=$tx['message']['accountKeys']??null;$slot=$r['slot']??null;if(!is_array($keys)||!is_int($slot)||$slot<1)throw new DomainException('Metadados da transação incompletos.');
 $addresses=[];$signer=false;
 foreach($keys as $i=>$key){if(!is_array($key)||!is_string($key['pubkey']??null))continue;$addresses[$i]=$key['pubkey'];if($key['pubkey']===$from&&($key['signer']??false)===true)$signer=true;}
 if(!$signer)throw new DomainException('A carteira informada não assinou a transferência.');
 $balances=[];
 foreach(['preTokenBalances'=>'pre','postTokenBalances'=>'post'] as $field=>$phase){
  if(!is_array($meta[$field]??null))throw new DomainException('Saldos de tokens indisponíveis.');
  foreach($meta[$field] as $b){
   if(($b['mint']??null)!==$mint)continue;
   $index=$b['accountIndex']??null;$owner=$b['owner']??null;$amount=tc_atoms($b['uiTokenAmount']['amount']??null);
   if(!is_int($index)||!isset($addresses[$index])||!is_string($owner)||$amount===null||($b['uiTokenAmount']['decimals']??null)!==$decimals)continue;
   $addr=$addresses[$index];$balances[$addr][$phase]=['owner'=>$owner,'amount'=>$amount];
  }
 }
 $instructions=$tx['message']['instructions']??[];if(!is_array($instructions))throw new DomainException('Instruções inválidas.');
 foreach(($meta['innerInstructions']??[]) as $group)if(is_array($group['instructions']??null))$instructions=array_merge($instructions,$group['instructions']);
 $matches=0;
 foreach($instructions as $ins){
  if(($ins['programId']??null)!==TC_TOKEN_PROGRAM||!in_array($ins['parsed']['type']??null,['transfer','transferChecked'],true))continue;
  $info=$ins['parsed']['info']??[];$src=$info['source']??null;$dst=$info['destination']??null;
  if(!is_string($src)||!is_string($dst)||$src===$dst||($info['authority']??null)!==$from||!isset($balances[$src],$balances[$dst]))continue;
  if(isset($info['mint'])&&$info['mint']!==$mint)continue;
  $n=tc_atoms($info['amount']??($info['tokenAmount']['amount']??null));
  if($n!==$atoms)continue;
  $a=$balances[$src];$b=$balances[$dst];
  if(($a['pre']['owner']??null)!==$from||($b['post']['owner']??null)!==$to||isset($a['post'])&&$a['post']['owner']!==$from||isset($b['pre'])&&$b['pre']['owner']!==$to)continue;
  if($a['pre']['amount']-($a['post']['amount']??0)!==$atoms||$b['post']['amount']-($b['pre']['amount']??0)!==$atoms)continue;
  $matches++;
 }
 if($matches!==1)throw new DomainException('Não foi encontrada uma transferência SPL exata do ativo, valor e carteiras informados.');
 return (string)$slot;
}
function tc_leg(array $o,string $role):array {
 $buy=$o['side']==='buy';$in=$role==='deposit'||$role==='refund';
 $usdt=$in?$buy:!$buy;
 $from=$role==='deposit'?$o['wallet']:TC_TREASURY;$to=$role==='deposit'?TC_TREASURY:$o['wallet'];
 return [$from,$to,$usdt?TC_USDT:TC_MINT,$usdt?(int)$o['usdt']:(int)$o['qty']*100000,$usdt?6:9,$role==='deposit'?(int)$o['opened_at']:(int)$o['created']];
}
function tc_proof(array $o,string $signature,string $role):string {return tc_check_tx(tc_rpc_tx($signature),$signature,...tc_leg($o,$role));}
function tc_verify(PDO $db,array $o):array {
 if(tc_method($o)!=='solana')throw new DomainException('O pagamento deve ser conferido manualmente na conta de recebimento.');
 if(!in_array($o['status'],['pending','review'],true))return $o;
 $slot=tc_proof($o,$o['deposit_tx'],'deposit');
 return tc_transaction($db,function()use($db,$o,$slot){
  $n=run($db,"UPDATE tookys_crypto_orders SET status='verified', verified_at=?,verified_slot=?,updated=?,note='' WHERE id=? AND status IN ('pending','review')",[time(),$slot,time(),$o['id']])->rowCount();
  if($n)tc_audit($db,$o['id'],'deposit_verified','Solana slot '.$slot);
  return tc_get($db,$o['id']);
 });
}
// Status changes are state-checked and never send assets. Final states require
// confirmed on-chain evidence for the return transfer with a globally unique TX-ID.
function tc_admin_update(PDO $db,array $o,string $action,string $note='',string $tx=''):void {
 if($action==='verify'){tc_verify($db,$o);return;}
 if($action==='review'||$action==='processing'){
  $allowed=$action==='review'?['pending']:['verified'];
  if(!in_array($o['status'],$allowed,true))throw new DomainException('Transição de status não permitida.');
  if($action==='review'&&$note==='')throw new InvalidArgumentException('Informe o motivo da análise.');
  tc_transaction($db,function()use($db,$o,$action,$note){
   if(run($db,'UPDATE tookys_crypto_orders SET status=?,note=?,updated=? WHERE id=? AND status=?',[$action,$note,time(),$o['id'],$o['status']])->rowCount()!==1)throw new DomainException('Status alterado em outra sessão.');
   tc_audit($db,$o['id'],$action,$note);
  });return;
 }
 if(tc_method($o)==='paypal'&&$action==='refund')throw new DomainException('Registre a devolução pelo pagamento original no PayPal.');
 if(tc_method($o)==='pix'&&$action==='refund')throw new DomainException('Registre a devolução PIX pelo painel bancário.');
 if(!in_array($action,['complete','refund'],true)||!in_array($o['status'],['verified','processing'],true)||!tc_base58($tx,64))throw new DomainException('Operação ou assinatura de retorno inválida.');
 $role=$action==='refund'?'refund':'payout';$status=$action==='refund'?'refunded':'completed';
 if(run($db,'SELECT 1 FROM tookys_crypto_signatures WHERE signature=?',[$tx])->fetchColumn())throw new DomainException('TX-ID de retorno já registrado.');
 $slot=tc_proof($o,$tx,$role);
 tc_transaction($db,function()use($db,$o,$tx,$role,$status,$slot,$note){
  if(run($db,'SELECT 1 FROM tookys_crypto_signatures WHERE signature=?',[$tx])->fetchColumn())throw new DomainException('TX-ID de retorno já registrado.');
  if(run($db,"UPDATE tookys_crypto_orders SET status=?,payout_tx=?,payout_slot=?,updated=?,note=? WHERE id=? AND status IN ('verified','processing')",[$status,$tx,$slot,time(),$note,$o['id']])->rowCount()!==1)throw new DomainException('Status alterado em outra sessão.');
  run($db,'INSERT INTO tookys_crypto_signatures(signature,order_id,role) VALUES(?,?,?)',[$tx,$o['id'],$role]);tc_audit($db,$o['id'],$status,'Solana slot '.$slot);
 });
}
