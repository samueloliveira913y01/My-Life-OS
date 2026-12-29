'use strict';
/* ===== Navegação ===== */
const NAV=[['inicio','Início','home'],['planejamento','Planejamento','cal'],['metas','Minhas metas','target'],['financeiro','Financeiro','wallet'],['carreira','Carreira','brief'],['dizer','DIZER','spark'],['estudos','Estudos','grad'],['habitos','Hábitos','habit'],['alimentacao','Alimentação','food'],['fe','Fé','book'],['viagens','Viagens','plane'],['diario','Diário','note'],0,['revisao','Revisão','review'],['ajustes','Ajustes','gear']];
let route='',installEv=null,dirty=false,lastDay=today();
const syT=()=>({local:['disk','Salvo neste aparelho'],wait:['cloud','Conectando'],busy:['cloud','Sincronizando'],ok:['cloud','Sincronizado'],off:['disk','Salvo aqui, sem sincronizar']}[Sync.state]);
function drawSync(){const w=$('#warn');if(w)w.innerHTML=GX.warn();const s=$('#sync');if(s&&GX.st==='exp')s.innerHTML=`<button type="button" class="fx bad" style="gap:9px" ${A('gxin')}>${ic('warn')}Reconectar Google</button>`;else if(s)s.innerHTML=ic(syT()[0])+syT()[1];if(route==='ajustes'&&!Drive.on)render();else gDrawA()}
function drawNav(){
 $('#side').innerHTML=`<div class="logo"><div><b>MY LIFE OS</b><small>Meu sistema de vida</small></div>${thB('')}</div><button type="button" class="find" ${A('find')}>${ic('search')}Buscar<kbd>/</kbd></button>${NAV.map(n=>n?`<a href="#${n[0]}" class="${n[0]===route?'on':''}" ${n[0]===route?'aria-current="page"':''}>${ic(n[2])}${n[1]}</a>`:'<hr>').join('')}<button type="button" class="btn pri" style="margin-top:14px" ${A('quick')}>${ic('plus')}Adicionar</button>${Vault.on()?`<button type="button" class="lk" style="justify-content:center;margin-top:6px" ${A('vlock')}>${ic('lock')}Bloquear</button>`:''}<div id="sync" role="status"></div>`;
 const m=['inicio','planejamento','habitos'];$('#bot').innerHTML=[['inicio','Início','home'],['planejamento','Planejar','cal']].map(bi).join('')+`<button type="button" class="fab" aria-label="Adicionar" ${A('quick')}><span>${ic('plus')}</span></button>`+bi(['habitos','Hábitos','habit'])+`<button type="button" class="${m.includes(route)?'':'on'}" ${A('more')}>${ic('more')}Mais</button>`;drawSync()}
const isDk=()=>modo()!=='auto'?modo()==='escuro':getComputedStyle(document.documentElement).colorScheme==='dark'||(getComputedStyle(document.documentElement).colorScheme!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);
const thB=c=>{const d=isDk(),l=d?'Mudar para o modo claro':'Mudar para o modo escuro';return`<button type="button" class="ib ${c}" aria-label="${l}" data-tip="${l}" ${A('dark')}>${ic(d?'sun':'moon')}</button>`};
const bi=n=>`<a href="#${n[0]}" class="${n[0]===route?'on':''}">${ic(n[2])}${n[1]}</a>`;
const typing=()=>{const a=document.activeElement;return a&&$('#main').contains(a)&&(a.tagName==='TEXTAREA'||a.dataset.cfg||a.dataset.auto||a.dataset.bud||a.type==='password'||a.id.startsWith('ta-')||a.type==='range')};
/* Redesenha a página atual sem perder foco nem rolagem */
function render(force){
 if(!route)return;if(dlg.open||(!force&&typing())){dirty=true;return}dirty=false;
 const a=document.activeElement,m=$('#main'),id=a&&m.contains(a)?a.id:'',ds=!id&&a&&m.contains(a)&&a.dataset.a?[a.dataset.a,a.dataset.id,a.dataset.d,a.dataset.i]:null,st=id&&a.selectionStart!=null&&/search|text/.test(a.type)?a.selectionStart:null,sx=$$('.kan,.tabs',m).map(x=>x.scrollLeft);
 m.innerHTML=thB('thm')+`<div id="warn">${GX.warn()}</div>`+P[route]();$$('.kan,.tabs',m).forEach((x,i)=>x.scrollLeft=sx[i]||0);
 if(id){const n=document.getElementById(id);n?.focus({preventScroll:true});if(st!=null)try{n.setSelectionRange(st,st)}catch{}}
 else if(ds){$$(`[data-a="${ds[0]}"]`,m).find(x=>x.dataset.id===ds[1]&&x.dataset.d===ds[2]&&x.dataset.i===ds[3])?.focus({preventScroll:true})}
 tipE=null;tip.classList.remove('on')}
