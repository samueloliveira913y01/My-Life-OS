'use strict';
/* ===== Utilidades ===== */
const VER='12';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||''}</svg>`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const num=v=>{v=Number(v);return isFinite(v)?v:0};
const clamp=(v,a=0,b=100)=>Math.min(b,Math.max(a,num(v)));
const sumBy=(a,f)=>a.reduce((s,x)=>s+num(f(x)),0);
const brl=v=>num(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const brl0=v=>num(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const pl=(n,s,p)=>`${n} ${n===1?s:p}`;
const pct=(a,b)=>b>0?Math.round(a/b*100):0;
function parseMoney(s){s=String(s??'').replace(/[^\d,.\-]/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return num(s)}
/* Datas sempre locais, no formato AAAA-MM-DD */
const p2=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const D=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const today=()=>iso(new Date());
const addD=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const addM=(s,n)=>{const d=D(s),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
const ymAdd=(ym,n)=>addM(ym+'-01',n).slice(0,7);
const diffD=(a,b)=>Math.round((D(b)-D(a))/864e5);
const wkStart=s=>addD(s,-((D(s).getDay()+6)%7));
const isD=s=>/^\d{4}-\d\d-\d\d$/.test(s||'');
const df=(s,o)=>isD(s)?D(s).toLocaleDateString('pt-BR',o):'';
const fD=s=>isD(s)?df(s,{day:'numeric',month:'short'}).replace(/ de /,' ').replace('.','')+(s.slice(0,4)!==today().slice(0,4)?' '+s.slice(0,4):''):'';
const fL=s=>df(s,{weekday:'long',day:'numeric',month:'long'});
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ymL=ym=>cap(D(ym+'-01').toLocaleDateString('pt-BR',{month:'long',year:'numeric'}).replace(' de ',' '));
const ymS=ym=>D(ym+'-01').toLocaleDateString('pt-BR',{month:'short'}).replace('.','');
const rel=s=>{if(!isD(s))return'';const n=diffD(today(),s);return n===0?'hoje':n===1?'amanhã':n===-1?'ontem':n>1&&n<7?`em ${n} dias`:n<0&&n>-7?`há ${-n} dias`:fD(s)};
const WD=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},del(k){try{localStorage.removeItem(k)}catch{}}};

/* ===== Dados iniciais (u:0 = padrão do app, nunca sobrescreve o que você salvou) ===== */
const COLLS=['tasks','events','cats','goals','tx','cards','budgets','fgoals','invests','recs','courses','skills','feedback','wins','plan','portfolio','clients','projects','proposals','drev','subjects','absences','exams','sessions','habits','hlog','trips','wishes','journal','letters','reviews','settings','gcal','meals','mplan','devos','prayers','eng'];
const PRIVATE=['journal','letters'];
const DEFAULTS={
 cats:[...['Trabalho','DIZER','Estudos','Finanças','Saúde','Pessoal','Viagens','Fé'].map((name,i)=>({id:'c-'+['trabalho','dizer','estudos','financas','saude','pessoal','viagens','fe'][i],name,kind:'geral',o:i})),
  ...['Moradia','Alimentação','Transporte','Estudos','Saúde','Lazer','Assinaturas','Compras','Viagens','DIZER','Dízimo e ofertas','Outros'].map((name,i)=>({id:'g-'+i,name,kind:'gasto',o:i}))],
 habits:['Acordar no horário planejado','Fazer atividade física','Beber 2 litros de água','Leitura diária','Estudar','Fazer devocional','Organizar o dia','Dormir no horário planejado'].map((name,i)=>({id:'h-'+i,name,days:[0,1,2,3,4,5,6],o:i}))
};

/* ===== Armazenamento: grava neste aparelho a cada alteração ===== */
const Store={
 raw:{},ns:LS.get('mlos:ns','local'),failed:false,onchange(){},
 load(){for(const c of COLLS)this.loadC(c);
  /* nomes antigos de dois hábitos do app */
  for(const[id,a,b]of[['h-2','Beber água','Beber 2 litros de água'],['h-3','Ler','Leitura diária']]){const r=this.raw.habits[id];if(r?.u>0&&r.name===a&&!r.del){this.raw.habits[id]={...r,name:b,u:Date.now()};this.persist('habits')}}},
 loadC(c){const o={};for(const r of DEFAULTS[c]||[])o[r.id]={...r,u:0};const s=LS.get(`mlos:${this.ns}:${c}`,{});for(const id in s)if(s[id]&&s[id].id===id)o[id]=s[id];this.raw[c]=o},
 persist(c){const o={};for(const id in this.raw[c])if(this.raw[c][id].u>0)o[id]=this.raw[c][id];const ok=LS.set(`mlos:${this.ns}:${c}`,o);if(!ok&&!this.failed)setTimeout(()=>toast('O navegador não deixou salvar neste aparelho. Exporte um backup em Ajustes.'));this.failed=!ok;return ok},
 switchNs(id){if(this.ns===id)return;const first=this.ns==='local';if(!first)this.raw={};this.ns=id;LS.set('mlos:ns',id);
  if(first){const mine=this.raw;this.raw={};this.load();for(const c of COLLS)for(const k in mine[c])if(num(mine[c][k].u)>num(this.raw[c][k]?.u))this.raw[c][k]=mine[c][k];for(const c of COLLS){this.persist(c);LS.del('mlos:local:'+c)}}else this.load();
  Crypt.refresh()},
 all(c){if(PRIVATE.includes(c)&&Crypt.on()){if(!Crypt.key)return[];return Object.values(this.raw[c]).filter(r=>!r.del).map(r=>r.enc?Crypt.cache[c][r.id]:r).filter(Boolean)}
  return Object.values(this.raw[c]).filter(r=>!r.del)},
 get(c,id){return this.all(c).find(r=>r.id===id)},
 put(c,rec,quiet){const r={...rec,id:rec.id||uid(),u:Math.max(Date.now(),num(this.raw[c][rec.id]?.u)+1)};
  if(PRIVATE.includes(c)&&Crypt.on()&&!r.del){if(!Crypt.key)return null;Crypt.cache[c][r.id]=r;Crypt.enc(r).then(enc=>this.setRaw(c,{id:r.id,u:r.u,enc},quiet)).catch(()=>toast('Não consegui salvar este registro protegido.'));return r}
  this.setRaw(c,r,quiet);return r},
 setRaw(c,r,quiet){if(num(this.raw[c][r.id]?.u)>r.u)return;this.raw[c][r.id]=r;this.persist(c);Sync.push(c,r.id);G.flag(c,r.id);if(!quiet)this.onchange()},
 patch(c,id,p,quiet){const r=this.get(c,id);return r&&this.put(c,{...r,...p},quiet)},
 del(c,id){const old=this.get(c,id);this.put(c,{id,del:1});return old},
 cfg(k,d){const r=this.raw.settings[k];return r&&!r.del?r.v:d},
 setCfg(k,v){this.put('settings',{id:k,v})},
 dump(){const data={};for(const c of COLLS)if(c!=='gcal')data[c]=Object.values(this.raw[c]).filter(r=>!r.del);return{app:'my-life-os',versao:1,exportadoEm:new Date().toISOString(),data}},
 count(){return COLLS.reduce((n,c)=>n+Object.values(this.raw[c]).filter(r=>!r.del&&r.u>0&&c!=='settings'&&c!=='gcal').length,0)},
 check(o){if(!o||o.app!=='my-life-os'||typeof o.data!=='object'||!o.data)throw Error('Este arquivo não é um backup do MY LIFE OS.');const out={};let n=0;for(const c of COLLS){out[c]=[];const l=o.data[c];if(l===undefined)continue;if(!Array.isArray(l))throw Error('O backup está incompleto ou foi alterado.');for(const r of l)if(r&&typeof r==='object'&&/^[\w-]{1,60}$/.test(r.id)){out[c].push(r);if(num(r.u)>0)n++}}return{data:out,n}},
 import(data,replace){
  for(const c of COLLS){if(c==='gcal')continue;const now=Date.now(),seen=new Set();
   for(const r of data[c]){seen.add(r.id);const cur=this.raw[c][r.id];if(!replace&&cur&&num(cur.u)>=num(r.u))continue;if(!num(r.u)&&!cur?.u)continue;const x={...r,u:replace?Math.max(now,num(cur?.u)+1):num(r.u)};delete x.del;this.raw[c][r.id]=x;Sync.push(c,r.id)}
   if(replace)for(const id in this.raw[c])if(!seen.has(id)&&!this.raw[c][id].del){this.raw[c][id]={id,del:1,u:Math.max(now,num(this.raw[c][id].u)+1)};Sync.push(c,id)}
   this.persist(c)}
  Crypt.key=null;Crypt.refresh();this.onchange()},
 wipe(){for(const c of COLLS){if(c==='gcal')continue;for(const id in this.raw[c]){const r=this.raw[c][id];if(r.u>0){const d=(DEFAULTS[c]||[]).find(x=>x.id===id);this.raw[c][id]=d?{...d,u:Math.max(Date.now(),r.u+1)}:{id,del:1,u:Math.max(Date.now(),r.u+1)};Sync.push(c,id)}}this.persist(c)}Crypt.key=null;this.onchange()}
};

/* ===== Senha do diário: AES-GCM com chave derivada por PBKDF2 ===== */
const b64=b=>{let s='';for(const x of new Uint8Array(b))s+=String.fromCharCode(x);return btoa(s)},ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const Crypt={
 key:null,cache:{journal:{},letters:{}},
 on:()=>!!Store.cfg('lock'),ok:()=>!!(self.crypto&&crypto.subtle),
 async derive(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:310000},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])},
 async encK(k,o){const iv=crypto.getRandomValues(new Uint8Array(12));return{iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(o))))}},
 enc(o){return this.encK(this.key,o)},
 async dec(x,k=this.key){return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(x.iv)},k,ub(x.ct))))},
 async enable(pw){const salt=crypto.getRandomValues(new Uint8Array(16)),k=await this.derive(pw,salt),check=await this.encK(k,'ok');const recs=PRIVATE.map(c=>[c,Store.all(c)]);this.key=k;Store.put('settings',{id:'lock',v:{salt:b64(salt),check}},true);for(const[c,l]of recs)for(const r of l)Store.put(c,r,true);LS.del('mlos:draft:journal:new');LS.del('mlos:draft:letters:new')},
 async unlock(pw){const l=Store.cfg('lock'),k=await this.derive(pw,ub(l.salt));try{await this.dec(l.check,k)}catch{return false}this.key=k;await this.refresh();return true},
 lock(){this.key=null;this.cache={journal:{},letters:{}}},
 disable(){const recs=PRIVATE.map(c=>[c,Store.all(c)]);Store.put('settings',{id:'lock',del:1},true);this.lock();for(const[c,l]of recs)for(const r of l)Store.put(c,r,true)},
 async refresh(){if(!this.key||!this.on())return;for(const c of PRIVATE)for(const r of Object.values(Store.raw[c]))if(r.enc&&this.cache[c][r.id]?.u!==r.u)try{this.cache[c][r.id]={...await this.dec(r.enc),u:r.u}}catch{}Store.onchange()}
};

/* ===== Sincronização opcional: só existe quando o app é aberto pelo link do Claude ===== */
const Sync={
 state:'local',ready:false,col:null,pend:new Map(),busy:0,
 set(s){if(this.state!==s){this.state=s;drawSync()}},
 async init(){
  if(!self.claude?.use)return;this.set('wait');
  try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);const id=db&&user&&await user.id();if(!id)return this.set('local');
   Store.switchNs(id);Store.onchange();this.col=db.collection('data/users/'+id);
   const t=setTimeout(()=>this.ready||this.set('off'),12000);
   this.col.onSnapshot(s=>{this.merge(s.docChanges());if(!s.metadata.fromCache&&!this.ready){clearTimeout(t);this.ready=true;this.reconcile(s.docs)}},()=>{clearTimeout(t);this.ready=false;this.set('off')});
  }catch{this.set('local')}},
 merge(ch){const hit=new Set();for(const x of ch){if(x.type==='removed')continue;const b=x.doc.data(),r=b?.r;if(!r||!COLLS.includes(b.c)||!/^[\w-]{1,60}$/.test(r.id))continue;if(num(r.u)>num(Store.raw[b.c][r.id]?.u)){Store.raw[b.c][r.id]=JSON.parse(JSON.stringify(r));hit.add(b.c)}}
  if(!hit.size)return;for(const c of hit)Store.persist(c);if(hit.has('journal')||hit.has('letters')||hit.has('settings'))Crypt.refresh();Store.onchange()},
 reconcile(docs){const rem={};for(const d of docs)rem[d.id]=num(d.data()?.r?.u);for(const c of COLLS)for(const r of Object.values(Store.raw[c]))if(r.u>0&&r.u>(rem[c+'~'+r.id]??-1))this.pend.set(c+'~'+r.id,[c,r.id]);this.run()},
 push(c,id){if(Drive.on)return Drive.touch();if(!this.ready)return;this.pend.set(c+'~'+id,[c,id]);this.run()},
 fly:new Set(),
 run(){if(!this.ready)return;for(const[k,[c,id]]of this.pend){if(this.busy>=3)break;if(this.fly.has(k))continue;this.pend.delete(k);this.fly.add(k);this.busy++;this.send(k,c,id)}
  this.set(this.busy||this.pend.size?'busy':'ok')},
 async send(k,c,id){let wait=0;try{await this.col.doc(k).set({c,r:JSON.parse(JSON.stringify(Store.raw[c][id]))})}
  catch(x){const code=x?.code;if(['invalid_argument','revoked','not_granted','capability_disabled','quota_exceeded'].includes(code)){this.ready=false;this.set('off');if(code==='quota_exceeded')toast('A sincronização está cheia. Seus dados continuam salvos neste aparelho.')}else{if(!this.pend.has(k))this.pend.set(k,[c,id]);wait=4000}}
  setTimeout(()=>{this.fly.delete(k);this.busy--;this.run()},wait)}
};
