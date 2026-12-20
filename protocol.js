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
 "A Tookys é uma Rede Social Descentralizada de Código Fonte Aberto que permite a todos os produtores de conteúdo do mundo, ter a sua própria rede social com a possibilidade de a conectar aos nós já existentes na Tookys.com para impulsionar seu próprio conteúdo ou criar seus próprios nós, de forma independente. Os vídeos são descobertos quando uma pessoa começa a te seguir e os nós se conectam, utilizando os recursos de automação dos Agentes de I.A. que podem aprovar seus seguidores ou responder aos comentários deles. Os vídeos são recebidos pelos seus seguidores por meio do protocolo de comunicação desenvolvido por Diego Lincoln e a CELI AI, com conexão direta P2P (WebRTC) e contingência HTTPS criptografada quando necessário. A transferência entre os nós (produtor e seguidor) ocorre de forma automatizada, sem depender de um servidor central para armazenar todos os vídeos.":["Tookys is an open-source decentralized social network that lets content creators worldwide run their own social network, connect to existing Tookys.com nodes to boost their content, or create independent nodes. Videos are discovered when someone follows you and the nodes connect, using AI agent automation features that can approve followers or reply to their comments. Your followers receive videos through the communication protocol developed by Diego Lincoln and CELI AI, using a direct P2P connection (WebRTC) and encrypted HTTPS fallback when needed. Videos are automatically transferred between the creator and follower nodes without relying on a central server to store every video.", "Tookys es una red social descentralizada de código abierto que permite a los creadores de todo el mundo tener su propia red, conectarse a los nodos existentes de Tookys.com para impulsar su contenido o crear nodos independientes. Los vídeos se descubren cuando alguien te sigue y los nodos se conectan, mediante funciones de automatización de agentes de IA que pueden aprobar seguidores o responder a sus comentarios. Tus seguidores reciben los vídeos a través del protocolo de comunicación desarrollado por Diego Lincoln y CELI AI, con conexión P2P directa (WebRTC) y HTTPS cifrado como alternativa cuando es necesario. La transferencia automática entre los nodos del creador y el seguidor no depende de un servidor central que almacene todos los vídeos.", "Tookys — децентрализованная социальная сеть с открытым исходным кодом, которая позволяет авторам со всего мира создавать собственную сеть, подключаться к существующим узлам Tookys.com для продвижения контента или создавать независимые узлы. Видео обнаруживаются, когда человек подписывается на вас и узлы соединяются; функции автоматизации ИИ-агентов могут одобрять подписчиков и отвечать на их комментарии. Подписчики получают видео по протоколу связи, разработанному Диего Линкольном и CELI AI: через прямое P2P-соединение (WebRTC) или, при необходимости, зашифрованный HTTPS. Передача между узлами автора и подписчика автоматизирована и не требует центрального сервера для хранения всех видео.", "Tookys 是一个开源去中心化社交网络，让全球内容创作者拥有自己的社交网络，可连接 Tookys.com 的现有节点来推广内容，也可以独立建立自己的节点。当有人关注你并且节点连接时，视频就会被发现；人工智能代理的自动化功能可以批准关注者或回复评论。关注者通过 Diego Lincoln 和 CELI AI 开发的通信协议接收视频，使用直接 P2P 连接（WebRTC），必要时使用加密 HTTPS 备用传输。创作者与关注者节点之间自动传输视频，无需依赖中央服务器存储所有视频。"],
 'PROTOCOLO DE LIBERDADE COM CÓDIGO FONTE ABERTO':['AN OPEN-SOURCE FREEDOM PROTOCOL','PROTOCOLO DE LIBERTAD DE CÓDIGO ABIERTO','ПРОТОКОЛ СВОБОДЫ С ОТКРЫТЫМ КОДОМ','开源自由协议'],
 'Mais que uma rede social descentralizada.':['More than a decentralized social network.','Más que una red social descentralizada.','Больше, чем децентрализованная социальная сеть.','不止是一个去中心化社交网络。'],
 'Sessões online neste diretório:':['Online sessions in this directory:','Sesiones en línea en este directorio:','Онлайн-сессии в этом каталоге:','此目录中的在线会话：'],
 'Consultando sessões online…':['Checking online sessions…','Consultando sesiones en línea…','Проверка онлайн-сессий…','正在查询在线会话…'],
 'Contagem de sessões online indisponível.':['Online session count unavailable.','Recuento de sesiones en línea no disponible.','Число онлайн-сессий недоступно.','在线会话数量暂不可用。'],
 'Se esta instalação estiver vinculada, seu cartão público assinado será enviado a Tookys.com. Seus dados privados não serão enviados.':['If this installation is linked, your signed public profile card will be sent to Tookys.com. Your private data will not be sent.','Si esta instalación está vinculada, tu tarjeta pública firmada se enviará a Tookys.com. No se enviarán tus datos privados.','Если эта установка связана с Tookys.com, ваша подписанная публичная карточка будет отправлена туда. Личные данные не передаются.','如果此安装已关联，你签名的公开资料卡将发送至 Tookys.com，不会发送私人数据。'],
 'Leia os Termos de Uso':['Read the Terms of Use','Lee los términos de uso','Прочитать условия использования','阅读使用条款']
});
const firstVideoTerms=["Na instalação principal Tookys.com, a primeira publicação pública de vídeo elegível de cada perfil é copiada ao repositório de recomendações. Vídeos privados, fotos e vídeos públicos posteriores não são enviados a esse repositório. O titular pode retirar a recomendação excluindo a publicação original.", "On the main Tookys.com installation, each profile’s first eligible public video is copied to the recommendation repository. Private videos, photos and subsequent public videos are not sent to that repository. The owner can withdraw the recommendation by deleting the original post.", "En la instalación principal Tookys.com, el primer vídeo público elegible de cada perfil se copia al repositorio de recomendaciones. No se envían vídeos privados, fotos ni vídeos públicos posteriores. El titular puede retirar la recomendación eliminando la publicación original.", "В основной установке Tookys.com первое подходящее публичное видео каждого профиля копируется в репозиторий рекомендаций. Частные видео, фотографии и последующие публичные видео туда не отправляются. Владелец может удалить рекомендацию, удалив исходную публикацию.", "在 Tookys.com 主站，每个账号的第一条符合条件的公开视频将复制到推荐存储库。私密视频、照片和后续公开视频不会发送到该存储库。用户可删除原始帖子以撤回推荐。"];
const heading="A Tookys é uma Rede Social Descentralizada de Código Fonte Aberto que permite a todos os produtores de conteúdo do mundo, ter a sua própria rede social com a possibilidade de a conectar aos nós já existentes na Tookys.com para impulsionar seu próprio conteúdo ou criar seus próprios nós, de forma independente. Os vídeos são descobertos quando uma pessoa começa a te seguir e os nós se conectam, utilizando os recursos de automação dos Agentes de I.A. que podem aprovar seus seguidores ou responder aos comentários deles. Os vídeos são recebidos pelos seus seguidores por meio do protocolo de comunicação desenvolvido por Diego Lincoln e a CELI AI, com conexão direta P2P (WebRTC) e contingência HTTPS criptografada quando necessário. A transferência entre os nós (produtor e seguidor) ocorre de forma automatizada, sem depender de um servidor central para armazenar todos os vídeos.";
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
   if(sub){sub.id='protocolNodeCount';sub.textContent=countText();const intro=document.createElement('p');intro.className='sub protocol-feed-intro';intro.textContent=T(heading);sub.after(intro);}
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
