'use strict';
/* ===== Estado da interface ===== */
const ui=Object.assign({tab:{},f:{},view:'mes',day:today(),fin:today().slice(0,7),wk:wkStart(today()),mo:today().slice(0,7),exm:today().slice(0,7),hw:wkStart(today()),hm:today().slice(0,7),rec:today(),fd:today(),dv:today(),rv:'semana',trip:''},LS.get('mlos:ui',{}),{day:today(),fin:today().slice(0,7),wk:wkStart(today()),mo:today().slice(0,7),exm:today().slice(0,7),hw:wkStart(today()),hm:today().slice(0,7),rec:today(),fd:today(),dv:today()});
const saveUi=()=>LS.set('mlos:ui',{tab:ui.tab,enV:ui.enV,view:ui.view,rv:ui.rv,trip:ui.trip});
const A=(a,o={})=>`data-a="${a}"`+Object.entries(o).map(([k,v])=>` data-${k}="${e(typeof v==='object'?JSON.stringify(v):v)}"`).join('');
/* ===== Peças ===== */
const btn=(t,a,o,cls='',i='')=>`<button type="button" class="btn ${cls}" ${A(a,o)}>${i?ic(i):''}${t}</button>`;
const add=(c,t,p={},cls='pri')=>btn(t,'new',{c,p},cls,'plus');
const ib=(i,l,a,o)=>`<button type="button" class="ib" aria-label="${e(l)}" data-tip="${e(l)}" ${A(a,o)}>${ic(i)}</button>`;
const tag=(t,c='')=>t?`<span class="tag ${c}">${e(t)}</span>`:'';
const exT=r=>r.ex?tag('Exemplo','ex'):'';
const prT=p=>p==='alta'?tag('Alta','w'):p==='baixa'?tag('Baixa'):'';
const bar=(v,l='',over)=>`<div class="bar ${over?'over':''}" role="progressbar" aria-valuenow="${clamp(v)}" aria-valuemin="0" aria-valuemax="100" aria-label="${e(l||'Progresso')}"><i style="width:${clamp(v)}%"></i></div>`;
const head=(t,p,b='')=>`<header class="head">${(i=>i?`<span class="hi">${ic(i)}</span>`:'')(NAV.find(n=>n&&n[0]===route)?.[2])}<div class="ht_"><h1>${t}</h1>${p?`<p>${p}</p>`:''}</div><div class="fx wrap">${b}</div></header>`;
const card=(t,body,act='',cls='')=>`<section class="card ${cls}"><div class="ct"><h2>${t}</h2>${act}</div>${body}</section>`;
const empty=(i,t,b='')=>`<div class="empty">${ic(i)}<p>${t}</p>${b}</div>`;
const none=t=>`<div class="empty s"><p>${t}</p></div>`;
const go=(t,r,tab)=>`<button type="button" class="lk" ${A('go',{r,...(tab?{t:tab}:{})})}>${t}${ic('right')}</button>`;
const tabs=(p,l)=>{const c=l.some(x=>x[0]===ui.tab[p])?ui.tab[p]:l[0][0];ui.tab[p]=c;return`<nav class="tabs" aria-label="Seções">${l.map(([k,t])=>`<button type="button" class="${k===c?'on':''}" aria-pressed="${k===c}" ${A('tab',{p,t:k})}>${t}</button>`).join('')}</nav>`};
const seg=(k,l,c)=>`<div class="seg">${l.map(([v,t])=>`<button type="button" class="${v===c?'on':''}" aria-pressed="${v===c}" ${A('seg',{k,v})}>${t}</button>`).join('')}</div>`;
const stats=l=>`<div class="stats">${l.map(([t,v,s,c])=>`<div><span>${t}</span><b class="${c||''}">${v}</b>${s?`<small>${s}</small>`:''}</div>`).join('')}</div>`;
const row=(c,r,meta='',o={})=>`<div class="row ${o.done?'done':''}">${o.l||''}<button type="button" class="t" ${A('edit',{c,id:r.id})}><b>${e(o.t||nameOf(c,r))}</b>${meta?`<small>${meta}</small>`:''}</button>${o.r||''}${exT(r)}</div>`;
const ck=(c,r,on,mid)=>`<button type="button" class="ck ${on?'on':mid?'mid':''}" role="checkbox" aria-checked="${!!on}" aria-label="Concluir ${e(nameOf(c,r))}" ${A('check',{c,id:r.id})}>${ic('check')}</button>`;
const mv=(l,k,step)=>`<div class="fx" style="gap:2px">${ib('left','Anterior','mv',{k,n:-1,s:step})}<b style="min-width:7.5em;text-align:center">${l}</b>${ib('right','Próximo','mv',{k,n:1,s:step})}</div>`;
const acts=(c,r)=>`<div class="fx" style="gap:0;margin:-8px -10px -8px 0">${ib('edit','Editar','edit',{c,id:r.id})}${ib('trash','Excluir','del',{c,id:r.id})}</div>`;
const href=u=>/^https?:\/\//i.test(u||'')?u:'';
const lnk=(u,t='Abrir link')=>href(u)?`<a class="lk" href="${e(href(u))}" target="_blank" rel="noopener noreferrer">${ic('link')}${t}</a>`:'';
const steps=(c,r)=>(r.steps||[]).length?`<div>${r.steps.map((s,i)=>`<div class="hb ${s.d?'on':''}" style="min-height:36px"><button type="button" class="ck ${s.d?'on':''}" role="checkbox" aria-checked="${!!s.d}" aria-label="${e(s.t)}" ${A('step',{c,id:r.id,i})}>${ic('check')}</button><span class="n">${e(s.t)}</span></div>`).join('')}</div>`:'';
const slider=(c,r)=>`<label class="fx sm mut"><span style="flex:none">Progresso</span><input type="range" min="0" max="100" step="5" value="${clamp(r.prog)}" aria-label="Progresso de ${e(nameOf(c,r))}" data-prog="${c}|${e(r.id)}"><b class="num" style="color:var(--ink);min-width:3em;text-align:right">${clamp(r.prog)}%</b></label>`;

