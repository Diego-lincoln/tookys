/* SMIPC — separate module. Public signed eligibility proofs and directory badges. */
(()=>{
'use strict';
Object.assign(I18N,{
 'MONETIZAÇÃO':['MONETIZATION','MONETIZACIÓN','МОНЕТИЗАЦИЯ','变现'],
 "Sistema de Monetização Imediata. Publicou, monetizou na Tookys":["Immediate Monetization System. Publish and monetize on Tookys", "Sistema de Monetización Inmediata. Publica y monetiza en Tookys", "Система мгновенной монетизации. Публикуйте и монетизируйте в Tookys", "即时变现系统。在 Tookys 发布内容并获得收益"],
 "Para canais habilitados, conforme receita apurada.":["For eligible channels, based on recorded revenue.", "Para canales habilitados, según los ingresos contabilizados.", "Для подключённых каналов, согласно учтённым доходам.", "适用于已开通变现的频道，收益以实际入账为准。"],
 'Sistema de Monetização Imediata':['Immediate Monetization System','Sistema de Monetización Inmediata','Система мгновенной монетизации','即时变现系统'],
 'SMIPC — Sistema de Monetização Imediata do Produtor de Conteúdo':['SMIPC — Immediate Content Creator Monetization System','SMIPC — Sistema de Monetización Inmediata del Creador de Contenido','SMIPC — Система мгновенной монетизации авторов контента','SMIPC — 内容创作者即时变现系统'],
 'Canal monetizado':['Monetized channel','Canal monetizado','Монетизируемый канал','已开通变现'],
 'Canal não monetizado':['Channel not monetized','Canal no monetizado','Канал без монетизации','未开通变现'],
 'Monetização ainda não confirmada':['Monetization not yet confirmed','Monetización aún no confirmada','Монетизация ещё не подтверждена','变现状态尚未确认'],
 'Sua monetização':['Your monetization','Tu monetización','Ваша монетизация','你的变现状态'],
 'Seguidores aceitos':['Accepted followers','Seguidores aceptados','Принятые подписчики','已接受的关注者'],
 'Vídeos públicos distintos':['Distinct public videos','Vídeos públicos distintos','Уникальные публичные видео','不同的公开视频'],
 'Aguardando sincronização com o diretório':['Awaiting directory synchronization','Esperando sincronización con el directorio','Ожидание синхронизации с каталогом','正在等待目录同步'],
 'Os dados são sincronizados automaticamente quando seu nó está online.':['Data syncs automatically while your node is online.','Los datos se sincronizan automáticamente cuando tu nodo está en línea.','Данные синхронизируются автоматически, когда ваш узел онлайн.','节点在线时自动同步数据。'],
 "O SMIPC da Tookys é simples: ao publicar pelo menos 25 vídeos públicos distintos acessíveis e ter pelo menos 150 seguidores cadastrados e aceitos em sua Rede P2P, sua conta é automaticamente habilitada para monetização após a sincronização, salvo bloqueio administrativo. A distribuição dos vídeos e a geração de receitas dependem da disponibilidade do seu nó na rede P2P da Tookys.com.":["Tookys SMIPC is simple: once you publish at least 25 distinct accessible public videos and have at least 150 registered and accepted followers in your P2P network, your account is automatically enrolled in monetization after synchronization, unless administratively blocked. Video distribution and revenue generation depend on your node being available on the Tookys.com P2P network.", "El SMIPC de Tookys es sencillo: al publicar al menos 25 vídeos públicos distintos accesibles y contar con al menos 150 seguidores registrados y aceptados en tu red P2P, tu cuenta se habilita automáticamente tras la sincronización, salvo bloqueo administrativo. La distribución y los ingresos dependen de la disponibilidad de tu nodo en la red P2P de Tookys.com.", "SMIPC Tookys прост: после публикации не менее 25 доступных уникальных публичных видео и получения 150 зарегистрированных и принятых подписчиков в P2P-сети аккаунт автоматически получает право на монетизацию после синхронизации, если нет административной блокировки. Распространение видео и доход зависят от доступности узла в P2P-сети Tookys.com.", "Tookys SMIPC 很简单：发布至少 25 个可访问的不同公开视频，并在 P2P 网络中拥有至少 150 名已注册且已接受的关注者后，账户同步后自动获得变现资格，除非被管理员禁止。视频分发及收益取决于节点在 Tookys.com P2P 网络上的可用性。"],
 'CPM de referência':['Reference CPM','CPM de referencia','Ориентир CPM','参考 CPM'],
 'US$ 1,28 a US$ 2,95':['US$ 1.28 to US$ 2.95','US$ 1,28 a US$ 2,95','1,28–2,95 долл. США','1.28–2.95 美元'],
 "Por mil visualizações qualificadas, dependendo do nicho e de como os vídeos são compartilhados e distribuídos e da disponibilidade do canal dentro da Rede P2P. Faixa de referência do programa e receita de anunciantes. Os pagamentos aprovados são enviados diretamente para a sua conta no PayPal após conferência manual das receitas.":["Per thousand qualifying views, depending on the niche, how videos are shared and distributed, and channel availability on the P2P network. Program reference range and advertiser revenue. Approved payouts are sent directly to your PayPal account after manual revenue verification.", "Por mil visualizaciones válidas, según el nicho, cómo se comparten y distribuyen los vídeos y la disponibilidad del canal en la red P2P. Rango de referencia del programa e ingresos de anunciantes. Los pagos aprobados se envían directamente a tu cuenta PayPal tras verificar manualmente los ingresos.", "За тысячу учитываемых просмотров, в зависимости от ниши, распространения видео и доступности канала в P2P-сети. Ориентир программы и доход от рекламодателей. Одобренные выплаты направляются непосредственно на ваш счёт PayPal после ручной проверки доходов.", "每千次合格观看，取决于内容领域、视频分享和分发方式，以及频道在 P2P 网络中的可用性。此为计划参考范围和广告主收入。收入经人工核对后，获准付款将直接发送至你的 PayPal 账户。"],
 'Liberdade e responsabilidade':['Freedom and responsibility','Libertad y responsabilidad','Свобода и ответственность','自由与责任'],
 "Na Tookys, o produtor controla seu conteúdo e é responsável por suas publicações, respeitando os termos de uso e a legislação vigente em cada país em que a Tookys opera. Os vídeos ficam prioritariamente no dispositivo do próprio produtor de conteúdo; recomendações públicas podem estar em servidores distribuídos. A arquitetura descentralizada reduz a dependência de plataformas centrais, como Instagram, YouTube, TikTok e Kwai, sem afastar as obrigações legais e decisões judiciais aplicáveis.":["On Tookys, creators control their content and are responsible for their posts, subject to the terms of use and applicable laws in each country where Tookys operates. Videos primarily stay on the creator’s own device; public recommendations may be hosted on distributed servers. The decentralized architecture reduces dependence on central platforms such as Instagram, YouTube, TikTok and Kwai, without removing applicable legal obligations or court orders.", "En Tookys, el creador controla su contenido y responde por sus publicaciones, conforme a los términos y a la legislación vigente en cada país donde opera Tookys. Los vídeos permanecen principalmente en su dispositivo; las recomendaciones públicas pueden alojarse en servidores distribuidos. La arquitectura descentralizada reduce la dependencia de plataformas centrales como Instagram, YouTube, TikTok y Kwai, sin eliminar las obligaciones legales ni decisiones judiciales aplicables.", "В Tookys автор управляет контентом и отвечает за публикации в соответствии с условиями и законами каждой страны работы Tookys. Видео преимущественно остаются на устройстве автора; публичные рекомендации могут размещаться на распределённых серверах. Децентрализованная архитектура снижает зависимость от центральных платформ Instagram, YouTube, TikTok и Kwai, не отменяя применимые законы и судебные решения.", "在 Tookys，创作者控制自己的内容并对发布内容负责，遵守平台运营各国的使用条款及法律。视频主要保存在创作者自己的设备中，公开推荐可能托管于分布式服务器。去中心化架构降低对 Instagram、YouTube、TikTok 和 Kwai 等中央平台的依赖，但不免除适用法律义务及司法决定。"],
 'O IDS (ID de Segurança) do nó é sua identidade criptográfica: as chaves e assinaturas associam publicações à identidade digital. Isso não comprova geolocalização nem identidade perante uma operadora.':['A node’s IDS (Security ID) is its cryptographic identity: keys and signatures associate posts with a digital identity. This does not establish geolocation or identity with a carrier.','El IDS (ID de seguridad) del nodo es su identidad criptográfica: las claves y firmas asocian publicaciones a una identidad digital. Esto no demuestra la geolocalización ni la identidad ante una operadora.','IDS (идентификатор безопасности) узла — его криптографическая личность: ключи и подписи связывают публикации с цифровой личностью. Это не подтверждает геопозицию или личность у оператора связи.','节点的 IDS（安全 ID）是其密码学身份：密钥和签名将发布内容与数字身份关联。这不能证明地理位置或运营商身份。'],
 'A elegibilidade considera registros públicos assinados de vídeos, exclusões e vínculos de seguidores aceitos sincronizados com o diretório oficial. Não envia arquivos de vídeo, chaves privadas ou geolocalização.':['Eligibility uses signed public video and deletion records and accepted follower relationships synced to the official directory. It does not send video files, private keys or geolocation.','La elegibilidad usa registros públicos firmados de vídeos y eliminaciones, y relaciones de seguidores aceptados sincronizadas con el directorio oficial. No envía vídeos, claves privadas ni geolocalización.','Право на участие определяется подписанными публичными записями видео, удалениями и принятыми связями подписчиков, синхронизированными с официальным каталогом. Видео, закрытые ключи и геопозиция не отправляются.','资格依据同步到官方目录的签名公开视频、删除记录和已接受关注关系。不上传视频文件、私钥或地理位置。'],
 "O selo indica habilitação para o programa. A contabilização de receitas comprovadas e o registro manual dos pagamentos já estão disponíveis. Você pode definir a sua conta de pagamentos no PayPal a qualquer momento após sua conta estar habilitada para monetização.":["The badge indicates program eligibility. Accounting for verified revenue and manual payout recording are now available. You can set your PayPal payout account at any time after your account is enabled for monetization.", "La insignia indica habilitación para el programa. Ya están disponibles la contabilización de ingresos comprobados y el registro manual de pagos. Puedes definir tu cuenta PayPal de cobro en cualquier momento tras habilitar la monetización.", "Значок показывает допуск к программе. Учёт подтверждённых доходов и ручная регистрация выплат уже доступны. После включения монетизации вы можете в любое время настроить счёт PayPal для выплат.", "徽章表示已开通计划资格。已支持确认收入的核算及人工付款登记。账户开通变现后，可随时设置 PayPal 收款账户。"]
});
Object.assign(I18N,{
 "Pagamentos da monetização": [
  "Monetization payouts",
  "Pagos de monetización",
  "Выплаты монетизации",
  "变现付款"
 ],
 "E-mail da conta PayPal": [
  "PayPal account email",
  "Correo de la cuenta PayPal",
  "Email аккаунта PayPal",
  "PayPal 账户邮箱"
 ],
 "Salvar conta PayPal": [
  "Save PayPal account",
  "Guardar cuenta PayPal",
  "Сохранить аккаунт PayPal",
  "保存 PayPal 账户"
 ],
 "Conta PayPal salva.": [
  "PayPal account saved.",
  "Cuenta PayPal guardada.",
  "Аккаунт PayPal сохранён.",
  "PayPal 账户已保存。"
 ],
 "Não foi possível salvar a conta PayPal.": [
  "Unable to save the PayPal account.",
  "No se pudo guardar la cuenta PayPal.",
  "Не удалось сохранить аккаунт PayPal.",
  "无法保存 PayPal 账户。"
 ],
 "Informe o e-mail da sua conta PayPal. Nunca informe a senha. Pagamentos dependem de receita comprovada e conferência manual.": [
  "Enter your PayPal account email. Never enter your password. Payouts depend on verified revenue and manual reconciliation.",
  "Introduce el correo de tu cuenta PayPal. Nunca indiques tu contraseña. Los pagos dependen de ingresos comprobados y revisión manual.",
  "Введите email аккаунта PayPal. Никогда не указывайте пароль. Выплаты зависят от подтверждённых доходов и ручной проверки.",
  "请输入你的 PayPal 账户邮箱，切勿输入密码。付款取决于已核实的收入及人工核对。"
 ],
 "Receita apurada": [
  "Verified revenue",
  "Ingresos comprobados",
  "Подтверждённый доход",
  "已确认收入"
 ],
 "Saldo disponível": [
  "Available balance",
  "Saldo disponible",
  "Доступный остаток",
  "可用余额"
 ],
 "Reservado": [
  "Reserved",
  "Reservado",
  "Зарезервировано",
  "已预留"
 ],
 "Pago": [
  "Paid",
  "Pagado",
  "Выплачено",
  "已支付"
 ],
 "Cancelado": [
  "Cancelled",
  "Cancelado",
  "Отменено",
  "已取消"
 ],
 "Receita registrada": [
  "Revenue recorded",
  "Ingreso registrado",
  "Доход учтён",
  "收入已登记"
 ],
 "Receita": [
  "Revenue",
  "Ingreso",
  "Доход",
  "收入"
 ],
 "Pagamento": [
  "Payout",
  "Pago",
  "Выплата",
  "付款"
 ],
 "Últimos 30 registros financeiros": [
  "Latest 30 financial records",
  "Últimos 30 registros financieros",
  "Последние 30 финансовых записей",
  "最近 30 条财务记录"
 ],
 "Nenhum registro financeiro.": [
  "No financial records yet.",
  "Sin registros financieros.",
  "Финансовых записей пока нет.",
  "暂无财务记录。"
 ],
 "Monetização não habilitada. O histórico permanece disponível.": [
  "Monetization is disabled. Your history remains available.",
  "Monetización deshabilitada. Tu historial sigue disponible.",
  "Монетизация отключена. История остаётся доступной.",
  "变现未启用，历史记录仍可查看。"
 ],
 "Atualizar registros financeiros": [
  "Refresh financial records",
  "Actualizar registros financieros",
  "Обновить финансовые записи",
  "刷新财务记录"
 ],
 "Não foi possível consultar os registros financeiros.": [
  "Unable to load financial records.",
  "No se pudieron consultar los registros financieros.",
  "Не удалось получить финансовые записи.",
  "无法加载财务记录。"
 ]
});
const valid=id=>typeof id==='string'&&/^[a-f0-9]{64}$/.test(id);
const canonical=()=>['https://tookys.com','https://www.tookys.com'].includes(location.origin);
const cache=new Map(),queued=new Set();let reading=false,scheduled=false,syncing=false,sent=new Set(),sentIdentity=null,ownStatus=null,lastSync=0,offset=0;
const label=s=>T(s?.known===true?(s.monetized?'Canal monetizado':'Canal não monetizado'):'Monetização ainda não confirmada');
const blocked=id=>window.TOOKYSModeration?.isBlocked?.(id)===true||state.blocks?.includes(id)===true;
const tr=s=>esc(T(s));
async function api(action,body={},auth=false){
 if(!canonical())throw Error('directory unavailable');
 const headers={'Content-Type':'application/json','X-SYNK-Protocol':'4'};
 if(auth){
  if(!me()||!onlineEnabled()||!ONLINE.available||!ONLINE.token||ONLINE.authId!==me())throw Error('session unavailable');
  headers['X-SYNK-Token']=ONLINE.token;
 }
 const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),18000);
 try{
  const res=await fetch(new URL('monetization-api.php',location.href),{method:'POST',credentials:'same-origin',cache:'no-store',headers,body:JSON.stringify({action,...body}),signal:ctl.signal});
  const j=await res.json();if(!res.ok||j.ok!==true)throw Error('SMIPC unavailable');return j;
 }finally{clearTimeout(timeout)}
}
function applyMark(mark,id){
 const s=cache.get(id),active=!blocked(id)&&s?.expires>Date.now()&&s?.known&&s?.monetized;
 mark.classList.toggle('is-monetized',!!active);
 const title=blocked(id)?T('Canal não monetizado'):label(s?.expires>Date.now()?s:null);
 if(mark.title!==title){mark.title=title;mark.setAttribute('aria-label',title);}
}
function queue(id){
 if(!valid(id)||blocked(id)||!canonical()||cache.get(id)?.expires>Date.now())return;
 queued.add(id);
 if(!reading&&!scheduled){scheduled=true;setTimeout(readStatuses,100)}
}
async function readStatuses(){
 scheduled=false;if(reading||!queued.size)return;
 reading=true;const ids=[...queued].slice(0,60);for(const id of ids)queued.delete(id);
 try{
  const j=await api('status',{ids});
  for(const id of ids){const v=j.statuses?.[id];cache.set(id,{known:v?.known===true,monetized:v?.monetized===true,expires:Date.now()+30000});}
 }catch{for(const id of ids)cache.set(id,{known:false,monetized:false,expires:Date.now()+15000});}
 finally{reading=false;decorate();if(queued.size&&!scheduled){scheduled=true;setTimeout(readStatuses,150)}}
}
function decorate(){
 // Match the existing server-confirmed verification badge, never a username string.
 for(const base of document.querySelectorAll('.tk-verified-mark[data-tk-badge]')){
  const id=base.dataset.tkBadge;if(!valid(id))continue;
  let pair=base.parentElement;
  if(!pair?.classList.contains('smipc-badge-pair')){
   pair=document.createElement('span');pair.className='smipc-badge-pair';
   const previous=base.nextElementSibling;
   base.before(pair);pair.append(base);
   if(previous?.classList.contains('smipc-mark'))pair.append(previous);
  }
  let mark=pair.querySelector('.smipc-mark');
  if(!mark){
   mark=document.createElement('span');mark.className='smipc-mark';mark.setAttribute('role','img');mark.textContent='$';pair.append(mark);
  }
  if(mark.dataset.smipcId!==id)mark.dataset.smipcId=id;
  applyMark(mark,id);queue(id);
 }
 const h=document.querySelector('#pubCatalog > h2');
 if(h){
  let subtitle=h.querySelector('.smipc-feed-subtitle');
  if(!subtitle){subtitle=document.createElement('span');subtitle.className='smipc-feed-subtitle';h.append(subtitle);}
  const text=T("Sistema de Monetização Imediata. Publicou, monetizou na Tookys")+' — '+T("Para canais habilitados, conforme receita apurada.");if(subtitle.textContent!==text)subtitle.textContent=text;
 }
 mountFinance();
}
let financeId=null,financeData=null,financeStatus=null,financeDraft=null,financeState='',financeError=false,financeLoadedAt=0,financeLoading=false,financeSaving=false,financeRevision=0,financeGeneration=0;
function financeReset(id){
 if(financeId===id)return;
 financeId=id;financeData=null;financeStatus=null;financeDraft=null;financeState='';financeError=false;financeLoadedAt=0;financeLoading=false;financeSaving=false;financeGeneration++;financeRevision++;
}
const financeSession=id=>valid(id)&&canonical()&&onlineEnabled()&&!blocked(id)&&ONLINE.available&&ONLINE.authId===id&&!!ONLINE.token;
const money=s=>/^\d+\.\d{2}$/.test(String(s))?'US$ '+String(s):'US$ 0.00';
function financeMessage(key,error=false){financeState=key;financeError=error;financeRevision++;mountFinance(false);}
function mountFinance(request=true){
 const id=me();financeReset(id);
 if(typeof current==='undefined'||current!=='settings')return;
 const main=document.getElementById('content');if(!main)return;
 let panel=main.querySelector('#smipcSettings');
 if(!valid(id)||!canonical()||blocked(id)){panel?.remove();return;}
 if(request&&financeSession(id)&&Date.now()-financeLoadedAt>15000&&!financeLoading&&!financeSaving)loadFinance();
 // Show the PayPal field only after authenticated, server-confirmed monetization.
 const hasHistory=!!financeData&&(financeData.history?.length>0||!!financeData.email);
 if(financeStatus?.monetized!==true&&!hasHistory){panel?.remove();return;}
 if(!panel){panel=document.createElement('section');panel.id='smipcSettings';panel.className='card panel';main.append(panel);}
 if(panel.dataset.revision===String(financeRevision)&&panel.dataset.lang===uiLanguage)return;
 panel.dataset.revision=String(financeRevision);panel.dataset.lang=uiLanguage;
 const t=financeData?.totals||{},canEdit=financeStatus?.monetized===true&&financeSession(id),names={credited:'Receita registrada',pending:'Reservado',paid:'Pago',cancelled:'Cancelado'};
 const fmtDate=v=>{try{return new Date(Number(v)*1000).toLocaleDateString(LANG_TAGS[uiLanguage]||'en');}catch{return '—';}};
 const rows=Array.isArray(financeData?.history)?financeData.history:[];
 panel.innerHTML='<h2>'+tr('Pagamentos da monetização')+'</h2>'+
 (canEdit?'<form id="smipcPaypalForm"><label for="smipcPaypalEmail">'+tr('E-mail da conta PayPal')+'</label><div class="smipc-paypal-row"><input type="email" id="smipcPaypalEmail" maxlength="254" autocomplete="email" required value="'+esc(financeDraft??financeData?.email??'')+'" '+(financeSaving?'disabled':'')+'><button type="submit" class="primary" '+(financeSaving?'disabled':'')+'>'+tr('Salvar conta PayPal')+'</button></div><p class="sub">'+tr('Informe o e-mail da sua conta PayPal. Nunca informe a senha. Pagamentos dependem de receita comprovada e conferência manual.')+'</p></form>':'<p class="sub">'+tr(financeStatus?.monetized===true?'Aguardando sincronização com o diretório':'Monetização não habilitada. O histórico permanece disponível.')+'</p>')+
 (financeState?'<p role="status" class="smipc-finance-message'+(financeError?' smipc-finance-error':'')+'">'+tr(financeState)+'</p>':'')+
 '<div class="smipc-finance-grid">'+[['Receita apurada','credit'],['Saldo disponível','available'],['Reservado','pending'],['Pago','paid']].map(([k,v])=>'<div><small>'+tr(k)+'</small><strong>'+esc(money(t[v]))+'</strong></div>').join('')+'</div>'+
 '<div class="smipc-finance-heading"><h3>'+tr('Últimos 30 registros financeiros')+'</h3><button type="button" class="secondary" id="smipcFinanceRefresh" '+(financeLoading?'disabled':'')+'>'+tr('Atualizar registros financeiros')+'</button></div>'+
 (rows.length?'<div class="smipc-finance-history">'+rows.map(r=>'<article><div><strong>'+tr(r.kind==='credit'?'Receita':'Pagamento')+'</strong><small>'+esc(fmtDate(r.created))+' · '+tr(names[r.status]||'Pagamento')+'</small>'+(r.reference?'<code>'+esc(String(r.reference))+'</code>':'')+'</div><strong>'+esc(money(r.amount))+'</strong></article>').join('')+'</div>':'<p class="sub">'+tr('Nenhum registro financeiro.')+'</p>');
 const input=panel.querySelector('#smipcPaypalEmail'),form=panel.querySelector('#smipcPaypalForm');
 input?.addEventListener('input',()=>{financeDraft=input.value});
 form?.addEventListener('submit',async e=>{
  e.preventDefault();if(financeSaving||!financeSession(id)||financeStatus?.monetized!==true||me()!==id)return;
  const value=input.value.trim(),generation=financeGeneration;
  if(!input.checkValidity())return;
  financeDraft=value;financeSaving=true;financeState='';financeRevision++;mountFinance(false);
  try{
   const j=await api('save-paypal',{email:value},true);
   if(generation!==financeGeneration||me()!==id)return;
   financeData=j.finance;financeStatus=j.status;financeDraft=j.finance?.email||value;financeLoadedAt=Date.now();
   financeMessage('Conta PayPal salva.');
  }catch{if(generation===financeGeneration&&me()===id)financeMessage('Não foi possível salvar a conta PayPal.',true);}
  finally{if(generation===financeGeneration){financeSaving=false;financeRevision++;mountFinance(false);}}
 });
 panel.querySelector('#smipcFinanceRefresh')?.addEventListener('click',()=>loadFinance(true));
}
async function loadFinance(force=false){
 const id=me();financeReset(id);
 if(!financeSession(id)||financeLoading||financeSaving||(!force&&Date.now()-financeLoadedAt<=15000))return;
 const generation=financeGeneration;
 financeLoading=true;financeLoadedAt=Date.now();
 // Preserve drafts across updates; the server is the sole authority on eligibility.
 try{
  const j=await api('finance',{},true);
  if(generation!==financeGeneration||me()!==id)return;
  const previous=financeData?.email;
  const changed=JSON.stringify(financeData)!==JSON.stringify(j.finance)||financeStatus?.monetized!==j.status?.monetized;
  financeData=j.finance;financeStatus=j.status;
  if(financeDraft===null||financeDraft===previous)financeDraft=j.finance?.email||'';
  if(changed)financeRevision++;
  if(financeState==='Não foi possível consultar os registros financeiros.'){financeState='';financeError=false;financeRevision++;}
 }catch{
  if(generation===financeGeneration&&me()===id){financeStatus=null;financeMessage('Não foi possível consultar os registros financeiros.',true);}
 }finally{
  if(generation===financeGeneration){financeLoading=false;mountFinance(false);}
 }
}

