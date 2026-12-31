'use strict';
/* ===== Inglês: trilha, lições, revisão espaçada e provas de nível.
   Coleção "eng": l-<módulo>-<etapa> (lição), t-<nível> (prova), w-<módulo>-<n> (palavra), d-<dia>-<aparelho> (pontos) ===== */
const EN_ST=[['aula','Aula','book'],['pal','Palavras','card'],['fra','Frases','layers'],['ouv','Conversa','sound'],['des','Desafio','trophy']];
const GAPS=[0,1,2,4,8,16,35];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const Voz={v:null,ok:()=>'speechSynthesis'in self&&!!Voz.get(),
 get(){if(this.v)return this.v;const l=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));return this.v=l.find(v=>/google us english|samantha|aria|jenny/i.test(v.name))||l.find(v=>/en.US/i.test(v.lang))||l[0]||null},
 say(t,slow){if(!this.ok())return toast('Este navegador não tem voz em inglês. Instale uma voz em inglês nas configurações do aparelho.');speechSynthesis.cancel();for(const x of t.length>140?t.match(/.+?(?:[.!?](?=\s+[A-Z"])|$)/g)||[t]:[t]){const u=new SpeechSynthesisUtterance(x.trim());u.voice=this.v;u.lang=this.v.lang;u.rate=slow?.6:.92;speechSynthesis.speak(u)}},
 stop(){'speechSynthesis'in self&&speechSynthesis.cancel()}};
if('speechSynthesis'in self){speechSynthesis.getVoices();speechSynthesis.addEventListener?.('voiceschanged',()=>{Voz.v=null})}
const sayB=(t,big)=>`<button type="button" class="ib ${big?'big':''}" aria-label="Ouvir: ${e(t)}" ${A('ensay',{t})}>${ic('sound')}</button>`;
const codeS=t=>e(t).replace(/`([^`]+)`/g,(_,x)=>`<button type="button" class="ens" ${A('ensay',{t:x}).replace(/&amp;/g,'&')}>${x}</button>`);
/* Compara respostas sem punir pontuação, maiúscula ou contração */
const enN=s=>{let x=' '+String(s).toLowerCase().replace(/[’`]/g,"'").replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim()+' ';for(const[a,b]of[["won't",'will not'],["can't",'can not'],['cannot','can not'],["let's",'let us'],["n't",' not'],["i'm",'i am'],["'re",' are'],["'ve",' have'],["'ll",' will'],["i'd",'i would']])x=x.split(a).join(b);x=x.replace(/\b(it|he|she|that|what|who|there|where)'s\b/g,'$1 is');return x.replace(/\s+/g,' ').trim()};
const ptN=s=>norm(s).replace(/\(.*?\)/g,'').replace(/[.,!?]/g,'').trim();
const EN={
 R:null,
 rec:id=>{const r=Store.raw.eng[id];return r&&!r.del?r:null},
 done(u,s){return!!this.rec(`l-${u}-${s}`)},
 units:lv=>EN_U.filter(u=>u.lv===lv),
 uDone(u){return EN_ST.every(s=>this.done(u.id,s[0]))},
 lvDone(lv){return!!this.rec('t-'+lv)||this.units(lv).every(u=>this.uDone(u))},
 lvOpen(lv){const q=EN_LV.find(x=>x.id===lv),i=EN_LV.indexOf(q),p=q.req||EN_LV[i-1]?.id;return i<=0||this.lvDone(p)||!!this.rec('t-'+lv)||this.units(lv).some(u=>this.done(u.id,'aula'))},
 uOpen(u){if(!this.lvOpen(u.lv))return false;if(this.rec('t-'+u.lv))return true;const l=this.units(u.lv),i=l.indexOf(u);return i===0||this.uDone(l[i-1])||this.done(u.id,'aula')},
 sOpen(u,i){return this.uOpen(u)&&(i===0||this.done(u.id,EN_ST[i-1][0])||!!this.rec('t-'+u.lv))},
 next(){const L=ui.enL;for(const u of L?[...this.units(L),...EN_U]:EN_U)if(this.uOpen(u)&&!this.rec('t-'+u.lv))for(let i=0;i<5;i++)if(!this.done(u.id,EN_ST[i][0])&&this.sOpen(u,i))return{u,i};return null},
 xpDay(d){return sumBy(Object.values(Store.raw.eng).filter(r=>!r.del&&r.date===d&&r.id.startsWith('d-')),r=>r.xp)},
 xp(){return sumBy(Object.values(Store.raw.eng).filter(r=>!r.del&&r.id.startsWith('d-')),r=>r.xp)},
 goal:()=>num(Store.cfg('engmeta',20))||20,
 streak(){const s=new Set(Object.values(Store.raw.eng).filter(r=>!r.del&&r.id.startsWith('d-')&&num(r.xp)>0).map(r=>r.date));let d=today(),n=0;if(!s.has(d))d=addD(d,-1);while(s.has(d)){n++;d=addD(d,-1)}return n},
 words(){return EN_U.flatMap(u=>u.v.map((v,i)=>({k:`${u.id}-${i}`,u,en:v[0],pt:v[1]})))},
 learned(){return this.words().map(w=>({...w,r:this.rec('w-'+w.k)})).filter(w=>w.r)},
 due(){const t=today();return this.learned().filter(w=>(w.r.due||'')<=t).sort((a,b)=>a.r.b-b.r.b||a.r.due.localeCompare(b.r.due))},
 err(k,ok){if(!k)return;const id='x-'+k;if(ok){if(this.rec(id))Store.del('eng',id,true)}else Store.put('eng',{id,at:today()},true)},
 mark(k,ok){if(!k)return;const r=this.rec('w-'+k),b=ok?Math.min(6,num(r?.b)+1):Math.max(0,num(r?.b)-2);Store.put('eng',{id:'w-'+k,b,due:addD(today(),GAPS[b])},true)},
 addXp(n){const id=`d-${today()}-${Drive.me().id}`;Store.put('eng',{id,date:today(),xp:num(this.rec(id)?.xp)+n},true)},

 /* ---- criação dos exercícios ---- */
 wrong(pool,w,f,n=3){const seen=new Set([ptN(w.en),ptN(w.pt)]),o=[];for(const x of shuf(pool)){const a=ptN(x.en),b=ptN(x.pt);if(seen.has(a)||seen.has(b))continue;seen.add(a);seen.add(b);o.push(x[f]);if(o.length===n)break}return o},
 wq(w,pool,t){if(t==='ouvir'&&Voz.ok())return{t:'op',h:'O que você ouviu?',say:w.en,hide:1,a:w.en,o:shuf([w.en,...this.wrong(pool,w,'en')]),k:w.k,n:w.en+' é '+w.pt};
  if(t==='pt')return{t:'op',h:'O que significa?',q:w.en,say:w.en,a:w.pt,o:shuf([w.pt,...this.wrong(pool,w,'pt')]),k:w.k};
  if(t==='esc')return{t:'tx',h:'Escreva em inglês',q:w.pt,a:w.en,k:w.k};
  return{t:'op',h:'Como se diz em inglês?',q:w.pt,a:w.en,o:shuf([w.en,...this.wrong(pool,w,'en')]),k:w.k,en:1}},
 mount(s,u){const a=s[0].split(' '),own=new Set(a.map(enN)),x=shuf([...new Set(u.s.flatMap(y=>y[0].replace(/[.,!?;]/g,'').split(' ')))].filter(y=>!own.has(enN(y))&&!/^[A-Z]/.test(y))).slice(0,3);return{r:EN.src(u,'s',s),t:'mo',h:'Monte a frase em inglês',q:s[1],a:s[0],b:shuf([...a.map(y=>y.replace(/[.,!?;]+$/,'')),...x])}},
 gap(s,u){const w=s[0].split(' '),c=w.map((x,i)=>i).filter(i=>i>0&&w[i].replace(/[^a-z']/gi,'').length>2&&!/^[A-Z]/.test(w[i])),i=c.length?c[Math.random()*c.length|0]:w.length-1,a=w[i].replace(/[.,!?;]/g,''),o=shuf([...new Set(u.s.flatMap(y=>y[0].split(' ').slice(1)).map(y=>y.replace(/[.,!?;]/g,'')).filter(y=>y.length>2&&!/^[A-Z]/.test(y)&&enN(y)!==enN(a)))]).slice(0,3);return{r:EN.src(u,'s',s),t:'op',h:'Complete a frase',q:w.map((x,j)=>j===i?'___'+x.slice(a.length):x).join(' '),sub:s[1],a,o:shuf([a,...o]),en:1,n:s[0],after:s[0]}},
 hear(s,l,u){if(!Voz.ok())return{t:'op',h:'Qual é a tradução?',q:s[0],a:s[1],o:shuf([s[1],...shuf(l.filter(x=>x!==s)).slice(0,2).map(x=>x[1])])};return{t:'op',h:'Ouça e escolha a tradução',say:s[0],hide:1,a:s[1],o:shuf([s[1],...shuf(l.filter(x=>x!==s)).slice(0,2).map(x=>x[1])]),n:s[0]}},
 dict(s){return Voz.ok()?{t:'mo',h:'Monte o que você ouviu',say:s[0],hide:1,a:s[0],b:shuf(s[0].split(' ').map(y=>y.replace(/[.,!?;]+$/,''))),n:s[1]}:null},
 src:(u,t,x)=>{const i=u?.[t]?.indexOf(x)??-1;return i<0?null:`${t}-${u.id}-${i}`},
 qz:(q,u)=>({r:EN.src(u,'q',q),t:'op',h:'Escolha a melhor resposta',q:q.q,a:q.o[0],o:shuf(q.o),n:q.w}),
 make(u,st){const pool=this.words(),ws=pool.filter(w=>w.u===u),q=[];
  if(st==='aula')return[{t:'ex',u},...u.q.map(q=>this.qz(q,u)),...shuf(u.s).slice(0,3).map(s=>this.gap(s,u))];
  if(st==='pal'){const a=shuf(ws);return[{t:'pa',w:a.slice(0,5)},...a.slice(0,5).map((w,i)=>this.wq(w,ws,i%2?'pt':'en')),{t:'pa',w:a.slice(5)},...a.slice(5).map((w,i)=>this.wq(w,ws,i%2?'ouvir':'pt')),...shuf(ws).slice(0,3).map(w=>this.wq(w,ws,'esc'))]}
  if(st==='fra'){for(const[i,s]of shuf(u.s).entries())q.push(i%2?this.gap(s,u):this.mount(s,u));for(const s of shuf(u.s).slice(0,3))q.push(this.mount(s,u));return q}
  if(st==='ouv')return[{t:'di',u},...shuf(u.d).map(s=>this.hear(s,u.d,u)),...shuf(u.d).slice(0,2).map(s=>this.dict(s)||this.gap(s,u)),...shuf(u.s).slice(0,2).map(s=>this.hear(s,u.s,u)),...(Mic.ok()?this.speak(shuf(u.d).slice(0,2).map(s=>({s}))):[])];
  return shuf([...shuf(ws).slice(0,4).map((w,i)=>this.wq(w,ws,['en','esc','ouvir','pt'][i])),...shuf(u.s).slice(0,3).map(s=>this.mount(s,u)),...shuf(u.s).slice(0,2).map(s=>this.gap(s,u)),...shuf(u.q).slice(0,3).map(q=>this.qz(q,u))])},
 exam(lv){const us=this.units(lv),pool=this.words().filter(w=>w.u.lv===lv);return shuf(us.flatMap((u,i)=>[this.qz(shuf(u.q)[0],u),this.wq(shuf(pool.filter(w=>w.u===u))[0],pool,i%2?'en':'esc'),i%2?this.mount(shuf(u.s)[0],u):this.gap(shuf(u.s)[0],u)]))},
 review(){const pool=this.words(),d=this.due().slice(0,12);return d.map((w,i)=>this.wq(w,pool.filter(x=>x.u.lv===w.u.lv),['en','ouvir','pt','esc'][(num(w.r.b)+i)%4]))},

 /* ---- lição ---- */
 open(R){this.R={i:0,ok:0,bad:0,...R};dlg.classList.add('play');this.draw();if(!dlg.open)dlg.showModal();$('.pl-b')?.focus({preventScroll:true})},
 draw(){const R=this.R,x=R.l[R.i];if(!x)return this.finish();R.pick=null;R.st='';R.mo=[];Voz.stop();Mic.stop();
  let h='',f=btn('Conferir','enchk',{},'pri');const say=x.say?`<div class="fx" style="gap:10px">${sayB(x.say,x.hide)}${x.hide?btn('Mais devagar','ensay',{t:x.say,s:1}):''}</div>`:'';
  if(this.X[x.t]){const y=this.X[x.t](x);h=y.h;f=y.f}
  else if(x.t==='ex'){h=`<h2 class="pl-h">${e(x.u.t)}</h2><p class="mut">${e(x.u.g)}. Toque nos exemplos para ouvir.</p><ul class="pl-p">${x.u.p.map(t=>`<li>${codeS(t)}</li>`).join('')}</ul>`;f=btn('Praticar','ennext',{},'pri')}
  else if(x.t==='di'){h=`<h2 class="pl-h">Conversa</h2><p class="mut">Leia, ouça cada fala e repita em voz alta.</p><div class="chat">${x.u.d.map((d,i)=>`<div class="${i%2?'me':''}"><div class="fx" style="gap:6px"><b lang="en">${e(d[0])}</b>${sayB(d[0])}</div><small>${e(d[1])}</small></div>`).join('')}</div>`;f=btn('Praticar','ennext',{},'pri')}
  else if(x.t==='pa'){R.pa={en:shuf(x.w),pt:shuf(x.w),hit:new Set,sel:null};h=`<h2 class="pl-h">Forme os pares</h2><div id="pa">${this.pairs()}</div>`;f=btn('Continuar','ennext',{},'pri').replace('<button','<button disabled id="pago"')}
  else{h=`<h2 class="pl-h">${x.h}</h2>${say}${x.q?`<p class="pl-q" ${x.en&&x.after?'lang="en"':''}>${e(x.q)}</p>`:''}${x.sub?`<p class="mut">${e(x.sub)}</p>`:''}`;
   if(x.t==='op')h+=`<div class="ops" role="radiogroup" aria-label="Opções">${x.o.map((o,i)=>`<button type="button" class="op" role="radio" aria-checked="false" ${A('enpick',{i})}><kbd>${i+1}</kbd><span>${e(o)}</span></button>`).join('')}</div>`;
   if(x.t==='tx')h+=`<input id="entx" class="big" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Sua resposta em inglês" placeholder="Digite em inglês">`;
   if(x.t==='mo')h+=`<div id="mo">${this.tiles()}</div>`}
  const p=Math.round(R.i/R.l.length*100);
  dlg.innerHTML=`<div class="pl-t">${ib('x','Sair da lição','close',{})}<div class="bar" role="progressbar" aria-label="Progresso da lição" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div><span class="sm num">${R.i+1}/${R.l.length}</span></div><div class="pl-b" tabindex="-1">${h}</div><div class="pl-f" id="plf"><span class="sp"></span>${f}</div>`;
  if(x.t==='tx')$('#entx').focus();if(x.say&&x.hide)setTimeout(()=>{if(this.R===R&&R.l[R.i]===x)Voz.say(x.say)},250)},
 pairs(){const P=this.R.pa,c=(w,s)=>`<button type="button" class="op ${P.hit.has(w.k)?'hit':P.sel?.k===w.k&&P.sel.s===s?'on':''}" ${P.hit.has(w.k)?'disabled':''} ${s==='en'?'lang="en"':''} ${A('enpair',{k:w.k,s})}>${e(w[s])}</button>`;return`<div class="pa"><div>${P.en.map(w=>c(w,'en')).join('')}</div><div>${P.pt.map(w=>c(w,'pt')).join('')}</div></div>`},
 tiles(){const R=this.R,x=R.l[R.i];return`<div class="mo-a" lang="en" aria-label="Sua frase">${R.mo.map((i,n)=>`<button type="button" class="tl" ${A('entile',{n})}>${e(x.b[i])}</button>`).join('')||'<span class="mut sm">Toque nas palavras na ordem certa.</span>'}</div><div class="mo-b" lang="en">${x.b.map((w,i)=>`<button type="button" class="tl ${R.mo.includes(i)?'off':''}" ${R.mo.includes(i)?'disabled':''} ${A('entile',{i})}>${e(w)}</button>`).join('')}</div>`},
 check(){const R=this.R,x=R?.l[R.i];if(!x||R.st)return;let g='',ok;
  if(x.t==='op'){if(R.pick==null)return;g=x.o[R.pick];ok=g===x.a}
  else if(x.t==='tx'){g=$('#entx').value;if(!g.trim())return;ok=[x.a,...(x.alt||[])].some(a=>enN(g)===enN(a))}
  else if(x.t==='mo'){if(!R.mo.length)return;g=R.mo.map(i=>x.b[i]).join(' ');ok=enN(g)===enN(x.a)}else return;
  R.st=ok?'ok':'no';if(!x.re){ok?R.ok++:R.bad++;this.mark(x.k,ok);(R.log||=[]).push([x.lv,ok?1:0])}if(!R.niv&&!x.re)this.err(x.r,ok);if(!ok&&!R.exam)R.l.push({...x,re:1,...(x.o?{o:shuf(x.o)}:{}),...(x.b?{b:shuf(x.b)}:{})});
  if(x.t==='op')$$('.ops .op',dlg).forEach((b,i)=>{b.disabled=true;if(x.o[i]===x.a)b.classList.add('ok');else if(i===R.pick)b.classList.add('no')});else $$('.pl-b input,.pl-b .tl',dlg).forEach(b=>b.disabled=true);
  const near=x.t==='tx'&&!ok,shown=x.after||x.a,say=x.after||(x.en||x.t!=='op'?x.a:x.say);
  const f=$('#plf');f.className='pl-f '+(ok?'ok':'no');f.innerHTML=`<div class="t" role="status"><b>${ok?['Isso!','Certo!','Muito bem!'][R.i%3]:'Quase. A resposta é:'}</b>${ok?'':`<span>${e(shown)}</span>`}${x.n&&x.n!==shown?`<small>${e(x.n)}</small>`:''}</div>${say&&!x.mute?sayB(say):''}${btn('Continuar','ennext',{},'pri')}`;f.querySelector('.pri').focus()},
 next_(){const R=this.R;if(!R)return;R.i++;const p=R.l[R.i];if(!p)return this.finish();this.draw();$('.pl-b').scrollTop=0;if(p.t!=='tx')$('.pl-b').focus({preventScroll:true})},
 finish(){if(this.R.niv)return this.finNiv();const R=this.R,n=R.ok+R.bad,a=n?Math.round(R.ok/n*100):0,pass=n>0&&(!R.min||a>=R.min),x=!pass?0:R.rev?Math.max(5,R.ok):10+(a===100?5:0)+(R.exam?25:0),was=this.xpDay(today()),g=this.goal();
  if(pass){if(pass)this.log(R.kind||(R.rev?'rev':'licao'));if(R.id){const o=this.rec(R.id);Store.put('eng',{id:R.id,best:Math.max(a,num(o?.best)),n:num(o?.n)+1,at:today()},true)}this.addXp(x)}
  const now=this.xpDay(today()),hit=was<g&&now>=g;Voz.stop();
  dlg.innerHTML=`<div class="pl-t">${ib('x','Fechar','close',{})}</div><div class="pl-b fim">${pass?`<div class="conf" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="--x:${(i*37%100)-50}vw;--r:${i*47}deg;--d:${i%6*60}ms"></i>`).join('')}</div>`:''}<span class="med ${pass?'':'off'}">${ic(pass?'trophy':'refresh')}</span><h2 class="pl-h">${pass?(R.exam?'Nível concluído':hit?'Meta do dia batida':R.prac?'Prática concluída':'Lição concluída'):n?'Ainda não foi desta vez':'Nada para contar desta vez'}</h2><p class="mut">${pass?(R.exam?(/int|pro/.test(R.id)?'Todos os módulos desta trilha estão abertos.':'O próximo nível está liberado.'):R.prac?'Prática registrada. Volte amanhã para manter o ritmo.':R.rev?'As palavras que você acertou voltam mais tarde. As que errou voltam antes.':'O próximo passo da trilha está liberado.'):!n?'Você pulou todas as frases. Volte quando puder falar em voz alta.':`Você acertou ${a}%. Para passar, precisa de ${R.min}%. Revise e tente de novo.`}</p><div class="fim-s"><div><b>${a}%</b>de acerto</div><div><b>+${x}</b>pontos</div><div><b>${this.streak()}</b>${this.streak()===1?'dia seguido':'dias seguidos'}</div></div></div><div class="pl-f"><span class="sp"></span>${btn('Voltar à trilha','close')}${pass?(this.next()&&!R.rev&&!R.prac?btn('Próxima lição','engo',{},'pri'):''):btn('Tentar de novo','enredo',{},'pri')}</div>`;R.over=1;dlg.querySelector('.pl-f .pri,.pl-f .btn')?.focus()},
 start(u,st){this.open({l:this.make(u,st),id:`l-${u.id}-${st}`,min:st==='des'?80:0,redo:()=>this.start(u,st)})},

 /* ---- páginas ---- */
 page(){const L=ui.enL&&EN_LV.some(l=>l.id===ui.enL)?ui.enL:(this.next()?.u.lv||'a1'),v=ui.enV||'trilha',lr=this.learned(),du=this.due(),nx=this.next(),td=this.xpDay(today()),g=this.goal(),dn=EN_U.reduce((n,u)=>n+EN_ST.filter(s=>this.done(u.id,s[0])).length,0);
  const top=`<section class="enh"><div class="t"><p>${nx?`${EN_LV.find(l=>l.id===nx.u.lv).n}, módulo ${this.units(nx.u.lv).indexOf(nx.u)+1}`:'Trilha completa'}</p><h2>${nx?e(nx.u.t):'Você terminou todos os módulos'}</h2><p>${nx?`Próxima etapa: ${EN_ST[nx.i][1].toLowerCase()}`:'Continue revisando as palavras para não esquecer.'}</p><div class="fx wrap" style="margin-top:18px">${nx?btn(dn?'Continuar':'Começar agora','engo',{},'inv','play'):''}${du.length?btn(`Revisar ${pl(du.length,'palavra','palavras')}`,'enrev',{},nx?'gho':'inv','refresh'):''}</div></div>
  <div class="ens3"><div class="ring" style="--p:${clamp(td/g*100)}" role="img" aria-label="${td} de ${g} pontos hoje"><b>${td}</b><small>de ${g} hoje</small></div><div class="kv"><span>${ic('flame')}<b>${this.streak()}</b>${this.streak()===1?'dia seguido':'dias seguidos'}</span><span>${ic('spark')}<b>${this.xp()}</b>pontos</span><span>${ic('card')}<b>${lr.length}</b>${lr.length===1?'palavra':'palavras'}</span></div></div></section>`;
  const sg=`<div class="fx between wrap" style="margin:22px 0">${seg('enV',[['trilha','Trilha'],['praticar','Praticar'],['biblioteca','Biblioteca'],['palavras','Palavras'],['progresso','Progresso']],v)}<label class="fx sm mut">Meta diária <select id="enmeta" style="width:auto">${[10,20,30,50].map(n=>`<option value="${n}" ${n===g?'selected':''}>${n} pontos</option>`).join('')}</select></label></div>`;
  if(v==='praticar')return top+sg+this.praticar();if(v==='biblioteca')return top+sg+this.biblio();if(v==='progresso')return top+sg+this.prog();
  if(v==='palavras')return top+sg+(lr.length?`<div class="card">${lr.sort((a,b)=>a.r.b-b.r.b).map(w=>`<div class="row"><div class="t"><b lang="en">${e(w.en)}</b><small>${e(w.pt)}</small></div><span class="lv" role="img" aria-label="Memória ${w.r.b} de 6">${[1,2,3,4,5,6].map(i=>`<i class="${i<=w.r.b?'on':''}"></i>`).join('')}</span>${sayB(w.en)}</div>`).join('')}</div>`:inCard(empty('card','As palavras das lições aparecem aqui, com a força da sua memória em cada uma.',btn('Ir para a trilha','seg',{k:'enV',v:'trilha'},'pri'))));
  const op=this.lvOpen(L),us=this.units(L),td_=!!this.rec('t-'+L);
  return top+sg+(dn||this.rec('t-a1')?'':`<div class="note">${ic('target')}<span class="t"><b>Já sabe um pouco de inglês?</b> Faça o teste de nivelamento, com 24 perguntas, e comece do ponto certo.</span>${btn('Fazer o teste','enniv',{},'pri')}</div>`)+this.plan()+`<div class="lvs" style="margin-top:18px">${EN_LV.map(l=>{const k=this.units(l.id),c=k.reduce((n,u)=>n+EN_ST.filter(s=>this.done(u.id,s[0])).length,0),p=this.rec('t-'+l.id)?100:pct(c,k.length*5);return`<button type="button" class="${l.id===L?'on':''}" aria-pressed="${l.id===L}" ${A('seg',{k:'enL',v:l.id})}><b>${this.lvOpen(l.id)?'':ic('lock')}${l.n}</b><small>${l.cefr}, ${p}% concluído</small></button>`}).join('')}</div>
  <p class="mut" style="margin:0 0 20px">${EN_LV.find(l=>l.id===L).d}</p>
  <div class="mods">${us.map((u,i)=>{const o=this.uOpen(u),d=this.uDone(u);return`<section class="mod ${d?'fim_':o?'':'off'}"><div class="mod-h"><span class="nb">${d?ic('check'):i+1}</span><div class="t"><h3>${e(u.t)}</h3><small>${e(u.g)}</small></div></div><div class="path">${EN_ST.map((s,j)=>{const k=this.done(u.id,s[0]),so=this.sOpen(u,j),now=nx&&nx.u===u&&nx.i===j;return`<button type="button" class="nd ${k?'ok':now?'now':''}" ${so?'':'disabled'} aria-label="${s[1]}, ${k?'concluída':so?'disponível':'bloqueada'}" ${A('enst',{u:u.id,s:s[0]})}><span>${ic(k?'check':so?s[2]:'lock')}</span>${s[1]}</button>`}).join('')}</div></section>`}).join('')}</div>
  <div class="note exam">${ic('trophy')}<span class="t"><b>Prova do nível ${EN_LV.find(l=>l.id===L).n}.</b> ${td_?'Aprovado. Todos os módulos deste nível estão abertos.':us.length*3+' perguntas. Com 80% de acerto '+(['int','pro'].includes(L)?'você conclui esta trilha':'você libera o próximo nível')+', mesmo sem fazer todas as lições.'}</span>${btn(td_?'Refazer':'Fazer a prova','enexam',{l:L},td_?'':'pri')}</div>${dn||this.rec('t-a1')?`<div style="margin-top:-4px">${btn('Refazer o teste de nivelamento','enniv')}</div>`:''}`},
 home(){const n=this.next(),t=this.xpDay(today()),g=this.goal(),d=this.due().length;return card('Inglês de hoje',`<div class="fx between" style="margin-bottom:8px"><b>${n?e(n.u.t):'Trilha completa'}</b><span class="num sm mut">${t} de ${g} pontos</span></div>${bar(t/g*100,'Meta de inglês')}<div class="fx wrap" style="margin-top:14px">${n?btn('Continuar','engo',{},'pri','play'):''}${d?btn(`Revisar ${d}`,'enrev',{},'','refresh'):''}</div>`,go('Trilha','estudos','ingles'))}
};
Object.assign(ACT,{
 ensay(d){Voz.say(d.t,!!d.s)},
 engo(){const n=EN.next();if(n)EN.start(n.u,EN_ST[n.i][0])},
 enst(d){const u=EN_U.find(x=>x.id===d.u),i=EN_ST.findIndex(s=>s[0]===d.s);if(u&&EN.sOpen(u,i))EN.start(u,d.s)},
 enrev(){const l=EN.review();if(!l.length)return toast('Nenhuma palavra para revisar agora.');EN.open({l,rev:1})},
 enexam(d){EN.open({l:EN.exam(d.l),id:'t-'+d.l,min:80,exam:1,redo:()=>ACT.enexam(d)})},
 enredo(){EN.R?.redo?.()},enchk(){EN.check()},ennext(){EN.next_()},
 enpick(d){const R=EN.R;if(!R||R.st)return;R.pick=+d.i;$$('.ops .op',dlg).forEach((b,i)=>{b.classList.toggle('on',i===R.pick);b.setAttribute('aria-checked',i===R.pick)})},
 entile(d){const R=EN.R;if(!R||R.st)return;if(d.n!=null)R.mo.splice(+d.n,1);else R.mo.push(+d.i);$('#mo').innerHTML=EN.tiles()},
 enpair(d){const R=EN.R,P=R?.pa;if(!P||P.lk||P.hit.has(d.k))return;if(d.s==='en')Voz.ok()&&Voz.say(P.en.find(w=>w.k===d.k).en);
  if(!P.sel||P.sel.s===d.s)P.sel={k:d.k,s:d.s};else if(P.sel.k===d.k){P.hit.add(d.k);if(!P.miss?.has(d.k))R.ok++;else R.bad++;EN.mark(d.k,!P.miss?.has(d.k));P.sel=null}else{(P.miss||=new Set).add(d.k).add(P.sel.k);P.sel=null;$('#pa').classList.remove('sh');void $('#pa').offsetWidth;$('#pa').classList.add('sh')}
  $('#pa').innerHTML=EN.pairs();if(P.hit.size===P.en.length){const b=$('#pago');b.disabled=false;b.focus()}}
});
dlg.addEventListener('close',()=>{if(!dlg.open){dlg.classList.remove('play');if(EN.R){EN.R=null;Voz.stop()}}});
dlg.addEventListener('keydown',ev=>{const R=EN.R;if(!R||R.over||ev.ctrlKey||ev.metaKey||ev.altKey)return;const x=R.l[R.i];if(ev.key==='Enter'&&ev.target.dataset?.a==null&&!R.st){ev.preventDefault();EN.check()}else if(ev.key==='Enter'&&ev.target.classList?.contains('op')&&R.pick!=null&&!R.st&&x.t==='op'){ev.preventDefault();EN.check()}else if(x?.t==='op'&&/^[1-4]$/.test(ev.key)&&x.o[ev.key-1]){ev.preventDefault();ACT.enpick({i:ev.key-1})}});
$('#main').addEventListener('change',ev=>{if(ev.target.id==='enmeta'){Store.setCfg('engmeta',+ev.target.value);ev.target.blur();render(true)}});
