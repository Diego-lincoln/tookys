/* TOOKYS — Open Social Network Protocol. Incremental UI, no modification of existing feed cards. */
(()=>{
'use strict';
Object.assign(I18N,{
 'TOOKYS — Rede social P2P':['TOOKYS — Open Social Network Protocol','TOOKYS — Open Social Network Protocol','TOOKYS — Open Social Network Protocol','TOOKYS — Open Social Network Protocol'],
 'VALORIZAMOS IA':['WE VALUE AI','VALORAMOS LA IA','МЫ ЦЕНИМ ИИ','我们重视人工智能'],
 'Termos de Uso':['Terms of Use','Términos de uso','Условия использования','使用条款'],
 'Código fonte · GitHub':['Source code · GitHub','Código fuente · GitHub','Исходный код · GitHub','源代码 · GitHub'],
 'Seu feed 100% descentralizado':['Your 100% decentralized feed','Tu feed 100 % descentralizado','Ваша полностью децентрализованная лента','你的 100% 去中心化动态'],
 'Fotos e vídeos dos canais que você segue e recomendações da Tookys.com':['Photos and videos from the channels you follow and recommendations from Tookys.com','Fotos y vídeos de los canales que sigues y recomendaciones de Tookys.com','Фото и видео каналов, на которые вы подписаны, и рекомендации Tookys.com','你关注的频道发布的照片、视频及 Tookys.com 推荐'],
 "A Tookys é uma DSR (Rede Social Descentralizada) de código fonte aberto, podendo se integrar aos nós do nosso ecossistema para impulsionar o seu conteúdo. Os vídeos são descobertos quando uma pessoa começa a te seguir e os nós se conectam, utilizando nossos Agentes de I.A., que podem aprovar seguidores e responder aos comentários. O sistema de recomendações ajuda a impulsionar vídeos. Seu conteúdo, seja vídeo, publicidade ou foto, é recebido pelos seus seguidores por meio de uma conexão direta P2P (WebRTC), criptografada de ponta a ponta, com HTTPS criptografado como contingência. A transferência entre os nós ocorre de forma automatizada, sem depender de um servidor central para armazenar todo o seu conteúdo. Uma DSR permite que você mantenha o controle do seu conteúdo e opere seus próprios nós de forma independente. E aqui, e-mail e WhatsApp são verificados de verdade. Não cobramos para exibir seu selo de verificação.":["Tookys is an open-source DSN (Decentralized Social Network) that can connect to the nodes in our ecosystem to boost your content. Videos are discovered when someone follows you and the nodes connect, using our AI Agents, which can approve followers and reply to comments. The recommendation system helps boost videos. Your followers receive your content, whether videos, advertising or photos, via a direct, end-to-end encrypted P2P (WebRTC) connection, with encrypted HTTPS as a fallback. Transfer between nodes is automated without relying on a central server to store all of your content. A DSN lets you stay in control of your content and operate your own nodes independently. Here, email and WhatsApp are genuinely verified. We do not charge to display your verification badge.","Tookys es una RSD (Red Social Descentralizada) de código abierto que puede integrarse con los nodos de nuestro ecosistema para impulsar tu contenido. Los vídeos se descubren cuando alguien te sigue y los nodos se conectan, utilizando nuestros agentes de IA, que pueden aprobar seguidores y responder a los comentarios. El sistema de recomendaciones ayuda a impulsar los vídeos. Tus seguidores reciben tu contenido, ya sean vídeos, publicidad o fotos, mediante una conexión P2P directa (WebRTC) cifrada de extremo a extremo, con HTTPS cifrado como alternativa. La transferencia entre nodos es automática, sin depender de un servidor central para almacenar todo tu contenido. Una RSD te permite mantener el control de tu contenido y operar tus propios nodos de forma independiente. Aquí se verifican realmente el correo electrónico y WhatsApp. No cobramos por mostrar tu insignia de verificación.","Tookys — это ДСС (децентрализованная социальная сеть) с открытым исходным кодом, которая может подключаться к узлам нашей экосистемы для продвижения вашего контента. Видео обнаруживаются, когда кто-то подписывается на вас и узлы соединяются; наши ИИ-агенты могут одобрять подписчиков и отвечать на комментарии. Система рекомендаций помогает продвигать видео. Подписчики получают ваш контент — видео, рекламу или фотографии — через прямое P2P-соединение (WebRTC) со сквозным шифрованием и зашифрованным HTTPS в качестве резервного варианта. Передача между узлами автоматизирована и не зависит от центрального сервера для хранения всего контента. ДСС позволяет вам контролировать свой контент и независимо управлять собственными узлами. Здесь электронная почта и WhatsApp действительно проверяются. Мы не взимаем плату за отображение значка верификации.","Tookys 是一个开源的去中心化社交网络（DSN），可以连接我们生态系统中的节点来推广你的内容。当有人关注你且节点建立连接时，视频就会被发现；我们的人工智能代理可以批准关注者并回复评论。推荐系统有助于推广视频。无论是视频、广告还是照片，关注者均通过端到端加密的直接 P2P（WebRTC）连接接收你的内容，并在必要时通过加密 HTTPS 进行备用传输。节点之间自动传输，无需依赖中央服务器存储你的所有内容。去中心化社交网络让你掌控自己的内容并独立运行自己的节点。我们真正验证电子邮件和 WhatsApp，并且不会收取显示验证徽章的费用。"],
 'PROTOCOLO DE LIBERDADE COM CÓDIGO FONTE ABERTO':['AN OPEN-SOURCE FREEDOM PROTOCOL','PROTOCOLO DE LIBERTAD DE CÓDIGO ABIERTO','ПРОТОКОЛ СВОБОДЫ С ОТКРЫТЫМ КОДОМ','开源自由协议'],
 'Mais que uma rede social descentralizada.':['More than a decentralized social network.','Más que una red social descentralizada.','Больше, чем децентрализованная социальная сеть.','不止是一个去中心化社交网络。'],
 'Sessões online neste diretório:':['Online sessions in this directory:','Sesiones en línea en este directorio:','Онлайн-сессии в этом каталоге:','此目录中的在线会话：'],
 'Consultando sessões online…':['Checking online sessions…','Consultando sesiones en línea…','Проверка онлайн-сессий…','正在查询在线会话…'],
 'Contagem de sessões online indisponível.':['Online session count unavailable.','Recuento de sesiones en línea no disponible.','Число онлайн-сессий недоступно.','在线会话数量暂不可用。'],
 'Se esta instalação estiver vinculada, seu cartão público assinado será enviado a Tookys.com. Seus dados privados não serão enviados.':['If this installation is linked, your signed public profile card will be sent to Tookys.com. Your private data will not be sent.','Si esta instalación está vinculada, tu tarjeta pública firmada se enviará a Tookys.com. No se enviarán tus datos privados.','Если эта установка связана с Tookys.com, ваша подписанная публичная карточка будет отправлена туда. Личные данные не передаются.','如果此安装已关联，你签名的公开资料卡将发送至 Tookys.com，不会发送私人数据。'],
 'Leia os Termos de Uso':['Read the Terms of Use','Lee los términos de uso','Прочитать условия использования','阅读使用条款']
});
const firstVideoTerms=["Na instalação principal Tookys.com, a primeira publicação pública de vídeo elegível de cada perfil é copiada ao repositório de recomendações. Vídeos privados, fotos e vídeos públicos posteriores não são enviados a esse repositório. O titular pode retirar a recomendação excluindo a publicação original.", "On the main Tookys.com installation, each profile’s first eligible public video is copied to the recommendation repository. Private videos, photos and subsequent public videos are not sent to that repository. The owner can withdraw the recommendation by deleting the original post.", "En la instalación principal Tookys.com, el primer vídeo público elegible de cada perfil se copia al repositorio de recomendaciones. No se envían vídeos privados, fotos ni vídeos públicos posteriores. El titular puede retirar la recomendación eliminando la publicación original.", "В основной установке Tookys.com первое подходящее публичное видео каждого профиля копируется в репозиторий рекомендаций. Частные видео, фотографии и последующие публичные видео туда не отправляются. Владелец может удалить рекомендацию, удалив исходную публикацию.", "在 Tookys.com 主站，每个账号的第一条符合条件的公开视频将复制到推荐存储库。私密视频、照片和后续公开视频不会发送到该存储库。用户可删除原始帖子以撤回推荐。"];
Object.assign(I18N,{
 "Na Tookys, o código é aberto e você mantém o controle sobre o que publica, assiste e quem segue, respeitando os termos de uso. Os nós podem se conectar entre si quando disponíveis, com segurança, responsabilidade e liberdade, acima de tudo.":["On Tookys, the code is open and you retain control over what you publish, watch and who you follow, subject to the terms of use. Nodes can connect when available, with security, responsibility and freedom above all.", "En Tookys, el código es abierto y mantienes el control sobre lo que publicas, miras y a quién sigues, respetando los términos de uso. Los nodos pueden conectarse cuando están disponibles, con seguridad, responsabilidad y libertad ante todo.", "В Tookys код открыт, и вы контролируете свои публикации, просмотр и подписки, соблюдая условия использования. Узлы могут соединяться, когда доступны, с безопасностью, ответственностью и свободой прежде всего.", "Tookys 采用开源代码，您可以在遵守使用条款的前提下自主决定发布、观看和关注的内容。节点可在可用时互连，始终以安全、责任和自由为先。"],
 "Monetização simplificada e habilitação automática para todos os produtores de conteúdo da Tookys que atendem aos requisitos. Rápida, segura e muito eficiente.":["Simplified monetization and automatic eligibility for all Tookys creators who meet the requirements. Fast, secure and efficient.", "Monetización simplificada y habilitación automática para todos los creadores de Tookys que cumplan los requisitos. Rápida, segura y muy eficiente.", "Упрощённая монетизация и автоматическое подключение для всех авторов Tookys, отвечающих требованиям. Быстро, безопасно и эффективно.", "符合条件的 Tookys 创作者均可享受简化的变现流程和自动开通。快速、安全、高效。"]
});
const terms=[
 [
 '1. Liberdade, independência e responsabilidade',
 'Você pode criar e operar sua própria rede, escolher seus nós, seguir canais, publicar fotos e vídeos, usar IA, conversar, compartilhar e oferecer assinaturas, respeitando direitos de terceiros e a legislação aplicável. O código é disponibilizado no GitHub conforme os termos de licença do repositório. Cada titular responde pelo conteúdo e pelas ações que realiza; sua liberdade não autoriza lesar outras pessoas.',
 '2. Conteúdos e condutas expressamente proibidos',
 'É expressamente proibido publicar vídeos de automutilação ou suicídio, sexo explícito, pornografia, conteúdo pornográfico ou sensual envolvendo menores de idade, símbolos de ódio ou discurso de ódio, incentivo a crimes, ameaças, exploração ou abuso de menores, ou praticar qualquer crime previsto nas leis aplicáveis de cada país. Também não compartilhe dados pessoais de terceiros sem autorização ou viole direitos autorais. Conteúdo produzido com IA segue as mesmas regras.',
 '3. Segurança, denúncias e autoridades',
 'Ao identificar suspeitas de crimes, a administração dará prioridade imediata à análise, à proteção de pessoas em risco e ao encaminhamento dos dados pertinentes à autoridade policial competente de crimes cibernéticos, conforme a lei. A comunicação e preservação de provas devem respeitar as obrigações legais, a privacidade e o procedimento aplicável. Denúncias e violações podem resultar em bloqueio do perfil e ocultação do conteúdo no diretório e aplicativo. O encaminhamento é administrativo, não uma integração policial automática. Contato: atm@tookys.com.',
 '4. Dados, identidade e vinculação',
 'Cada instalação independente administra seu próprio diretório, cadastro e verificação. As chaves privadas permanecem no dispositivo. Quando o administrador ativa a vinculação, o cartão público assinado pode ser enviado à Tookys.com: ID, nome, usuário, biografia, foto e chave pública. E-mail, telefone, códigos, chaves privadas e vídeos não são replicados por essa função. O desligamento impede novos envios; a exclusão assinada solicita a retirada da cópia federada. Solicite correções ou retirada ao administrador da instalação.',
 '5. Arquitetura e limites',
 'A distribuição P2P depende de nós disponíveis e de conexão entre dispositivos. As instalações podem usar diretórios, sinalização e recomendações hospedadas. A vinculação replica o perfil público para descoberta; não garante conexões entre servidores, armazenamento permanente ou remoção de arquivos já baixados por terceiros. Sessões online não equivalem a conexões P2P simultâneas. Faça backup dos seus dados e conteúdos.',
 '6. Uso e atualização dos termos',
 'Ao utilizar a rede, respeite estes termos e a legislação aplicável, inclusive as regras locais da sua instalação independente. Pagamentos e assinaturas devem ser conferidos pelos envolvidos. Estes termos poderão ser atualizados; consulte a versão vigente antes de publicar. Dúvidas e denúncias: atm@tookys.com.'
 ],
 [
 '1. Freedom, independence and responsibility',
 'You may create and operate your own network, choose nodes, follow channels, publish photos and videos, use AI, message, share and offer subscriptions, respecting third-party rights and applicable law. Source code is available on GitHub subject to the repository license. Each account holder is responsible for their own content and actions; freedom does not authorize harm to others.',
 '2. Expressly prohibited content and conduct',
 'Publishing videos of self-harm or suicide, explicit sex, pornography, pornographic or sexualized content involving minors, hate symbols or hate speech, incitement to crime, threats, exploitation or abuse of minors, or committing any crime under applicable laws of each country is expressly prohibited. Do not share others’ personal information without authorization or infringe copyright. AI-generated content follows the same rules.',
 '3. Safety, reports and authorities',
 'When suspected crimes are identified, administrators will immediately prioritize review, protection of people at risk and referral of relevant data to the competent cybercrime law-enforcement authority in accordance with law. Reporting and evidence preservation must respect legal obligations, privacy and applicable procedures. Reports and violations may lead to account suspension and content being hidden in the directory and app. Referrals are administered manually, not through an automatic police integration. Contact: atm@tookys.com.',
 '4. Data, identity and federation',
 'Each independent installation manages its own directory, registration and verification. Private keys stay on the device. If administrators enable federation, the signed public profile card may be sent to Tookys.com: ID, name, username, biography, photo and public key. Email, phone, codes, private keys and videos are not replicated by this function. Disabling it stops new sends; signed account deletion requests removal of the federated copy. Contact the installation administrator for corrections or removal.',
 '5. Architecture and limitations',
 'P2P distribution depends on available nodes and connections between devices. Installations may use hosted directories, signaling and recommendations. Federation replicates public profiles for discovery; it does not guarantee cross-server connections, permanent storage or removal of copies already downloaded by others. Online sessions are not simultaneous P2P connections. Back up your data and content.',
 '6. Use and updates',
 'By using the network, comply with these terms and applicable law, including local rules of your independent installation. Payments and subscriptions must be checked by the parties involved. These terms may change; consult the current version before publishing. Questions and reports: atm@tookys.com.'
 ],
 [
 '1. Libertad, independencia y responsabilidad',
 'Puedes crear y operar tu propia red, elegir nodos, seguir canales, publicar fotos y vídeos, usar IA, conversar, compartir y ofrecer suscripciones, respetando los derechos de terceros y la ley aplicable. El código está disponible en GitHub conforme a la licencia del repositorio. Cada titular responde por sus contenidos y actos.',
 '2. Contenidos y conductas expresamente prohibidos',
 'Se prohíbe expresamente publicar vídeos de autolesiones o suicidio, sexo explícito, pornografía, contenido pornográfico o sexualizado que involucre a menores, símbolos o discursos de odio, incitación a delitos, amenazas, explotación o abuso de menores, y cometer cualquier delito previsto en las leyes aplicables de cada país. No compartas datos personales ajenos sin permiso ni infrinjas derechos de autor. El contenido de IA está sujeto a las mismas reglas.',
 '3. Seguridad, denuncias y autoridades',
 'Si se detectan posibles delitos, la administración priorizará inmediatamente su revisión, la protección de personas en riesgo y el envío de los datos pertinentes a la autoridad policial competente en ciberdelitos, conforme a la ley. Se respetarán las obligaciones legales, la privacidad y los procedimientos aplicables. Las infracciones pueden conllevar el bloqueo del perfil y la ocultación del contenido. La comunicación es administrativa, no automática. Contacto: atm@tookys.com.',
 '4. Datos, identidad y vinculación',
 'Cada instalación administra su directorio, registro y verificación. Las claves privadas permanecen en el dispositivo. Si se activa la vinculación, se puede enviar a Tookys.com la tarjeta pública firmada: ID, nombre, usuario, biografía, foto y clave pública. No se replican correo, teléfono, códigos, claves privadas ni vídeos. Desactivar detiene nuevos envíos; la eliminación firmada solicita retirar la copia federada.',
 '5. Arquitectura y límites',
 'La distribución P2P depende de nodos disponibles y de las conexiones. Puede haber directorios, señalización y recomendaciones alojados. La vinculación replica perfiles públicos para su búsqueda, pero no garantiza conexiones entre servidores, almacenamiento permanente ni eliminación de copias de terceros. Las sesiones en línea no equivalen a conexiones P2P simultáneas. Haz copias de seguridad.',
 '6. Uso y actualización',
 'Respeta estas condiciones, las leyes y las reglas locales de tu instalación. Los pagos y suscripciones deben ser comprobados por las partes. Consulta la versión vigente antes de publicar. Consultas y denuncias: atm@tookys.com.'
 ],
 [
 '1. Свобода, независимость и ответственность',
 'Вы можете создать свою сеть, выбирать узлы, подписываться, публиковать фото и видео, использовать ИИ, общаться, делиться контентом и предлагать подписки, соблюдая закон и права других. Код доступен на GitHub на условиях лицензии репозитория. Каждый владелец отвечает за свой контент и действия.',
 '2. Строго запрещённый контент и действия',
 'Запрещены видео с самоповреждением или суицидом, явные сексуальные сцены, порнография, порнографический или сексуализированный контент с несовершеннолетними, символы и высказывания ненависти, подстрекательство к преступлениям, угрозы, эксплуатация или насилие над несовершеннолетними, а также любые преступления по применимым законам каждой страны. Запрещено нарушать авторские права и распространять чужие персональные данные без разрешения. Правила относятся и к контенту ИИ.',
 '3. Безопасность, жалобы и органы власти',
 'При выявлении подозрений на преступление администрация незамедлительно уделит приоритетное внимание проверке, защите людей в опасности и передаче относящихся к делу данных компетентным органам по борьбе с киберпреступностью в соответствии с законом. Соблюдаются требования закона, конфиденциальность и процедуры. Нарушения могут привести к блокировке профиля и скрытию контента. Сообщения направляются администрацией, а не автоматически. Контакт: atm@tookys.com.',
 '4. Данные, личность и федерация',
 'Каждая установка управляет собственным каталогом, регистрацией и проверкой. Закрытые ключи остаются на устройстве. При включении федерации публичная подписанная карточка (ID, имя, псевдоним, биография, фото, открытый ключ) может передаваться Tookys.com. Электронная почта, телефон, коды, закрытые ключи и видео не передаются. Отключение прекращает новые отправки; подписанное удаление запрашивает удаление федеративной копии.',
 '5. Архитектура и ограничения',
 'P2P зависит от доступных узлов и соединений. Возможны размещённые каталоги, сигнализация и рекомендации. Федерация обеспечивает поиск публичных профилей, но не гарантирует межсерверное соединение, постоянное хранение или удаление чужих копий. Онлайн-сессии не равны одновременным P2P-соединениям. Создавайте резервные копии.',
 '6. Использование и обновление',
 'Соблюдайте условия, законы и местные правила установки. Платежи и подписки проверяют сами участники. Перед публикацией ознакомьтесь с актуальной версией. Вопросы и жалобы: atm@tookys.com.'
 ],
 [
 '1. 自由、独立与责任',
 '你可以创建和运营自己的网络、选择节点、关注频道、发布照片与视频、使用人工智能、交流、分享及提供订阅，但须尊重他人权利及适用法律。源代码在 GitHub 上按仓库许可证提供。每位用户对自己的内容和行为负责。',
 '2. 明令禁止的内容与行为',
 '严禁发布自残或自杀视频、露骨性行为、色情内容、涉及未成年人的色情或性化内容、仇恨符号或仇恨言论、煽动犯罪、威胁、剥削或虐待未成年人，以及实施各国适用法律规定的任何犯罪。不得未经授权分享他人个人信息或侵犯版权。人工智能生成内容同样适用这些规则。',
 '3. 安全、举报与执法机关',
 '发现涉嫌犯罪的行为后，管理方将立即优先审查、保护处于危险中的人员，并依法向有管辖权的网络犯罪执法机关报告相关数据。报告和证据保全须遵守法律、隐私及适用程序。违规可能导致账号被封禁、内容从目录和应用中隐藏。报告由管理人员处理，并非自动接入警方。联系：atm@tookys.com。',
 '4. 数据、身份与联合目录',
 '每个独立部署管理自己的目录、注册与验证。私钥保留在设备上。开启关联后，签名的公开资料卡可能发送至 Tookys.com，包括 ID、姓名、用户名、简介、照片和公钥。电子邮件、电话、验证码、私钥和视频不会通过此功能复制。关闭关联会停止新的发送；签名的账号删除请求会要求移除联合目录副本。',
 '5. 架构与限制',
 'P2P 分发依赖可用节点和设备间连接。部署可使用托管目录、信令及推荐。关联复制公开资料以供查找，但不保证跨服务器连接、永久存储或删除第三方已下载的副本。在线会话并不等于同时存在的 P2P 连接。请备份数据与内容。',
 '6. 使用与更新',
 '使用网络须遵守本条款、适用法律及独立部署的本地规则。付款及订阅由相关方核实。发布前请查阅最新条款。问题及举报：atm@tookys.com。'
 ]
];
let count=null,checked=false;
function countText(){return count!==null?T('Sessões online neste diretório:')+' '+new Intl.NumberFormat(LANG_TAGS[uiLanguage]).format(count):T(checked?'Contagem de sessões online indisponível.':'Consultando sessões online…');}
function updateCount(){const node=document.querySelector('#protocolNodeCount');if(node)node.textContent=countText();}
async function refreshCount(){
 try{const r=await fetch(onlineApiUrl(),{cache:'no-store',credentials:'same-origin'});const j=await r.json();count=r.ok&&Number.isSafeInteger(j.activeNodes)&&j.activeNodes>=0?j.activeNodes:null;}catch{count=null;}
 checked=true;updateCount();
}
const previousRender=render;
render=function(...args){
 const r=previousRender.apply(this,args),main=document.querySelector('#content');
 if(!main)return r;
 if(current==='home'){
  const h=main.querySelector('.sectionhead');
  if(h){const title=h.querySelector('h1'),sub=h.querySelector('.sub');if(title)title.textContent=T('Seu feed 100% descentralizado');
   if(sub){sub.id='protocolNodeCount';sub.textContent=countText();}
  }
  const rightbar=document.getElementById('rightbar');
  const note=[...(rightbar?.querySelectorAll('.info')||[])].find(el=>el.textContent.trim()===T('Mantenha cópias locais dos vídeos. A disponibilidade depende dos nós conectados.'));
  if(note&&!rightbar.querySelector('#tkFreedomNote')){
   const card=document.createElement('div');card.className='card';card.id='tkFreedomNote';
   card.innerHTML='<div class="info">'+icon('shield')+'<div>'+esc(T("Na Tookys, o código é aberto e você mantém o controle sobre o que publica, assiste e quem segue, respeitando os termos de uso. Os nós podem se conectar entre si quando disponíveis, com segurança, responsabilidade e liberdade, acima de tudo."))+'</div></div>';
   note.closest('.card')?.after(card);
  }
 }else if(current==='terms'){
  const lang=['pt','en','es','ru','zh'].indexOf(uiLanguage),li=lang<0?1:lang,items=terms[li].slice();items[7]+=' '+firstVideoTerms[li];
  const suspension=main.querySelector('#adminSuspension')?.outerHTML||'';
  document.querySelector('.main')?.classList.add('wide');
  main.innerHTML=suspension+header(T('Termos de Uso'),'TOOKYS — Open Social Network Protocol')+'<section class="card panel"><h2>'+esc(T('PROTOCOLO DE LIBERDADE COM CÓDIGO FONTE ABERTO'))+'</h2><p class="sub">'+esc(T('Mais que uma rede social descentralizada.'))+'</p>'+items.map((s,i)=>i%2===0?'<h3 style="margin-top:24px">'+esc(s)+'</h3>':'<p class="sub" style="line-height:1.7;margin-top:8px">'+esc(s)+'</p>').join('')+'<p><a href="https://github.com/Diego-lincoln/tookys" target="_blank" rel="noopener noreferrer">'+esc(T('Código fonte · GitHub'))+'</a></p></section>';
 }else if(current==='about'){
  const h=main.querySelector('.sectionhead');if(h)h.insertAdjacentHTML('afterend','<section class="card panel"><h2>TOOKYS — Open Social Network Protocol</h2><p class="sub">'+esc(T('Mais que uma rede social descentralizada.'))+'</p><h3>'+esc(T('PROTOCOLO DE LIBERDADE COM CÓDIGO FONTE ABERTO'))+'</h3><p><a href="https://github.com/Diego-lincoln/tookys" target="_blank" rel="noopener noreferrer">'+esc(T('Código fonte · GitHub'))+'</a></p></section>');
 }
 document.title='TOOKYS — Open Social Network Protocol';
 return r;
};
const oldShow=showIdentity;
showIdentity=function(...args){
 const result=oldShow.apply(this,args),form=document.querySelector('#identityForm');
 if(form){const p=document.createElement('p');p.className='small muted';p.append(document.createTextNode(T('Se esta instalação estiver vinculada, seu cartão público assinado será enviado a Tookys.com. Seus dados privados não serão enviados.')+' '));const a=document.createElement('button');a.type='button';a.className='secondary';a.textContent=T('Leia os Termos de Uso');a.addEventListener('click',()=>{document.querySelector('#modal')?.close();go('terms')});p.append(a);form.querySelector('[type=submit]')?.parentElement?.before(p);}
 return result;
};
document.addEventListener('DOMContentLoaded',()=>{applyStaticLanguage();document.title='TOOKYS — Open Social Network Protocol';refreshCount();setInterval(refreshCount,30000);});
})();
