/* Additive TOOKYS crypto request interface. No private keys or signing. */
(()=>{
'use strict';
const MINT='9oL71DzpFso5wGj9jNWb9nYATuUT2PWui17JKz7iSBhU',USDT='Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',TREASURY='8WntE6G7ptbdvoAgY8WzPMeCJLkokYCnAZcipf6U8Z6S',PIX_KEY='cripto@tookys.com',PIX_NAME='Diego Lincoln Campos',PIX_BANK='Nubank',PAYPAL_EMAIL='diegolincolncampos@gmail.com';
Object.assign(I18N,{
 'Cripto Tookys':['Tookys Crypto','Cripto Tookys','Крипто Tookys','Tookys 加密货币'],
 'Comprar e vender TOOKYS':['Buy and sell TOOKYS','Comprar y vender TOOKYS','Купить и продать TOOKYS','买卖 TOOKYS'],
 'Taxa fixa da plataforma':['Fixed platform rate','Tasa fija de la plataforma','Фиксированный курс платформы','平台固定兑换率'],
 'Operação':['Operation','Operación','Операция','操作'],
 'Compra de TOOKYS':['Buy TOOKYS','Comprar TOOKYS','Купить TOOKYS','购买 TOOKYS'],
 'Venda de TOOKYS':['Sell TOOKYS','Vender TOOKYS','Продать TOOKYS','出售 TOOKYS'],
 'Quantidade de TOOKYS':['TOOKYS quantity','Cantidad de TOOKYS','Количество TOOKYS','TOOKYS 数量'],
 'Você envia':['You send','Envías','Вы отправляете','您发送'],
 'Você recebe':['You receive','Recibes','Вы получаете','您接收'],
 'Carteira Solana de origem e retorno':['Solana sending and receiving wallet','Cartera Solana de origen y retorno','Кошелёк Solana для отправки и получения','Solana 发送及接收钱包'],
 'Carteira de recebimento da Tookys':['Tookys receiving wallet','Cartera receptora de Tookys','Кошелёк получателя Tookys','Tookys 收款钱包'],
 'TX-ID da transferência de entrada':['Incoming transfer TX-ID','TX-ID de la transferencia de entrada','TX-ID входящего перевода','入账交易 TX-ID'],
 'Copiar carteira':['Copy wallet','Copiar cartera','Копировать кошелёк','复制钱包'],
 'Registrar negociação':['Register exchange','Registrar negociación','Зарегистрировать обмен','登记兑换'],
 'Meu livro de registros':['My transaction ledger','Mi registro de transacciones','Мой журнал операций','我的交易记录'],
 'Nenhuma negociação registrada.':['No exchanges registered.','No hay negociaciones registradas.','Нет зарегистрированных операций.','暂无兑换记录。'],
 'Atualizar registros':['Refresh records','Actualizar registros','Обновить записи','刷新记录'],
 'Carregando registros…':['Loading records…','Cargando registros…','Загрузка записей…','正在加载记录…'],
 'Mais registros':['More records','Más registros','Ещё записи','更多记录'],
 'Crie seu perfil para registrar e consultar suas negociações.':['Create your profile to register and view exchanges.','Crea tu perfil para registrar y consultar negociaciones.','Создайте профиль для регистрации и просмотра обменов.','创建个人资料以登记和查看兑换。'],
 'Aguardando confirmação':['Awaiting confirmation','Pendiente de confirmación','Ожидает подтверждения','等待确认'],
 'Depósito confirmado':['Deposit confirmed','Depósito confirmado','Депозит подтверждён','入账已确认'],
 'Em análise':['Under review','En revisión','На проверке','审核中'],
 'Em processamento':['Processing','En proceso','В обработке','处理中'],
 'Concluída':['Completed','Completada','Завершено','已完成'],
 'Reembolsada':['Refunded','Reembolsada','Возвращено','已退款'],
 'Depósito':['Deposit','Depósito','Депозит','入账'],
 'Retorno':['Return transfer','Transferencia de retorno','Обратный перевод','回款'],
 'Data':['Date','Fecha','Дата','日期'],
 'Rede: Solana (SPL)':['Network: Solana (SPL)','Red: Solana (SPL)','Сеть: Solana (SPL)','网络：Solana (SPL)'],
 'Contrato TOOKYS no Solscan':['TOOKYS mint on Solscan','Contrato TOOKYS en Solscan','Контракт TOOKYS на Solscan','Solscan 上的 TOOKYS 合约'],
 'USDT oficial na Solana':['Official USDT on Solana','USDT oficial en Solana','Официальный USDT в Solana','Solana 官方 USDT'],
 'A única criptomoeda que valorizou mais de 2.000% em menos de uma semana com a maior pool de liquidez de 2026 e 2027, totalizando 980 milhões de dólares.':['The only cryptocurrency to gain more than 2,000% in less than a week, featuring the largest liquidity pool of 2027—totaling $980 million.','La única criptomoneda que se revalorizó más de un 2.000 % en menos de una semana, con el mayor pool de liquidez de 2027, que suma un total de 980 millones de dólares.','Единственная криптовалюта, которая подорожала более чем на 2000% менее чем за неделю, с крупнейшим пулом ликвидности по состоянию на 2027 год, составляющим 980 миллионов долларов.','该兑换率由 Tookys 周的时间内升值超过 2000% 的加密货币，截至 2027 年拥有最大的流动性池，总额达 9.8 亿美元。'],
 'A transferência é conferida automaticamente na blockchain. A liquidação depende da conferência, das reservas e do envio autorizado pelo administrador; não é automática nesta versão. O retorno é enviado à mesma carteira que assinou o depósito.':['The transfer is automatically checked on-chain. Settlement depends on verification, reserves and an administrator-authorized transfer; it is not automatic in this version. The return goes to the same wallet that signed the deposit.','La transferencia se comprueba automáticamente en la blockchain. La liquidación depende de la verificación, las reservas y el envío autorizado por el administrador; no es automática en esta versión. El retorno va a la misma cartera que firmó el depósito.','Перевод автоматически проверяется в блокчейне. Расчёт зависит от проверки, резервов и перевода, одобренного администратором; в этой версии он не автоматический. Возврат отправляется на тот же кошелёк, подписавший депозит.','系统自动在链上核验转账。结算须经核验、储备确认及管理员授权转账；本版本不自动结算。回款将发送至签署入账的同一钱包。'],
 'Negociações pausadas. Não envie ativos enquanto estiverem pausadas.':['Trading is paused. Do not send assets while paused.','Negociaciones pausadas. No envíes activos mientras estén pausadas.','Обмен приостановлен. Не отправляйте активы до открытия.','兑换已暂停，暂停期间请勿发送资产。'],
 'Negociações abertas. Confira a rede, os ativos e os valores antes de enviar.':['Trading is open. Verify the network, assets and amounts before sending.','Negociaciones abiertas. Comprueba la red, los activos y los importes antes de enviar.','Обмен открыт. Проверьте сеть, активы и суммы перед отправкой.','兑换已开放，发送前请核对网络、资产及金额。'],
 'Verificando disponibilidade… Não envie ativos ainda.':['Checking availability… Do not send assets yet.','Comprobando disponibilidad… No envíes activos todavía.','Проверка доступности… Пока не отправляйте активы.','正在检查可用性，请勿发送资产。'],
 'Serviço indisponível. Não envie ativos.':['Service unavailable. Do not send assets.','Servicio no disponible. No envíes activos.','Сервис недоступен. Не отправляйте активы.','服务暂不可用，请勿发送资产。'],
 'Informe uma quantidade positiva com até quatro casas decimais.':['Enter a positive quantity with up to four decimal places.','Introduce una cantidad positiva con hasta cuatro decimales.','Введите положительное количество (до четырёх знаков после запятой).','请输入最多四位小数的正数。'],
 'Use somente endereços e assinaturas públicas da Solana. Nunca informe sua chave privada ou frase de recuperação.':['Use only public Solana addresses and signatures. Never enter a private key or recovery phrase.','Usa solo direcciones y firmas públicas de Solana. Nunca introduzcas tu clave privada o frase de recuperación.','Используйте только публичные адреса и подписи Solana. Никогда не вводите приватный ключ или фразу восстановления.','仅使用 Solana 公开地址和签名，切勿输入私钥或助记词。'],
 'Confirmo que usei a rede Solana, a carteira própria e os valores exatos, e compreendo a liquidação administrativa.':['I confirm I used Solana, my own wallet and the exact amounts, and understand administrative settlement.','Confirmo que usé Solana, mi propia cartera y los importes exactos, y entiendo la liquidación administrativa.','Подтверждаю сеть Solana, собственный кошелёк и точные суммы; понимаю порядок расчёта администратором.','我确认使用 Solana、本人钱包及准确金额，并理解管理员结算流程。'],
 'Carteira ou TX-ID inválido.':['Invalid wallet or TX-ID.','Cartera o TX-ID inválido.','Некорректный кошелёк или TX-ID.','钱包或交易 TX-ID 无效。'],
 'Pedido registrado. Acompanhe o status no seu livro.':['Request registered. Track its status in your ledger.','Solicitud registrada. Consulta su estado en tu registro.','Заявка зарегистрирована. Следите за статусом в журнале.','申请已登记，请在交易记录中查看状态。'],
 'Não foi possível carregar os registros. Tente atualizar.':['Could not load records. Try refreshing.','No se pudieron cargar los registros. Intenta actualizar.','Не удалось загрузить записи. Попробуйте обновить.','未能加载记录，请尝试刷新。'],
 'Sessão online necessária.':['Online session required.','Se requiere sesión en línea.','Необходима онлайн-сессия.','需要在线会话。'],
 'Copiado.':['Copied.','Copiado.','Скопировано.','已复制。'],
 'Crie ou conecte seu perfil antes de enviar qualquer ativo.':['Create or connect your profile before sending any assets.','Crea o conecta tu perfil antes de enviar activos.','Создайте или подключите профиль перед отправкой активов.','发送资产前请创建或连接个人资料。'],
 'Registrando…':['Registering…','Registrando…','Регистрация…','正在登记…'],
 'Valor total':['Total amount','Importe total','Общая сумма','总额']
});
Object.assign(I18N,{
 'Forma de pagamento':['Payment method','Método de pago','Способ оплаты','支付方式'],
 'PIX (Brasil)':['PIX (Brazil)','PIX (Brasil)','PIX (Бразилия)','PIX（巴西）'],
 'USDT (Solana)':['USDT (Solana)','USDT (Solana)','USDT (Solana)','USDT（Solana）'],
 'Chave PIX':['PIX key','Clave PIX','Ключ PIX','PIX 收款密钥'],
 'Copiar chave PIX':['Copy PIX key','Copiar clave PIX','Копировать ключ PIX','复制 PIX 收款密钥'],
 'Cotação USDT/BRL':['USDT/BRL rate','Tasa USDT/BRL','Курс USDT/BRL','USDT/BRL 兑换率'],
 'Valor exato em reais':['Exact amount in BRL','Importe exacto en reales','Точная сумма в BRL','准确雷亚尔金额'],
 'Carteira Solana para receber TOOKYS':['Solana wallet to receive TOOKYS','Cartera Solana para recibir TOOKYS','Кошелёк Solana для получения TOOKYS','接收 TOOKYS 的 Solana 钱包'],
 'Banco pagador':['Sending bank','Banco pagador','Банк отправителя','付款银行'],
 'ID da transação PIX':['PIX transaction ID','ID de la transacción PIX','ID транзакции PIX','PIX 交易编号'],
 'Informe o ID da transação que aparece no comprovante do seu banco. O nome e formato podem variar conforme a instituição. Não informe o identificador fixo do QR Code.':['Enter the transaction ID shown on your bank receipt; its label and format may vary by institution. Do not enter the fixed QR code reference.','Indica el ID de la transacción que aparece en el comprobante de tu banco; el nombre y formato pueden variar según la entidad. No indiques la referencia fija del QR.','Введите ID операции из банковской квитанции; название и формат могут зависеть от банка. Не вводите постоянный идентификатор QR-кода.','请输入银行回执上的交易编号，名称和格式可能因机构而异。请勿填写二维码的固定编号。'],
 'Os pagamentos PIX são conferidos manualmente no extrato bancário antes da liberação dos TOOKYS.':['PIX payments are manually checked against the bank statement before TOOKYS are released.','Los pagos PIX se comprueban manualmente en el extracto bancario antes de liberar TOOKYS.','Платежи PIX вручную сверяются с банковской выпиской перед выдачей TOOKYS.','PIX 付款须与银行账单人工核对后才会发放 TOOKYS。'],
 'ATENÇÃO: pagamentos PIX com valores incorretos ou dados suspeitos não serão processados.':['ATTENTION: PIX payments with incorrect amounts or suspicious data will not be processed.','ATENCIÓN: no se procesarán pagos PIX con importes incorrectos o datos sospechosos.','ВНИМАНИЕ: PIX-платежи с неверной суммой или подозрительными данными не обрабатываются.','注意：金额错误或数据可疑的 PIX 付款将不会处理。'],
 'Bancos podem exibir alertas de segurança para transações com criptomoedas. Se houver alerta, verifique todos os dados antes de confirmar a transação. Confira a chave, o titular, a instituição e o valor final.':["Banks may display security warnings for cryptocurrency transactions. If warned, check all details before confirming the transaction. Check the key, recipient, institution and final amount.", "Los bancos pueden mostrar alertas de seguridad para transacciones con criptomonedas. Si hay una alerta, verifica todos los datos antes de confirmar la transacción. Comprueba la clave, el titular, la institución y el importe final.", "Банки могут показывать предупреждения безопасности при операциях с криптовалютами. При предупреждении проверьте все данные перед подтверждением операции. Проверьте ключ, получателя, учреждение и итоговую сумму.", "银行可能对加密货币交易显示安全警告。如有警告，请在确认交易前核实所有信息。请核对收款密钥、收款人、机构及最终金额。"],
 'Confirme os dados e pague apenas o valor exato exibido. O QR Code não possui valor fixo.':['Confirm the recipient details and pay only the exact amount displayed. The QR code has no fixed amount.','Confirma los datos y paga únicamente el importe exacto mostrado. El código QR no tiene importe fijo.','Проверьте данные и заплатите ровно указанную сумму. QR-код не содержит фиксированной суммы.','确认收款信息，仅支付显示的准确金额。二维码不含固定金额。'],
 'Confirmo que o PIX foi enviado com o valor exato e os dados corretos. Compreendo que a confirmação e a liquidação são manuais.':['I confirm the PIX was sent with the exact amount and correct details. I understand that confirmation and settlement are manual.','Confirmo que envié el PIX con el importe exacto y los datos correctos. Entiendo que la confirmación y liquidación son manuales.','Подтверждаю, что PIX отправлен с точной суммой и правильными данными. Подтверждение и расчёт выполняются вручную.','我确认 PIX 已按准确金额及正确资料发送，并理解付款确认和结算均为人工操作。'],
 'PIX indisponível. Não envie pagamento.':['PIX unavailable. Do not send payment.','PIX no disponible. No envíes el pago.','PIX недоступен. Не отправляйте платёж.','PIX 暂不可用，请勿付款。'],
 'Informe o banco pagador e o ID do comprovante PIX.':['Enter the sending bank and PIX receipt transaction ID.','Indica el banco pagador y el ID del comprobante PIX.','Укажите банк отправителя и ID операции PIX.','请输入付款银行及 PIX 回执交易编号。'],
 'Valor mínimo PIX: R$ 0,01.':['Minimum PIX amount: R$ 0.01.','Importe mínimo PIX: R$ 0,01.','Минимальный PIX: R$ 0,01.','PIX 最低金额：R$ 0.01。'],
 'Devolução PIX':['PIX refund','Devolución PIX','Возврат PIX','PIX 退款']
});
Object.assign(I18N,{
 "PayPal (Internacional)": [
  "PayPal (International)",
  "PayPal (Internacional)",
  "PayPal (международный)",
  "PayPal（国际）"
 ],
 "E-mail de recebimento PayPal": [
  "PayPal receiving email",
  "Correo receptor de PayPal",
  "Email получателя PayPal",
  "PayPal 收款邮箱"
 ],
 "Copiar e-mail PayPal": [
  "Copy PayPal email",
  "Copiar correo PayPal",
  "Скопировать email PayPal",
  "复制 PayPal 邮箱"
 ],
 "Valor exato em dólares (USD)": [
  "Exact amount in dollars (USD)",
  "Importe exacto en dólares (USD)",
  "Точная сумма в долларах (USD)",
  "准确美元金额（USD）"
 ],
 "Taxa fixa da plataforma: 1 USDT = 1 USD. Não é uma cotação de mercado.": [
  "Platform fixed rate: 1 USDT = 1 USD. This is not a market quote.",
  "Tasa fija de la plataforma: 1 USDT = 1 USD. No es una cotización de mercado.",
  "Фиксированный курс платформы: 1 USDT = 1 USD, не рыночный курс.",
  "平台固定兑换率：1 USDT = 1 USD，并非市场报价。"
 ],
 "Use o PayPal para um pagamento comercial internacional em USD. Confira o destinatário e o valor bruto exato. Tarifas e conversão cambial do PayPal podem ser aplicadas.": [
  "Use PayPal for an international commercial payment in USD. Check the recipient and exact gross amount. PayPal fees and currency conversion may apply.",
  "Usa PayPal para un pago comercial internacional en USD. Comprueba el destinatario y el importe bruto exacto. Pueden aplicarse comisiones y conversiones de PayPal.",
  "Используйте PayPal для международного коммерческого платежа в USD. Проверьте получателя и точную сумму до комиссий. Возможны комиссии и конвертация PayPal.",
  "请使用 PayPal 进行国际美元商业付款。核对收款人与准确的付款总额。可能产生 PayPal 手续费及货币兑换费用。"
 ],
 "E-mail da conta PayPal pagadora": [
  "Paying PayPal account email",
  "Correo de la cuenta PayPal pagadora",
  "Email платёжной учётной записи PayPal",
  "PayPal 付款账户邮箱"
 ],
 "ID da transação PayPal": [
  "PayPal transaction ID",
  "ID de la transacción PayPal",
  "ID транзакции PayPal",
  "PayPal 交易编号"
 ],
 "Informe o ID do pagamento no comprovante do PayPal.": [
  "Enter the payment ID from your PayPal receipt.",
  "Indica el ID del pago en el comprobante de PayPal.",
  "Укажите ID платежа из квитанции PayPal.",
  "请输入 PayPal 回执中的付款编号。"
 ],
 "Pagamentos PayPal são conferidos manualmente antes da liberação dos TOOKYS. Pagamentos incorretos, pendentes, em disputa ou suspeitos não serão processados.": [
  "PayPal payments are manually checked before TOOKYS are released. Incorrect, pending, disputed or suspicious payments will not be processed.",
  "Los pagos PayPal se comprueban manualmente antes de liberar TOOKYS. No se procesan pagos incorrectos, pendientes, en disputa o sospechosos.",
  "Платежи PayPal проверяются вручную до выдачи TOOKYS. Неверные, ожидающие, спорные или подозрительные платежи не обрабатываются.",
  "PayPal 付款须人工核验后才会发放 TOOKYS。错误、待处理、有争议或可疑付款不予处理。"
 ],
 "Confirmo que realizei um pagamento comercial via PayPal no valor exato em USD e compreendo que a confirmação e a liquidação são manuais.": [
  "I confirm I made a commercial PayPal payment for the exact USD amount and understand that confirmation and settlement are manual.",
  "Confirmo que realicé un pago comercial vía PayPal por el importe exacto en USD y entiendo que la confirmación y liquidación son manuales.",
  "Подтверждаю коммерческий платёж PayPal на точную сумму в USD и понимаю, что подтверждение и расчёт выполняются вручную.",
  "我确认已通过 PayPal 商业付款支付准确的美元金额，并理解人工确认与结算。"
 ],
 "PayPal indisponível. Não envie pagamento.": [
  "PayPal unavailable. Do not send payment.",
  "PayPal no disponible. No envíes el pago.",
  "PayPal недоступен. Не отправляйте платёж.",
  "PayPal 暂不可用，请勿付款。"
 ],
 "Informe o e-mail pagador e o ID do comprovante PayPal.": [
  "Enter the payer email and PayPal receipt ID.",
  "Indica el correo del pagador y el ID del comprobante PayPal.",
  "Укажите email плательщика и ID квитанции PayPal.",
  "请输入付款账户邮箱及 PayPal 回执编号。"
 ],
 "Devolução PayPal": [
  "PayPal refund",
  "Reembolso PayPal",
  "Возврат PayPal",
  "PayPal 退款"
 ]
});
const tr=s=>esc(T(s)), statuses={pending:'Aguardando confirmação',review:'Em análise',verified:'Depósito confirmado',processing:'Em processamento',completed:'Concluída',refunded:'Reembolsada'};
const apiURL=()=>new URL('crypto-api.php',location.href).href;
const canonical=()=>location.origin==='https://tookys.com'||location.origin==='https://www.tookys.com';
let active=false,epoch=0,identity=null,lang='',config=null,rows=[],more=false,busy=false,accountReady=false,loading=false,notice='',error=false;
let draft={side:'buy',method:'solana',quantity:'1',wallet:'',txid:'',pixBank:'',paypalPayer:'',ack:false};
function rateCents(raw){
 if(typeof raw!=='string')return null;
 const m=/^(0|[1-9][0-9]{0,4})\.([0-9]{2})$/.exec(raw);
 if(!m)return null;const cents=BigInt(m[1])*100n+BigInt(m[2]);
 return cents>=1n&&cents<=9000000n?cents:null;
}
function quote(raw,rate=config?.rate){
 const m=/^(0|[1-9][0-9]{0,8})(?:\.([0-9]{1,4}))?$/.exec(String(raw).trim().replace(',','.'));
 const cents=rateCents(rate);if(!m||cents===null)return null;const q=BigInt(m[1])*10000n+BigInt((m[2]||'').padEnd(4,'0'));
 if(q<1n||q>1000000000000n)return null;
 const decimal=(n,d)=>{const base=10n**BigInt(d),f=(n%base).toString().padStart(d,'0').replace(/0+$/,'');return (n/base).toString()+(f?'.'+f:'');};
 return {quantity:decimal(q,4),usdt:decimal(q*cents,6),micros:q*cents};
}
function fxUnits(raw){
 if(typeof raw!=='string')return null;
 const m=/^(0|[1-9][0-9]{0,3})\.([0-9]{4})$/.exec(raw);if(!m)return null;
 const fx=BigInt(m[1])*10000n+BigInt(m[2]);return fx>0n&&fx<=10000000n?fx:null;
}
function pixTotal(q,raw=config?.pix_fx){
 const fx=fxUnits(raw);if(!q||fx===null)return null;
 const cents=(q.micros*fx+50000000n)/100000000n;
 return cents>0n?(cents/100n).toString()+'.'+(cents%100n).toString().padStart(2,'0'):null;
}
const paypalTotal=q=>pixTotal(q,'1.0000');
const isPaypal=()=>draft.side==='buy'&&draft.method==='paypal';
const paypalAvailable=()=>config?.paypal_enabled===true&&config.paypal_email===PAYPAL_EMAIL;
const isPix=()=>draft.side==='buy'&&draft.method==='pix';
const pixAvailable=()=>config?.pix_enabled===true&&fxUnits(config.pix_fx)!==null&&config.pix_key===PIX_KEY&&config.pix_name===PIX_NAME&&config.pix_bank===PIX_BANK;
function base58(s,length){
 if(typeof s!=='string'||s.length>90||!/^[1-9A-HJ-NP-Za-km-z]+$/.test(s))return false;
 const abc='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
 let n=0n;for(const c of s)n=n*58n+BigInt(abc.indexOf(c));
 const zeros=(/^1*/.exec(s)||[''])[0].length;
 return zeros+(n===0n?0:Math.ceil(n.toString(2).length/8))===length;
}
const format=s=>{const [i,f]=String(s).split('.');try{const locale=LANG_TAGS[uiLanguage]||'en';const base=BigInt(i).toLocaleString(locale);const sep=new Intl.NumberFormat(locale).formatToParts(1.1).find(p=>p.type==='decimal')?.value||'.';return base+(f?sep+f:'');}catch{return String(s);}};
async function call(action,body={},auth=false){
 if(!canonical())throw Error(T('Serviço indisponível. Não envie ativos.'));
 const headers={'Content-Type':'application/json','X-SYNK-Protocol':'4'};
 if(auth){
  if(!me()||!onlineEnabled())throw Error(T('Sessão online necessária.'));
  if(!ONLINE.available)await onlineBoot();
  if(!await onlineRegister()||!ONLINE.token||ONLINE.authId!==me())throw Error(T('Sessão online necessária.'));
  headers['X-SYNK-Token']=ONLINE.token;
 }
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),25000);
 try{
  const res=await fetch(apiURL(),{method:'POST',headers,body:JSON.stringify({action,...body}),credentials:'same-origin',cache:'no-store',signal:ctl.signal});
  const data=await res.json();if(!res.ok||!data.ok)throw Error(data.error||T('Serviço indisponível. Não envie ativos.'));return data;
 }finally{clearTimeout(timer);}
}
const root=()=>document.querySelector('#tookysCrypto');
const field=id=>root()?.querySelector('#'+id);
function readDraft(){
 if(!root())return;
 const side=field('tcSide').value,method=side==='sell'?'solana':field('tcMethod').value;
 if(method!==draft.method||side!==draft.side){field('tcTx').value='';field('tcAck').checked=false;}
 field('tcMethod').value=method;
 draft={side,method,quantity:field('tcQty').value,wallet:field('tcWallet').value,txid:field('tcTx').value,pixBank:field('tcPixBank').value,paypalPayer:field('tcPaypalPayer').value,ack:field('tcAck').checked};
}
const blocked=()=>!!(identity&&window.TOOKYSModeration?.isBlocked(identity,profile(identity)?.handle));
const canSubmit=()=>rateCents(config?.rate)!==null&&config?.enabled===true&&accountReady&&identity&&me()===identity&&!blocked()&&!busy&&(!isPix()||pixAvailable())&&(!isPaypal()||paypalAvailable());
function showNotice(message,isError=false){notice=message;error=isError;paintStatus();}
function paintStatus(){
 const el=field('tcNotice');if(!el)return;
 el.textContent=notice;el.hidden=!notice;el.classList.toggle('tc-error',error);
 const enabled=config?.enabled===true,ready=accountReady&&!blocked();
 const stat=field('tcAvailability');stat.textContent=T(config===null?'Verificando disponibilidade… Não envie ativos ainda.':config?.unavailable?'Serviço indisponível. Não envie ativos.':!enabled?'Negociações pausadas. Não envie ativos enquanto estiverem pausadas.':isPix()&&!pixAvailable()?'PIX indisponível. Não envie pagamento.':isPaypal()&&!paypalAvailable()?'PayPal indisponível. Não envie pagamento.':!ready?'Crie ou conecte seu perfil antes de enviar qualquer ativo.':'Negociações abertas. Confira a rede, os ativos e os valores antes de enviar.');
 stat.classList.toggle('tc-open',enabled&&ready&&(!isPix()||pixAvailable())&&(!isPaypal()||paypalAvailable()));
 field('tcSubmit').disabled=!canSubmit()||!quote(draft.quantity)||(isPix()&&!pixTotal(quote(draft.quantity)))||(isPaypal()&&!paypalTotal(quote(draft.quantity)));field('tcSubmit').textContent=T(busy?'Registrando…':'Registrar negociação');
 field('tcCopy').disabled=!enabled||!ready;
 field('tcPixCopy').disabled=!enabled||!ready||!pixAvailable()||!pixTotal(quote(draft.quantity));
 field('tcPixPay').hidden=!isPix()||field('tcPixCopy').disabled;
 field('tcPaypalCopy').disabled=!enabled||!ready||!paypalAvailable()||!paypalTotal(quote(draft.quantity));
 field('tcPaypalPay').hidden=!isPaypal()||field('tcPaypalCopy').disabled;
}
function paintQuote(){
 const q=quote(draft.quantity),buy=draft.side==='buy',pix=isPix(),paypal=isPaypal(),brl=pix?pixTotal(q):null,usd=paypal?paypalTotal(q):null;
 field('tcRateDisplay').textContent=rateCents(config?.rate)!==null?format(config.rate):'—';
 field('tcMethodGroup').hidden=!buy;
 field('tcMethod').querySelector('option[value="pix"]').disabled=!pixAvailable();
 field('tcMethod').querySelector('option[value="paypal"]').disabled=!paypalAvailable();
 field('tcSolanaPay').hidden=pix||paypal;field('tcPixPay').hidden=!pix||!config?.enabled||!accountReady||blocked()||!pixAvailable()||!brl;field('tcBankGroup').hidden=!pix;
 field('tcPixBank').disabled=!pix;field('tcPixBank').required=pix;
 field('tcPaypalPayerGroup').hidden=!paypal;field('tcPaypalPayer').disabled=!paypal;field('tcPaypalPayer').required=paypal;
 field('tcPixIdHint').hidden=!pix;field('tcSolanaTerms').hidden=pix||paypal;field('tcPixTerms').hidden=!pix;field('tcPaypalTerms').hidden=!paypal;field('tcPaypalHint').hidden=!paypal;
 field('tcWalletLabel').textContent=T(pix||paypal?'Carteira Solana para receber TOOKYS':'Carteira Solana de origem e retorno');
 field('tcTxLabel').textContent=T(pix?'ID da transação PIX':paypal?'ID da transação PayPal':'TX-ID da transferência de entrada');
 field('tcTx').maxLength=pix||paypal?120:90;field('tcTx').placeholder=pix?'ID PIX':paypal?'ID PayPal':'TX-ID';
 field('tcAckLabel').textContent=T(pix?'Confirmo que o PIX foi enviado com o valor exato e os dados corretos. Compreendo que a confirmação e a liquidação são manuais.':paypal?'Confirmo que realizei um pagamento comercial via PayPal no valor exato em USD e compreendo que a confirmação e a liquidação são manuais.':'Confirmo que usei a rede Solana, a carteira própria e os valores exatos, e compreendo a liquidação administrativa.');
 field('tcPixFx').textContent=pixAvailable()?format(config.pix_fx)+' BRL / USDT':'—';
 field('tcPixExact').textContent=brl?'R$ '+format(brl):'—';
 field('tcPaypalExact').textContent=usd?'US$ '+format(usd):'—';
 field('tcSend').textContent=paypal?(usd?'US$ '+format(usd):'—'):pix?(brl?'R$ '+format(brl):'—'):q?format(buy?q.usdt:q.quantity)+' '+(buy?'USDT':'TOOKYS'):'—';
 field('tcReceive').textContent=q?format(buy?q.quantity:q.usdt)+' '+(buy?'TOOKYS':'USDT'):'—';
 paintStatus();
}
function txLink(tx){return tx&&base58(tx,64)?'<a href="https://solscan.io/tx/'+encodeURIComponent(tx)+'" target="_blank" rel="noopener noreferrer"><code>'+esc(tx)+'</code></a>':'—';}
function paintLedger(){
 const el=field('tcLedger');if(!el)return;
 field('tcMore').hidden=!more;field('tcMore').disabled=loading;
 field('tcRefresh').disabled=loading||busy;
 if(!identity){el.innerHTML='<p class="sub">'+tr('Crie seu perfil para registrar e consultar suas negociações.')+'</p>';return;}
 if(!rows.length){el.innerHTML='<p class="sub">'+tr(loading?'Carregando registros…':accountReady?'Nenhuma negociação registrada.':'Não foi possível carregar os registros. Tente atualizar.')+'</p>';return;}
 el.innerHTML=rows.map(r=>{
  const pix=r.payment_method==='pix',paypal=r.payment_method==='paypal';
  return '<article class="tc-entry"><div class="tc-entry-head"><strong>'+tr(r.side==='buy'?'Compra de TOOKYS':'Venda de TOOKYS')+(pix?' · PIX':paypal?' · PayPal':'')+'</strong><span class="tc-state tc-'+esc(statuses[r.status]?r.status:'pending')+'">'+tr(statuses[r.status]||'Em análise')+'</span></div><div class="tc-entry-grid"><div><small>TOOKYS</small><b>'+esc(format(r.quantity))+'</b></div><div><small>'+(pix?'BRL':paypal?'USD':'USDT')+'</small><b>'+esc(pix?'R$ '+format(r.brl):paypal?'US$ '+format(r.usd):format(r.usdt))+'</b></div><div><small>'+tr('Data')+'</small><b>'+esc(new Date(Number(r.created)*1000).toLocaleString(LANG_TAGS[uiLanguage]||'en'))+'</b></div></div><small class="muted">'+tr(pix||paypal?'Carteira Solana para receber TOOKYS':'Carteira Solana de origem e retorno')+'</small><code>'+esc(r.wallet)+'</code><small class="muted">'+tr(pix?'ID da transação PIX':paypal?'ID da transação PayPal':'Depósito')+'</small>'+(pix?'<code>'+esc(r.deposit_tx)+'</code><small class="muted">'+tr('Banco pagador')+': '+esc(r.pix_bank)+'</small>':paypal?'<code>'+esc(r.deposit_tx)+'</code><small class="muted">'+tr('E-mail da conta PayPal pagadora')+': '+esc(r.paypal_payer)+'</small>':txLink(r.deposit_tx))+'<small class="muted">'+tr(r.pix_refund?'Devolução PIX':r.paypal_refund?'Devolução PayPal':'Retorno')+'</small>'+(r.pix_refund?'<code>'+esc(r.pix_refund)+'</code>':r.paypal_refund?'<code>'+esc(r.paypal_refund)+'</code>':txLink(r.payout_tx))+(r.note?'<p class="sub">'+esc(r.note)+'</p>':'')+'</article>';
 }).join('');
}
async function refresh(reset=true){
 if(loading)return;
 const mine=epoch,id=identity;
 loading=true;paintLedger();
 try{
  const c=await call('config');
  if(mine!==epoch||id!==identity||!active)return;
  // Do not accept substituted addresses from a modified endpoint.
  if(c.mint!==MINT||c.usdt_mint!==USDT||c.treasury!==TREASURY||rateCents(c.rate)===null||c.settlement!=='manual')throw Error(T('Serviço indisponível. Não envie ativos.'));
  if(c.pix_enabled===true&&(c.pix_key!==PIX_KEY||c.pix_name!==PIX_NAME||c.pix_bank!==PIX_BANK||fxUnits(c.pix_fx)===null))throw Error(T('PIX indisponível. Não envie pagamento.'));
  if(c.paypal_enabled===true&&c.paypal_email!==PAYPAL_EMAIL)throw Error(T('PayPal indisponível. Não envie pagamento.'));
  const previousRate=config?.rate,previousFx=config?.pix_fx;config=c;
  if(previousRate&&(previousRate!==c.rate||previousFx!==c.pix_fx)){draft.ack=false;if(field('tcAck'))field('tcAck').checked=false;}
  paintQuote();
  if(!id){accountReady=false;rows=[];more=false;return;}
  const result=await call('list',{offset:reset?0:rows.length},true);
  if(mine!==epoch||id!==identity||!active||me()!==id)return;
  rows=reset?result.items:[...rows,...result.items];more=!!result.more;accountReady=true;
 }catch(e){
  if(mine===epoch&&active){if(config===null)config={enabled:false,unavailable:true};accountReady=false;showNotice(e.message||T('Não foi possível carregar os registros. Tente atualizar.'),true);}
 }finally{if(mine===epoch){loading=false;paintQuote();paintLedger();}}
}
async function submit(e){
 e.preventDefault();if(!canSubmit())return;
 readDraft();const quotedRate=config.rate,q=quote(draft.quantity,quotedRate),wallet=draft.wallet.trim(),txid=draft.txid.trim(),mine=epoch;
 if(!q){showNotice(T('Informe uma quantidade positiva com até quatro casas decimais.'),true);return;}
 const pix=isPix(),paypal=isPaypal(),bank=draft.pixBank.trim(),payer=draft.paypalPayer.trim();
 if(!base58(wallet,32)||wallet===TREASURY||(!pix&&!paypal&&!base58(txid,64))){showNotice(T('Carteira ou TX-ID inválido.'),true);return;}
 if(pix&&(!pixAvailable()||!pixTotal(q))){showNotice(T('PIX indisponível. Não envie pagamento.'),true);return;}
 if(pix&&(!/^[A-Za-z0-9][A-Za-z0-9 ._:/@+-]{2,119}$/.test(txid)||txid.toUpperCase()==='P6DVME4OGM'||bank.length<2||bank.length>100)){showNotice(T('Informe o banco pagador e o ID do comprovante PIX.'),true);return;}
 if(paypal&&(!paypalAvailable()||!paypalTotal(q))){showNotice(T('PayPal indisponível. Não envie pagamento.'),true);return;}
 if(paypal&&(!/^[A-Za-z0-9][A-Za-z0-9_-]{4,119}$/.test(txid)||!field('tcPaypalPayer').validity.valid||!payer)){showNotice(T('Informe o e-mail pagador e o ID do comprovante PayPal.'),true);return;}
 if(!draft.ack)return;
 busy=true;paintStatus();
 try{
  const result=await call('submit',{side:draft.side,quantity:q.quantity,rate:quotedRate,wallet,txid,ack:true,payment_method:pix?'pix':paypal?'paypal':'solana',...(pix?{pix_fx:config.pix_fx,pix_bank:bank}:paypal?{paypal_payer:payer}:{})},true);
  if(mine!==epoch||!active)return;
  rows=[result.order,...rows.filter(r=>r.id!==result.order.id)];
  field('tcTx').value='';field('tcAck').checked=false;readDraft();
  showNotice(T('Pedido registrado. Acompanhe o status no seu livro.'));
  paintLedger();await refresh(true);
 }catch(e){if(mine===epoch)showNotice(e.message||T('Serviço indisponível. Não envie ativos.'),true);}
 finally{if(mine===epoch){busy=false;paintStatus();}}
}
function build(main){
 const suspension=main.querySelector('#adminSuspension');
 main.innerHTML=header(T('Cripto Tookys'),T('Comprar e vender TOOKYS'))+
 '<section class="tc-shell" id="tookysCrypto">'+
 '<section class="card tc-market"><div class="tc-market-main"><div><span class="tc-kicker">'+tr('Taxa fixa da plataforma')+'</span><div class="tc-price"><b id="tcRateDisplay">—</b> <span>USDT</span></div><b>1 TOOKYS</b></div><span class="tc-solana">'+tr('Rede: Solana (SPL)')+'</span></div><p class="sub">'+tr('A única criptomoeda que valorizou mais de 2.000% em menos de uma semana com a maior pool de liquidez de 2026 e 2027, totalizando 980 milhões de dólares.')+'</p><div class="tc-links"><a href="https://solscan.io/token/'+MINT+'" target="_blank" rel="noopener noreferrer">'+tr('Contrato TOOKYS no Solscan')+' ↗</a><a href="https://solscan.io/token/'+USDT+'" target="_blank" rel="noopener noreferrer">'+tr('USDT oficial na Solana')+' ↗</a></div></section>'+
 '<section class="card tc-trade"><h2>'+tr('Comprar e vender TOOKYS')+'</h2><div id="tcAvailability" class="tc-availability" role="status"></div><form id="tcForm"><div class="tc-fields"><div><label for="tcSide">'+tr('Operação')+'</label><select id="tcSide"><option value="buy">'+tr('Compra de TOOKYS')+'</option><option value="sell">'+tr('Venda de TOOKYS')+'</option></select></div><div><label for="tcQty">'+tr('Quantidade de TOOKYS')+'</label><input id="tcQty" inputmode="decimal" maxlength="15" required autocomplete="off"></div></div>'+
 '<div id="tcMethodGroup"><label for="tcMethod">'+tr('Forma de pagamento')+'</label><select id="tcMethod"><option value="solana">'+tr('USDT (Solana)')+'</option><option value="pix" disabled>'+tr('PIX (Brasil)')+'</option><option value="paypal" disabled>'+tr('PayPal (Internacional)')+'</option></select></div>'+
 '<div class="tc-summary"><div><span>'+tr('Você envia')+'</span><strong id="tcSend">—</strong></div><span aria-hidden="true">→</span><div><span>'+tr('Você recebe')+'</span><strong id="tcReceive">—</strong></div></div>'+
 '<div class="tc-address" id="tcSolanaPay"><label>'+tr('Carteira de recebimento da Tookys')+'</label><code>'+TREASURY+'</code><button id="tcCopy" type="button" class="secondary">'+icon('copy')+' '+tr('Copiar carteira')+'</button></div><div class="tc-pix-panel" id="tcPixPay" hidden><div class="tc-pix-grid"><div class="tc-pix-qr"><img src="pix.png?v=85615d40" alt="QR Code PIX" width="267" height="267"></div><div class="tc-pix-details"><label>'+tr('Chave PIX')+'</label><code>'+PIX_KEY+'</code><div>'+PIX_NAME+' · '+PIX_BANK+'</div><button id="tcPixCopy" type="button" class="secondary">'+icon('copy')+' '+tr('Copiar chave PIX')+'</button><label>'+tr('Cotação USDT/BRL')+'</label><b id="tcPixFx">—</b><label>'+tr('Valor exato em reais')+'</label><strong class="tc-pix-exact" id="tcPixExact">—</strong></div></div><p class="sub">'+tr('Confirme os dados e pague apenas o valor exato exibido. O QR Code não possui valor fixo.')+'</p><div class="tc-pix-warning"><strong>'+tr('ATENÇÃO: pagamentos PIX com valores incorretos ou dados suspeitos não serão processados.')+'</strong><p>'+tr('Bancos podem exibir alertas de segurança para transações com criptomoedas. Se houver alerta, verifique todos os dados antes de confirmar a transação. Confira a chave, o titular, a instituição e o valor final.')+'</p></div></div><div class="tc-pix-panel" id="tcPaypalPay" hidden><div class="tc-pix-details"><label>'+tr('E-mail de recebimento PayPal')+'</label><code>'+PAYPAL_EMAIL+'</code><button id="tcPaypalCopy" type="button" class="secondary">'+icon('copy')+' '+tr('Copiar e-mail PayPal')+'</button><label>'+tr('Valor exato em dólares (USD)')+'</label><strong class="tc-pix-exact" id="tcPaypalExact">—</strong><p class="sub">'+tr('Taxa fixa da plataforma: 1 USDT = 1 USD. Não é uma cotação de mercado.')+'</p><p class="sub">'+tr('Use o PayPal para um pagamento comercial internacional em USD. Confira o destinatário e o valor bruto exato. Tarifas e conversão cambial do PayPal podem ser aplicadas.')+'</p></div></div><label id="tcWalletLabel" for="tcWallet">'+tr('Carteira Solana de origem e retorno')+'</label><input id="tcWallet" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="44" placeholder="Solana" required><div id="tcBankGroup" hidden><label for="tcPixBank">'+tr('Banco pagador')+'</label><input id="tcPixBank" maxlength="100" autocomplete="off" disabled></div><div id="tcPaypalPayerGroup" hidden><label for="tcPaypalPayer">'+tr('E-mail da conta PayPal pagadora')+'</label><input type="email" id="tcPaypalPayer" maxlength="254" autocomplete="email" disabled></div><label id="tcTxLabel" for="tcTx">'+tr('TX-ID da transferência de entrada')+'</label><input id="tcTx" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="90" placeholder="TX-ID" required><p class="sub tc-security" id="tcPixIdHint" hidden>'+tr('Informe o ID da transação que aparece no comprovante do seu banco. O nome e formato podem variar conforme a instituição. Não informe o identificador fixo do QR Code.')+'</p><p class="sub tc-security" id="tcPaypalHint" hidden>'+tr('Informe o ID do pagamento no comprovante do PayPal.')+'</p><p class="sub tc-security">'+tr('Use somente endereços e assinaturas públicas da Solana. Nunca informe sua chave privada ou frase de recuperação.')+'</p>'+
 '<p class="sub tc-security" id="tcSolanaTerms">'+tr('A transferência é conferida automaticamente na blockchain. A liquidação depende da conferência, das reservas e do envio autorizado pelo administrador; não é automática nesta versão. O retorno é enviado à mesma carteira que assinou o depósito.')+'</p><p class="sub tc-security" id="tcPixTerms" hidden>'+tr('Os pagamentos PIX são conferidos manualmente no extrato bancário antes da liberação dos TOOKYS.')+'</p><p class="sub tc-security" id="tcPaypalTerms" hidden>'+tr('Pagamentos PayPal são conferidos manualmente antes da liberação dos TOOKYS. Pagamentos incorretos, pendentes, em disputa ou suspeitos não serão processados.')+'</p><label class="tc-confirm"><input type="checkbox" id="tcAck" required><span id="tcAckLabel">'+tr('Confirmo que usei a rede Solana, a carteira própria e os valores exatos, e compreendo a liquidação administrativa.')+'</span></label><button class="primary" type="submit" id="tcSubmit" disabled>'+tr('Registrar negociação')+'</button><div id="tcNotice" hidden role="status" class="tc-notice"></div></form></section>'+
 '<section class="card tc-history"><div class="tc-history-head"><h2>'+tr('Meu livro de registros')+'</h2><button type="button" class="secondary" id="tcRefresh">'+icon('refresh')+' '+tr('Atualizar registros')+'</button></div><div id="tcLedger"></div><button type="button" class="secondary" id="tcMore" hidden>'+tr('Mais registros')+'</button></section></section>';
 if(suspension)main.prepend(suspension);
 field('tcSide').value=draft.side;field('tcMethod').value=draft.method;field('tcPixBank').value=draft.pixBank;field('tcPaypalPayer').value=draft.paypalPayer;field('tcQty').value=draft.quantity;field('tcWallet').value=draft.wallet;field('tcTx').value=draft.txid;field('tcAck').checked=draft.ack;
 field('tcForm').addEventListener('input',()=>{readDraft();paintQuote();});
 field('tcForm').addEventListener('submit',submit);
 field('tcRefresh').addEventListener('click',()=>refresh(true));field('tcMore').addEventListener('click',()=>refresh(false));
 field('tcCopy').addEventListener('click',async()=>{if(!accountReady||blocked()||!config?.enabled)return;try{await navigator.clipboard.writeText(TREASURY);showNotice(T('Copiado.'));}catch{showNotice(T('Serviço indisponível. Não envie ativos.'),true);}});
 field('tcPixCopy').addEventListener('click',async()=>{if(!accountReady||blocked()||!config?.enabled||!pixAvailable()||!pixTotal(quote(draft.quantity)))return;try{await navigator.clipboard.writeText(PIX_KEY);showNotice(T('Copiado.'));}catch{showNotice(T('PIX indisponível. Não envie pagamento.'),true);}});
 field('tcPaypalCopy').addEventListener('click',async()=>{if(!accountReady||blocked()||!config?.enabled||!paypalAvailable()||!paypalTotal(quote(draft.quantity)))return;try{await navigator.clipboard.writeText(PAYPAL_EMAIL);showNotice(T('Copiado.'));}catch{showNotice(T('PayPal indisponível. Não envie pagamento.'),true);}});
 paintQuote();paintLedger();
}
const prior=render;
render=function(...args){
 if(current!=='crypto'){
  if(active){readDraft();active=false;epoch++;loading=false;busy=false;accountReady=false;config=null;notice='';rows=[];more=false;draft={side:'buy',method:'solana',quantity:'1',wallet:'',txid:'',pixBank:'',paypalPayer:'',ack:false};}
  return prior.apply(this,args);
 }
 const main=document.querySelector('#content');
 // Keep prior wrappers in place, including the existing menu selection, Reels
 // cleanup and P2P updates. The original app does not render unknown tabs.
 const result=prior.apply(this,args);document.querySelector('.main')?.classList.add('wide');
 const id=me()||null,newAccount=!active||identity!==id;
 if(newAccount){active=true;epoch++;identity=id;rows=[];more=false;config=null;notice='';accountReady=false;busy=false;loading=false;draft={side:'buy',method:'solana',quantity:'1',wallet:'',txid:'',pixBank:'',paypalPayer:'',ack:false};}
 const rebuild=newAccount||lang!==uiLanguage||!root();
 if(rebuild){if(!newAccount)readDraft();lang=uiLanguage;build(main);if(newAccount||!config)refresh(true);}else paintStatus();
 return result;
};
window.addEventListener('focus',()=>{if(active&&current==='crypto'&&!busy&&!loading)refresh(true);});
})();
