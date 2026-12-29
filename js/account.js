'use strict';
/* ===== Conta Google na versão independente (fora do Claude).
   O navegador fala direto com o Google. Não há servidor do app no meio. ===== */
const GXK='mlos:gx',GS='mlos:gs',GTK='mlos:gtok',GRK='mlos:x:gr';
const GX={
 SC:['drive.appdata','calendar.events','gmail.metadata'].map(s=>'https://www.googleapis.com/auth/'+s).join(' '),
 AUTH:'https://accounts.google.com/o/oauth2/v2/auth',TOK:'https://oauth2.googleapis.com/token',
 tok:null,ref:null,st:'off',err:'',
 c:()=>({...LS0.get(GXK,{})}),save(p){LS0.set(GXK,{...this.c(),...p})},
 id(){return(GOOGLE_CLIENT_ID||this.c().id||'').trim()},
 can(){return!self.claude&&/^http/.test(location.protocol)&&!!(self.crypto&&crypto.subtle)},
 on(){return this.can()&&!!this.id()&&!!this.c().on},
 base:()=>location.origin+location.pathname.replace(/[^/]*$/,''),
 rnd:n=>b64(crypto.getRandomValues(new Uint8Array(n))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),
 async go(silent){const c=this.c(),flow=c.flow||'code',s=this.rnd(24),v=this.rnd(48),q=new URLSearchParams({client_id:this.id(),redirect_uri:this.base(),scope:this.SC,state:s,response_type:flow,include_granted_scopes:'true'});
  if(c.email)q.set('login_hint',c.email);if(flow==='code'){q.set('code_challenge',b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''));q.set('code_challenge_method','S256');q.set('access_type','offline')}
  q.set('prompt',silent?'none':flow==='code'?'consent':c.email?'':'select_account');if(!q.get('prompt'))q.delete('prompt');
  LS0.set(GS,{s,v,silent:silent?1:0,at:Date.now(),from:location.hash});if(Vault.run)await Vault.run;location.assign(this.AUTH+'?'+q)},
 setTok(t,sec){this.tok={t,exp:Date.now()+(num(sec)||3600)*1000};try{sessionStorage.setItem(GTK,JSON.stringify(this.tok))}catch{}this.st='ok';this.err=''},
 /* Roda antes de tudo. Devolve true quando a página está indo para o Google. */
 async boot(){if(!this.can())return false;
  const q=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.slice(1)),got=q.has('code')||(q.has('error')&&q.has('state'))?q:h.has('access_token')||(h.has('error')&&h.has('state'))?h:null;
  if(got){const w=LS0.get(GS,null);LS0.del(GS);history.replaceState(null,'',this.base()+(/^#[a-z]+$/.test(w?.from||'')?w.from:w?.silent&&this.c().on?'#inicio':'#ajustes'));
   if(!w||got.get('state')!==w.s||Date.now()-w.at>9e5)this.err='O retorno do Google não conferiu. Tente conectar de novo.';
   else if(got.has('error')){const x=got.get('error');if(w.silent){this.save({need:1});if(!this.c().on)this.err='Falta só um toque: clique de novo em Conectar com Google.'}else this.err=x==='access_denied'?'Você não autorizou o acesso. Nada foi conectado.':'O Google recusou a conexão ('+x+').';if(this.c().on)this.st='exp'}
   else if(!this.scopes(got.get('scope'))){this.err='Faltou marcar todas as permissões na tela do Google. Conecte de novo e marque as três.'}
   else if(got.has('access_token')){this.setTok(got.get('access_token'),got.get('expires_in'));this.fresh=!w.silent||!this.c().on;this.save({on:1,need:0})}
   else{const r=await this.post({grant_type:'authorization_code',code:got.get('code'),code_verifier:w.v,redirect_uri:this.base()});
    if(r.access_token){this.setTok(r.access_token,r.expires_in);this.ref=r.refresh_token||null;this.fresh=!w.silent;this.save({on:1,need:0,flow:'code'})}
    else if(r.net&&!navigator.onLine)this.err='Sem internet para concluir a conexão. Tente de novo.';
    else{/* este tipo de cliente exige chave secreta na troca: usa o retorno direto do token */this.save({flow:'token',need:0});await this.go(true);return true}}}
  if(!this.tok)try{const t=JSON.parse(sessionStorage.getItem(GTK));if(t?.exp>Date.now()+6e4){this.tok=t;this.st='ok'}}catch{}
  const c=this.c();if(this.on()&&!this.tok&&!got&&(c.flow==='token'||!Vault.on())){if(!navigator.onLine)this.st='exp';else if(!c.need){await this.go(true);return true}else this.st='exp'}
  return false},
 scopes(s){return!s||this.SC.split(' ').every(x=>s.split(' ').includes(x))},
 async post(o){try{return await(await fetch(this.TOK,{method:'POST',body:new URLSearchParams({client_id:this.id(),...o})})).json()}catch{return{net:1}}},
 async token(force){if(!force&&this.tok?.exp>Date.now()+6e4)return this.tok.t;const r=this.ref||LS.get(GRK,null);
  if(r){this.rq??=this.post({grant_type:'refresh_token',refresh_token:r}).finally(()=>{this.rq=null});const x=await this.rq;if(x.access_token){this.setTok(x.access_token,x.expires_in);return this.tok.t}if(x.net)throw{code:'server_unavailable'};LS.del(GRK);this.ref=null}
  this.tok=null;try{sessionStorage.removeItem(GTK)}catch{}this.st='exp';drawSync();throw{code:'needs_reauth'}},
 async req(m,u,body,o={}){for(let n=0;;n++){const t=await this.token(n>0);let r;try{r=await fetch(u,{method:m,headers:{Authorization:'Bearer '+t,...(body!=null?{'Content-Type':o.type||'application/json'}:{})},body:body==null?undefined:typeof body==='string'?body:JSON.stringify(body)})}catch{throw{code:'server_unavailable'}}
   if(r.ok)return r.status===204?{}:o.text?r.text():r.json();if(r.status===401&&!n){this.tok=null;continue}
   const x=await r.text().catch(()=>'');let g='';try{g=String(JSON.parse(x).error.message||'').slice(0,220)}catch{}g=r.status+(g?': '+g:'');if(r.status===401)throw{code:'needs_reauth',g};if(/accessNotConfigured|SERVICE_DISABLED|has not been used in project/.test(x))throw{code:'api_off',g};if(r.status===429||/rateLimit|quota/i.test(x))throw{code:'rate_limited',g};if(r.status>=500)throw{code:'server_unavailable',g};if(/insufficient/i.test(x))throw{code:'no_scope',g};throw{code:'tool_error',g,message:r.status+(r.status===404||r.status===410?' not found ':' ')+x.slice(0,300)}}},
 /* Mesmas ferramentas que o app usa no Claude, atendidas pelas APIs do Google */
 api:{async callTool(s,t,i={}){const C='https://www.googleapis.com/calendar/v3/calendars/primary/events',P=(o)=>new URLSearchParams(o).toString();
  const ev=i=>{const z=i.timeZone||Intl.DateTimeFormat().resolvedOptions().timeZone,at=x=>i.allDay?{date:x.slice(0,10),dateTime:null,timeZone:null}:{dateTime:x,timeZone:z,date:null};return{summary:i.summary,description:i.description,location:i.location,start:at(i.startTime),end:at(i.endTime),transparency:i.availability==='AVAILABILITY_FREE'?'transparent':'opaque',reminders:{useDefault:false,overrides:i.overrideReminders||[]},...(i.recurrenceData?{recurrence:i.recurrenceData}:{})}};
  if(t==='list_events'){const q=new URLSearchParams({timeMin:new Date(i.startTime).toISOString(),timeMax:new Date(i.endTime).toISOString(),singleEvents:'true',orderBy:'startTime',maxResults:String(i.pageSize||250)});if(i.fullText)q.set('q',i.fullText);if(i.pageToken)q.set('pageToken',i.pageToken);for(const x of['default','outOfOffice','focusTime','fromGmail'])q.append('eventTypes',x);const r=await GX.req('GET',C+'?'+q);if(r.summary?.includes('@')&&!GX.c().email)GX.save({email:r.summary});return{payload:{events:r.items||[],nextPageToken:r.nextPageToken}}}
  if(t==='create_event')return{payload:await GX.req('POST',C+'?'+P({sendUpdates:'none'}),ev(i))};
  if(t==='update_event')return{payload:await GX.req('PATCH',C+'/'+encodeURIComponent(i.eventId)+'?'+P({sendUpdates:'none'}),ev(i))};
  if(t==='delete_event'){await GX.req('DELETE',C+'/'+encodeURIComponent(i.eventId)+'?'+P({sendUpdates:'none'}),null,{text:1});return{payload:{}}}
  if(t==='search_threads'){const M='https://gmail.googleapis.com/gmail/v1/users/me/messages',l=await GX.req('GET',M+'?labelIds=INBOX&labelIds=UNREAD&maxResults=20'),out=[];for(const m of await Promise.all((l.messages||[]).map(m=>GX.req('GET',`${M}/${m.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From`)))){if((m.labelIds||[]).some(x=>/PROMOTIONS|SOCIAL/.test(x))||Date.now()-num(m.internalDate)>7*864e5||out.some(x=>x.id===m.threadId))continue;const H=n=>(m.payload?.headers||[]).find(h=>h.name.toLowerCase()===n)?.value||'',f=H('from'),a=(f.match(/<([^>]+)>/)||[])[1]||f,em=GX.c().email;out.push({id:m.threadId,viewUrl:`https://mail.google.com/mail/${em?'?authuser='+encodeURIComponent(em):''}#inbox/${m.threadId}`,messages:[{subject:H('subject'),sender:a,date:new Date(num(m.internalDate)).toISOString(),addressDisplayNames:[{emailAddress:a,displayName:f.replace(/\s*<.*$/,'').replace(/^"|"$/g,'')||a}]}]})}return{payload:{threads:out.slice(0,6)}}}
  throw{code:'tool_error',message:'?'}}},
 async start(){if(!this.on())return;if(this.ref&&Vault.on()){LS.set(GRK,this.ref)}if(this.st==='exp'&&!LS.get(GRK,null)){drawSync();return}
  try{await this.token();if(!this.c().email)try{const r=await this.req('GET','https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)');if(r.user?.emailAddress)this.save({email:r.user.emailAddress})}catch{}}catch{}await Drive.start();
  /* Primeira conexão: já liga Agenda, Gmail e o resumo da manhã */
  const k=Store.cfg('gcal');if(!k||(this.fresh&&!k.on))Store.setCfg('gcal',{...G.cfg(),on:1,gml:1,dly:G.cfg().dly||'07:30'});
  if(!k||this.fresh)setTimeout(()=>{G.all();this.diag()},300)},
 /* Testa cada serviço e explica o que falta */
 D:null,
 async diag(){const P=this.id().split('-')[0],L=a=>`https://console.cloud.google.com/apis/library/${a}?project=${P}`,t=async(n,a,f)=>{try{return{n,ok:1,m:await f()}}catch(x){return{n,m:({api_off:'API desativada no seu projeto do Google.',needs_reauth:'Sessão expirada. Toque em Reconectar.',no_scope:'Permissão não marcada. Desconecte, conecte de novo e marque as três.',rate_limited:'Muitos pedidos seguidos. Espere um minuto.',server_unavailable:navigator.onLine?'O Google não respondeu.':'Sem internet.'})[x?.code]||'Resposta inesperada do Google.',g:x?.g||String(x?.message||x||'').slice(0,220),link:x?.code==='api_off'?L(a):''}}};
  this.D='run';render();
  this.D=await Promise.all([t('Sincronização','drive.googleapis.com',async()=>{const l=(await this.req('GET',Drive.F+'?'+new URLSearchParams({spaces:'appDataFolder',q:"name='mlos-sync.json'",fields:'files(modifiedTime,size)'}))).files||[];if(l[0])return`Cópia no Drive de ${new Date(l[0].modifiedTime).toLocaleString('pt-BR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}. Este aparelho tem ${pl(Store.count(),'registro','registros')}.`;return'Conectado, ainda sem cópia no Drive.'}),
   t('Google Agenda','calendar-json.googleapis.com',async()=>{const r=await this.api.callTool('','list_events',{startTime:today()+'T00:00:00',endTime:addD(today(),30)+'T00:00:00'});return`${pl(r.payload.events.length,'evento encontrado','eventos encontrados')} nos próximos 30 dias.`}),
   t('Gmail','gmail.googleapis.com',async()=>{await this.req('GET','https://gmail.googleapis.com/gmail/v1/users/me/messages?labelIds=INBOX&maxResults=1');return'Conectado.'})]);render()},
 async out(){Drive.stop();LS.del(GRK);this.tok=this.ref=null;try{sessionStorage.removeItem(GTK)}catch{}const{id}=this.c();LS0.set(GXK,id?{id}:{});this.st='off';G.mcp=null;G.ev.clear();G.have.clear();M.l=null;Sync.set('local')}
};
/* ===== Sincronização pela pasta oculta do app no Google Drive ===== */
const Drive={
 F:'https://www.googleapis.com/drive/v3/files',U:'https://www.googleapis.com/upload/drive/v3/files',fid:'',md5:'',rem:null,dirty:false,run:null,t:0,iv:0,on:false,last:0,
 start(){if(this.on)return;this.on=true;Sync.set('wait');this.iv=setInterval(()=>{if(!document.hidden)this.cycle()},20e3);return this.cycle()},
 stop(){this.on=false;clearInterval(this.iv);clearTimeout(this.t)},
 touch(){if(!this.on)return;this.dirty=true;if(Sync.state==='ok')Sync.set('busy');clearTimeout(this.t);this.t=setTimeout(()=>this.cycle(),2500)},
 cycle(){return this.run??=this.go().then(()=>{this.last=Date.now();this.fail='';Sync.set('ok')},x=>{Sync.set('off');this.fail=x?.code}).finally(()=>{this.run=null;if(this.dirty&&this.on&&Sync.state==='ok')this.touch();gDrawA()})},
 parse(t){let o;try{o=JSON.parse(t)}catch{return null}return o?.app==='my-life-os-sync'&&o.data?o.data:null},
 async go(){if(!this.on)return;
  const l=(await GX.req('GET',this.F+'?'+new URLSearchParams({spaces:'appDataFolder',q:"name='mlos-sync.json'",orderBy:'createdTime',fields:'files(id,md5Checksum)',pageSize:'10'}))).files||[];
  let up=this.dirty||!l.length||l.length>1;this.dirty=false;
  if(l.length&&(l.length>1||l[0].md5Checksum!==this.md5||!this.rem)){this.rem={};let bad=false;for(const f of l){const d=this.parse(await GX.req('GET',`${this.F}/${f.id}?alt=media`,null,{text:1}));if(d)this.merge(d);else bad=true}this.fid=l[0].id;this.md5=l[0].md5Checksum;up=up||bad}
  this.rem??={};if(!up)for(const c of COLLS)for(const r of Object.values(Store.raw[c]))if(r.u>0&&r.u>(this.rem[c+'~'+r.id]??0)){up=true;break}
  if(up){Sync.state==='ok'&&Sync.set('busy');const data={};for(const c of COLLS)data[c]=Object.values(Store.raw[c]).filter(r=>r.u>0);const body=JSON.stringify({app:'my-life-os-sync',v:1,data});
   if(!l.length)this.fid=(await GX.req('POST',this.F+'?fields=id',{name:'mlos-sync.json',parents:['appDataFolder'],mimeType:'application/json'})).id;else this.fid=l[0].id;
   const r=await GX.req('PATCH',`${this.U}/${this.fid}?uploadType=media&fields=id,md5Checksum`,body);this.md5=r.md5Checksum;this.rem={};for(const c in data)for(const x of data[c])this.rem[c+'~'+x.id]=x.u;
   for(const f of l.slice(1))await GX.req('DELETE',`${this.F}/${f.id}`,null,{text:1}).catch(()=>{})}},
 merge(d){const hit=new Set();for(const c of COLLS){if(!Array.isArray(d[c]))continue;for(const r of d[c]){if(!r||typeof r!=='object'||!/^[\w-]{1,60}$/.test(r.id))continue;this.rem[c+'~'+r.id]=Math.max(num(r.u),this.rem[c+'~'+r.id]||0);if(num(r.u)>num(Store.raw[c][r.id]?.u)){Store.raw[c][r.id]=r;hit.add(c)}}}
  if(!hit.size)return;for(const c of hit)Store.persist(c);if(['journal','letters','settings'].some(c=>hit.has(c)))Crypt.refresh();if(hit.has('settings'))setTimeout(()=>{if(G.on()){G.set('ok');G.need(today().slice(0,7))}});Store.onchange()}
};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Drive.on&&Date.now()-Drive.last>3e3){Drive.cycle();G.pull()}});
addEventListener('online',()=>{if(Drive.on)Drive.cycle()});
const gDrawA=()=>{const l=$('#gxline');if(l)l.textContent=gxLine()};
const gxLine=()=>GX.st==='exp'?'A sessão do Google expirou neste aparelho.':{wait:'Conectando.',busy:'Sincronizando.',ok:`Tudo sincronizado${Drive.last?' às '+new Date(Drive.last).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):''}.`,off:Drive.fail==='api_off'?'Sem sincronizar: a API do Google Drive está desativada. Toque em Verificar conexão.':navigator.onLine?'Não consegui sincronizar agora. Toque em Verificar conexão.':'Sem internet. Sincronizo quando voltar.'}[Sync.state]||'';
function gxCard(){if(self.claude)return'';if(!GX.can())return card('Conta Google','<p class="mut">Para conectar o Google, abra o app pelo endereço https dele, e não pelo arquivo.</p>');const er=GX.err?`<p class="bad sm" role="alert" style="margin-top:10px">${e(GX.err)}</p>`:'',id=GX.id();
 if(!id)return card('Conta Google',`<p>Conecte sua conta para sincronizar celular e computador, receber avisos pela Google Agenda e ver seus e-mails.</p><p class="sm mut" style="margin-top:8px">Falta colar o ID do cliente, criado uma vez no Google Cloud. Ele termina em .apps.googleusercontent.com.</p><form id="gxid" class="fx wrap" style="margin-top:14px"><input id="gxi" aria-label="ID do cliente Google" placeholder="ID do cliente" autocomplete="off" style="flex:1 1 220px;width:auto"><button class="btn pri">Salvar</button></form>${er}`);
 if(!GX.on())return card('Conta Google',`<p>Conecte a mesma conta no celular e no computador. O app pede três permissões:</p><ul class="mut" style="padding-left:18px;margin:10px 0 0"><li><b>Drive:</b> só uma pasta oculta do próprio app, para sincronizar.</li><li><b>Agenda:</b> criar e atualizar seus eventos e avisos.</li><li><b>Gmail:</b> remetente e assunto. O app não consegue ler o conteúdo.</li></ul><p class="sm mut" style="margin-top:10px">Ao conectar, os itens com data vão para a sua Agenda com aviso, junto com um resumo do dia às 7h30. Tudo pode ser mudado depois.</p>${er}<div class="fx wrap" style="margin-top:16px">${btn('Conectar com Google','gxin',{},'pri','cloud')}${GOOGLE_CLIENT_ID?'':btn('Trocar ID','gxid0')}</div>`);
 return card('Conta Google',`<p>${e(GX.c().email||'Conta conectada')}</p><p id="gxline" class="${GX.st==='exp'?'bad':'mut'}" role="status" style="margin-top:4px">${e(gxLine())}</p>${er}<div class="fx wrap" style="margin-top:16px">${GX.st==='exp'?btn('Reconectar','gxin',{},'pri'):btn('Sincronizar agora','gxsync',{},'pri','refresh')}${btn('Verificar conexão','gxdiag')}${btn('Desconectar','gxout')}</div>${GX.D==='run'?none('Verificando.'):GX.D?`<div style="margin-top:14px">${GX.D.map(x=>`<div class="row"><span class="${x.ok?'':'bad'}">${ic(x.ok?'check':'warn')}</span><div class="t"><b>${x.n}</b><small>${e(x.m)}</small>${x.g?`<small>${e(x.g)}</small>`:''}</div>${x.link?`<a class="lk" href="${e(x.link)}" target="_blank" rel="noopener noreferrer">Ativar</a>`:''}</div>`).join('')}</div>`:''}${!Vault.on()?'<p class="sm mut" style="margin-top:12px">Crie uma senha para o app: sem ela, quem usar este aparelho vê seus dados.</p>':''}`)}