/* Lista com busca e filtros. o.fl = [[campo, rótulo, opções]] */
function list(c,o){
 const k=o.k||c,f=ui.f[k]||={},q=norm(f.q||''),src=(o.src||Store.all(c));
 let l=src.filter(r=>(!q||norm(Object.values(r).filter(v=>typeof v==='string').join(' ')+' '+(o.x?.(r)||'')).includes(q))&&(o.fl||[]).every(([p])=>!f[p]||String(r[p]??'')===f[p]));
 l.sort(o.sort||((a,b)=>String(b.date||'').localeCompare(a.date||'')||b.u-a.u));
 const tool=src.length||q?`<div class="tool"><label class="s">${ic('search')}<input id="q-${k}" type="search" placeholder="Buscar" aria-label="Buscar" value="${e(f.q)}" data-q="${k}"></label>${(o.fl||[]).map(([p,t,op])=>fsel(k,p,t,op)).join('')}<span class="sp"></span>${o.add||''}</div>`:'';
 return tool+(l.length?(o.wrap||(h=>`<div class="g auto">${h}</div>`))(l.map(o.item).join('')):`<div class="card">${src.length?empty('search','Nada encontrado com esses filtros.',btn('Limpar filtros','clear',{k})):empty(o.i||'layers',o.e,o.add)}</div>`)}
const fsel=(k,p,t,op)=>{const v=ui.f[k]?.[p]||'';return`<select id="f-${k}-${p}" aria-label="Filtrar por ${e(t.toLowerCase())}" data-f="${k}|${p}" class="${v?'act':''}"><option value="">${e(t)}</option>${(typeof op==='function'?op():op).filter(x=>x[0]!=='').map(([x,y])=>`<option value="${e(x)}" ${x===v?'selected':''}>${e(y)}</option>`).join('')}</select>`};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const inCard=h=>`<div class="card">${h}</div>`;

