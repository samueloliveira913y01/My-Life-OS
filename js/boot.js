'use strict';
/* ===== Início ===== */
function start(){Store.ns=LS.get('mlos:ns','local');Store.load();onHash();if(self.claude){Sync.init();G.init()}else GX.start().then(()=>{G.init();render()});Notif.tick();setInterval(()=>Notif.tick(),30e3);Desk.init();setInterval(idle,15e3);if(!self.claude)setInterval(()=>{if(Date.now()-seen>9e4)GX.renew()},3e4);document.addEventListener('visibilitychange',()=>document.hidden||idle())}
theme();
GX.boot().then(away=>{if(away)return;
if(Vault.locked())gateLogin(start);
else if(!self.claude&&Vault.can()&&!LS.get('mlos:asked',0)){Store.load();gateNew(start)}
else start();
});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(!route)return;drawNav();render()});setInterval(()=>{if(route&&!document.hidden&&G.on()&&!G.run_){G.have.clear();G.need(ui.day.slice(0,7))}},3e5);if(!self.claude)setInterval(()=>{if(route&&!document.hidden)G.pull()},45e3);
if(!self.claude&&'serviceWorker'in navigator&&/^http/.test(location.protocol)){navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.storage?.persist?.().catch(()=>{})}
