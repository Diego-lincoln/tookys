/* TOOKYS v0.9.6: require an atomic server-side claim before committing a new signed profile.
   Keeps the owner's pub-verification.js and existing app.js unchanged. */
(()=>{
'use strict';
Object.assign(I18N,{
 'Este nome de usuário já está cadastrado.':['This username is already registered.','Este nombre de usuario ya está registrado.','Это имя пользователя уже зарегистрировано.','此用户名已注册。'],
 'Este e-mail já está cadastrado.':['This email is already registered.','Este correo ya está registrado.','Этот e-mail уже зарегистрирован.','此电子邮箱已注册。'],
 'Este telefone já está cadastrado.':['This phone number is already registered.','Este teléfono ya está registrado.','Этот номер телефона уже зарегистрирован.','此电话号码已注册。'],
 'Conecte-se à rede online para salvar um cadastro exclusivo.':['Connect to the online network to save a unique account.','Conéctate a la red en línea para guardar una cuenta única.','Подключитесь к интернету для сохранения уникальной учётной записи.','请连接网络以保存唯一账户。'],
 'Cadastro temporariamente indisponível. Tente novamente.':['Registration temporarily unavailable. Try again.','Registro temporalmente no disponible. Inténtalo de nuevo.','Регистрация временно недоступна. Повторите попытку.','注册暂不可用，请重试。'],
 'Verificando nome de usuário, e-mail e telefone…':['Checking username, email and phone…','Comprobando usuario, correo y teléfono…','Проверка имени, e-mail и телефона…','正在检查用户名、邮箱和电话…'],
 'Os três dados precisam ser exclusivos na rede online.':['All three fields must be unique on the online network.','Los tres datos deben ser únicos en la red en línea.','Все три поля должны быть уникальны в онлайн-сети.','这三项信息在网络中必须唯一。'],
 'Existe um cadastro pendente. Reenvie os mesmos dados para concluir; depois edite o perfil.':['A registration is pending. Resubmit the same details to complete it, then edit your profile.','Hay un registro pendiente. Reenvía los mismos datos para completarlo; después edita el perfil.','Есть незавершённая регистрация. Отправьте те же данные повторно, затем измените профиль.','有待完成的注册。请再次提交相同信息，然后编辑资料。'],
 'Seu perfil está desatualizado. Restaure o backup mais recente.':['Your profile is out of date. Restore the most recent backup.','Tu perfil está desactualizado. Restaura la copia más reciente.','Ваш профиль устарел. Восстановите последнюю резервную копию.','您的个人资料已过期，请恢复最新备份。'],
 'Salve o cadastro antes de ativar a busca por contatos.':['Save your account before enabling contact lookup.','Guarda tu cuenta antes de activar la búsqueda de contactos.','Сохраните учётную запись перед поиском по контактам.','请先保存账户再启用联系人搜索。']
});
Object.assign(I18N,{
 "Revise os campos indicados para concluir o cadastro.":["Review the highlighted fields to complete registration.", "Revisa los campos señalados para completar el registro.", "Проверьте отмеченные поля, чтобы завершить регистрацию.", "请检查标记的字段以完成注册。"],
 "Informe seu nome público (de 1 a 60 caracteres).":["Enter your public name (1–60 characters).", "Introduce tu nombre público (de 1 a 60 caracteres).", "Укажите публичное имя (1–60 символов).", "请输入公开名称（1–60 个字符）。"],
 "Informe um nome de usuário de 3 a 24 caracteres: letras minúsculas, números, ponto ou sublinhado.":["Enter a 3–24 character username using lowercase letters, numbers, periods or underscores.", "Introduce un usuario de 3 a 24 caracteres: letras minúsculas, números, puntos o guiones bajos.", "Укажите имя пользователя из 3–24 строчных букв, цифр, точек или подчёркиваний.", "请输入 3–24 个字符的用户名：小写字母、数字、点或下划线。"],
 "Informe um e-mail válido, como nome@exemplo.com.":["Enter a valid email, such as name@example.com.", "Introduce un correo válido, como nombre@ejemplo.com.", "Укажите действительный e-mail, например name@example.com.", "请输入有效的电子邮箱，例如 name@example.com。"],
 "Informe um telefone válido com 10 a 15 dígitos, incluindo o DDD e, se necessário, o código do país. Exemplo: +55 (31) 99999-9999.":["Enter a valid phone number with 10–15 digits, including the area code and country code if needed. Example: +55 (31) 99999-9999.", "Introduce un teléfono válido de 10 a 15 dígitos, con código de área y de país si es necesario. Ejemplo: +55 (31) 99999-9999.", "Укажите действительный телефон из 10–15 цифр с кодом региона и, при необходимости, страны. Пример: +55 (31) 99999-9999.", "请输入 10 至 15 位有效电话号码，含区号及所需国家代码。例如：+55 (31) 99999-9999。"],
 "A descrição deve ter até 300 caracteres.":["The description must be at most 300 characters.", "La descripción debe tener hasta 300 caracteres.", "Описание должно содержать не более 300 символов.", "描述不得超过 300 个字符。"],
 "Confirme a autorização de registro dos dados.":["Confirm your consent to register the data.", "Confirma la autorización de registro de datos.", "Подтвердите согласие на регистрацию данных.", "请确认同意登记数据。"],
 "Não foi possível validar a preferência de busca por contato. Atualize o aplicativo.":["Could not validate the contact lookup preference. Update the app.", "No se pudo validar la preferencia de búsqueda por contacto. Actualiza la aplicación.", "Не удалось проверить настройку поиска по контактам. Обновите приложение.", "无法验证联系人搜索设置。请更新应用。"],
 "Informe um preço mensal válido.":["Enter a valid monthly price.", "Introduce un precio mensual válido.", "Укажите действительную ежемесячную цену.", "请输入有效的月费。"],
 "Informe os dados da conta de pagamento.":["Enter your payment account details.", "Introduce los datos de la cuenta de pago.", "Укажите данные платёжного аккаунта.", "请输入收款账户信息。"],
 "Não foi possível conectar ao servidor de cadastro. Verifique sua conexão e tente novamente.":["Could not connect to the registration server. Check your connection and try again.", "No se pudo conectar al servidor de registro. Comprueba tu conexión e inténtalo de nuevo.", "Не удалось подключиться к серверу регистрации. Проверьте подключение и повторите попытку.", "无法连接注册服务器。请检查网络并重试。"]
});
const pendingKey='tookys-registration-pending-v1';
const readPending=()=>db?dbReq('kv','readonly',s=>s.get(pendingKey)):Promise.resolve(null);
const putPending=p=>dbReq('kv','readwrite',s=>s.put(p,pendingKey));
const clearPending=()=>dbReq('kv','readwrite',s=>s.delete(pendingKey));
const baseAppend=append,baseShow=showIdentity,baseApi=onlineApi,baseRegister=onlineRegister,baseSync=onlineSyncContact,baseRetain=onlineRetainRecord,baseLoop=onlineLoop;
let editing=false,activeRegistrationForm=null;
const fieldMessages={
 name:'Informe seu nome público (de 1 a 60 caracteres).',
 handle:'Informe um nome de usuário de 3 a 24 caracteres: letras minúsculas, números, ponto ou sublinhado.',
 email:'Informe um e-mail válido, como nome@exemplo.com.',
 phone:'Informe um telefone válido com 10 a 15 dígitos, incluindo o DDD e, se necessário, o código do país. Exemplo: +55 (31) 99999-9999.',
 bio:'A descrição deve ter até 300 caracteres.',
 retainConsent:'Confirme a autorização de registro dos dados.',
 premiumPrice:'Informe um preço mensal válido.',
 premiumAccount:'Informe os dados da conta de pagamento.'
};
const serverFields={
 'Este nome de usuário já está cadastrado.':'handle',
 'Este e-mail já está cadastrado.':'email',
 'Este telefone já está cadastrado.':'phone',
 [fieldMessages.email]:'email',[fieldMessages.phone]:'phone',
 [fieldMessages.retainConsent]:'retainConsent',
 'Não foi possível validar a preferência de busca por contato. Atualize o aplicativo.':'contactSearch'
};
function clearFieldError(form,field){
 const error=form.querySelector('#tkRegError-'+field.id);
 if(!error)return;
 const ids=(field.getAttribute('aria-describedby')||'').split(/\s+/).filter(x=>x&&x!==error.id);
 if(ids.length)field.setAttribute('aria-describedby',ids.join(' '));else field.removeAttribute('aria-describedby');
 field.removeAttribute('aria-invalid');error.remove();
}
function setFieldError(form,field,message){
 if(!field?.id)return;
 let error=form.querySelector('#tkRegError-'+field.id);
 if(!error){
  error=document.createElement('p');error.id='tkRegError-'+field.id;error.className='small tk-registration-error';error.style.cssText='color:#ff969e;margin:6px 0 0;line-height:1.45;overflow-wrap:anywhere';
  (field.closest('.contact-optin')||field).after(error);
  const ids=(field.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean);field.setAttribute('aria-describedby',[...new Set([...ids,error.id])].join(' '));
 }
 field.setAttribute('aria-invalid','true');error.textContent=T(message);
}
function setRegistrationSummary(form,message){
 const summary=form.querySelector('#tkRegistrationSummary');if(!summary)return;
 summary.textContent=T(message||'');summary.hidden=!message;
}
function registrationIssues(form){
 const issues=[];
 const check=(id,valid)=>{const field=form.querySelector('#'+id);if(field&&!valid(field))issues.push([field,fieldMessages[id]]);};
 check('name',f=>f.value.trim().length>=1&&f.value.trim().length<=60);
 check('handle',f=>handleValid(f.value.trim().toLowerCase()));
 check('email',f=>validEmail(f.value.trim()));
 check('phone',f=>validPhone(f.value));
 check('bio',f=>f.value.trim().length<=300);
 check('retainConsent',f=>f.checked);
 if(form.querySelector('#premiumEnabled')?.checked){
  check('premiumPrice',f=>Number.isFinite(Number(f.value))&&Math.round(Number(f.value)*100)>=1&&Math.round(Number(f.value)*100)<=100000000);
  check('premiumAccount',f=>validPlan({cents:100,method:form.querySelector('#premiumMethod')?.value,account:f.value.trim(),updated:Date.now()}));
 }
 return issues;
}
function showRegistrationError(form,message){
 if(!form?.isConnected||!form.closest('dialog')?.open)return;
 let text=String(message||T('Cadastro temporariamente indisponível. Tente novamente.'));
 if(/^(Failed to fetch|NetworkError when attempting to fetch resource\.?|Load failed|Network request failed)$/i.test(text))text=T('Não foi possível conectar ao servidor de cadastro. Verifique sua conexão e tente novamente.');
 const entry=Object.entries(serverFields).find(([key])=>text===key||text===T(key));
 if(entry){
  const field=form.querySelector('#'+entry[1]);
  if(field){setFieldError(form,field,text);setRegistrationSummary(form,'Revise os campos indicados para concluir o cadastro.');field.focus();return;}
 }
 setRegistrationSummary(form,text);
 form.querySelector('#tkRegistrationSummary')?.scrollIntoView({block:'nearest'});
}
// The original submit handler catches its own errors and shows a toast, which sits behind the modal.
const registrationToast=toast;
toast=function(message,error=false){
 if(error&&editing&&activeRegistrationForm)showRegistrationError(activeRegistrationForm,message);
 return registrationToast.apply(this,arguments);
};
const translateError=e=>{if(e?.message)e.message=T(e.message);return e;};
// Existing backup restoration can register an unknown signed ID only with consent and valid local contacts.
// Known IDs sign in as usual; ordinary reconnect does not reserve changed fields.
onlineApi=async function(action,data={},auth=false){
 if(action==='register'&&!data.accountSave&&state.retainConsent&&validContact(state.contact)){
  data={...data,email:state.contact.email,phone:state.contact.phone,consent:true,contactSearch:!!state.contactSearch};
  // Also sign a public federation declaration for a restored, previously unknown identity.
  if(state.identity?.id===data.card?.author&&state.identity.privateKey&&location.protocol==='https:'){
   try{
    const key=await crypto.subtle.importKey('jwk',state.identity.privateKey,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
    data.federationProof=b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,bytes('TOOKYS-FEDERATION1|'+data.card.author+'|'+data.card.hash+'|'+new URL('.',location.href).href)));
   }catch{}
  }
 }
 try{return await baseApi(action,data,auth)}catch(e){throw translateError(e)}
};
onlineRegister=async function(...args){if(editing)return !!ONLINE.token&&ONLINE.authId===me();return baseRegister(...args)};
onlineSyncContact=function(...args){if(editing)return Promise.resolve();return baseSync(...args)};
onlineRetainRecord=function(...args){if(editing)return Promise.resolve(false);return baseRetain(...args)};
onlineLoop=async function(...args){if(editing){onlineSchedule();return;}return baseLoop(...args)};
const sameContact=(a,b)=>String(a?.email||'').trim().toLowerCase()===String(b?.email||'').trim().toLowerCase()&&normalizePhone(a?.phone)===normalizePhone(b?.phone);
function pendingMatches(p,id,payload,contact,search){
 return p&&p.identity?.id===id&&p.event?.payload?.handle===payload.handle&&p.event.payload.name===payload.name&&p.event.payload.bio===payload.bio&&sameContact(p.contact,contact)&&p.contactSearch===search;
}
async function signedSave(identity,payload,newIdentity){
 if(!onlineEnabled()||!['http:','https:'].includes(location.protocol))throw Error(T('Conecte-se à rede online para salvar um cadastro exclusivo.'));
 if(!validPayload('profile',payload)||!validContact(state.contact)||!state.retainConsent)throw Error(T('Informe e-mail válido e telefone de 10 a 15 dígitos com DDD.'));
 const contact={...state.contact},search=!!state.contactSearch;
 const id=identity.id,log=state.logs[id]||[],previousIdentity=state.identity;
 const key=await crypto.subtle.importKey('jwk',identity.privateKey,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
 let pending=await readPending();
 if(pending&&state.logs[pending.identity?.id]?.some(x=>x.hash===pending.event?.hash)){await clearPending();pending=null;}
 if(pending&&!pendingMatches(pending,id,payload,contact,search))throw Error(T('Existe um cadastro pendente. Reenvie os mesmos dados para concluir; depois edite o perfil.'));
 if(!pending){
  const e={v:Object.hasOwn(payload,'avatar')?2:1,author:id,publicKey:identity.publicKey,seq:log.length+1,prev:log.at(-1)?.hash||null,type:'profile',ts:Date.now(),payload};
  e.sig=b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,bytes(body(e))));e.hash=await digest(bytes(body(e)+'|'+e.sig));
  pending={identity,event:e,contact,contactSearch:search,newIdentity};
  // Preserve the private candidate locally in case the response is lost after SQL commit.
  await putPending(pending);
 }
 const e=pending.event;
 // A previous local save may have committed before the pending marker could be cleared.
 if(log.some(x=>x.hash===e.hash)){await clearPending();return e}
 if(e.seq!==log.length+1||e.prev!==(log.at(-1)?.hash||null))throw Error(T('Seu perfil está desatualizado. Restaure o backup mais recente.'));
 let r;
 try{
  const {nonce}=await onlineApi('challenge',{id});
  const signature=b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,bytes('SYNK-ONLINE1|'+id+'|'+nonce)));
  const fstatus=await fetch(onlineApiUrl(),{cache:'no-store',credentials:'same-origin'}).then(x=>x.json()).catch(()=>null);
  let federationProof;
  const source=fstatus?.instanceUrl||new URL('.',location.href).href;
  if(source.startsWith('https://')){
   federationProof=b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,bytes('TOOKYS-FEDERATION1|'+id+'|'+e.hash+'|'+source)));
  }
  r=await onlineApi('register',{card:e,nonce,signature,federationProof,accountSave:true,consent:true,email:contact.email,phone:contact.phone,contactSearch:search},!!ONLINE.token&&ONLINE.authId===id);
  if(!r.accountSaved||r.id!==id||typeof r.token!=='string')throw Error(T('Cadastro temporariamente indisponível. Tente novamente.'));
 }catch(err){
  // Definitive rejections cannot have committed; keep the candidate for ambiguous failures.
  const definitive=[400,403,410].includes(err?.status)||err?.status===409&&[
   T('Este nome de usuário já está cadastrado.'),T('Este e-mail já está cadastrado.'),T('Este telefone já está cadastrado.')
  ].includes(err.message);
  if(definitive)await clearPending().catch(()=>{});
  throw err;
 }
 const priorLog=state.logs[id];const priorRetained=state.retainedAt;
 state.identity=identity;state.logs[id]=[...log,e];state.retainedAt=r.recordedAt||priorRetained;
 try{await save()}catch(err){
  state.identity=previousIdentity;if(priorLog)state.logs[id]=priorLog;else delete state.logs[id];state.retainedAt=priorRetained;throw err;
 }
 ONLINE.token=r.token;ONLINE.authId=id;ONLINE.available=true;ONLINE.checked=true;ONLINE.contactIndex=true;ONLINE.retention=true;ONLINE.error='';ONLINE.lastRegister=Date.now();ONLINE.retryAt=0;ONLINE.contactDirty=false;ONLINE.retentionDirty=false;
 await clearPending().catch(()=>{});
 broadcast({t:'entry',e});render();scheduleRender();onlineSchedule();return e;
}
append=function(type,payload){
 if(type!=='profile')return baseAppend(type,payload);
 const job=localWrite.then(()=>{if(!state.identity)throw Error(T('Crie sua identidade primeiro.'));return signedSave(state.identity,payload,false)});
 localWrite=job.catch(()=>{});return job;
};
makeIdentity=function(name,handle,bio,photo=''){
 const job=localWrite.then(async()=>{
  let pending=await readPending(),identity;
  if(pending){if(!pending.newIdentity)throw Error(T('Existe um cadastro pendente. Reenvie os mesmos dados para concluir; depois edite o perfil.'));identity=pending.identity;}
  else{
   const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
   const publicKey=await crypto.subtle.exportKey('jwk',pair.publicKey),privateKey=await crypto.subtle.exportKey('jwk',pair.privateKey);
   identity={id:await keyId(publicKey),publicKey,privateKey};
  }
  await signedSave(identity,{name,handle,bio,avatar:photo},true);
  for(const p of connected())sendInventory(p);
 });
 localWrite=job.catch(()=>{});return job;
};
showIdentity=function(...args){
 const result=baseShow.apply(this,args),form=$('#identityForm');if(!form)return result;
 const submit=form.onsubmit,button=form.querySelector('[type=submit]');
 const notice=document.createElement('p');notice.className='small muted';notice.setAttribute('role','status');notice.textContent=T('Os três dados precisam ser exclusivos na rede online.');button?.parentElement?.before(notice);
 const summary=document.createElement('p');summary.id='tkRegistrationSummary';summary.className='notice warning';summary.setAttribute('role','alert');summary.style.cssText='color:#ff969e;overflow-wrap:anywhere;margin:8px 0 14px';summary.hidden=true;form.prepend(summary);
 form.addEventListener('invalid',e=>{
  const field=e.target;if(!field?.id)return;
  setFieldError(form,field,fieldMessages[field.id]||field.validationMessage);
  setRegistrationSummary(form,'Revise os campos indicados para concluir o cadastro.');
 },true);
 const clearEdited=e=>{
  if(e.target?.id)clearFieldError(form,e.target);
  if(!form.querySelector('.tk-registration-error'))setRegistrationSummary(form,'');
 };
 form.addEventListener('input',clearEdited);form.addEventListener('change',clearEdited);
 // Prefill a candidate that may have been accepted but lost its response; reuse its signed card on retry.
 readPending().then(p=>{
  if(!p||!form.isConnected||editing||p.newIdentity!==!me()||(!p.newIdentity&&p.identity.id!==me()))return;
  notice.textContent=T('Existe um cadastro pendente. Reenvie os mesmos dados para concluir; depois edite o perfil.');
  for(const [id,value] of Object.entries({name:p.event.payload.name,handle:p.event.payload.handle,bio:p.event.payload.bio,email:p.contact.email,phone:p.contact.phone})){const el=form.querySelector('#'+id);if(el)el.value=value;}
  form.querySelector('#retainConsent').checked=true;form.querySelector('#contactSearch').checked=!!p.contactSearch;
 }).catch(()=>{});
 form.onsubmit=async function(e){
  e.preventDefault();if(editing)return;
  for(const field of form.querySelectorAll('[aria-invalid="true"]'))clearFieldError(form,field);
  setRegistrationSummary(form,'');
  const issues=registrationIssues(form);
  if(issues.length){
   for(const [field,message] of issues)setFieldError(form,field,message);
   setRegistrationSummary(form,'Revise os campos indicados para concluir o cadastro.');issues[0][0].focus();return;
  }
  editing=true;activeRegistrationForm=form;
  notice.textContent=T('Verificando nome de usuário, e-mail e telefone…');
  if(button)button.disabled=true;
  try{
   // Drain earlier background writes before old form code temporarily changes state.contact.
   await Promise.allSettled([contactSync,retentionWrite,ONLINE.auth]);
   // Validate the updated backend before making a local key or changing a local profile.
   let response,status;
   try{response=await fetch(onlineApiUrl(),{cache:'no-store',credentials:'same-origin'});}catch{throw Error(T('Não foi possível conectar ao servidor de cadastro. Verifique sua conexão e tente novamente.'));}
   try{status=await response.json();}catch{throw Error(T('Cadastro temporariamente indisponível. Tente novamente.'));}
   if(!response.ok||status.uniqueRegistration!==true||!onlineEnabled())throw Error(T('Cadastro temporariamente indisponível. Tente novamente.'));
   await submit.call(form,e);
  }catch(err){toast(translateError(err).message,true)}
  finally{editing=false;activeRegistrationForm=null;if(button?.isConnected){button.disabled=false;notice.textContent=T('Os três dados precisam ser exclusivos na rede online.');}onlineSchedule();}
 };
 return result;
};
})();