/* ===== Gráficos ===== */
const table=(h,rows)=>`<details class="tb"><summary>Ver em tabela</summary><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${e(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
function pairs(l){const mx=Math.max(1,...l.flatMap(x=>[x.a,x.b]));return`<div class="lg"><span><i></i>Receitas</span><span><i></i>Despesas</span></div><div class="cols">${l.map(x=>`<div class="m" tabindex="0" data-tip="${e(ymL(x.m))}\nReceitas ${brl(x.a)}\nDespesas ${brl(x.b)}"><div class="pl"><i style="height:${x.a/mx*100}%"></i><i style="height:${x.b/mx*100}%"></i></div><small>${ymS(x.m)}</small></div>`).join('')}</div>${table(['Mês','Receitas','Despesas'],l.map(x=>[ymL(x.m),brl(x.a),brl(x.b)]))}`}
function lineC(l,fmt,o={}){const v=l.map(x=>x.v),mx=o.max??Math.max(...v,0),mn=Math.min(...v,0),r=(mx-mn)||1,X=i=>l.length>1?i/(l.length-1)*100:50,Y=n=>(mx-n)/r*100,z=l.at(-1);
 return`<div class="line"><div class="z" style="top:${Y(0)}%"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${l.map((x,i)=>(i?'L':'M')+X(i)+' '+Y(x.v)).join('')}"/></svg>${l.map((x,i)=>`<span class="dot" tabindex="0" style="left:${X(i)}%;top:${Y(x.v)}%" data-tip="${e(x.t)}\n${fmt(x.v)}"></span>`).join('')}<span class="last" style="left:calc(100% + 10px);top:${Y(z.v)}%">${fmt(z.v)}</span></div><div class="lx">${l.map(x=>`<span>${e(x.l)}</span>`).join('')}</div>${table([o.h||'Período','Valor'],l.map(x=>[x.t,fmt(x.v)]))}`}
const hbars=(l,fmt)=>{const mx=Math.max(1,...l.map(x=>x[1]));return`<div class="hbr">${l.map(([t,v,s])=>`<span>${e(t)}</span><div class="bar" data-tip="${e(t)}\n${e(fmt(v))}"><i style="width:${v/mx*100}%"></i></div><span class="num">${fmt(v)}${s?` <span class="mut">${s}</span>`:''}</span>`).join('')}</div>`};

/* ===== Avisos ===== */
let tT;function toast(t,undo){const d=$('#toast');d.innerHTML=`<span role="status">${e(t)}</span>${undo?'<button type="button">Desfazer</button>':''}`;if(undo)d.querySelector('button').onclick=()=>{undo();d.classList.remove('on')};
 const o=$('dialog[open]');(o||document.body).append(d);d.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>d.classList.remove('on'),undo?7000:3600)}
const tip=$('#tip');let tipE;
function showTip(ev){const t=ev.target.closest?.('[data-tip]');if(t===tipE)return;tipE=t;if(!t)return tip.classList.remove('on');tip.textContent=t.dataset.tip;const r=t.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=clamp(r.left+r.width/2-w/2,6,innerWidth-w-6)+'px';tip.style.top=(r.top-h-7>4?r.top-h-7:r.bottom+7)+'px';tip.classList.add('on')}
document.addEventListener('pointerover',showTip);document.addEventListener('focusin',showTip);document.addEventListener('focusout',()=>{tipE=null;tip.classList.remove('on')});

/* ===== Janelas ===== */
const dlg=$('#dlg');let onEsc=null;
function openD(t,body,foot=''){dlg.innerHTML=`<div class="dh"><h2>${t}</h2><button type="button" class="ib" aria-label="Fechar" ${A('close')}>${ic('x')}</button></div><div class="db">${body}</div>${foot?`<div class="df">${foot}</div>`:''}`;tip.classList.remove('on');if(!dlg.open)dlg.showModal()}
function closeD(){if(dlg.open)dlg.close()}
dlg.addEventListener('close',()=>{if(dlg.open)return;document.body.append($('#toast'),tip);dlg.innerHTML='';FORM=null;onEsc=null;render()});
dlg.addEventListener('pointerdown',ev=>{if(ev.target===dlg&&!dlg.classList.contains('play'))closeD()});
function ask(t,txt,ok,fn,dan=true){openD(t,`<p>${txt}</p>`,`<span class="sp"></span>${btn('Cancelar','close')}<button type="button" class="btn ${dan?'dan':'pri'}" id="ask-ok">${ok}</button>`);$('#ask-ok').onclick=()=>{closeD();fn()}}