/* ===== Avisos deste aparelho, enquanto o app está aberto ===== */
const Notif={K:'mlos:nt',c(){return{on:0,min:'30',...LS0.get(this.K,{})}},ok:()=>!self.claude&&'Notification'in self,
 async show(title,body,tag){const o={body,tag,icon:'icons/icon-192.png',badge:'icons/icon-192.png',lang:'pt-BR'};try{const r=await navigator.serviceWorker?.getRegistration();if(r)return await r.showNotification(title,o)}catch{}try{new Notification(title,o)}catch{}},
 fired(){const f=LS0.get('mlos:nf',{});return f.d===today()?f:{d:today(),k:[]}},
 tick(){this.badge();if(!this.ok()||!this.c().on||Notification.permission!=='granted'||!route)return;const f=this.fired(),now=new Date(),m=now.getHours()*60+now.getMinutes(),add=num(this.c().min);let ch=false;
  if(!f.k.includes('dia')&&m>=360){f.k.push('dia');ch=true;const p=planOf(today());this.show(p.title,p.short,'mlos-dia')}
  for(const x of agenda(today(),today())){if(x.done||!x.time)continue;const[h,n]=x.time.split(':').map(Number),at=h*60+n,k=x.c+x.id+x.time;if(m>=at-add&&m<=at+5&&!f.k.includes(k)){f.k.push(k);ch=true;this.show(x.title,`${m<at?`Em ${at-m} min, às`:'Agora,'} ${x.time}${x.r.place?', '+x.r.place:''}`,k)}}
  if(ch)LS0.set('mlos:nf',f)},
 badge(){if(!navigator.setAppBadge||self.claude||!route)return;const n=agenda('2000-01-01',today()).filter(x=>x.c==='tasks'&&!x.done).length;(n?navigator.setAppBadge(n):navigator.clearAppBadge()).catch(()=>{})}
};
function ntCard(){if(self.claude)return'';if(!Notif.ok())return card('Avisos neste aparelho','<p class="mut">Este navegador não oferece avisos. No iPhone, instale o app na Tela de Início e abra por lá.</p>');const c=Notif.c(),p=Notification.permission;return card('Avisos neste aparelho',p==='denied'?'<p class="mut">Os avisos estão bloqueados. Libere nas configurações do navegador ou do celular, em Notificações, e volte aqui.</p>':`<p>Resumo do dia e aviso antes de cada item com horário, direto do app.</p><p class="sm mut" style="margin-top:8px">Só funcionam com o app aberto e desbloqueado. Com ele fechado, quem avisa é a Google Agenda.</p>${c.on?`<div class="fld" style="margin:14px 0;max-width:260px"><label for="ntm">Antecedência</label><select id="ntm" data-nt>${[['0','Na hora'],['10','10 minutos'],['30','30 minutos'],['60','1 hora']].map(([v,t])=>`<option value="${v}" ${v===String(c.min)?'selected':''}>${t}</option>`).join('')}</select></div>`:''}<div class="fx wrap" style="margin-top:16px">${c.on?btn('Testar aviso','nttest')+btn('Desligar','ntoff'):btn('Ligar avisos','nton',{},'pri','bell')}</div>`)}
/* ===== Resumo de cada dia: vira o aviso da manhã na Google Agenda ===== */
function planOf(d){const l=agenda(d,d).filter(x=>!x.done&&x.c!=='g'),late=d===today()?Store.all('tasks').filter(t=>!isDone(t)&&t.date&&t.date<d):[],hs=habits().filter(h=>dueH(h,d)),gs=Store.all('goals').filter(g=>g.status==='andamento').sort((a,b)=>PR[a.prio]-PR[b.prio]||(a.due||'9').localeCompare(b.due||'9')).slice(0,5),nm_=x=>(x.time?x.time+' ':'')+x.title,sh=l.slice(0,3).map(nm_).join(', ')+(l.length>3?` e mais ${l.length-3}`:'');
 return{title:l.length?`Seu dia: ${sh}`:'Seu dia: agenda livre',short:[l.length?pl(l.length,'item na agenda','itens na agenda'):'Nada marcado',late.length&&pl(late.length,'tarefa atrasada','tarefas atrasadas'),hs.length&&pl(hs.length,'hábito','hábitos'),gs.length&&'Meta: '+gs[0].name].filter(Boolean).join('. '),
 desc:[['Compromissos e tarefas',l.map(x=>`${nm_(x)} (${x.kind.replace(/^./,c=>c.toLowerCase())})`)],['Atrasadas',late.slice(0,8).map(t=>t.title)],['Metas em andamento',gs.map(g=>g.name+(g.due?`, até ${fD(g.due)}`:''))],['Hábitos',hs.map(h=>h.name)]].filter(x=>x[1].length).map(([t,a])=>t+':\n'+a.map(x=>'• '+x).join('\n')).join('\n\n')}}