document.addEventListener('focusout',()=>setTimeout(()=>dirty&&!typing()&&!dlg.open&&render()));
function goTo(r,t){if(t)ui.tab[r]=t;if(location.hash.slice(1)!==r)location.hash=r;else onHash()}
function onHash(){flush();const r=location.hash.slice(1),n=P[r]&&r!=='trip'?r:'inicio';closeD();if(n!=='viagens')ui.trip='';const ch=n!==route;route=n;drawNav();document.activeElement?.blur?.();render(true);saveUi();
 if(ch){const m=$('#main');m.classList.remove('in');void m.offsetWidth;m.classList.add('in');scrollTo(0,0);$('.tabs .on',m)?.scrollIntoView({block:'nearest',inline:'center'})}}
addEventListener('hashchange',onHash);
Store.onchange=()=>render();

/* ===== Salvamento automático dos campos soltos ===== */
let autoT,autoP=null;
function flush(){clearTimeout(autoT);const p=autoP;autoP=null;p?.()}
const later=fn=>{autoP=fn;clearTimeout(autoT);autoT=setTimeout(flush,450)};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>document.hidden&&flush());
$('#main').addEventListener('input',ev=>{const t=ev.target,d=t.dataset;
 if(d.q){(ui.f[d.q]||={}).q=t.value;render(true)}
 else if(d.auto){const[c,id,k]=d.auto.split('|'),v=t.value;if(c==='devos'&&(k==='ref'||k==='hymn')){const l=$('#lk-'+k);l.hidden=!v.trim();l.href=k==='ref'?gq(v):yq(v)}if(autoP&&autoP.k!==d.auto)flush();const fn=()=>{Store.put(c,{...(Store.get(c,id)||(c==='devos'?{id,date:id}:{id})),[k]:v},true);const s=$('#r2t-n');if(k==='q5'&&s)s.textContent=v.trim()?'Cada linha nova vira uma tarefa.':''};fn.k=d.auto;later(fn)}
 else if(d.cfg){const v=t.type==='number'?clamp(t.value,1,100):t.value.trim()||'Samuel';if(t.value)later(()=>Store.put('settings',{id:d.cfg,v},true))}
 else if(d.prog)t.nextElementSibling.textContent=t.value+'%'});
$('#main').addEventListener('change',ev=>{const t=ev.target,d=t.dataset;
 if(d.f){const[k,p]=d.f.split('|');(ui.f[k]||={})[p]=t.value;render(true)}
 else if(d.prog){const[c,id]=d.prog.split('|');setProg(c,id,+t.value);t.blur();render(true)}
 else if(d.bud){const b=Store.get('budgets',ui.fin)||{id:ui.fin,inc:0,lim:{}},v=Math.max(0,parseMoney(t.value));Store.put('budgets',d.bud==='inc'?{...b,inc:v}:{...b,lim:{...b.lim,[d.bud]:v}},true);const nx=document.activeElement;setTimeout(()=>{const f=document.activeElement?.id||nx?.id;render(true);if(f)document.getElementById(f)?.focus()})}
 else if(d.g!=null||d.gt){const k=G.cfg();if(d.gt)k.no=t.checked?k.no.filter(x=>x!==d.gt):[...k.no,d.gt];else k[d.g]=t.value;Store.put('settings',{id:'gcal',v:k},true);clearTimeout(G.t);G.t=setTimeout(()=>G.all(),1800)}
 else if(t.id==='imp')readFile(t)});
$('#main').addEventListener('submit',async ev=>{ev.preventDefault();const k=ev.target.dataset.tadd;
 if(k){const i=$('#ta-'+k),v=i.value.trim();if(!v)return;const r=Store.get('trips',ui.trip);Store.put('trips',{...r,[k]:[...(r[k]||[]),{t:v,d:0}]},true);render(true);$('#ta-'+k).focus()}
 else if(ev.target.id==='unlock'){const b=$('#unlock button');b.disabled=true;const ok=await Crypt.unlock($('#pw').value);if(ok)render(true);else{b.disabled=false;$('#pw').select();toast('Senha incorreta. Tente de novo.')}}});
