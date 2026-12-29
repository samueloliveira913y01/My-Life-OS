'use strict';
/* ===== Google Agenda: usa o conector da sua conta Claude. O app nunca vê sua senha do Google. ===== */
const GT={events:'Compromissos',tasks:'Tarefas com data',recs:'Gravações',exams:'Provas e trabalhos',sessions:'Sessões de estudo',projects:'Entregas da DIZER',goals:'Prazos de metas',trips:'Viagens'};
const GPRE={tasks:'Tarefa: ',recs:'Gravação: ',projects:'Entrega DIZER: ',goals:'Prazo da meta: ',trips:'Viagem: ',sessions:'Estudar: '};
const GMOVE={tasks:'date',events:'date',recs:'date',exams:'date',sessions:'date',projects:'due'};
const plusMin=(d,t,m)=>{const[h,n]=t.split(':').map(Number),x=D(d);x.setHours(h,n+m);return[iso(x),p2(x.getHours())+':'+p2(x.getMinutes())]};
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const G={
 S:'Google Calendar',mcp:undefined,st:'off',err:'',ev:new Map(),have:new Set(),load:false,run_:false,q:new Set(LS.get('mlos:gq',[])),last:0,bad:0,
 cfg:()=>({on:0,pop:'30',mail:'1440',no:[],dly:'',nit:'',rev:'',...(Store.cfg('gcal')||{})}),
 on(){return!!(this.mcp&&this.cfg().on)},
 set(st,err=''){this.st=st;this.err=err;gDraw()},
 async init(){if(!self.claude?.use)this.mcp=GX.on()&&(GX.st!=='exp'||LS.get(GRK,null))?GX.api:null;else try{this.mcp=await claude.use('mcp')}catch{this.mcp=null}gDraw();if(this.on()){this.set('ok');this.need(today().slice(0,7));if(this.q.size)this.run()}},
 call(t,i,o){return this.mcp.callTool(this.S,t,i,o)},
 why(x){const c=x?.code;if(!self.claude){const m={needs_reauth:'A sessão do Google expirou. Toque em Reconectar, em Conta Google.',api_off:'A API do Google Calendar está desativada. Em Conta Google, toque em Verificar conexão.',no_scope:'Faltou a permissão da Agenda. Desconecte o Google, conecte de novo e marque as três permissões.'}[c];if(m)return m}return{needs_reauth:'A conexão com o Google expirou. Reconecte o Google Calendar nas configurações do Claude, em Conectores.',server_not_connected:'O Google Calendar ainda não está conectado à sua conta Claude. Conecte em Configurações, Conectores, e tente de novo.',selection_required:'Há mais de uma conta do Google Calendar conectada. Escolha qual usar quando o Claude perguntar.',approval_required:'O Claude precisa da sua permissão para mexer na agenda. Toque em Sincronizar e autorize.',not_in_manifest:'Você não autorizou o Google Calendar para este app. Toque em Conectar para autorizar.',consent_required:'Falta autorizar o Google Calendar para este app.',blocked_by_policy:'Esta ação da agenda não está disponível para sua conta.',rate_limited:'Muitas ações seguidas. Espere um minuto e sincronize de novo.',server_unavailable:'O Google não respondeu agora. Tente de novo em instantes.',cancelled:'A ação foi cancelada.'}[c]||'A Google Agenda não respondeu como esperado. Tente de novo.'},
 /* O que cada registro vira na agenda */
 item(c,r){const k=this.cfg();if(k.no.includes(c)||!r||r.del)return null;const o={title:(c==='exams'?(r.type||'Prova')+': ':GPRE[c]||'')+nameOf(c,r),time:r.time||'',end:r.end||'',place:r.place||'',done:isDone(r)||!!r.done,free:!['events','recs','exams'].includes(c)};
  if(c==='goals'){o.date=r.due}else if(c==='projects'){o.date=r.due;o.done=r.stage==='entregue'}else if(c==='trips'){o.date=r.start;o.to=r.end}else o.date=r.date;
  if(c==='recs'){if(r.status==='cancelada')return null;o.done=recDone(r)&&r.status==='gravada';o.desc=[recActs(r).map(a=>`${a.n}${a.p?' ('+a.p+')':''}: ${lab(BANC,a.b)}`).join('\n'),r.notes].filter(Boolean).join('\n\n')}else o.desc=r.notes||r.desc||'';
  if(c==='sessions'&&o.time)o.end=plusMin(o.date,o.time,num(r.min)||50)[1];
  return isD(o.date)?o:null},
 span(o){if(!o.time)return[o.date,'',''];const end=o.end&&o.end>o.time?o.end:plusMin(o.date,o.time,o.free?30:60)[1];return[o.date,o.time,end]},
 body(key,o){const k=this.cfg(),[d,t,z]=this.span(o),rem=[];if(!o.done){if(k.pop)rem.push({method:'popup',minutes:t?+k.pop:240});if(k.mail)rem.push({method:'email',minutes:t?+k.mail:Math.max(240,+k.mail)})}
  const b={summary:(o.done?'Concluído: ':'')+o.title,description:e(o.desc||'').replace(/\n/g,'<br>')+`${o.desc?'<br><br>':''}Criado pelo MY LIFE OS, ref ${key.replace(/-/g,'')}`,location:o.place||'',availability:o.free?'AVAILABILITY_FREE':'AVAILABILITY_BUSY',notificationLevel:'NONE',useDefaultReminders:false,overrideReminders:rem};
  if(t){b.startTime=`${d}T${t}:00`;b.endTime=`${z<t?addD(d,1):d}T${z}:00`;b.allDay=false;b.timeZone=Intl.DateTimeFormat().resolvedOptions().timeZone}else{b.startTime=d+'T00:00:00';b.endTime=addD(o.to&&o.to>d?o.to:d,1)+'T00:00:00';b.allDay=true}return b},
 map:k=>{const m=Store.raw.gcal[k];return m&&!m.del?m:null},
 save(k,m){Store.put('gcal',m?{...m,id:k}:{id:k,del:1},true)},
 days(){return this.cfg().dly?Array.from({length:14},(_,i)=>'plano-'+addD(today(),i).replace(/-/g,'')):[]},
 flag(c,id){if(!(GT[c]||c==='habits')||!this.cfg().on)return;if(GT[c])this.q.add(c+'-'+id);for(const k of this.days())this.q.add(k);LS.set('mlos:gq',[...this.q]);clearTimeout(this.t);this.t=setTimeout(()=>this.run(),2500)},
 gone:x=>x?.code==='tool_error'&&/not.?found|404|410|deleted|gone/i.test(x.message||''),
 async find(k,d){const r=await this.call('list_events',{startTime:addD(d,-1)+'T00:00:00',endTime:addD(d,2)+'T00:00:00',fullText:k.replace(/-/g,''),pageSize:10},{cache:false});return(r.payload?.events||[]).find(x=>x.status!=='cancelled')?.id||''},
 async one(k){
  const i=k.indexOf('-'),c=k.slice(0,i),id=k.slice(i+1),m=this.map(k);let o,extra={};
  const sp=['diario','noite','revisao'].includes(c),kf=this.cfg();
  if(c==='diario')o=null;
  else if(c==='plano'){const d=id.slice(0,4)+'-'+id.slice(4,6)+'-'+id.slice(6),p=kf.dly&&d>=today()&&planOf(d);o=p?{title:p.title,desc:p.desc,date:d,time:kf.dly,end:plusMin(d,kf.dly,15)[1],free:true}:null}
  else if(c==='noite'){o=kf.nit&&{title:'Feche o dia: hábitos, alimentação e devocional',date:m?.d||today(),time:kf.nit,free:true,desc:'Marque os hábitos de hoje, registre as refeições e conclua o devocional no MY LIFE OS.'};extra={recurrenceData:['RRULE:FREQ=DAILY']}}
  else if(c==='revisao'){o=kf.rev&&{title:'Revisão da semana',date:m?.d||addD(wkStart(today()),6),time:kf.rev,free:true,desc:'O que realizei, o que ficou pendente e quais são as prioridades da próxima semana.'};extra={recurrenceData:['RRULE:FREQ=WEEKLY;BYDAY=SU']}}
  else o=this.item(c,Store.raw[c]?.[id]);
  const del=async()=>{try{await this.call('delete_event',{eventId:m.ev,notificationLevel:'NONE'})}catch(x){if(!this.gone(x))throw x}};
  if(!o){if(m?.ev)await del();if(m)this.save(k,null);return}
  const b=this.body(k,o);if(sp||c==='plano')b.overrideReminders=[{method:'popup',minutes:0}];const sig=hash(JSON.stringify(b)),at=this.span(o).join('|');
  if(m?.ev){if(m.sig===sig)return;if(sp){await del();this.save(k,null)}else try{await this.call('update_event',{eventId:m.ev,...b});this.save(k,{ev:m.ev,sig,at});return}catch(x){if(!this.gone(x))throw x}}
  else if(!m&&o.date<today()&&!(o.to>=today()))return;
  let ev=(m&&!m.ev)||!self.claude?await this.find(k,o.date):'';
  if(ev){this.save(k,{ev,sig:'',at});await this.call('update_event',{eventId:ev,...b})}
  else{this.save(k,{ev:'',d:o.date});const p=(await this.call('create_event',{...b,...extra})).payload;ev=p?.id||p?.event?.id||await this.find(k,o.date);if(!ev)throw{code:'upstream_error'}}
  this.save(k,{ev,sig,at,d:o.date})},
 async run(){if(this.run_||!this.on()||!this.q.size)return;if(Sync.state==='wait'){setTimeout(()=>this.run(),1500);return}this.run_=true;this.bad=0;this.set('busy');let stop='';
  while(this.q.size&&!stop){const k=this.q.values().next().value;this.q.delete(k);try{await this.one(k)}catch(x){if(x?.code==='tool_error')this.bad++;else{this.q.add(k);stop=this.why(x)}}LS.set('mlos:gq',[...this.q]);if(this.q.size%5===0)gDraw()}
  this.run_=false;if(!stop)this.last=Date.now();this.set(stop?'err':'ok',stop||(this.bad?`${pl(this.bad,'item não foi aceito','itens não foram aceitos')} pelo Google.`:''))},
 pending(){const t=today(),l=new Set;for(const c in GT)for(const r of Object.values(Store.raw[c])){const k=c+'-'+r.id,m=this.map(k),o=this.item(c,r);if(m||(o&&!o.done&&(o.date>=t||o.to>=t)))l.add(k)}for(const k in Store.raw.gcal)if(this.map(k))l.add(k);for(const k of this.days())l.add(k);if(this.cfg().nit)l.add('noite-1');if(this.cfg().rev)l.add('revisao-1');return l},
 async all(){for(const k of this.pending())this.q.add(k);LS.set('mlos:gq',[...this.q]);this.have.clear();await this.run();if(this.st!=='err')await this.need(ui.day.slice(0,7))},
 /* Leitura: eventos do Google aparecem no app só enquanto ele está aberto, sem cópia salva */
 async need(ym){if(!this.on()||this.have.has(ym))return;if(this.load){this.nxt=ym;return}this.load=true;this.have.add(ym);const was=JSON.stringify([...this.ev.values()]);
  try{await this.fetch(addD(ym+'-01',-7),addD(ym+'-01',45))}catch(x){this.set('err',this.why(x))}this.load=false;this.seen=Date.now();if(JSON.stringify([...this.ev.values()])!==was||this.st==='err')render();const l=$('#gpl');if(l)l.textContent=gPl();if(this.nxt){const n=this.nxt;this.nxt='';this.need(n)}},
 pull(){if(!this.on()||this.load)return;this.have.clear();this.need(ui.day.slice(0,7));if(ui.day.slice(0,7)!==today().slice(0,7))setTimeout(()=>this.need(today().slice(0,7)),1500)},
 async fetch(a,b){const got=[];let pageToken;for(let i=0;i<5;i++){const r=(await this.call('list_events',{startTime:a+'T00:00:00',endTime:b+'T00:00:00',pageSize:250,orderBy:'startTime',...(pageToken?{pageToken}:{})},{cache:{staleTime:0,gcTime:0}})).payload;got.push(...(r?.events||[]));if(!(pageToken=r?.nextPageToken))break}
  if(!self.claude)got.push(...await GX.extras(a,b));const refs=new Set;for(const c in GT)for(const r of Object.values(Store.raw[c]))if(!r.del)refs.add((c+r.id).replace(/-/g,''));
  for(const[k,v]of this.ev)if(v.date>=a&&v.date<b)this.ev.delete(k);
  const mine={};for(const k in Store.raw.gcal){const m=this.map(k);if(m?.ev)mine[m.ev]=[k,m]}let moved=0;
  for(const x of got){if(!x?.id||x.status==='cancelled')continue;const s=x.start||{},z=x.end||{};let date,time='',end='';if(s.dateTime){const d=new Date(s.dateTime),f=new Date(z.dateTime||s.dateTime);if(isNaN(d))continue;date=iso(d);time=p2(d.getHours())+':'+p2(d.getMinutes());end=p2(f.getHours())+':'+p2(f.getMinutes())}else if(isD(s.date))date=s.date;else continue;
   const me=mine[x.id];if(me){moved+=this.adopt(me[0],me[1],[date,time,end]);continue}
   if(mine[x.recurringEventId]||this.own(x.description,refs))continue;
   this.ev.set(x.id,{id:x.id,title:String(x.summary||'Sem título'),date,time,end,to:!time&&isD(z.date)?addD(z.date,-1):time&&z.dateTime?iso(new Date(new Date(z.dateTime)-6e4)):date,cal:x.cal||'',done:!!x.dn,place:String(x.location||''),url:x.htmlLink||'',desc:String(x.description||'')})}
  if(moved)toast(pl(moved,'item atualizado','itens atualizados')+' conforme a Google Agenda')},
 own(d,refs){const m=/Criado pelo MY LIFE OS, ref (\w+)/.exec(d||'');return!!m&&(/^(plano|noite|revisao|diario)\d/.test(m[1])||refs.has(m[1]))},
 /* Avisos que o app cria na Agenda, para o Planejamento mostrar igual */
 notes(a,b){if(!this.cfg().on)return[];const o=[],k=this.cfg();for(let d=a<today()?today():a;d<=b;d=addD(d,1)){if(k.dly&&d<=addD(today(),13))o.push({c:'nt',id:'dly',r:{},date:d,time:k.dly,title:'Resumo do dia',kind:'Aviso',cat:'',cls:'av'});if(k.nit)o.push({c:'nt',id:'nit',r:{},date:d,time:k.nit,title:'Feche o dia',kind:'Aviso',cat:'',cls:'av'});if(k.rev&&dow(d)===6)o.push({c:'nt',id:'rev',r:{},date:d,time:k.rev,title:'Revisão da semana',kind:'Aviso',cat:'',cls:'av'})}return o},
 /* Se você mudou o horário no Google e não mexeu no app, o app acompanha */
 adopt(k,m,g){const i=k.indexOf('-'),c=k.slice(0,i),id=k.slice(i+1),f=GMOVE[c],r=f&&Store.get(c,id);if(!r||!m.at||g.join('|')===m.at)return 0;const o=this.item(c,r);if(!o||this.span(o).join('|')!==m.at)return 0;
  const n={...r,[f]:g[0]};if(c!=='projects')n.time=g[1];if(['events','recs'].includes(c))n.end=g[2];const o2=this.item(c,n),b=this.body(k,o2);this.save(k,{...m,sig:hash(JSON.stringify(b)),at:g.join('|')});Store.put(c,n,true);return 1},
 async connect(){this.set('busy');try{await this.call('list_events',{startTime:today()+'T00:00:00',endTime:addD(today(),1)+'T00:00:00',pageSize:1},{cache:false});Store.setCfg('gcal',{...this.cfg(),on:1});this.set('ok');this.need(today().slice(0,7));return true}catch(x){this.set('err',this.why(x));return false}},
 async purge(){for(const k in Store.raw.gcal){const m=this.map(k);if(!m)continue;try{if(m.ev)await this.call('delete_event',{eventId:m.ev,notificationLevel:'NONE'})}catch(x){if(!this.gone(x)){this.set('err',this.why(x));return false}}this.save(k,null)}this.q.clear();LS.set('mlos:gq',[]);return true}
};
const gPl=()=>G.st==='err'?G.err:G.load?'Atualizando a Google Agenda.':`Google Agenda atualizada às ${new Date(G.seen||Date.now()).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}.`;
function gLine(){return G.st==='busy'?`Enviando para a Google Agenda${G.q.size?`, ${pl(G.q.size,'item restante','itens restantes')}`:''}`:G.err||(G.last?`Sincronizado às ${new Date(G.last).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}`:'Conectado')}
function gDraw(){if(route==='ajustes')render();else{const l=$('#gline');if(l)l.textContent=gLine()}}
const gsel=(k,l,op,v)=>`<div class="fld h"><label for="g-${k}">${l}</label><select id="g-${k}" data-g="${k}">${op.map(([a,b])=>`<option value="${a}" ${a===String(v)?'selected':''}>${b}</option>`).join('')}</select></div>`;
function gCardV(){const k=G.cfg();
 if(G.mcp===undefined&&self.claude)return card('Google Agenda e avisos',none('Verificando a conexão.'));
 if(!G.mcp)return card('Avisos pela sua agenda',`<p class="mut">Conecte sua conta Google para enviar avisos automaticamente. Se preferir não conectar, exporte o arquivo de agenda e importe em calendar.google.com, em Configurações, Importar. Ele traz tudo o que tem data de hoje em diante.</p><div style="margin-top:16px">${btn('Exportar agenda (.ics)','ics',{},'','down')}</div>`);
 if(!k.on)return card('Google Agenda e avisos',`<p>Conecte sua Google Agenda para receber aviso no celular e e-mail no Gmail antes de cada compromisso, tarefa e gravação.</p><p class="mut sm" style="margin-top:8px">O app cria, altera e exclui só os eventos dele. Seus outros eventos aparecem aqui apenas para leitura.</p>${G.err?`<p class="bad sm" role="alert" style="margin-top:10px">${e(G.err)}</p>`:''}<div style="margin-top:16px">${btn(G.st==='busy'?'Conectando':'Conectar Google Agenda','gon',{},'pri','bell')}</div>`);
 return card('Google Agenda e avisos',`<p id="gline" class="${G.err?'bad':'mut'}" role="status">${e(gLine())}</p><div class="fg" style="margin:16px 0">${gsel('pop','Aviso no celular',[['','Não avisar'],['0','Na hora'],['10','10 minutos antes'],['30','30 minutos antes'],['60','1 hora antes'],['120','2 horas antes'],['1440','1 dia antes']],k.pop)}${gsel('mail','E-mail no Gmail',[['','Não enviar'],['60','1 hora antes'],['180','3 horas antes'],['1440','1 dia antes'],['2880','2 dias antes']],k.mail)}<div class="fld h"><label for="g-dly">Resumo da manhã</label><input type="time" id="g-dly" data-g="dly" value="${e(k.dly)}"><small>Compromissos, tarefas, metas e hábitos do dia.</small></div><div class="fld h"><label for="g-nit">Lembrete da noite</label><input type="time" id="g-nit" data-g="nit" value="${e(k.nit)}"><small>Hábitos, alimentação e devocional.</small></div><div class="fld h"><label for="g-rev">Revisão de domingo</label><input type="time" id="g-rev" data-g="rev" value="${e(k.rev)}"><small>Horário vazio desliga o aviso.</small></div></div><span class="lb" style="font-weight:520;font-size:14px">O que enviar</span><div class="dys" style="margin:8px 0 6px">${Object.entries(GT).map(([c,t])=>`<label><input type="checkbox" data-gt="${c}" ${k.no.includes(c)?'':'checked'}><span style="padding:0 13px">${t}</span></label>`).join('')}</div><p class="sm mut">Itens sem horário entram como dia inteiro, com aviso às 20h da véspera. Desmarcar um tipo retira da agenda os eventos dele. O resumo da manhã é criado para os próximos 14 dias e se renova quando você abre o app.</p><div class="fx wrap" style="margin-top:16px">${btn('Sincronizar agora','gsync',{},'pri','refresh')}${btn('Desconectar','goff')}</div>`)}