function ownEvents(id){
 const events=new Map(),add=e=>{if(valid(e?.hash))events.set(e.hash,e)};
 // Signed public event bodies are verified by PHP. No media or private posts are uploaded.
 for(const e of state.logs?.[id]||[])if(e.type==='delete'||e.type==='video'&&/^video\//.test(e.payload?.mime||''))add(e);
 for(const e of Object.values(state.followIn||{}))if(e.target===id)add(e);
 for(const e of Object.values(state.followDecisions||{}))if(e.author===id)add(e);
 // Unfollow/revocation signed by the follower updates a previously recorded relationship.
 for(const e of Object.values(state.followOut||{}))if(e.author===id&&e.value===false)add(e);
 return [...events.values()];
}
function showProgress(){
 const box=document.getElementById('smipcProgress');if(!box)return;
 const s=sentIdentity===me()?ownStatus:null;
 const x=s&&s.known;
 box.innerHTML='<h3>'+tr('Sua monetização')+'</h3><strong class="'+(x&&s.monetized?'smipc-active':'')+'">'+tr(x?(s.monetized?'Canal monetizado':'Canal não monetizado'):'Aguardando sincronização com o diretório')+'</strong>'+
 '<div class="smipc-progress-row"><div><small>'+tr('Seguidores aceitos')+'</small><b>'+(x?Number(s.followers):'—')+' / 150</b><progress max="150" value="'+(x?Math.min(150,Number(s.followers)):0)+'"></progress></div><div><small>'+tr('Vídeos públicos distintos')+'</small><b>'+(x?Number(s.videos):'—')+' / 25</b><progress max="25" value="'+(x?Math.min(25,Number(s.videos)):0)+'"></progress></div></div><p>'+tr('Os dados são sincronizados automaticamente quando seu nó está online.')+'</p>';
}
async function sync(force=false){
 const id=me();
 if(sentIdentity!==id){sentIdentity=id;sent=new Set();ownStatus=null;lastSync=0;offset=0;showProgress();}
 if(syncing||!valid(id)||!canonical()||!onlineEnabled()||blocked(id)||!ONLINE.available||ONLINE.authId!==id||!ONLINE.token||(!force&&Date.now()-lastSync<12000))return;
 syncing=true;lastSync=Date.now();
 try{
  const pending=ownEvents(id).filter(e=>!sent.has(e.hash));
  const start=pending.length?offset%pending.length:0,ordered=[...pending.slice(start),...pending.slice(0,start)];
  const batches=[];for(let i=0;i<ordered.length&&batches.length<15;i+=40)batches.push(ordered.slice(i,i+40));
  if(!batches.length)batches.push([]);
  for(const events of batches){
   if(me()!==id||sentIdentity!==id)break;
   const j=await api('sync',{events},true);if(me()!==id||sentIdentity!==id)break;
   for(const hash of j.accepted||[])if(valid(hash))sent.add(hash);
   ownStatus=j.status;
   cache.set(id,{known:j.status?.known===true,monetized:j.status?.monetized===true,expires:Date.now()+30000});
  }
  offset=(start+600);
 }catch{/* never change a badge based on local claims or an unavailable server */}
 finally{syncing=false;decorate();showProgress();}
}
function showTopic(){
 let d=document.getElementById('smipcDialog');
 if(!d){d=document.createElement('dialog');d.id='smipcDialog';d.setAttribute('aria-labelledby','smipcTitle');document.body.append(d);
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
  d.addEventListener('close',()=>document.querySelector('[data-smipc-topic]')?.focus());
 }
 d.innerHTML='<div class="tk-topic-panel"><button type="button" class="tk-topic-close" aria-label="'+tr('Fechar')+'">×</button><div class="tk-topic-head"><span class="tk-topic-mark" aria-hidden="true">$</span><h2 id="smipcTitle">'+tr('SMIPC — Sistema de Monetização Imediata do Produtor de Conteúdo')+'</h2></div>'+
 '<p>'+tr('O SMIPC da Tookys é simples: ao publicar pelo menos 25 vídeos públicos distintos acessíveis e ter pelo menos 150 seguidores cadastrados e aceitos em sua Rede P2P, sua conta é automaticamente habilitada para monetização após a sincronização, salvo bloqueio administrativo. A distribuição dos vídeos e a geração de receitas dependem da disponibilidade do seu nó na rede P2P da Tookys.com.')+'</p>'+
 '<div class="smipc-cpm"><small>'+tr('CPM de referência')+'</small><b>'+tr('US$ 1,28 a US$ 2,95')+'</b><p>'+tr('Por mil visualizações qualificadas, dependendo do nicho e de como os vídeos são compartilhados e distribuídos e da disponibilidade do canal dentro da Rede P2P. Faixa de referência do programa e receita de anunciantes. Os pagamentos aprovados são enviados diretamente para a sua conta no PayPal após conferência manual das receitas.')+'</p></div>'+
 (me()?'<section id="smipcProgress" class="smipc-progress"></section>':'')+
 '<h3 class="smipc-section-title">'+tr('Liberdade e responsabilidade')+'</h3><p>'+tr('Na Tookys, o produtor controla seu conteúdo e é responsável por suas publicações, respeitando os termos de uso e a legislação vigente em cada país em que a Tookys opera. Os vídeos ficam prioritariamente no dispositivo do próprio produtor de conteúdo; recomendações públicas podem estar em servidores distribuídos. A arquitetura descentralizada reduz a dependência de plataformas centrais, como Instagram, YouTube, TikTok e Kwai, sem afastar as obrigações legais e decisões judiciais aplicáveis.')+'</p>'+
 '<ul class="tk-topic-details"><li>'+tr('O IDS (ID de Segurança) do nó é sua identidade criptográfica: as chaves e assinaturas associam publicações à identidade digital. Isso não comprova geolocalização nem identidade perante uma operadora.')+'</li><li>'+tr('A elegibilidade considera registros públicos assinados de vídeos, exclusões e vínculos de seguidores aceitos sincronizados com o diretório oficial. Não envia arquivos de vídeo, chaves privadas ou geolocalização.')+'</li><li>'+tr('O selo indica habilitação para o programa. A contabilização de receitas comprovadas e o registro manual dos pagamentos já estão disponíveis. Você pode definir a sua conta de pagamentos no PayPal a qualquer momento após sua conta estar habilitada para monetização.')+'</li></ul><div class="tk-topic-foot"><button type="button" class="secondary tk-topic-dismiss">'+tr('Fechar')+'</button></div></div>';
 d.querySelectorAll('.tk-topic-close,.tk-topic-dismiss').forEach(b=>b.addEventListener('click',()=>d.close()));
 showProgress();if(!d.open)d.showModal();d.querySelector('.tk-topic-close')?.focus();sync(true);
}
document.addEventListener('click',e=>{if(e.target.closest?.('[data-smipc-topic]')){e.preventDefault();showTopic();}});
let pendingDecorate=false;
function schedule(){if(pendingDecorate)return;pendingDecorate=true;requestAnimationFrame(()=>{pendingDecorate=false;decorate()})}
const priorRender=render;render=function(...args){const r=priorRender.apply(this,args);schedule();return r};
document.addEventListener('tookys-pub-catalog',schedule);
document.addEventListener('DOMContentLoaded',()=>{applyStaticLanguage();schedule();sync(true);});
window.addEventListener('focus',()=>{schedule();sync(true)});
setInterval(()=>{decorate();sync()},15000);
})();