/* ===== Formulários ===== */
let FORM=null;
function openForm(c,id,preset={},sub){
 const sc=sub?SUB[c]:F[c],parent=sub&&Store.get('trips',sub),rec=id?(sub?(parent[c]||[]).find(x=>x.id===id):Store.get(c,id)):null;if(id&&!rec)return;
 const v={};for(const f of sc.f)v[f.k]=rec?(f.get?f.get(rec):f.t==='acts'?recActs(rec):f.k==='status'&&c==='recs'&&!rec.status?(recDone(rec)?'gravada':'agendada'):rec[f.k]):preset[f.k]??(typeof f.def==='function'?f.def():f.def);
 const secret=PRIVATE.includes(c)&&Crypt.on(),dk='mlos:draft:'+c+':'+(id||'new'),dr=secret||sub?null:LS.get(dk);
 FORM={c,id,sub,sc,rec,preset,dk:secret||sub?null:dk,v:dr?{...v,...dr}:v};
 openD(id?sc.n:sc.nv,`${dr?`<div class="note"><span class="t">Recuperei o que você tinha começado.</span><button type="button" class="lk" ${A('nodraft')}>Descartar rascunho</button></div>`:''}<form id="form" novalidate autocomplete="off"><div class="fg" id="fg"></div></form>`,
 `${id?`<button type="button" class="btn dan" ${A(sub?'sdel':'del',{c,id,t:sub||''})}>${ic('trash')}Excluir</button>`:''}<span class="sp"></span>${btn('Cancelar','cancel')}<button class="btn pri" form="form">Salvar</button>`);
 drawForm();if(sc.calc){FORM.gman=num(FORM.v.g)>0;foodNote()}const el=$('#fg input:not([type=checkbox]),#fg textarea');if(el&&!id&&matchMedia('(hover:hover)').matches)el.focus();else dlg.querySelector('.ib').focus()}