Object.assign(ACT,{
 gxin(){GX.save({need:0});GX.go(false).catch(()=>toast('Não consegui abrir o Google.'))},gxdiag(){GX.diag()},gxsync(){G.pull();Drive.cycle().then(()=>toast(Sync.state==='ok'?'Tudo sincronizado':'Não consegui sincronizar agora'));if(G.on())G.all()},
 gxid0(){GX.save({id:''});render(true)},
 gxout(){ask('Desconectar o Google','Este aparelho deixa de sincronizar. Os dados continuam aqui e a cópia na sua conta Google também.','Desconectar',async()=>{if(Drive.run)await Drive.run;await GX.out();render(true);toast('Google desconectado deste aparelho')})},
 async nton(){const p=await Notification.requestPermission();if(p==='granted'){LS0.set(Notif.K,{...Notif.c(),on:1});Notif.show('Avisos ligados','O MY LIFE OS vai lembrar você por aqui.','mlos-t')}render(true)},ntoff(){LS0.set(Notif.K,{...Notif.c(),on:0});render(true)},nttest(){const p=planOf(today());Notif.show(p.title,p.short,'mlos-t');toast('Aviso enviado')}
});
$('#main').addEventListener('submit',ev=>{if(ev.target.id!=='gxid')return;const v=$('#gxi').value.trim();if(!/^[\w-]+\.apps\.googleusercontent\.com$/.test(v))return toast(/^GOCSPX/.test(v)?'Essa é a chave secreta. Cole o ID do cliente, que termina em .apps.googleusercontent.com.':'Confira o ID: ele termina em .apps.googleusercontent.com.');GX.save({id:v});render(true)});
$('#main').addEventListener('change',ev=>{if(ev.target.dataset.nt!=null){LS0.set(Notif.K,{...Notif.c(),min:ev.target.value});toast('Preferência salva')}});
