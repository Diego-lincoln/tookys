/* TOOKYS safety: private document workflow and pre-publication screening. */
(()=>{
'use strict';
const official=()=>location.hostname==='tookys.com'||location.hostname==='www.tookys.com';
let status=null,owner=null,loading=false,stamp=0;
const endpoint=()=>new URL('safety-api.php',location.href).href;
async function call(action,data={},file=null){
 const headers={'X-SYNK-Protocol':'4'};let body;
 if(file){body=new FormData();body.append('action',action);for(const [k,v] of Object.entries(data))body.append(k,v);body.append('document',file,file.name);}
 else{headers['Content-Type']='application/json';body=JSON.stringify({action,...data});}
 const r=await fetch(endpoint(),{method:'POST',headers,body,credentials:'same-origin',cache:'no-store'});
 const j=await r.json().catch(()=>null);if(!r.ok||!j?.ok)throw Error(j?.error||'Serviço de segurança indisponível. Contate atm@tookys.com.');return j;
}
async function signed(action,file=null){
 const id=me();if(!id)throw Error('Crie sua identidade.');
 const {nonce}=await call('challenge',{id,purpose:action});
 const signature=await signOnline('TOOKYS-SAFETY1|'+id+'|'+action+'|'+nonce);
 if(me()!==id)throw Error('Identidade alterada.');
 return call(action,{id,nonce,signature},file);
}
async function refresh(force=false){
 if(!official()||!me()){owner=null;status=null;return;}
 if(owner!==me()){owner=me();status=null;stamp=0;}
 if(loading||(!force&&Date.now()-stamp<45000))return;
 loading=true;const id=me();
 try{const j=await signed('status');if(id===me()){status=j;stamp=Date.now();const birth=document.querySelector("#identityForm #tkBirth");if(birth&&j.birth&&!birth.value)birth.value=j.birth;decorate();}}
 catch{}finally{loading=false;}
}
function decorate(){
 const main=document.querySelector('#content');if(!main)return;
 const prior=main.querySelector('#tkSafetyNotice');if(prior)prior.remove();
 if(!me()||owner!==me()||!status||!['requested','submitted','denied','approved'].includes(status.document))return;
 if(status.document==='approved'&&!['channel','settings'].includes(current))return;
 const panel=document.createElement('section');panel.id='tkSafetyNotice';panel.className='notice '+(status.document==='approved'?'':'warning');
 const label=document.createElement('strong');label.textContent='Verificação de identidade';panel.append(label);
 const p=document.createElement('p');
 p.textContent=({requested:'A administração solicitou uma foto legível do documento de identidade.',denied:'Documento não aprovado. Envie uma nova foto legível.',submitted:'Documento recebido. Aguarde a análise humana.',approved:'Documentação aprovada.'})[status.document];panel.append(p);
 if(['requested','denied'].includes(status.document)){
  const b=document.createElement('button');b.type='button';b.className='primary';b.textContent='Enviar documentação';b.onclick=showDocument;panel.append(b);
 }
 const note=document.createElement('small');note.textContent=' Para menores de idade, poderá ser necessária a validação no nome de um dos responsáveis legais. Dúvidas: atm@tookys.com.';panel.append(note);
 main.prepend(panel);
}
function showDocument(){
 openModal('<h2>Verificação de identidade</h2><p>Envie uma foto legível do documento de identidade (JPG ou PNG, até 10 MB). O documento será enviado somente ao servidor privado para análise da administração. Para menores de idade, poderá ser necessária documentação de um dos responsáveis legais.</p><label for="tkDocumentFile">Documento de identidade</label><input id="tkDocumentFile" type="file" accept="image/jpeg,image/png"><div class="modal-actions"><button id="tkDocumentSend" type="button" class="primary">Enviar documentação</button></div><p id="tkDocumentResult" role="status"></p>');
 const btn=document.querySelector('#tkDocumentSend');btn.onclick=async()=>{
  const f=document.querySelector('#tkDocumentFile')?.files[0],result=document.querySelector('#tkDocumentResult');
  if(!f||f.size>10*1024*1024||!['image/jpeg','image/png'].includes(f.type)){result.textContent='Selecione uma foto JPG ou PNG de até 10 MB.';return;}
  btn.disabled=true;result.textContent='Enviando documento…';
  try{await signed('document',f);result.textContent='Documento recebido. Aguarde a análise.';if(status)status.document='submitted';decorate();await refresh(true);}
  catch(e){result.textContent=e.message;}finally{btn.disabled=false;}
 };
}
const originalRender=render;render=function(...args){const r=originalRender.apply(this,args);decorate();refresh().catch(()=>{});return r;};
const originalShow=showIdentity;showIdentity=function(...args){const r=originalShow.apply(this,args);const f=document.querySelector('#identityForm #tkBirth');if(f&&me()&&owner===me()&&status?.birth&&!f.value)f.value=status.birth;return r;};
document.addEventListener('DOMContentLoaded',()=>setInterval(()=>refresh(true).catch(()=>{}),60000));
document.addEventListener('tookys-moderation-change',()=>refresh(true).catch(()=>{}));
window.addEventListener('focus',()=>refresh(true).catch(()=>{}));
window.TOOKYSSafety={
 async scan(file,payload){
  if(!official())return; // Independent nodes retain their existing publication behavior.
  if(!window.TOOKYSMetadata)throw Error('Atualize a página para carregar a verificação local.');
  const report=await window.TOOKYSMetadata.inspect(file,payload);
  if(!report.evidence.length)return; // No video upload, no network request for the metadata check.
  if(!await onlineRegister()||!ONLINE.token||ONLINE.authId!==me())throw Error('Não foi possível autenticar a análise de segurança. Tente novamente.');
  const data=new FormData();data.append('action','quarantine');data.append('evidence',JSON.stringify(report.evidence));data.append('title',payload.title);data.append('caption',payload.caption);data.append('hash',payload.mediaHash);data.append('mime',payload.mime);data.append('video',file,file.name);
  const r=await fetch(endpoint(),{method:'POST',headers:{'X-SYNK-Protocol':'4','X-SYNK-Token':ONLINE.token},body:data,credentials:'same-origin',cache:'no-store'});
  const j=await r.json().catch(()=>null);
  if(r.status===423){await window.TOOKYSModeration?.refresh();throw Error('Sua conta foi temporariamente suspensa para análise da equipe de segurança da TOOKYS. Dúvidas: atm@tookys.com.');}
  if(!r.ok||!j?.ok)throw Error(j?.error||'Não foi possível enviar o vídeo sinalizado para revisão. Contate atm@tookys.com.');
 }
};
})();