function drawForm(){const{v,sc,id}=FORM;$('#fg').innerHTML=sc.f.filter(f=>(!f.nw||!id)&&(!f.if||f.if(v))).map(f=>{
 const i='x-'+f.k,x=v[f.k],a=`id="${i}" name="${f.k}"`;let h;
 if(f.t==='check')return`<div class="fld ${f.h?'h':''}">${f.h?'<span class="lb">&nbsp;</span>':''}<label class="inl"><input type="checkbox" ${a} ${x?'checked':''}>${f.l}</label></div>`;
 if(f.t==='pre')return`<div class="fld"><p class="pre" id="x-pre" role="status">${e(f.txt(v))}</p></div>`;
 if(f.t==='area')h=`<textarea ${a} ${f.big?'style="min-height:220px" class="serif"':''}>${e(x)}</textarea>`;
 else if(f.t==='select'){const op=typeof f.opts==='function'?f.opts(v):f.opts;if(!op.some(o=>o[0]===String(x??'')))v[f.k]=op[0]?.[0]??'';h=`<select ${a}>${op.map(([o,t])=>`<option value="${e(o)}" ${o===String(v[f.k]??'')?'selected':''}>${e(t)}</option>`).join('')}</select>`}
 else if(f.t==='range')h=`<div class="fx"><input type="range" ${a} min="0" max="100" step="5" value="${clamp(x)}"><output class="num" style="min-width:3em;text-align:right">${clamp(x)}%</output></div>`;
 else if(f.t==='money')h=`<input ${a} inputmode="decimal" placeholder="R$ 0,00" value="${typeof x==='number'?(x?x.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):''):e(x)}">`;
 else if(f.t==='days')h=`<div class="dys">${WD.map((d,n)=>`<label><input type="checkbox" data-day="${n}" ${(x||[]).includes(n)?'checked':''}><span>${d}</span></label>`).join('')}</div>`;
 else if(f.t==='steps')h=`<div>${(x||[]).map((s,n)=>`<div class="st"><input type="checkbox" data-sd="${n}" aria-label="Etapa concluída" ${s.d?'checked':''}><input data-st="${n}" aria-label="Etapa ${n+1}" value="${e(s.t)}"><button type="button" class="ib" aria-label="Remover etapa" ${A('stx',{n})}>${ic('x')}</button></div>`).join('')}<button type="button" class="lk" ${A('sta')}>${ic('plus')}Adicionar etapa</button></div>`;
 else if(f.t==='food')h=`<input ${a} value="${e(x)}" placeholder="Ex.: arroz cozido" autocapitalize="sentences"><div id="fsug" class="fsug"></div><small id="fnote" role="status"></small>`;
 else if(f.t==='acts')h=`<div>${(x||[]).map((s,n)=>`<div class="st ac"><input data-an="${n}" list="dl-acts" aria-label="Cliente ${n+1}" placeholder="Cliente" value="${e(s.n)}"><input data-ap="${n}" aria-label="Produto ou ação ${n+1}" placeholder="Produto ou ação" value="${e(s.p)}"><select data-ab="${n}" aria-label="Bancada ${n+1}">${BANC.map(([o,t])=>`<option value="${o}" ${o===(s.b||'')?'selected':''}>${t}</option>`).join('')}</select><button type="button" class="ib" aria-label="Remover cliente" ${A('acx',{n})}>${ic('x')}</button></div>`).join('')}<button type="button" class="lk" ${A('aca')}>${ic('plus')}Adicionar cliente</button><datalist id="dl-acts">${[...new Set(Store.all('recs').flatMap(recActs).map(s=>s.n))].map(t=>`<option value="${e(t)}">`).join('')}</datalist></div>`;
 else h=`${f.list?`<datalist id="dl-${f.k}">${[...new Set(f.list())].map(t=>`<option value="${e(t)}">`).join('')}</datalist>`:''}<input ${f.list?`list="dl-${f.k}"`:''} ${a} type="${f.t||'text'}" ${f.min!=null?`min="${f.min}"`:''} ${f.max!=null?`max="${f.max}"`:''} ${f.t==='number'?`step="${f.step||1}" inputmode="decimal"`:''} ${f.t==='url'?'placeholder="https://"':''} value="${e(x)}">`;
 const L=f.t==='days'||f.t==='steps'||f.t==='acts'?`<span class="lb">${f.l}</span>`:`<label for="${i}">${f.l}</label>`;
 return`<div class="fld ${f.h?'h':''}" data-k="${f.k}">${L}${h}${f.hint?`<small>${f.hint}</small>`:''}</div>`}).join('')}