function setProg(c,id,v,extra={}){const r=Store.get(c,id);if(!r)return;const x={...r,...extra,prog:v};if(c==='goals'){if(v>=100){x.status='concluido';x.doneAt=r.doneAt||today()}else if(r.status==='concluido'||(r.status==='fazer'&&v>0)){x.status='andamento';x.doneAt=''}}delete x.ex;Store.put(c,x);if(c==='goals'&&v>=100&&r.prog<100)toast('Meta concluída. Parabéns!')}

/* ===== Arquivos ===== */
async function saveFile(name,text,type='application/json'){
 if(self.claude?.use){const d=await claude.use('downloads');if(!d)throw 0;await d.save({filename:name,data:new Blob([text],{type})});return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}
function readFile(inp){const f=inp.files[0];inp.value='';if(!f)return;f.text().then(t=>{let o;try{o=JSON.parse(t)}catch{}if(o?.app==='my-life-os'&&o.protegido)askPack(o);else readText(t)}).catch(()=>toast('Não consegui ler o arquivo.'))}
function askPack(o){openD('Backup protegido',`<form id="vf"><p class="mut" style="margin-bottom:16px">Digite a senha que o app usava quando este arquivo foi exportado.</p>${pwF('v0','Senha do backup','current-password')}</form>`,`<span class="sp"></span>${btn('Cancelar','close')}<button class="btn pri" form="vf">Abrir</button>`);$('#v0').focus();$('#vf').onsubmit=async ev=>{ev.preventDefault();let d=null;try{d=await Vault.open(o,$('#v0').value)}catch{}if(!d)return gErr('v0','Senha incorreta ou arquivo danificado.');readText(JSON.stringify(d))}}
function readText(t){let r;try{r=Store.check(JSON.parse(t))}catch(x){return ask('Não consegui importar',x instanceof SyntaxError?'O arquivo não é um JSON válido.':e(x.message),'Entendi',()=>{},false)}
 const enc=PRIVATE.some(c=>r.data[c].some(x=>x.enc)),lk=r.data.settings.find(x=>x.id==='lock'),same=lk&&Store.cfg('lock')?.salt===lk.v?.salt,mix=!(enc||Crypt.on())||same;
 openD('Importar backup',`<p>O arquivo tem ${pl(r.n,'registro','registros')}. Como você quer trazer esses dados?</p><div class="g" style="margin-top:16px;gap:10px"><div class="card"><h3>Mesclar</h3><p class="mut sm" style="margin:3px 0 10px">Mantém o que está aqui e adiciona o que falta. Em caso de repetição, fica a versão mais recente.</p>${mix?'<button type="button" class="btn pri" id="im-m">Mesclar</button>':'<p class="sm">Indisponível: o diário deste backup usa outra proteção de senha.</p>'}</div><div class="card"><h3>Substituir tudo</h3><p class="mut sm" style="margin:3px 0 10px">Apaga os dados atuais e deixa o app igual ao arquivo.</p><button type="button" class="btn dan" id="im-r">Substituir</button></div></div>`);
 const run=x=>{const prev=Store.dump().data;Store.import(r.data,x);closeD();toast('Backup importado',()=>{Store.import(prev,true);toast('Importação desfeita')})};if($('#im-m'))$('#im-m').onclick=()=>run(false);$('#im-r').onclick=()=>run(true)}

/* ===== Ações ===== */
const ACT={
 dark(){setModo(isDk()?'claro':'escuro');drawNav();render(true)},
 recday:d=>{ui.rec=d.d;render(true)},
 aca(){readForm();FORM.v.acts=[...(FORM.v.acts||[]),{n:'',p:'',b:''}];drawForm();$$('[data-an]').at(-1).focus()},acx(d){readForm();FORM.v.acts.splice(+d.n,1);drawForm();if(FORM.dk)LS.set(FORM.dk,FORM.v)},
 gev(d){const x=G.ev.get(d.id);if(x)openD(e(x.title),`<p>${cap(fL(x.date))}${x.time?`, das ${e(x.time)} às ${e(x.end)}`:', dia inteiro'}</p>${x.place?`<p class="mut" style="margin-top:6px">${e(x.place)}</p>`:''}<p class="mut sm" style="margin-top:14px">${x.cal==='Google Tarefas'?'Esta tarefa é do Google Tarefas':x.cal?'Este evento é da agenda '+e(x.cal):'Este evento é da sua Google Agenda'}. Edite por lá.</p>`,`<span class="sp"></span>${lnk(x.url,'Abrir na Google Agenda')}`)},
 async gon(){if(G.st==='busy')return;if(await G.connect())ACT.gask()},
 gask(){const n=[...G.pending()].filter(k=>!G.map(k)).length;if(!n)return toast('Google Agenda conectada');ask('Google Agenda conectada',`${pl(n,'item com data será enviado','itens com data serão enviados')} para a sua agenda, com os avisos que você escolheu. Depois disso, cada mudança no app segue sozinha enquanto ele estiver aberto.`,'Enviar agora',()=>G.all(),false)},
 gsync(){G.all()},gpull(){G.pull();const l=$('#gpl');if(l)l.textContent=gPl();if(!self.claude)Drive.cycle()},
 nsee(d){if(d.k!=='dly')return openD(d.k==='nit'?'Lembrete da noite':'Revisão da semana','<p>Este aviso é criado pelo app na sua Google Agenda. Mude o horário em Ajustes.</p>',`<span class="sp"></span>${btn('Abrir Ajustes','go',{r:'ajustes'},'pri')}`);const p=planOf(d.d);openD('Resumo do dia',`<p class="mut sm" style="margin-bottom:12px">${cap(fL(d.d))}. Este aviso é criado pelo app na sua Google Agenda.</p><div style="white-space:pre-line">${e(p.desc||'Nada planejado ainda.')}</div>`,`<span class="sp"></span>${btn('Mudar horário','go',{r:'ajustes'})}`)},gml(){M.get(true).then(()=>M.on()&&!M.err&&toast('Gmail conectado'))},gmloff(){Store.setCfg('gcal',{...G.cfg(),gml:0});M.l=null},
 mtask(d){const m=M.l?.find(x=>x.id===d.id);if(m)openForm('tasks',null,{title:m.sub,date:today(),notes:`E-mail de ${m.from}\n${m.url}`})},
 goff(){openD('Desconectar a Google Agenda','<p>O app para de enviar novidades. O que fazer com os eventos que ele já criou no Google?</p>',`<span class="sp"></span><button type="button" class="btn" id="go1">Manter no Google</button><button type="button" class="btn dan" id="go2">Remover do Google</button>`);const off=()=>{Store.setCfg('gcal',{...G.cfg(),on:0});G.ev.clear();G.have.clear();G.set('off')};$('#go1').onclick=()=>{closeD();off();toast('Google Agenda desconectada')};$('#go2').onclick=async()=>{closeD();toast('Removendo eventos do Google');if(await G.purge()){off();toast('Eventos removidos e agenda desconectada')}}},
 async ics(){try{await saveFile(`my-life-os-agenda-${today()}.ics`,icsText(),'text/calendar');toast('Arquivo de agenda exportado')}catch{toast('O arquivo não foi salvo.')}},
 go:d=>goTo(d.r,d.t),tab:d=>{ui.tab[d.p]=d.t;saveUi();render(true)},
 seg:d=>{if(d.k==='modo'){setModo(d.v);drawNav()}else if(d.k==='fw')ui.fw=+d.v;else ui[d.k]=d.v;saveUi();render(true)},
 mv:d=>{const n=+d.n,k=d.k;ui[k]=d.s==='ym'?ymAdd(ui[k],n):d.s==='m'?addM(ui[k],n):addD(ui[k],d.s==='w'?7*n:n);flush();render(true)},
 day:d=>{ui.day=d.d;render(true)},today:d=>{ui.day=d.d;ui.view='dia';saveUi();goTo('planejamento')},exday:d=>openForm('exams',null,{date:d.d}),
 new:d=>openForm(d.c,null,JSON.parse(d.p||'{}')),edit:d=>openForm(d.c,d.id),close:()=>closeD(),cancel:()=>{if(FORM?.dk)LS.del(FORM.dk);closeD()},
 nodraft:()=>{const{c,id,preset,dk}=FORM;LS.del(dk);openForm(c,id,preset)},
 finm(d){ui.fin=d.m;ui.tab.financeiro='lanc';saveUi();render(true);scrollTo(0,0)},
 del(d){const r=Store.get(d.c,d.id);if(!r)return;const run=()=>{if(d.c==='cards'&&cKind(r)==='vr')for(const x of Store.all('tx'))if(x.card===r.id)Store.put('tx',{...x,card:'vr'},true);const raw=Store.raw[d.c][d.id];Store.del(d.c,d.id);if(d.c==='trips'&&ui.trip===d.id)ui.trip='';LS.del('mlos:draft:'+d.c+':'+d.id);closeD();render(true);toast(`${F[d.c].n}: excluído`,()=>PRIVATE.includes(d.c)?Store.put(d.c,r):Store.put(d.c,raw))};
  const g=r.grp?Store.all(d.c).filter(x=>x.grp===r.grp&&(x.date||x.due||'')>=(r.date||r.due||'')):[];
  if(g.length>1){openD('Excluir repetição',`<p>${e(nameOf(d.c,r))} faz parte de uma série.</p>`,`<span class="sp"></span><button type="button" class="btn" id="d1">Só este</button><button type="button" class="btn dan" id="d2">Este e os próximos (${g.length})</button>`);$('#d1').onclick=run;$('#d2').onclick=()=>{const old=g.map(x=>({...x}));for(const x of g)Store.del(d.c,x.id);closeD();render(true);toast(`${old.length} registros excluídos`,()=>old.forEach(x=>Store.put(d.c,x)))}}else run()},
 delL(d){const r=Store.get('letters',d.id);Store.del('letters',d.id);toast('Carta excluída',()=>Store.put('letters',r))},
 check(d){const r=Store.get(d.c,d.id);if(!r)return;if(d.c==='recs')return Store.put('recs',{...r,status:recDone(r)?'agendada':'gravada'});if(d.c==='sessions')return Store.put(d.c,{...r,done:!r.done});const x={...r,status:isDone(r)?'fazer':'concluido'};x.doneAt=isDone(x)?today():'';Store.put(d.c,x);if(isDone(x))toast('Concluído',()=>Store.put(d.c,r))},
 move(d){const r=Store.get(d.c,d.id);if(r&&r[d.k]!==d.v)Store.put(d.c,F[d.c].fix({...r,[d.k]:d.v},r))},
 step(d){const r=Store.get(d.c,d.id),s=r.steps.map((x,i)=>i===+d.i?{...x,d:x.d?0:1}:x),p=pct(s.filter(x=>x.d).length,s.length);if(d.c==='exams')Store.put(d.c,{...r,steps:s});else setProg(d.c,d.id,p,{steps:s})},
 hab(d){if(d.d>today())return;const l=Store.raw.hlog[d.d],dn={...(l?.done||{})};if(dn[d.id])delete dn[d.id];else dn[d.id]=1;Store.put('hlog',{id:d.d,done:dn})},
 sta(){readForm();FORM.v.steps=[...(FORM.v.steps||[]),{t:'',d:0}];drawForm();$$('[data-st]').at(-1).focus()},stx(d){readForm();FORM.v.steps.splice(+d.n,1);drawForm();if(FORM.dk)LS.set(FORM.dk,FORM.v)},
 clear:d=>{ui.f[d.k]={};render(true)},
 /* financeiro */
 dep(d){const r=Store.get('fgoals',d.id),s=+d.s;openD(s>0?'Guardar dinheiro':'Retirar dinheiro',`<form id="dep"><div class="fld" data-k="v"><label for="dv">Valor para ${e(r.name)}</label><input id="dv" inputmode="decimal" placeholder="R$ 0,00"><small>Atualiza só este objetivo. Não cria lançamento no mês.</small></div></form>`,`<span class="sp"></span>${btn('Cancelar','close')}<button class="btn pri" form="dep">Confirmar</button>`);$('#dv').focus();$('#dep').onsubmit=ev=>{ev.preventDefault();const v=parseMoney($('#dv').value);$('.er',dlg)?.remove();if(v<=0)return fail('v','Informe um valor maior que zero.');if(s<0&&v>num(r.saved))return fail('v',`Você tem ${brl(r.saved)} guardados.`);Store.put('fgoals',{...r,saved:Math.round((num(r.saved)+s*v)*100)/100,mv:[...(r.mv||[]),{d:today(),v:s*v}].slice(-60)});closeD();toast('Valor atualizado',()=>Store.put('fgoals',r))}},
 budcp(){const p=Store.get('budgets',ymAdd(ui.fin,-1));if(!p)return toast('O mês anterior não tem planejamento.');const o=Store.get('budgets',ui.fin)||{id:ui.fin,inc:0,lim:{}};Store.put('budgets',{...p,id:ui.fin});toast('Planejamento copiado',()=>Store.put('budgets',o))},
 /* carreira */
 lvl(d){Store.patch('skills',d.id,{lvl:String(d.n)})},sdone(d){const r=Store.get('skills',d.id);Store.put('skills',{...r,next:false});const w=Store.put('wins',{title:'Desenvolvi a competência '+r.name,date:today(),area:'Carreira'});toast('Competência desenvolvida e registrada nas conquistas',()=>{Store.put('skills',r);Store.del('wins',w.id)})},
 slog(d){const r=Store.get('skills',d.id);openD('Registrar evolução',`<form id="sl"><div class="fld" data-k="v"><label for="sv">O que você praticou ou aprendeu em ${e(r.name)}?</label><textarea id="sv"></textarea></div></form>`,`<span class="sp"></span>${btn('Cancelar','close')}<button class="btn pri" form="sl">Salvar</button>`);$('#sv').focus();$('#sl').onsubmit=ev=>{ev.preventDefault();const t=$('#sv').value.trim();$('.er',dlg)?.remove();if(!t)return fail('v','Escreva uma linha sobre a evolução.');Store.put('skills',{...r,log:[...(r.log||[]),{d:today(),t}]});closeD();toast('Evolução registrada')}},
 /* DIZER e estudos */
 prop(d){const r=Store.get('proposals',d.id),p=Store.put('projects',{name:r.title,client:r.client,stage:'briefing',resp:'Samuel',prog:0,steps:[],desc:r.notes||''},true);Store.put('proposals',{...r,pj:p.id});ui.tab.dizer='projects';render(true);toast('Projeto criado a partir da proposta')},
 paid(d){const r=Store.get('drev',d.id);Store.put('drev',{...r,paid:today()});toast('Marcado como recebido hoje',()=>Store.put('drev',r))},
 falta(d){const r=Store.put('absences',{subject:d.id,date:today(),n:1,why:''});toast('Falta registrada para hoje',()=>Store.del('absences',r.id))},
 /* viagens */
 trip:d=>{ui.trip=d.id;saveUi();closeD();if(route!=='viagens')goTo('viagens');else{render(true);scrollTo(0,0)}},
 snew:d=>openForm(d.c,null,{},d.t),sedit:d=>openForm(d.c,d.id,{},d.t),sdel(d){const r=Store.get('trips',d.t);Store.put('trips',{...r,[d.c]:r[d.c].filter(x=>x.id!==d.id)});closeD();toast('Excluído',()=>Store.put('trips',r))},
 tck(d){const r=Store.get('trips',d.t);Store.put('trips',{...r,[d.k]:r[d.k].map((x,i)=>i===+d.i?{...x,d:x.d?0:1}:x)})},tcx(d){const r=Store.get('trips',d.t);Store.put('trips',{...r,[d.k]:r[d.k].filter((_,i)=>i!==+d.i)});toast('Item removido',()=>Store.put('trips',r))},
 tbase(d){const l={docs:['Documento com foto','Passagens','Comprovante de hospedagem','Seguro viagem','Passaporte e visto, se for internacional'],check:['Roupas para o clima do destino','Itens de higiene','Remédios de uso pessoal','Carregadores e adaptador','Cartões e dinheiro','Avisar o banco, se for internacional']}[d.k];Store.patch('trips',d.t,{[d.k]:l.map(t=>({t,d:0}))})},
 wtrip(d){const w=Store.get('wishes',d.id),r=Store.put('trips',{name:'Viagem para '+w.place,dest:w.place,budget:num(w.cost),status:'planejando',notes:w.why||''});ACT.trip({id:r.id});toast('Viagem criada a partir do desejo')},
 /* diário */
 entry(d){const r=Store.get('journal',d.id);openD(e(r.title||r.type),`<p class="mut sm" style="margin-bottom:12px">${cap(fL(r.date))}</p><div class="serif">${e(r.text)}</div>`,`<span class="sp"></span>${btn('Editar','edit',{c:'journal',id:r.id},'','edit')}`)},
 read(d){const r=Store.get('letters',d.id);if(!r||r.open>today())return;if(!r.read)Store.put('letters',{...r,read:1},true);openD(e(r.title),`<p class="mut sm" style="margin-bottom:12px">Escrita em ${df(r.wrote,{day:'numeric',month:'long',year:'numeric'})}</p><div class="serif">${e(r.text)}</div>`)},
 lock(){Crypt.lock();render(true);toast('Diário bloqueado')},
 pwset(){if(!Crypt.ok())return toast('Este navegador não oferece criptografia neste endereço. Use o app em https.');openD('Proteger o diário',`<div class="note">${ic('warn')}<span class="t">Guarde bem esta senha. Não existe recuperação: sem ela, os textos do diário e das cartas ficam inacessíveis.</span></div><form id="pwf" class="g" style="gap:12px"><div class="fld" data-k="a"><label for="p1">Crie uma senha</label><input type="password" id="p1" autocomplete="new-password"></div><div class="fld" data-k="b"><label for="p2">Repita a senha</label><input type="password" id="p2" autocomplete="new-password"></div></form>`,`<span class="sp"></span>${btn('Cancelar','close')}<button class="btn pri" form="pwf">Proteger</button>`);$('#p1').focus();$('#pwf').onsubmit=async ev=>{ev.preventDefault();$$('.er',dlg).forEach(x=>x.remove());const a=$('#p1').value;if(a.length<6)return fail('a','Use pelo menos 6 caracteres.');if(a!==$('#p2').value)return fail('b','As senhas não são iguais.');await Crypt.enable(a);closeD();toast('Diário protegido')}},
 pwoff(){ask('Remover senha','Os textos do diário e das cartas voltam a ficar legíveis para quem abrir este navegador.','Remover senha',()=>{Crypt.disable();render(true);toast('Senha removida')})},
 /* revisão */
 rev(d){flush();const a=d.id.slice(1);if(d.id[0]==='w')ui.wk=a;else ui.mo=a.slice(0,7);render(true);scrollTo(0,0)},
 r2t(d){flush();const r=Store.get('reviews',d.id)||{},l=String(r.q5||'').split('\n').map(x=>x.trim()).filter(x=>x&&!(r.sent||[]).includes(x));if(!l.length)return toast('Escreva uma prioridade nova por linha.');for(const t of l)Store.put('tasks',{title:t.replace(/^[-•*\d.)\s]+(?=\D)/,''),date:d.d,prio:'alta',status:'fazer',cat:'c-pessoal'},true);Store.put('reviews',{...r,id:d.id,sent:[...(r.sent||[]),...l]},true);render(true);toast(pl(l.length,'tarefa criada','tarefas criadas')+' em '+fD(d.d))},
 /* ajustes */
 async export(){flush();const s=JSON.stringify(Store.dump(),null,1);try{await saveFile(`my-life-os-${today()}.json`,s);LS.set('mlos:bk',today());render(true);toast('Backup exportado')}catch{toast('O arquivo não foi salvo. Tente de novo ou use Copiar.')}},
 async bkcopy(){try{await navigator.clipboard.writeText(JSON.stringify(Vault.on()?await Vault.pack():Store.dump()));LS.set('mlos:bk',today());toast('Backup copiado. Cole em um arquivo .json')}catch{toast('O navegador não permitiu copiar.')}},
 ex(){examples();render(true);toast('Exemplos carregados')},exx(){for(const[c,id]of exs())Store.put(c,{id,del:1},true);render(true);toast('Exemplos removidos')},
 wipe(){ask('Apagar tudo','Todos os registros serão apagados'+(Sync.state==='local'?' deste aparelho':' deste e dos outros aparelhos sincronizados')+'. '+(G.cfg().on?'Os eventos já enviados à Google Agenda continuam lá. ':'')+'Exporte um backup antes se quiser guardar algo.','Apagar tudo',()=>{for(const k of[...Object.keys(localStorage),...Vault.mem.keys()])if(k.startsWith('mlos:draft:'))LS.del(k);Store.wipe();render(true);toast('Tudo apagado')})},
 async install(){installEv?.prompt();installEv=null;render(true)},
 cats(){const g=(k,t)=>`<div class="ct" style="margin-top:14px"><h3>${t}</h3>${add('cats','Nova',{kind:k,o:99},'')}</div><div class="card">${catsOf(k).map(c=>`<div class="row"><span class="t">${e(c.name)}</span>${acts('cats',c)}</div>`).join('')}</div>`;openD('Categorias',`<p class="mut">Ao excluir uma categoria, os registros continuam salvos como “Sem categoria”.</p>${g('geral','Tarefas e compromissos')}${g('gasto','Gastos do financeiro')}`)},
 /* atalhos globais */
 quick(){const l=[['tasks','Tarefa','review'],['meals','Refeição','food'],['events','Compromisso','cal'],['tx','Despesa','wallet',{type:'d'}],['tx','Gasto no VR','food',{type:'d',card:'vr',cat:'g-1'}],['tx','Receita','trend',{type:'r'}],['goals','Meta','target'],['journal','Diário','note'],['wins','Conquista','trophy'],['exams','Prova ou trabalho','grad'],['recs','Gravação','clap'],['projects','Projeto DIZER','spark'],['proposals','Proposta','file'],['trips','Viagem','plane']];openD('Adicionar',`<div class="qk">${l.map(([c,t,i,p])=>`<button type="button" ${A('new',{c,p:p||{}})}>${ic(i)}${t}</button>`).join('')}<a href="#fe" ${A('dday',{d:today()})}>${ic('book')}Devocional</a></div>`)},
 more(){openD('Ir para',`<div class="qk"><button type="button" ${A('find')}>${ic('search')}Buscar</button>${Vault.on()?`<button type="button" ${A('vlock')}>${ic('lock')}Bloquear</button>`:''}${NAV.filter(n=>n&&!['inicio','planejamento','habitos'].includes(n[0])).map(n=>`<a href="#${n[0]}" ${A('close')}>${ic(n[2])}${n[1]}</a>`).join('')}</div>`)},
 find(){openD('Buscar em tudo',`<input id="fi" type="search" placeholder="Tarefas, metas, clientes, viagens" aria-label="Buscar em tudo"><div id="fr" style="margin-top:12px"></div>`);const i=$('#fi'),run=()=>{const q=norm(i.value.trim());if(q.length<2)return $('#fr').innerHTML=none('Digite pelo menos duas letras.');const l=[];for(const c in HOME)for(const r of Store.all(c)){if(c==='letters')continue;if(norm(nameOf(c,r)+' '+Object.values(r).filter(v=>typeof v==='string').join(' ')).includes(q))l.push([c,r,norm(nameOf(c,r)).includes(q)])}l.sort((a,b)=>b[2]-a[2]||b[1].u-a[1].u);$('#fr').innerHTML=l.length?`<div class="card">${l.slice(0,40).map(([c,r])=>c==='trips'?`<div class="row"><button type="button" class="t" ${A('trip',{id:r.id})}><b>${e(nameOf(c,r))}</b><small>Viagem</small></button></div>`:row(c,r,F[c].n+(r.date?', '+fD(r.date):''))).join('')}</div>`:none('Nada encontrado.')};i.oninput=run;run();i.focus()}
};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-a]');if(!t||t.disabled)return;if(t.tagName!=='A')ev.preventDefault();ACT[t.dataset.a]?.(t.dataset)});
document.addEventListener('keydown',ev=>{if(!route||dlg.open||ev.metaKey||ev.ctrlKey||ev.altKey||/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName))return;if(ev.key==='/'){ev.preventDefault();ACT.find()}else if(ev.key==='t'||ev.key==='T')ACT.dark();else if(ev.key==='n'||ev.key==='N'){ev.preventDefault();ACT.quick()}});
/* Arrastar cartões entre colunas */
let drag='';document.addEventListener('dragstart',ev=>{const c=ev.target.closest?.('[data-drag]');if(c){drag=c.dataset.drag;ev.dataTransfer.setData('text/plain',drag)}});
document.addEventListener('dragover',ev=>{const z=ev.target.closest?.('[data-drop]');$$('.ov').forEach(x=>x!==z&&x.classList.remove('ov'));if(z&&drag){ev.preventDefault();z.classList.add('ov')}});
document.addEventListener('drop',ev=>{const z=ev.target.closest?.('[data-drop]');if(z&&drag){ev.preventDefault();const[c,k,v]=z.dataset.drop.split('|');ACT.move({c,id:drag,k,v})}});
document.addEventListener('dragend',()=>{drag='';$$('.ov').forEach(x=>x.classList.remove('ov'))});
/* Outra aba do mesmo navegador salvou algo */
addEventListener('storage',ev=>{const p=(ev.key||'').split(':');if(ev.key===VK)return location.reload();if(route&&p[0]==='mlos'&&ev.key===`mlos:${Store.ns}:${p.at(-1)}`&&COLLS.includes(p.at(-1)))(Vault.key?Vault.pull(ev.key):Promise.resolve()).then(()=>{Store.loadC(p.at(-1));Crypt.refresh();render()})});
let modoM=null;const modo=()=>modoM??LS.get('mlos:modo',null)??'auto';function setModo(v){modoM=v;LS.set('mlos:modo',v);theme()}
function theme(){const m=modo(),r=document.documentElement;if(m==='auto')r.removeAttribute('data-modo');else r.dataset.modo=m}
setInterval(()=>{if(!route)return;const c=$('#clock');if(c)c.textContent=clock();if(today()!==lastDay){for(const k of['day','fd','dv','rec'])if(ui[k]===lastDay)ui[k]=today();lastDay=today();render()}},5000);
addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();installEv=ev;if(route==='ajustes')render()});

