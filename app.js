// Installazione e aggiornamenti dell'app. Il gioco sta negli altri file.
(()=>{
const $=s=>document.querySelector(s),st=document.createElement('style');
st.textContent='#appb{position:fixed;z-index:9000;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));max-width:min(560px,calc(100vw - 24px));width:max-content;display:flex;gap:12px;align-items:center;background:#15161a;color:#fff;border:1px solid #fff3;border-radius:12px;padding:10px 12px;font:500 15px/1.35 Saira,sans-serif;box-shadow:0 8px 30px #0008}#appb button{min-height:44px;padding:0 16px;border-radius:9px;border:0;font:600 15px Saira,sans-serif;background:#ffd400;color:#15161a;cursor:pointer;white-space:nowrap}#appb button.no{background:transparent;color:#fff;padding:0 8px}#appb p{margin:0}@media(max-width:480px){#appb{width:calc(100vw - 24px);flex-wrap:wrap}#appb p{flex:1 1 100%}}';
document.head.append(st);
const inApp=matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone;
const gara=()=>!!$('#gara'),menu=()=>!!$('.mn');
let toccato=false,evt=null,attesa=null,chiesto=false,rimandato=false,chiusa=false,tipo='';
addEventListener('pointerdown',e=>{ if(!e.target.closest('#appb')) toccato=true; },true); for(const k of ['keydown','click']) addEventListener(k,e=>{ if(!(e.target.closest&&e.target.closest('#appb'))) toccato=true; },true);
function via(){ const b=$('#appb'); b&&b.remove(); tipo=''; }
function barra(k,testo,bot,f,no){ if(tipo===k) return; via(); tipo=k; const d=document.createElement('div'); d.id='appb'; d.setAttribute('role','status'); const p=document.createElement('p'); p.textContent=testo; d.append(p);
 if(bot){ const b=document.createElement('button'); b.type='button'; b.textContent=bot; b.onclick=f; d.append(b); } const n=document.createElement('button'); n.type='button'; n.className='no'; n.textContent=bot?'Dopo':'Ho capito'; n.onclick=()=>{ via(); no(); }; d.append(n); document.body.append(d); }
function applica(){ if(!attesa) return; chiesto=true; via(); attesa.postMessage('entra'); }
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
// Un aggiornamento non interrompe mai una gara: appena aperto entra da solo, altrimenti lo propone.
function guarda(){
 if(gara()){ if(tipo) via(); return; }
 if(attesa){ if(!toccato&&menu()) return applica(); if(!rimandato) barra('agg','È pronta una nuova versione. La carriera resta salvata.','Aggiorna',applica,()=>{ rimandato=true; }); return; }
 if(!menu()||$('#velo')){ if(tipo==='inst') via(); return; }
 if(inApp||chiusa) return;
 if(evt) barra('inst','Installa il gioco: avrà la sua icona e si aprirà a schermo intero.','Installa',()=>{ const e=evt; evt=null; via(); e.prompt(); },dopo);
 else if(ios) barra('inst','Per installare il gioco tocca Condividi e poi “Aggiungi alla schermata Home”. Fallo prima di iniziare una carriera.','',null,dopo); }
function dopo(){ chiusa=true; try{ localStorage.setItem('cs-app-no',Date.now()); }catch(e){} }
try{ chiusa=Date.now()-(+localStorage.getItem('cs-app-no')||0)<7*864e5; }catch(e){}
addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); evt=e; }); addEventListener('appinstalled',()=>{ evt=null; chiusa=true; via(); });
setInterval(guarda,1000);
if('serviceWorker' in navigator){ navigator.serviceWorker.addEventListener('controllerchange',()=>{ if(chiesto) location.reload(); });
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{
  const segui=w=>{ if(!w) return; const f=()=>{ if(w.state==='installed'&&navigator.serviceWorker.controller){ attesa=w; rimandato=false; } }; f(); w.addEventListener('statechange',f); };
  // tasto «Cerca aggiornamenti» nelle Opzioni: dice sempre com'è andata
  window.AGG={ applica, async cerca(di){ const at=ms=>new Promise(k=>setTimeout(k,ms)),pronta=()=>di(gara()?'gara':'pronta');
   if(attesa) return pronta(); if(!navigator.onLine) return di('rete'); di('cerco'); let v='';
   try{ const q=await fetch('sw.js?t='+Date.now(),{cache:'no-store'}); if(!q.ok) throw 0; v=((await q.text()).match(/const V='(\w+)'/)||[])[1]||''; if(!v) throw 0; await r.update(); }catch(e){ return di(attesa?'pronta':'rete'); }
   await at(400); const w=r.installing; if(!w&&!attesa) return di(await caches.has('pcm26-'+v)?'ultima':'arriva');
   if(!attesa) di('scarico'); for(let i=0;i<600&&!attesa;i++){ if(w&&w.state==='redundant') return di('arriva'); await at(200); }
   return attesa?pronta():di('rete'); } };
  segui(r.waiting); segui(r.installing); r.addEventListener('updatefound',()=>segui(r.installing));
  const cerca=()=>{ if(navigator.onLine) r.update().catch(()=>{}); }; setInterval(cerca,5*6e4); addEventListener('online',cerca); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) cerca(); }); }).catch(()=>{}); }
})();