/* Arquivo .ics para a versão fora do Claude */
function icsText(){const x=s=>String(s||'').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/([,;])/g,'\\$1'),t=today(),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MY LIFE OS//PT-BR','CALSCALE:GREGORIAN'];const c8=s=>s.replace(/-/g,'');
 for(const c in GT)for(const r of Store.all(c)){const o=G.item(c,r);if(!o||o.done||(o.date<t&&!(o.to>=t)))continue;const[d,h,z]=G.span(o);L.push('BEGIN:VEVENT',`UID:${c}-${r.id}@my-life-os`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,...(h?[`DTSTART:${c8(d)}T${h.replace(':','')}00`,`DTEND:${c8(z<h?addD(d,1):d)}T${z.replace(':','')}00`]:[`DTSTART;VALUE=DATE:${c8(d)}`,`DTEND;VALUE=DATE:${c8(addD(o.to&&o.to>d?o.to:d,1))}`]),'SUMMARY:'+x(o.title),...(o.desc?['DESCRIPTION:'+x(o.desc)]:[]),...(o.place?['LOCATION:'+x(o.place)]:[]),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+x(o.title),`TRIGGER:-PT${h?30:240}M`,'END:VALARM','END:VEVENT')}
 return[...L,'END:VCALENDAR'].join('\r\n')}
