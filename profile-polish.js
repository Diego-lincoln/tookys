/* TOOKYS v1.1.4 — topic information and server-confirmed contact badges. */
(()=>{
'use strict';
Object.assign(I18N,{
 'SUA REDE SOCIAL P2P':['YOUR P2P SOCIAL NETWORK','TU RED SOCIAL P2P','ВАША P2P-СОЦСЕТЬ','你的 P2P 社交网络'],
 'Dados já verificados':['Data already verified','Datos ya verificados','Данные уже подтверждены','资料已验证'],
 'E-mail e WhatsApp verificados neste diretório':['Email and WhatsApp verified in this directory','Correo y WhatsApp verificados en este directorio','Почта и WhatsApp подтверждены в этом каталоге','电子邮件和 WhatsApp 已在此目录验证'],
 'Verificação não confirmada neste diretório':['Verification not confirmed in this directory','Verificación no confirmada en este directorio','Подтверждение в этом каталоге отсутствует','此目录尚未确认验证'],
 'Fechar':['Close','Cerrar','Закрыть','关闭'],
 'BAIXAR APP':['DOWNLOAD APP','DESCARGAR APP','СКАЧАТЬ ПРИЛОЖЕНИЕ','下载应用'],
 'Baixar Android':['Download Android','Descargar Android','Скачать Android','下载 Android'],
 'Baixar iOS':['Download iOS','Descargar iOS','Скачать iOS','下载 iOS'],
 'Por que devo usar a Tookys?':['Why should I use Tookys?','¿Por qué debería usar Tookys?','Почему стоит пользоваться Tookys?','为什么应该使用 Tookys？'],
 'Consultar código-fonte':['View source code','Consultar código fuente','Посмотреть исходный код','查看源代码']
});
const topics=[
 {title:'REDE SOCIAL P2P',ico:'network',rgb:'177,248,107',
  text:[
   ['Na TOOKYS, os dispositivos dos criadores e seguidores trocam conteúdo diretamente sempre que possível. O diretório ajuda os nós a encontrar uns aos outros.','Cada perfil possui uma identidade criptográfica e registra publicações assinadas.','WebRTC conecta os nós diretamente; HTTPS criptografado atua como contingência quando necessário.','Os vídeos dos canais seguidos são recebidos quando os nós e os arquivos estão disponíveis.'],
   ['On TOOKYS, creator and follower devices exchange content directly whenever possible. The directory helps nodes discover each other.','Each profile has a cryptographic identity and signed publications.','WebRTC connects nodes directly; encrypted HTTPS is a fallback when needed.','Videos from followed channels are received when nodes and files are available.'],
   ['En TOOKYS, los dispositivos de creadores y seguidores intercambian contenido directamente cuando es posible. El directorio ayuda a descubrir nodos.','Cada perfil tiene una identidad criptográfica y publicaciones firmadas.','WebRTC conecta nodos directamente; HTTPS cifrado es una alternativa cuando se necesita.','Los vídeos de canales seguidos se reciben cuando los nodos y archivos están disponibles.'],
   ['В TOOKYS устройства авторов и подписчиков обмениваются контентом напрямую, когда это возможно. Каталог помогает обнаруживать узлы.','Каждый профиль имеет криптографическую идентичность и подписанные публикации.','WebRTC соединяет узлы напрямую; зашифрованный HTTPS используется при необходимости.','Видео подписок поступают, когда узлы и файлы доступны.'],
   ['在 TOOKYS，创作者与关注者设备尽可能直接交换内容。目录帮助节点相互发现。','每个资料拥有加密身份及签名发布记录。','WebRTC 直接连接节点，必要时使用加密 HTTPS 备用传输。','节点和文件可用时接收关注频道的视频。']
  ]},
 {title:'DESCENTRALIZADA',ico:'users',rgb:'80,216,255',
  text:[
   ['A arquitetura distribui a identidade e o conteúdo entre os participantes. Instalações independentes podem operar seus próprios diretórios e nós.','As chaves e os arquivos locais ficam sob controle de seus titulares.','A vinculação opcional divulga o cartão público do perfil em Tookys.com; dados privados não são federados por essa função.','O diretório, a sinalização e as recomendações hospedadas são serviços auxiliares; nem todos os vídeos dependem de um armazenamento central.'],
   ['The architecture distributes identity and content among participants. Independent installations can operate their own directories and nodes.','Private keys and local files are controlled by their holders.','Optional federation shares the public profile card with Tookys.com, not private contact data.','Directory, signaling and hosted recommendations are supporting services; not every video requires centralized storage.'],
   ['La arquitectura distribuye identidad y contenido entre los participantes. Las instalaciones independientes pueden operar sus propios directorios y nodos.','Las claves y los archivos locales están bajo control de sus titulares.','La vinculación opcional comparte la tarjeta pública con Tookys.com, no los contactos privados.','El directorio, la señalización y las recomendaciones alojadas son servicios auxiliares; no todos los vídeos necesitan almacenamiento central.'],
   ['Архитектура распределяет идентичность и контент между участниками. Независимые установки могут управлять собственными каталогами и узлами.','Закрытые ключи и локальные файлы контролируются владельцами.','Необязательная федерация передаёт публичную карточку Tookys.com, но не частные контакты.','Каталог, сигнализация и размещённые рекомендации — вспомогательные службы; не всем видео требуется центральное хранилище.'],
   ['该架构在参与者之间分配身份和内容。独立部署可运行自己的目录和节点。','私钥和本地文件由其持有人控制。','可选联合目录将公开资料卡发送至 Tookys.com，不传输私人联系方式。','目录、信令和托管推荐属于辅助服务，并非所有视频都依赖中心存储。']
  ]},
 {title:'VALORIZAMOS IA',ico:'bot',rgb:'194,140,255',
  text:[
   ['A TOOKYS incentiva o uso responsável de inteligência artificial na produção de conteúdo e na automação do canal.','O criador pode publicar conteúdo produzido com suas próprias ferramentas de IA.','A Central do Produtor oferece automações configuráveis para aprovar seguidores e responder a comentários de emojis.','O titular escolhe as mensagens e regras. As automações atuais não exigem um modelo generativo integrado; todo conteúdo deve respeitar os Termos de Uso.'],
   ['TOOKYS encourages responsible AI use in content creation and channel automation.','Creators can publish content made with their own AI tools.','The Producer Center offers configurable automation to approve followers and reply to emoji comments.','The owner chooses messages and rules. Current automations do not require a built-in generative model; all content must respect the Terms of Use.'],
   ['TOOKYS promueve el uso responsable de IA en la creación de contenido y automatización del canal.','Los creadores pueden publicar contenido hecho con sus propias herramientas de IA.','El Centro del Productor ofrece automatizaciones configurables para aprobar seguidores y responder a comentarios con emojis.','El titular elige mensajes y reglas. Las automatizaciones actuales no requieren un modelo generativo integrado; el contenido debe respetar los términos.'],
   ['TOOKYS поддерживает ответственное использование ИИ для создания контента и автоматизации каналов.','Авторы могут публиковать контент из собственных ИИ-инструментов.','Центр автора предлагает настраиваемое одобрение подписчиков и ответы на эмодзи-комментарии.','Владелец определяет сообщения и правила. Для текущих автоматизаций не нужна встроенная генеративная модель; контент должен соблюдать условия использования.'],
   ['TOOKYS 鼓励负责任地使用人工智能创作内容和自动化频道。','创作者可发布使用自己的人工智能工具制作的内容。','创作者中心提供可配置的自动批准关注者及回复表情评论的功能。','账户所有者选择消息及规则。当前自动化无需内置生成模型，所有内容必须遵守使用条款。']
  ]},
 {title:'Open Social Network Protocol',ico:'shield',rgb:'255,197,98',
  text:[
   ['O código-fonte da TOOKYS está disponível no GitHub para estudo, colaboração e implantação conforme a licença do projeto.','O protocolo utiliza registros assinados, comunicação WebRTC e serviços HTTP/HTTPS de descoberta e contingência.','O servidor PHP utiliza SQLite para o diretório e o registro privado; anexos e mensagens de grupos são sincronizados pelos nós.','Cada instalação pode evoluir de forma independente, administrar seus usuários e escolher a vinculação ao diretório principal.'],
   ['TOOKYS source code is available on GitHub for study, collaboration and deployment according to the project license.','The protocol uses signed records, WebRTC communication and HTTP/HTTPS discovery and fallback services.','The PHP server uses SQLite for the directory and private registration; group attachments and messages are synchronized by nodes.','Each installation can evolve independently, administer its users and choose whether to link to the main directory.'],
   ['El código fuente está disponible en GitHub para estudio, colaboración e instalación según la licencia del proyecto.','El protocolo utiliza registros firmados, WebRTC y servicios HTTP/HTTPS de descubrimiento y contingencia.','El servidor PHP utiliza SQLite para el directorio y registro privado; los nodos sincronizan mensajes y archivos de grupos.','Cada instalación puede evolucionar de forma independiente, administrar usuarios y elegir su vinculación al directorio principal.'],
   ['Исходный код TOOKYS доступен на GitHub для изучения, сотрудничества и развёртывания по лицензии проекта.','Протокол использует подписанные записи, WebRTC и службы HTTP/HTTPS для обнаружения и резервной связи.','PHP-сервер использует SQLite для каталога и закрытой регистрации; сообщения и вложения групп синхронизируют узлы.','Каждая установка развивается независимо, управляет пользователями и выбирает связь с основным каталогом.'],
   ['TOOKYS 源代码在 GitHub 上提供，可依据项目许可证研究、协作和部署。','协议采用签名记录、WebRTC 通信以及 HTTP/HTTPS 发现和备用服务。','PHP 服务器使用 SQLite 保存目录及私人注册资料；群消息及附件由节点同步。','各独立部署可自行发展、管理用户并选择是否关联主目录。']
  ]},
 {title:'BAIXAR APP',ico:'download',rgb:'90,230,173',downloads:true,
  text:[
   ['A TOOKYS é uma rede social descentralizada de código aberto. Seus aplicativos foram desenvolvidos com inteligência artificial e tecnologias modernas.','Android: pacote APK compilado e assinatura validada. iOS: aplicativo compilado com Xcode; a instalação requer assinatura válida da Apple.','A disponibilidade na Google Play e na App Store depende de publicação e aprovação pelas respectivas lojas. Não há confirmação de auditoria independente de segurança.','Acesse os aplicativos diretamente pelo site oficial TOOKYS.com nos botões abaixo.'],
   ['TOOKYS is an open-source decentralized social network. Its apps were developed with artificial intelligence and modern technologies.','Android: built APK with verified signature. iOS: built with Xcode; installation requires valid Apple signing.','Availability on Google Play and the App Store depends on publication and approval by the respective stores. Independent security auditing has not been confirmed.','Access the apps directly from the official TOOKYS.com website using the buttons below.'],
   ['TOOKYS es una red social descentralizada de código abierto. Sus aplicaciones se desarrollaron con inteligencia artificial y tecnologías modernas.','Android: APK compilado con firma validada. iOS: aplicación compilada con Xcode; la instalación requiere una firma válida de Apple.','La disponibilidad en Google Play y App Store depende de la publicación y aprobación de cada tienda. No se ha confirmado una auditoría de seguridad independiente.','Accede a las aplicaciones directamente desde el sitio oficial TOOKYS.com mediante los botones de abajo.'],
   ['TOOKYS — децентрализованная социальная сеть с открытым исходным кодом. Приложения разработаны с помощью искусственного интеллекта и современных технологий.','Android: APK собран, подпись проверена. iOS: приложение собрано в Xcode; для установки необходима действительная подпись Apple.','Доступность в Google Play и App Store зависит от публикации и одобрения соответствующих магазинов. Независимый аудит безопасности не подтверждён.','Откройте приложения на официальном сайте TOOKYS.com с помощью кнопок ниже.'],
   ['TOOKYS 是开源的去中心化社交网络，其应用使用人工智能和现代技术开发。','Android：APK 已编译且签名已验证。iOS：使用 Xcode 编译，安装需要有效的 Apple 签名。','Google Play 和 App Store 的可用性取决于各商店的发布及批准。尚未确认独立安全审计。','请点击下方按钮，从 TOOKYS.com 官方网站访问应用。']
  ]},
 {title:'Por que devo usar a Tookys?',ico:'heart',rgb:'255,143,173',
  text:[
   ['O ecossistema descentralizado da Tookys reúne redes P2P e repositórios de vídeos distribuídos. Vencemos o desafio de oferecer um feed rápido também para quem não quer esperar pela conexão P2P com seus amigos.','O feed da comunidade busca vídeos públicos em diferentes servidores. Assim, os vídeos recomendados podem ser assistidos mesmo quando o criador está offline, desde que seu repositório esteja disponível.','Quando um criador publica, a automação da Tookys envia o primeiro vídeo público elegível ao repositório de recomendações. O catálogo também reúne as pastas públicas de outros servidores, dando visibilidade aos criadores sem cobrar por isso.','Você faz a sua rede acontecer. Com código aberto e nós independentes, pode administrar sua própria rede e manter mais controle sobre o conteúdo, sem depender exclusivamente das grandes plataformas de tecnologia.'],
   ['The decentralized Tookys ecosystem combines P2P networks with distributed video repositories. We tackled the challenge of providing a fast feed even for people who do not want to wait for a P2P connection with friends.','The community feed discovers public videos across different servers. Recommended videos can be watched even when creators are offline, provided the hosting repository is available.','When a creator publishes, Tookys automation uploads the first eligible public video to the recommendation repository. The catalog also combines public folders on other servers, giving creators visibility without charging for it.','You make your network happen. Open source and independent nodes let you run your own network and retain more control over your content without relying exclusively on big technology platforms.'],
   ['El ecosistema descentralizado de Tookys combina redes P2P y repositorios de vídeo distribuidos. Superamos el reto de ofrecer un feed rápido también a quienes no desean esperar una conexión P2P con sus amigos.','El feed comunitario descubre vídeos públicos en distintos servidores. Los vídeos recomendados pueden verse aunque su creador esté desconectado, siempre que el repositorio esté disponible.','Cuando un creador publica, la automatización de Tookys envía el primer vídeo público apto al repositorio de recomendaciones. El catálogo también reúne carpetas públicas de otros servidores y da visibilidad a los creadores sin cobrarles.','Tú haces realidad tu red. El código abierto y los nodos independientes te permiten administrar tu propia red y conservar más control sobre tu contenido sin depender exclusivamente de las grandes plataformas tecnológicas.'],
   ['Децентрализованная экосистема Tookys объединяет P2P-сети и распределённые видеохранилища. Мы решили задачу быстрого доступа к ленте даже для тех, кто не хочет ждать P2P-соединения с друзьями.','Лента сообщества находит общедоступные видео на разных серверах. Рекомендованные видео можно смотреть, даже когда автор не в сети, если хранилище доступно.','При публикации автоматизация Tookys отправляет первое подходящее публичное видео в хранилище рекомендаций. Каталог также объединяет публичные папки других серверов, обеспечивая авторам бесплатную видимость.','Вы сами создаёте свою сеть. Открытый код и независимые узлы позволяют управлять собственной сетью и лучше контролировать контент, не полагаясь исключительно на крупные технологические платформы.'],
   ['Tookys 去中心化生态系统结合了 P2P 网络与分布式视频存储库。我们解决了如何让不愿等待好友 P2P 连接的用户也能快速浏览动态的挑战。','社区动态从不同服务器发现公开视频。只要存储库可用，即使创作者不在线，也能观看推荐视频。','创作者发布作品时，Tookys 自动将首个符合条件的公开视频上传到推荐存储库。目录还汇集其他服务器的公开文件夹，免费为创作者提供曝光机会。','由你打造自己的网络。开源代码和独立节点让你管理自己的网络，更好地掌握内容，而不必完全依赖大型科技平台。']
  ]}
];
function showTopic(index,trigger){
 const topic=topics[index];if(!topic)return;
 let dialog=document.getElementById('tkTopicDialog');
 if(!dialog){dialog=document.createElement('dialog');dialog.id='tkTopicDialog';dialog.setAttribute('aria-labelledby','tkTopicTitle');document.body.append(dialog);
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  dialog.addEventListener('close',()=>{const source=document.querySelector('[data-tk-topic="'+dialog.dataset.topic+'"]');source?.focus()});
 }
 const lang=Math.max(0,['pt','en','es','ru','zh'].indexOf(uiLanguage)),lines=index===0?[...topic.text[lang],T("Monetização simplificada e habilitação automática para todos os produtores de conteúdo da Tookys que atendem aos requisitos. Rápida, segura e muito eficiente.")]:topic.text[lang];
 dialog.dataset.topic=String(index);dialog.style.setProperty('--tk-topic-rgb',topic.rgb);
 dialog.innerHTML='<div class="tk-topic-panel"><button type="button" class="tk-topic-close" aria-label="'+esc(T('Fechar'))+'">×</button><div class="tk-topic-head"><span class="tk-topic-mark">'+icon(topic.ico)+'</span><h2 id="tkTopicTitle">'+esc(T(topic.title))+'</h2></div><p>'+esc(lines[0])+'</p><ul class="tk-topic-details">'+lines.slice(1).map(line=>'<li>'+esc(line)+'</li>').join('')+'</ul>'+(index===0?'<p style="margin-top:14px">'+esc(T("A Tookys é uma DSR (Rede Social Descentralizada) de código fonte aberto, podendo se integrar aos nós do nosso ecossistema para impulsionar o seu conteúdo. Os vídeos são descobertos quando uma pessoa começa a te seguir e os nós se conectam, utilizando nossos Agentes de I.A., que podem aprovar seguidores e responder aos comentários. O sistema de recomendações ajuda a impulsionar vídeos. Seu conteúdo, seja vídeo, publicidade ou foto, é recebido pelos seus seguidores por meio de uma conexão direta P2P (WebRTC), criptografada de ponta a ponta, com HTTPS criptografado como contingência. A transferência entre os nós ocorre de forma automatizada, sem depender de um servidor central para armazenar todo o seu conteúdo. Uma DSR permite que você mantenha o controle do seu conteúdo e opere seus próprios nós de forma independente. E aqui, e-mail e WhatsApp são verificados de verdade. Não cobramos para exibir seu selo de verificação."))+'</p>':'')+(topic.downloads?'<div class="tk-app-downloads"><a class="tk-app-download tk-app-android" href="https://tookys.com/TOOKYS.apk" download="TOOKYS.apk">'+icon('download')+'<span>'+esc(T('Baixar Android'))+'</span></a><a class="tk-app-download tk-app-ios" href="https://tookys.com/TOOKYS" target="_blank" rel="noopener noreferrer">'+icon('download')+'<span>'+esc(T('Baixar iOS'))+'</span></a></div>':'')+'<div class="tk-topic-foot">'+(index===3?'<a class="tk-topic-source" href="https://github.com/Diego-lincoln/tookys" target="_blank" rel="noopener noreferrer">'+esc(T('Consultar código-fonte'))+'</a>':'')+'<button type="button" class="secondary tk-topic-dismiss">'+esc(T('Fechar'))+'</button></div></div>';
 dialog.querySelectorAll('.tk-topic-close,.tk-topic-dismiss').forEach(b=>b.addEventListener('click',()=>dialog.close()));
 if(!dialog.open)dialog.showModal();dialog.querySelector('.tk-topic-close')?.focus();
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-tk-topic]');if(b){e.preventDefault();e.stopPropagation();showTopic(Number(b.dataset.tkTopic),b)}},true);

// Badges are an ephemeral, directory-specific lookup of two successful OTP verifications.
// Never accept a badge declared by a peer, a username match, a backup, or a local setting.
const TTL=30000, RETRY=10000, cache=new Map(), serial=new Map();
let requested=new Set(), timer=null, fetching=false;
const valid=id=>typeof id==='string'&&/^[a-f0-9]{64}$/.test(id);
const blocked=id=>window.TOOKYSModeration?.isBlocked?.(id)===true||state.blocks?.includes(id)===true;
const keyVersion=id=>serial.get(id)||0;
function currentVerified(id){
 const value=cache.get(id);return valid(id)&&!blocked(id)&&value?.verified===true&&value.expires>Date.now();
}
function need(id){
 if(!valid(id)||blocked(id))return;
 if((cache.get(id)?.expires||0)>Date.now())return;
 requested.add(id);if(timer===null&&!fetching)timer=setTimeout(refresh,80);
}
function setValue(id,value,ttl=TTL){if(valid(id))cache.set(id,{verified:value===true,expires:Date.now()+ttl})}
function invalidate(id){if(!valid(id))return;serial.set(id,keyVersion(id)+1);cache.delete(id);need(id)}
function styleMark(mark,id){
 const yes=currentVerified(id),label=T(yes?'E-mail e WhatsApp verificados neste diretório':'Verificação não confirmada neste diretório');
 mark.classList.toggle('is-verified',yes);mark.title=label;mark.setAttribute('aria-label',label);
}
function attach(parent,id){
 if(!parent||!valid(id))return;
 let mark=Array.from(parent.children).find(el=>el.classList.contains('tk-verified-mark'))||parent.querySelector(':scope > .smipc-badge-pair > .tk-verified-mark');
 if(!mark){
  mark=document.createElement('span');mark.className='tk-verified-mark';mark.setAttribute('role','img');
  // Profile cards contain "@handle · short ID" in one text node. Put the
  // badge immediately after the username, not after the ID or presence label.
  const first=parent.firstChild;
  const cut=first?.nodeType===3&&first.data.startsWith('@')?first.data.indexOf(' · '):-1;
  if(cut>0)parent.insertBefore(mark,first.splitText(cut));else parent.append(mark);
 }
 mark.dataset.tkBadge=id;styleMark(mark,id);need(id);
}
function updateOwnButtons(){
 const id=me(),yes=currentVerified(id);
 document.querySelectorAll('[data-action="verify-data"]').forEach(b=>{
  if(yes){
   if(!b.classList.contains('tk-verified-button')){b.classList.add('tk-verified-button');b.disabled=true;}
   const label=T('Dados já verificados');if(b.dataset.tkVerifiedLabel!==label){b.dataset.tkVerifiedLabel=label;b.innerHTML=icon('check')+' '+esc(label);}
  }else if(b.classList.contains('tk-verified-button')){
   b.classList.remove('tk-verified-button');delete b.dataset.tkVerifiedLabel;b.disabled=false;b.innerHTML=icon('shield')+' '+esc(T('Verificar dados'));
  }
 });
}
function applyMarks(){
 document.querySelectorAll('[data-tk-badge]').forEach(mark=>styleMark(mark,mark.dataset.tkBadge));updateOwnButtons();
}
async function refresh(){
 timer=null;if(fetching)return;
 const ids=[...requested].slice(0,60);ids.forEach(id=>requested.delete(id));if(!ids.length)return;
 fetching=true;const snapshots=new Map(ids.map(id=>[id,keyVersion(id)]));
 try{
  if(typeof onlineEnabled==='function'&&!onlineEnabled())throw Error('offline');
  const j=await onlineApi('public-verification',{ids},false);
  if(!j.verified||typeof j.verified!=='object')throw Error('unavailable');
  for(const id of ids)if(keyVersion(id)===snapshots.get(id))setValue(id,j.verified[id]===true);
 }catch{
  for(const id of ids)if(keyVersion(id)===snapshots.get(id))setValue(id,false,RETRY);
 }finally{fetching=false;applyMarks();if(requested.size&&timer===null)timer=setTimeout(refresh,120);}
}
function decorate(){
 const own=me(),p=profile(own),main=document.getElementById('content');
 if(p){attach(document.getElementById('myHandle'),own);need(own);}
 if(current==='home'&&main){
  const count=main.querySelector('#protocolNodeCount');
  const previous=main.querySelector('#tkFeedIdentity');
  if(!p)previous?.remove();
  else if(count){
   let node=previous;if(!node){node=document.createElement('p');node.id='tkFeedIdentity';node.className='sub tk-feed-identity';count.before(node);}
   const name='@'+p.handle;if(node.dataset.handle!==name){node.textContent=name;node.dataset.handle=name;}attach(node,own);
  }
 }
 if(main){
  if(current==='channel'||current==='profile'){const id=current==='channel'?own:profileId;attach(main.querySelector('.profile-head p.sub'),id);}
  for(const card of main.querySelectorAll('.profile-card')){
   const id=card.querySelector('[data-action="profile"][data-id]')?.dataset.id;attach(card.querySelector('.profileinfo p'),id);
  }
  for(const author of main.querySelectorAll('.author[data-action="profile"][data-id]')){
   attach(author.querySelector('small'),author.dataset.id);
  }
  const catalog=window.TOOKYSPubCatalog?.list?.()||[];
  if(current==='home')for(const b of main.querySelectorAll('[data-pub-action="profile"][data-pub-id]')){
   const item=catalog.find(x=>x.id===b.dataset.pubId);attach(b,item?.profileId);
  }
  if(current==='reels'){
   const rid=main.querySelector('#reelStage')?.dataset.post;
   if(rid){const item=catalog.find(x=>(x.postId||x.id)===rid);const entry=postForId(rid);attach(main.querySelector('[data-reel-action="profile"] small'),entry?.author||item?.profileId);}
  }
 }
 applyMarks();
}
const originalRender=render;
render=function(...args){const r=originalRender.apply(this,args);decorate();return r;};
const originalIdentity=showIdentity;
showIdentity=function(...args){
 const r=originalIdentity.apply(this,args);
 const form=document.getElementById('identityForm');
 if(form){const b=Array.from(form.querySelectorAll('button[type="button"]')).find(el=>el.textContent.trim()===T('Leia os Termos de Uso'));
  if(b){b.classList.add('tk-terms-button');b.parentElement.classList.add('tk-terms-notice');}
 }
 if(me())need(me());updateOwnButtons();return r;
};
// Successful confirmations are applied immediately. Any successful account edit invalidates
// old verification state before refreshing from the directory. No OTP code is retained here.
const baseApi=onlineApi;
onlineApi=async function(action,data={},auth=false){
 const before=me(),id=action==='register'?data.card?.author:before;
 const j=await baseApi(action,data,auth);
 if(action==='register'&&j.accountSaved===true){invalidate(id);applyMarks();}
 if(action==='retain-record'&&auth&&valid(id)){invalidate(id);applyMarks();}
 if(['verification-status','verification-confirm','verification-request'].includes(action)&&auth&&valid(before)&&before===me()&&ONLINE.authId===before&&j.verification){
  serial.set(before,keyVersion(before)+1);setValue(before,j.verification.email?.state==='verified'&&j.verification.phone?.state==='verified');applyMarks();
 }
 return j;
};
document.addEventListener('tookys-pub-catalog',decorate);
document.addEventListener('DOMContentLoaded',()=>{applyStaticLanguage();decorate();});
window.addEventListener('focus',()=>{decorate();});
setInterval(()=>{decorate();},10000);
})();
