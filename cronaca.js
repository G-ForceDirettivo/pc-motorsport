// Telecronaca scritta: una voce racconta, un'ex pilota spiega. Non cambia nulla della gara, la guarda soltanto.
const CRO=(()=>{ const VO={t:'Marco Bellandi',c:'Ilaria Fontana'},K={S:'morbide',M:'medie',H:'dure',I:'intermedie',W:'da bagnato estremo'},R=()=>Math.random();
 const T={via:['Si spengono i semafori, si parte a {L}!','Via! {n} macchine lanciate verso la prima curva di {L}.','Partiti! {A} scatta bene davanti a tutti.'],
  via2:['{A} tiene la testa dopo il primo giro, {B} è subito dietro.','Primo giro in archivio: {A}, {B} e {C} davanti.','{A} esce indenne dalla mischia e guida il gruppo.'],
  su:['Che partenza di {A}: ha già guadagnato {n} posizioni!','Guardate {A}, è risalito di {n} posti in pochi chilometri.','{A} ha trovato il varco giusto al via, più {n} posizioni.'],
  giu:['Partenza da dimenticare per {A}, ha perso {n} posizioni.','{A} è rimasto imbottigliato: meno {n} posti.'],
  testa:['Cambio al vertice! {A} passa {B} e comanda la gara.','{A} è in testa! {B} non ha potuto fare nulla.','Nuovo leader: {A}. {B} deve inseguire.'],
  sor:['{A} infila {B} ed è {p}°.','Sorpasso! {A} si prende la {p}ª posizione ai danni di {B}.','{A} rompe gli indugi e supera {B}: è {p}°.','Dentro {A}, all’esterno {B} deve alzare il piede. {p}ª posizione.','{A} sfrutta la scia e lascia {B} alle spalle.','{B} chiude la porta, ma {A} era già passato: {p}°.'],
  box:['{A} rientra ai box, monta gomme {k}.','Sosta per {A}: {s} secondi, riparte con gomme {k}.','{A} ai box dal {p}° posto. Gomme {k} per lui.'],
  lunga:['Problema ai box per {A}: {s} secondi fermo!','Il dado non viene via! {A} perde un’eternità, {s} secondi.'],
  rit:['{A} si ferma. La sua gara finisce qui.','Ritiro per {A}, scende dalla macchina scuotendo la testa.','Niente da fare per {A}: è fuori.'],
  botto:['Contatto! {A} finisce contro le barriere.','{A} è a muro! Il pilota si muove, esce da solo.'],
  sc:['Safety car in pista: tutto il vantaggio di {A} svanisce.','Entra la safety car. I muretti stanno già facendo i conti.'],
  scv:['La safety car rientra, si torna a correre.','Luci spente sulla safety car: preparatevi alla ripartenza.'],
  pio:['Comincia a piovere su {L}.','Le prime gocce sulla visiera: cambia tutto.'],sec:['La pista si asciuga, la traiettoria è già grigia.','Smette di piovere, si torna a guardare le slick.'],
  lot:['{A} e {B} divisi da {s} decimi per la {p}ª posizione.','{B} si affaccia negli specchietti di {A}: {s} decimi.','Bel duello tra {A} e {B}, si giocano il {p}° posto.'],
  fuga:['{A} allunga: {s} secondi su {B}.','Ritmo impressionante di {A}, il vantaggio sale a {s} secondi.'],
  ripr:['{B} sta rimontando su {A}: ora sono {s} secondi.','Il distacco tra {A} e {B} scende a {s} secondi.'],
  mezzo:['Siamo a metà gara. Davanti c’è {A}, poi {B} e {C}.','Metà distanza: {A} controlla, {B} non molla.'],
  ult:['Ultimo giro! {A} ha {s} secondi da gestire.','Inizia l’ultimo giro per {A}.'],
  vin:['{A} vince il {G}! {B} secondo, {C} terzo.','Bandiera a scacchi: è la vittoria di {A}! Sul podio anche {B} e {C}.','Trionfa {A} a {L}! {B} e {C} completano il podio.'],
  mia:['Ed ecco i nostri: {A} è {p}°.','Un’occhiata a {A}, {p}° con gomme {k} di {g} giri.','{A} gira in {p}ª posizione, a {s} secondi da chi lo precede.'],
  // il commento tecnico
  cSor:['Ha staccato dieci metri dopo. Serve coraggio, e gomme buone.','Lo ha preparato da due curve prima: uscita perfetta, poi la scia.','Quando le gomme dell’altro sono finite, il sorpasso viene quasi da solo.','Bella mossa, pulita. Così si fa.'],
  cBox:['Con gomme fresche i primi due giri valgono oro.','È una scelta coraggiosa: ora deve far durare queste gomme.','Se trova pista libera, questa sosta la guadagna.'],
  cLot:['Attenzione: seguire così da vicino scalda le gomme anteriori.','Io aspetterei il rettilineo. Qui all’interno non c’è spazio.','Chi sta davanti deve solo non sbagliare la frenata.'],
  cSc:['Chi non si è ancora fermato adesso sorride.','Le gomme si raffreddano: la ripartenza sarà delicata.'],
  cPio:['Con la pioggia conta la sensibilità del piede, non i cavalli.','Il difficile è scegliere il giro giusto per cambiare gomme.'],
  cBot:['In quel punto, se metti due ruote sull’erba, non la riprendi più.','Dispiace. Ma a quelle velocità basta un attimo.'],
  cFuga:['Quando sei davanti e hai aria pulita, le gomme durano di più.','Non sta spingendo al limite: si vede da come usa i cordoli.'],
  cUlt:['Adesso respira, e guarda solo il punto di frenata.','Le ultime curve sembrano sempre più lunghe.'],
  cVia:['Nelle prime curve vince chi rischia il giusto.','A gomme fredde nessuno si fida davvero.']};
 const sce=(r,k)=>{ const C=r.cro,U=C.u[k]=C.u[k]||[]; let l=T[k].map((_,i)=>i).filter(i=>!U.includes(i)); if(!l.length){ U.length=0; l=T[k].map((_,i)=>i); } const i=l[Math.floor(R()*l.length)]; U.push(i); return T[k][i]; };
 const N=x=>x.gt?S.gt[-1-x.t].nome:x.eq?S.teams[x.t].nome+' '+x.sig:cogno(S.drv[x.d]),V=n=>n.toFixed(1).replace('.',',');
 // da chiamare dopo ogni passo di gara: ritorna le frasi nuove
 function passo(r){ if(r.sprint&&!r.L) return []; const C=r.cro=r.cro||{pos:null,u:{},so:{},out:{},sc:0,w:r.meteo?r.meteo[0]:0,ul:-9,g:0,c:null,dg:0},o=classGara(r).filter(x=>!x.out),L=r.c.luogo,out=[]; let Q=null; const di=(k,d={},ck,p=.5,big=0)=>{ const f=t=>t.replace(/\{(\w)\}/g,(_,q)=>d[q]??'').replace(/\bla (8|11)ª/g,'l’$1ª').replace(/\bil (8|11)°/g,'l’$1°').replace(/\bdal (8|11)°/g,'dall’$1°'); out.push({v:'t',t:f(sce(r,k)),big,w:big?2:1,q:Q}); if(ck&&R()<p) out.push({v:'c',t:sce(r,ck),w:1,q:Q}); },gi=gv(r,r.lap),ng=gi!==C.g; if(!o.length) return out; const p=C.pos,pos=Object.fromEntries(o.map((x,i)=>[x.d,i+1])),[a,b,c]=o,n3={A:a&&N(a),B:b&&N(b),C:c&&N(c),L,G:'Trofeo '+r.c.gp};
  if(!p){ di('via',{...n3,n:r.cars.length},'cVia',.6,1); r.cars.forEach(x=>C.so[x.d]=0); }
  else { if(!C.p1&&(gi>1||r.lap>=2)){ C.p1=1; Q={e:1}; di('via2',n3); const gu=r.cars.filter(x=>!x.out&&!x.gt).map(x=>({x,d:x.g-pos[x.d]})).sort((q,z)=>z.d-q.d); if(gu[0]&&gu[0].d>=3) di('su',{A:N(gu[0].x),n:gu[0].d}); const z=gu[gu.length-1]; if(z&&z.d<=-4) di('giu',{A:N(z.x),n:-z.d}); Q=null; }
   for(const x of r.cars) if(x.out&&!C.out[x.d]){ C.out[x.d]=1; if(x.gt&&R()<.6) continue; di(x.mot==='incidente'?'botto':'rit',{A:N(x)},x.mot==='incidente'?'cBot':null,.7,x.t===0||p[x.d]<=5); }
   if(r.sc&&!C.sc) di('sc',n3,'cSc',.7,1); if(!r.sc&&C.sc) di('scv',n3); C.sc=r.sc?1:0; if(r.w>=.08&&C.w<.08) di('pio',{L},'cPio',.8,1); if(r.w<=.25&&C.w>.25) di('sec',{L}); C.w=r.w;
   const so=[]; for(const x of o){ const n=x.soste.length; if(n>(C.so[x.d]||0)){ C.so[x.d]=n; const s=x.soste[n-1]; if(!x.gt&&(x.t===0||(p[x.d]||99)<=6||R()<.18)) so.push([x,s]); } } so.slice(0,2).forEach(([x,s])=>{ Q={s:x.d}; di(s.err&&!r.wec?'lunga':'box',{A:N(x),k:K[s.k],s:V(s.s),p:p[x.d]||pos[x.d]},'cBox',.35); Q=null; }); const fer=new Set(o.filter(x=>x.pit||x.soste.length&&r.lap-x.soste[x.soste.length-1].l<2).map(x=>x.d));
   if(C.p1&&!r.sc){ const id=Object.fromEntries(Object.entries(p).map(([d,q])=>[q,d])); let fa=0; for(const x of o){ const q=pos[x.d],v=p[x.d]; if(!v||q>=v||fer.has(x.d)||x.gt) continue; const y=o.find(z=>pos[z.d]===q+1); if(!y||fer.has(y.d)||(p[y.d]||99)>=v||y.gt) continue; Q={p:[x.d,y.d]}; if(q===1){ di('testa',{A:N(x),B:N(y)},'cSor',.8,1); fa++; } else if(fa<2&&(x.t===0||y.t===0||q<=8&&R()<.7||R()<.14)){ di('sor',{A:N(x),B:N(y),p:q},'cSor',.35,x.t===0); fa++; } } Q=null; }
   if(ng&&gi>1&&!r.fine){ const me=Math.round(r.tot/2); if(gi===me) di('mezzo',n3); if(gi===r.tot) di('ult',{A:n3.A,s:b?V(b.gap):''},'cUlt',.7,1); else if(!out.length&&b){ Q={e:1}; const g=b.gap,dg=g-(C.dg||g),u=R(); const lo=o.slice(1,12).map((x,i)=>({x,y:o[i],g:x.tot-o[i].tot,p:i+1})).filter(z=>z.g<.9&&!z.x.gt&&!z.y.gt); if(lo.length&&u<.5){ const z=lo.find(q=>q.x.t*q.y.t===0)||lo[0]; di('lot',{A:N(z.y),B:N(z.x),s:Math.max(1,Math.round(z.g*10)),p:z.p},'cLot',.45); } else if(u<.72&&Math.abs(dg)>.5&&g>1.5) di(dg>0?'fuga':'ripr',{A:n3.A,B:n3.B,s:V(g)},dg>0?'cFuga':null,.4); else { const m=o.filter(x=>x.t===0); if(m.length){ const x=m[Math.floor(R()*m.length)],i=pos[x.d]-1; if(i>0) di('mia',{A:N(x),p:i+1,k:K[x.k],g:Math.max(1,Math.round(x.age/r.m)),s:V(x.tot-o[i-1].tot)}); } } } Q=null; C.dg=b?b.gap:0; }
   if(r.fine&&!C.fin){ C.fin=1; out.length=0; Q={f:1}; di('vin',n3,null,0,1); const m=o.filter(x=>x.t===0)[0]; if(m) out.push({v:'t',t:N(m)+' chiude '+pos[m.d]+'°'+(m.g-pos[m.d]>2?', partiva '+m.g+'°: grande rimonta.':m.g-pos[m.d]<-3?'. Una domenica difficile.':'.'),w:1,q:Q}); } }
  C.pos=pos; C.g=gi; return out.slice(0,5).map(x=>({...x,l:gi,q:x.q&&{...x.q,l:r.lap}})); }
 return {passo,VO}; })();
if (typeof module!=='undefined') Object.assign(globalThis,{CRO});