/* ===== Gmail: só leitura dos não lidos. Nada é salvo no app. ===== */
const M={l:null,err:'',at:0,load:false,
 on:()=>!!(G.mcp&&G.cfg().gml),
 async get(ask){if(!G.mcp||this.load||(!ask&&(!this.on()||Date.now()-this.at<240000)))return;this.load=true;this.at=Date.now();
  try{const r=(await G.mcp.callTool('Gmail','search_threads',{query:'in:inbox is:unread newer_than:7d -category:promotions -category:social',pageSize:6,view:'THREAD_VIEW_SUMMARY'},{cache:{staleTime:0,gcTime:0}})).payload;
   this.l=(r?.threads||[]).map(t=>{const m=t.messages?.[0]||{};return{id:t.id,sub:String(m.subject||'Sem assunto'),from:String((m.addressDisplayNames||[]).find(a=>String(m.sender||'').includes(a.emailAddress))?.displayName||m.sender||''),url:t.viewUrl||m.viewUrl||'',date:isNaN(new Date(m.date))?'':iso(new Date(m.date))}});this.err='';if(ask)Store.setCfg('gcal',{...G.cfg(),gml:1})}
  catch(x){this.l=null;this.err=!self.claude?this.gmErr(x):x?.code==='server_not_connected'?'O Gmail ainda não está conectado à sua conta Claude.':x?.code==='needs_reauth'?'A conexão com o Gmail expirou. Reconecte nas configurações do Claude, em Conectores.':['not_in_manifest','approval_required','consent_required'].includes(x?.code)?'Falta autorizar o Gmail para este app.':'O Gmail não respondeu agora.'}
  this.load=false;render()},
 gmErr:x=>({needs_reauth:'A sessão do Google expirou. Reconecte em Ajustes, Conta Google.',api_off:'A API do Gmail está desativada. Em Ajustes, Conta Google, toque em Verificar conexão.',no_scope:'Faltou a permissão do Gmail. Conecte o Google de novo e marque as três.'})[x?.code]||'O Gmail não respondeu agora.',
 home(){if(!this.on())return'';this.get();return card('E-mails não lidos',this.err?`<p class="mut">${e(this.err)}</p>${btn('Tentar de novo','gml')}`:!this.l?none('Buscando.'):this.l.length?this.l.map(m=>`<div class="row"><div class="t"><b>${e(m.sub)}</b><small>${e(m.from)}${m.date?', '+rel(m.date):''}</small></div>${ib('plus','Transformar em tarefa','mtask',{id:m.id})}${href(m.url)?`<a class="ib" href="${e(m.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir no Gmail" data-tip="Abrir no Gmail">${ic('arrow')}</a>`:''}</div>`).join(''):none('Nenhum e-mail novo nos últimos 7 dias.'))},
 conf(){return!G.mcp?'':card('Gmail',`<p>Mostre no Início os e-mails não lidos dos últimos 7 dias, sem promoções e redes sociais, e transforme qualquer um em tarefa.</p><p class="sm mut" style="margin-top:8px">O app só lê. Ele não envia, apaga nem guarda seus e-mails.</p>${this.err?`<p class="bad sm" role="alert" style="margin-top:10px">${e(this.err)}</p>`:''}<div style="margin-top:16px">${this.on()?btn('Parar de mostrar','gmloff'):btn('Mostrar e-mails no Início','gml',{},'pri','mail')}</div>`)}
};