function readForm(){const{v,sc}=FORM;for(const f of sc.f){if(f.t==='acts'){v[f.k]=$$('[data-an]').map((x,i)=>({n:x.value,p:$(`[data-ap="${i}"]`).value,b:$(`[data-ab="${i}"]`).value}));continue}if(f.t==='days'){if($('[data-day]'))v[f.k]=$$('[data-day]').filter(x=>x.checked).map(x=>+x.dataset.day);continue}if(f.t==='steps'){if($(`[data-k="${f.k}"]`))v[f.k]=$$('[data-st]').map((x,i)=>({t:x.value,d:$(`[data-sd="${i}"]`).checked?1:0}));continue}const el=$('#x-'+f.k);if(el)v[f.k]=f.t==='check'?el.checked:f.t==='range'?+el.value:el.value}return v}
dlg.addEventListener('input',ev=>{if(!FORM||!ev.target.closest('#form'))return;readForm();if(FORM.sc.calc)FORM.sc.calc(ev.target.name);if($('#x-pre'))$('#x-pre').textContent=FORM.sc.f.find(f=>f.t==='pre').txt(FORM.v);if(ev.target.type==='range')ev.target.nextElementSibling.textContent=ev.target.value+'%';if(FORM.dk)LS.set(FORM.dk,FORM.v)});
dlg.addEventListener('change',ev=>{if(!FORM||ev.target.tagName!=='SELECT')return;readForm();if(FORM.sc.f.some(f=>f.if||typeof f.opts==='function'&&f.opts.length)){const id=ev.target.id;drawForm();$('#'+id)?.focus()}});
dlg.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.dataset?.st!=null){ev.preventDefault();ACT.sta()}else if(ev.key==='Enter'&&(ev.metaKey||ev.ctrlKey)&&FORM){ev.preventDefault();$('#form').requestSubmit()}});
function fail(k,m){const w=$(`[data-k="${k}"]`);w.insertAdjacentHTML('beforeend',`<small class="er" role="alert">${m}</small>`);const i=w.querySelector('input,select,textarea');i?.setAttribute('aria-invalid','true');i?.focus()}
dlg.addEventListener('submit',ev=>{ev.preventDefault();if(!FORM)return;const{c,id,sub,sc,rec,dk,preset}=FORM,v=readForm();$$('.er',dlg).forEach(x=>x.remove());
 let r={...(rec||preset)};
 for(const f of sc.f){if(f.nw)continue;let x=v[f.k];if(f.if&&!f.if(v))x='';else{if(f.t==='money')x=typeof x==='number'?x:parseMoney(x);else if(f.t==='number'){x=x===''||x==null?'':num(x);if(x!==''&&((f.min!=null&&x<f.min)||(f.max!=null&&x>f.max)))return fail(f.k,`Use um valor ${f.max!=null?`entre ${f.min} e ${f.max}`:`a partir de ${f.min}`}.`)}else if(f.t==='steps')x=(x||[]).filter(s=>s.t.trim());else if(f.t==='acts')x=(x||[]).filter(s=>s.n.trim());else if(f.t==='url'&&x&&!/^https?:\/\//i.test(x))x='https://'+x;else if(typeof x==='string')x=x.trim();
  if(f.req&&(x===''||x==null))return fail(f.k,'Preencha este campo.')}r[f.k]=x}
 const er=sc.check?.(r);if(er)return fail(...er);if(sc.fix)r=sc.fix(r,rec);delete r.ex;
 if(sub){const p=Store.get('trips',sub);r.id=id||uid();Store.put('trips',{...p,[c]:id?p[c].map(x=>x.id===id?r:x):[...(p[c]||[]),r]})}
 else if(c==='tx'&&!id&&v._every==='p'){for(const[k,mx]of[['_n',72],['_k',num(v._n)]]){const x=num(v[k]);if(!Number.isInteger(x)||x<(k==='_n'?2:1)||x>mx)return fail(k,k==='_n'?'Use de 2 a 72 parcelas.':'Precisa ser uma das parcelas da compra.')}const{n,k,vals}=parcs({...v,value:r.value}),g=uid();if(!(vals.at(-1)>0))return fail('value','O valor é baixo demais para tantas parcelas.');for(let i=k;i<=n;i++)Store.put(c,{...r,value:vals[i-1],date:addM(r.date,i-k),grp:g,part:`${i}/${n}`,inst:1})}
 else{const every=v._every,n=every?clamp(v._rep,1,60):1;const g=n>1?uid():'';for(let i=0;i<n;i++){const x={...r};if(i){const k=c==='drev'?'due':'date';if(!x[k])break;x[k]=every==='m'?addM(x[k],i):addD(x[k],every==='w'?7*i:i);if(c==='drev')x.paid=''}if(g){x.grp=g;if(c==='tx')x.part=`${i+1}/${n}`}Store.put(c,x)}}
 if(dk)LS.del(dk);closeD();toast(id?'Alterações salvas':'Salvo')});
