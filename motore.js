// Motore del gioco: stato della partita (S) e simulazione di gara. Nessun accesso alla pagina.
let S = null;
// valori della categoria in corso: li imposta() quando cambia serie o si carica una partita
let CAL=CIRC,CAP=215,GEST=4.3,FE=1; const C=()=>CAT[S.cat], NR=()=>CAL.length, NT=()=>S.teams.length;
const trovaP=l=>CIRC.find(c=>c.luogo===l)||Object.keys(PISTE).map(k=>mkP(PISTE[k])).find(c=>c.luogo===l);
// dal 2027 le Sprint salgono a dieci
const SPR27=['Manama','Melbourne','Nagoya','Montréal','Monte Carlo','Northampton','Brianza','San Paolo','Doha','Abu Dhabi'];
function calendario(k){ const c=CAT[k]; const A=typeof ANN!=='undefined'&&S?ANN:null; if(!c.cal) return S&&S.anno>2026?CIRC.map(p=>{ const l=A?A.ora(p.luogo):p.luogo,q=l===p.luogo?p:trovaP(l); return {...q,sprint:(A?A.sprint(p.luogo):SPR27.includes(p.luogo))?1:0}; }):CIRC; return c.cal.map(l0=>{ const l=A?(c.wec?A.oraW(l0):A.ora(l0)):l0,p={...trovaP(l)}; if(c.wec){ const o=ORE[l]||[6,12,5,1]; Object.assign(p,{giri:60,ore:o[0],via:o[1],soste:o[2],pm:o[3],sprint:0}); if(p.base>110) p.base=110; if(l==='Alençon') p.extra=95; } else { p.giri=Math.round(p.giri*c.gk); p.base=Math.round(p.base*c.lap*10)/10; p.sprint=1; } return p; }); }
function imposta(){ const c=C(); CAL=calendario(S.cat); CAP=Math.round(c.cap*(S.cat==='f1'&&S.nor?1+S.nor.tetto*.1:1)); FE=c.eur*24/CAL.length; GEST=r2((S.cat==='f1'?3.68:4.3)*FE); AREE.splice(0,4,...c.aree); PUNTI.splice(0,99,...c.punti); PUNTI_SP.splice(0,99,...c.sp); if(typeof GOV!=='undefined') GOV.nomi(); }
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), r1=v=>Math.round(v*10)/10, r2=v=>Math.round(v*100)/100, rs=v=>Math.max(.1,r1(v));
// nelle categorie minori gli stipendi sono piccoli: si tratta di diecimila euro alla volta, non di centomila
const rz=v=>S.cat==='f1'?rs(v):Math.max(.01,r2(v)),passoZ=v=>S.cat==='f1'?Math.max(.1,r1(v*.05)):Math.max(.01,r2(v*.05)),fmM=v=>Math.abs(v)<1&&S.cat!=='f1'?v.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2}):fmt(v);
function rng(o){ return ()=>{ let t=(o.rs=(o.rs+0x6D2B79F5)|0); t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; }
const R=()=>rng(S)();
const gau=(f)=>{ let s=0; for(let i=0;i<6;i++) s+=f(); return (s-3)*1.41; };
const pick=(a,f=R)=>a[Math.floor(f()*a.length)];
const T0=()=>S.teams[0];
const staff=k=>S.staff[k];
// abilità reale: conta l'intesa, pesa la stanchezza
function eff(p){ return cl(p.ab*(.72+.28*p.int/100)*(1-.28*Math.max(0,p.sta-35)/65)*(p.ass?.86:1)+(p.car==='geniale'?4:0),20,99); }
const liv=k=>S.sede[k].l;
const intesaMedia=()=>Math.round(RK.reduce((a,k)=>a+staff(k).int,0)/RK.length);

function look(f){ return [Math.floor(f()*5),Math.floor(f()*6),Math.floor(f()*3)]; }
function mkStaff(role,lvl){
  const g=R()<.5?'f':'m', ab=Math.round(cl(lvl+gau(R)*7,48,95));
  return {id:++S.uid,ruolo:role,nome:pick(NOMI[g]),cogn:pick(COGN),g,eta:28+Math.floor(R()*30),ab,int:38+Math.floor(R()*12),sta:Math.floor(R()*20),
    sal:rs((.3+Math.pow(Math.max(0,ab-50)/40,2)*4*(role==='dt'?1.4:1))*C().eur),car:pick(Object.keys(CAR)),con:2,look:look(R)};
}
function mkMercato(){ const b={f3:56,f2:61,f1:66,wec:67}[S.cat];
  const chi=T0().nome+S.cat,tieni=S.mkc===chi?(S.merc||[]).filter(p=>R()<.72||(S.trt||[]).some(t=>t.pid===p.id)):[]; S.mkc=chi; S.merc=tieni.sort((x,y)=>y.ab-x.ab).slice(0,13); RK.forEach(k=>{ const n=S.merc.filter(p=>p.ruolo===k).length; if(!n) S.merc.push(mkStaff(k,b+T0().pun*.02+R()*10)); if(n<2&&R()<(n?.3:.55)) S.merc.push(mkStaff(k,b+6+R()*12)); }); mkSponsor();
}
function nuova(nome,diff,cat='f3',pas='pilota',av=avBase()){
  S={v:3,cat,mondi:{},lib:{},spons:{},spm:[],spno:[],tr:null,campioni:{},diario:[],prop:[],eff:{rel:0,map:0,str:0,pio:0,sc:0},ult:null,persi:{},pre:[],offP:[],vend:{},tc:null,shop:null,delM:1,news:[],rs:(Date.now()^0x5bd1e995)|0,uid:100,anno:2027,stag:1,round:0,soldi:[34,26,18][diff],diff,fid:60,giorni:3,cap:0,
    staff:{},drv:{},teams:[],sede:{},cantiere:null,io:{nome,pas,ab:GRB.applica({...PASSATO[pas][2]},av),av:JSON.parse(JSON.stringify(av)),punti:0,rep:Math.max(2,CAT[cat].start+[cat==='f3'?6:10,0,cat==='f3'?-3:-9][diff]+GRB.rep(av)),guad:0,car:[],contr:null,disp:0},off:[],futuro:null,scelta:'inizio',prog:[],pezzi:[],epis:null,vistiEp:[],wk:null,box:0,sim:0,albo:[],storia:[],liberi:[],obb:8,prevPos:10,min:5};
  S.cat='f1'; if(typeof ANN!=='undefined') ANN.inizio(); imposta(); S.teams.push({nome:MERID[0],naz:MERID[1],col:MERID[2],acc:LIVREA[MERID[0]],auto:MERID[3].slice(),st:MERID[4],box:MERID[5],ip:MERID[6],drv:[],pun:0,vitt:0,pod:0});
  RIVALI.forEach(t=>S.teams.push({nome:t[0],naz:t[1],col:t[2],acc:LIVREA[t[0]],auto:t[3].map(v=>Math.round(77+(v-77)*.82)),st:t[4],box:t[5],ip:t[6],drv:[],pun:0,vitt:0,pod:0}));
  const mk=(p,i)=>{ const id='p'+i; S.drv[id]={id,nome:p[0],naz:p[1],eta:p[2],ritmo:p[3],duello:p[4],gomme:p[5],bagn:p[6],sal:p[7],con:1+(i%2),mor:65,pun:0,vitt:0,
     sig:p[0].split(' ').pop().normalize('NFD').replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase(),look:look(R)}; return id; };
  PILOTI.forEach((p,i)=>S.teams[Math.floor(i/2)].drv.push(mk(p,i)));
  LIBERI.forEach((p,i)=>S.liberi.push(mk(p,i+22)));
  TECNICI.forEach((t,i)=>S.staff[t[0]]={id:i+1,ruolo:t[0],nome:t[1],cogn:t[2],g:t[3],eta:t[4],ab:t[5],int:t[6],sal:t[7],car:t[8],sta:15+i*3,con:1+(i%2)+1,look:[i%5,(i*2+1)%6,i%3]});
  SEDE.forEach((e,i)=>S.sede[e.k]={l:i<4?1:0});
  T0().staff=S.staff; T0().sede=S.sede; S.teams.forEach(livreaSp);
  creaMondi(); for(const k of ['f3','f2']) GOV.annoSpec(k); S.v26=1; if(cat!=='f1') cambiaSerie(cat); imposta(); mkMercato(); nuovoTurno(); S.off=genOfferte([4,3,2][diff],true,[],[cat]);
}
const fmt=v=>(Math.round(v*10)/10).toLocaleString('it-IT',{minimumFractionDigits:Math.abs(v%1)>.04?1:0,maximumFractionDigits:1});
const circ=()=>CAL[S.round];

// --- carriera: offerte, trattative, contratti, passaggi di squadra ---
const mediaT=t=>t.auto[0]*.42+t.auto[1]*.3+t.auto[2]*.28;
const mondo=k=>k===S.cat?S.teams:S.mondi[k];
const attesoT=(k,t)=>{ const v=GOV.spec(k)?GOV.forza:mediaT; return mondo(k).slice().sort((a,b)=>v(b)-v(a)).indexOf(t)+1; };
const atteso=i=>attesoT(S.cat,S.teams[i]);
const obbPer=p=>Math.max(1,Math.round(p*.85));
const quota=(k,t)=>1-(attesoT(k,t)-1)/(mondo(k).length-1);       // 1 = la più forte della serie, 0 = l'ultima
const serveT=(k,t)=>CAT[k].rep[0]+quota(k,t)*(CAT[k].rep[1]-CAT[k].rep[0]); // reputazione richiesta
const simpT=(k,t)=>S.io.rep-serveT(k,t), simpatia=i=>simpT(S.cat,S.teams[i]);
const idx=n=>S.teams.findIndex(t=>t.nome===n);
const sqO=o=>mondo(o.cat).find(t=>t.nome===o.sq);
const budgetT=(k,t)=>r1((15+quota(k,t)*32)*[1.25,1,.8][S.diff]*CAT[k].eur);
const budget=i=>budgetT(S.cat,S.teams[i]);
function offerta(k,t,subito){ const q=quota(k,t),e=CAT[k].eur; return {id:++S.uid,cat:k,sq:t.nome,sal:rs((.6+q*7)*(1+S.io.rep*.008)*(.9+R()*.25)*e),anni:1+Math.floor(R()*3),obb:obbPer(attesoT(k,t)),soft:0,extra:0,clau:0,subito:!!subito,tr:0,scade:S.round+2}; }
const conClau=o=>{ o.clau=rs(o.sal*(1.5+o.anni*.8)); return o; };
function genOfferte(n,subito,escl,cats){ // le più interessate, con almeno una porta aperta
  const c=(cats||[S.cat]).flatMap(k=>mondo(k).map(t=>({k,t}))).filter(x=>!(escl||[]).includes(x.t.nome)).map(x=>({...x,s:simpT(x.k,x.t)+R()*7})).sort((a,b)=>a.s-b.s);
  const ok=c.filter(x=>x.s>=0); const scelte=ok.slice(0,Math.max(0,n)); while(scelte.length<Math.min(n,2)&&scelte.length<c.length){ const q=c.filter(x=>!scelte.includes(x)).sort((a,b)=>b.s-a.s)[0]; scelte.push(q); }
  return scelte.sort((a,b)=>serveT(b.k,b.t)-serveT(a.k,a.t)).map(x=>conClau(offerta(x.k,x.t,subito))); }
const TRATTA={sal:['Stipendio più alto del 25%',o=>o.sal=rs(o.sal*1.25)],anni:['Un anno di contratto in più',o=>o.anni++],obb:['Obiettivo più morbido',o=>o.soft=1],soldi:['Più fondi per la squadra',o=>o.extra=r1(o.extra+5*CAT[o.cat].eur)]};
const probTr=(o,k)=>cl(.5+simpT(o.cat,sqO(o))*.012+(ab('aff')-4)*.025-o.tr*.22-(k==='soldi'?.1:0),.08,.92);
function tratta(id,k){ const o=S.off.find(x=>x.id===id); if(!o) return ''; const p=probTr(o,k); o.tr++; 
  if(R()<p){ TRATTA[k][1](o); conClau(o); return o.sq+' accetta: '+TRATTA[k][0].toLowerCase(); }
  if(o.tr>1&&R()<.4&&S.off.length>1){ S.off=S.off.filter(x=>x!==o); return o.sq+' si stanca e ritira l’offerta'; } o.no=1; return o.sq+' dice di no: l’offerta resta quella di prima'; }
function firma(id){ const o=S.off.find(x=>x.id===id); if(!o) return ''; S.off=[];
  if(o.cat===S.cat&&o.sq===T0().nome&&S.io.contr&&!S.scelta){ S.io.contr={sal:o.sal,anni:o.anni,clau:o.clau,soft:o.soft}; S.soldi+=o.extra; S.io.scad=0; return 'Rinnovo firmato con '+o.sq; }
  if(o.subito){ const v=T0().nome,c=S.io.contr; const prima=S.scelta; passa(o); S.scelta=null; nuovoTurno(); return prima?'Sei il nuovo team principal di '+o.sq:o.sq+' paga la clausola di '+fmt(c.clau)+' M€: lasci '+v; }
  S.futuro=o; S.io.disp=0; S.fid=cl(S.fid-10,1,100); RK.forEach(k=>dInt(k,-3)); return 'Dal '+(S.anno+1)+' guiderai '+o.sq; }
function organico(i){ const t=S.teams[i],p=atteso(i); if(!t.staff){ t.staff={}; const l={dt:Math.min(t.auto[0],t.st+7),st:t.st,ip:t.ip,mec:t.box,pu:Math.min(t.auto[1],t.st+7),com:t.st-3}; RK.forEach(k=>{ let m; do m=mkStaff(k,l[k]*1.03); while(Object.values(t.staff).some(q=>q.cogn===m.cogn)); m.con=1+Math.floor(R()*3); m.int=46+Math.floor(R()*16); t.staff[k]=m; }); }
  if(!t.sede){ t.sede={}; SEDE.forEach((e,j)=>t.sede[e.k]={l:cl(Math.round((NT()-p)*(C().eur<.5?.16:.3)+R()*.9-.3+(j<4?.7:-.3)),j<4?1:0,5)}); } }
function passa(o){ 
  if(S.io.contr){ const t=T0(); t.st=Math.round(eff(staff('st'))+liv('str')*2.5); t.box=Math.round(eff(staff('mec'))+liv('off')*2); t.ip=Math.round(eff(staff('ip'))+liv('sim')*2); if(S.cantiere) S.sede[S.cantiere.k].l++; t.staff=S.staff; t.sede=S.sede; t.spons=S.spons; }
  if(S.io.contr) RIS.cambioSq(); PGI.cambioSq(); ACC.rimetti(); S.acc=[]; if(o.cat!==S.cat) cambiaSerie(o.cat); const i=idx(o.sq);
  organico(i); [S.teams[0],S.teams[i]]=[S.teams[i],S.teams[0]]; const t=T0(); S.staff=t.staff; S.sede=t.sede; RK.forEach(k=>{ const p=staff(k); p.int=Math.max(p.int,45); p.sta=Math.min(p.sta,30); });
  S.soldi=r1(budget(0)*(1-S.round/NR()*.55)+o.extra); S.prog=[]; S.pezzi=[]; S.cantiere=null; S.pre=[]; S.persi={}; S.offP=[]; S.vend={}; MER.azzera(); GEN.cambioSq(); SAT.cambioSq(); S.spo=null; S.prop=[]; S.diario=[]; S.ult=null; S.eff=eff0(); S.box=S.sim=0; S.fid=60; S.dir=null; S.prevPos=t.pp||atteso(0); S.obb=cl(obbPer(atteso(0))+o.soft,1,NT()-1); S.cap=S.round*(GEST+salTec()/NR()+2*FE); S.tr=null; sponsorSq(t); S.spons=t.spons; tifoSq(t); negozio0(); RK.forEach(k=>psi(staff(k)));
  S.io.contr={sal:o.sal,anni:o.anni,clau:o.clau,soft:o.soft}; S.io.disp=0; S.io.car.push({anno:S.anno,cat:S.cat,sq:t.nome,da:S.round}); mkMercato(); }
function cercaOfferte(){ // tra una gara e l'altra qualcuno può farsi avanti
  S.off=S.off.filter(o=>o.scade>=S.round); if(S.futuro||S.round<NR()*.17||S.off.length>1) return; const mio=serveT(S.cat,T0());
  const c=Object.keys(CAT).flatMap(k=>mondo(k).map(t=>({k,t,v:serveT(k,t)}))).filter(x=>x.t!==T0()&&simpT(x.k,x.t)>-3&&!S.off.some(o=>o.sq===x.t.nome)&&(x.v>mio||S.io.disp&&x.v>mio-8)); if(!c.length||R()>(.13+(S.io.disp?.4:0)+cl((S.fid-60)*.004,0,.14))*Math.sqrt(24/NR())) return;
  const x=c.sort((a,b)=>b.v-a.v)[Math.floor(R()*Math.min(4,c.length))]; S.off.push(conClau(offerta(x.k,x.t,x.k===S.cat&&S.round<NR()*.75&&R()<.45))); }
function disponibile(){ if(S.io.disp) return ''; S.io.disp=1; S.fid=cl(S.fid-6,1,100); return 'La voce gira nel paddock: −6 fiducia'; }
function licenzia(){ S.io.rep=cl(S.io.rep-11,3,100); const v=T0().nome; S.via=v; S.fid=1; S.off=genOfferte(3,true,[v]); S.scelta='licenziato'; }

// --- tra una gara e l'altra ---
function nuovoTurno(){
  S.giorni=dif().gio; S.wk=null; ANN.turno();
  S.vistiEp=S.vistiEp.slice(-Math.floor(EPIS.length*.72)); let av=EPIS.filter(e=>!S.vistiEp.includes(e.id)&&(!e.q||e.q())),ur=av.filter(e=>e.q); if(ur.length&&R()<.6) av=ur;
  let e=S.stag===1&&S.round===0?EPIS[0]:pick(av);
  // se due tecnici non si sopportano, è più facile che litighino
  if(S.round>0&&staff('st').int<45&&staff('ip').int<50&&R()<.4) e=EPIS[0];
  if(RIT.quieta()||S.round>0&&R()<.4){ S.epis=null; return; } S.vistiEp.push(e.id); S.epis=e.id;
}
const epi=()=>EPIS.find(e=>e.id===S.epis);
const scalaE=v=>Math.sign(v)*rs(Math.abs(v)*C().eur);
const nomi=(t,e)=>t.replace(/(\d+(?:,\d+)?) M€/g,(m,n)=>fmt(scalaE(+n.replace(',','.')))+' M€').replaceAll('{A}',staff(e.a).cogn).replaceAll('{B}',e.b?staff(e.b).cogn:'');
function dInt(k,d){ const p=staff(k); if(d>0) d*=(1+(ab('lead')-5)*.05)*cl((108-p.int)/45,.15,1.15); if(d<0&&p.car==='geniale') d*=1.4; p.int=cl(Math.round(p.int+d),0,100); }
function applica(fx){
  if(fx.giorni) S.giorni-=fx.giorni;
  if(fx.i) for(const k in fx.i) dInt(k,fx.i[k]);
  if(fx.tutti) RK.forEach(k=>dInt(k,fx.tutti));
  if(fx.stanchi) RK.forEach(k=>dSta(k,fx.stanchi));
  if(fx.stanchiR) for(const k in fx.stanchiR) dSta(k,fx.stanchiR[k]);
  if(fx.soldi) S.soldi+=scalaE(fx.soldi);
  if(fx.fid) S.fid=cl(S.fid+fx.fid,0,100);
  if(fx.mor) pilMiei().forEach(d=>S.drv[d].mor=cl(S.drv[d].mor+fx.mor,0,100));
  if(fx.auto) fx.auto.forEach((v,i)=>T0().auto[i]=cl(T0().auto[i]+v,30,99));
  if(fx.box) S.box=cl(S.box+fx.box,0,25);
  if(fx.sim) S.sim=cl(S.sim+fx.sim,-10,20);
  if(fx.abil) for(const k in fx.abil) staff(k).ab=cl(staff(k).ab+fx.abil[k],0,97);
}
function dSta(k,d){ const p=staff(k); if(d>0&&p.car==='metodico') d*=.7; p.sta=cl(Math.round(p.sta+d),0,100); }
function fxTesto(fx){
  const s=[],sg=v=>(v>0?'+':'−')+fmt(Math.abs(v));
  if(fx.giorni) s.push(fx.giorni+' giornata');
  if(fx.soldi) s.push(sg(scalaE(fx.soldi))+' M€');
  if(fx.i) for(const k in fx.i) s.push(sg(fx.i[k])+' intesa '+staff(k).cogn);
  if(fx.tutti) s.push(sg(fx.tutti)+' intesa di tutti');
  if(fx.stanchi) s.push(sg(fx.stanchi)+' stanchezza di tutti');
  if(fx.stanchiR) for(const k in fx.stanchiR) s.push(sg(fx.stanchiR[k])+' stanchezza '+staff(k).cogn);
  if(fx.fid) s.push(sg(fx.fid)+' fiducia');
  if(fx.mor) s.push(sg(fx.mor)+' morale piloti');
  if(fx.auto) fx.auto.forEach((v,i)=>v&&s.push(sg(v)+' '+AREE[i].toLowerCase()));
  if(fx.box) s.push(sg(fx.box)+' pit stop'); if(fx.sim) s.push(sg(fx.sim)+' assetto');
  if(fx.abil) for(const k in fx.abil) s.push(sg(fx.abil[k])+' abilità '+staff(k).cogn);
  return s.join(', ');
}
const ATT={
 riunione:{n:'Riunione tecnica',d:'+4 intesa di tutti',f:()=>applica({tutti:4,stanchi:2})},
 box:{n:'Prove di pit stop',d:'Soste più rapide per qualche gara',f:()=>applica({box:9,stanchiR:{mec:5}})},
 simu:{n:'Giornata al simulatore',d:'Assetto migliore alla prossima gara',f:()=>applica({sim:8+liv('sim')*1.5,stanchiR:{ip:4}})},
 riposo:{n:'Giorno di riposo',d:'−16 stanchezza di tutti',f:()=>applica({stanchi:-16})},
 sponsor:{n:'Incontro con gli sponsor',d:'Porta soldi, dipende da chi li cura',f:()=>{ const g=rs((.6+eff(staff('com'))*.018)*C().eur); S.soldi+=g; return '+'+fmt(g)+' M€ in cassa'; }}};
function attivita(k){ if(S.giorni<1) return 'Hai finito le giornate'; S.giorni--; return ATT[k].f()||ATT[k].n+': fatto'; }
function colloquio(k){ if(S.giorni<1) return 'Hai finito le giornate'; S.giorni--; dInt(k,11); dSta(k,-6); return 'Colloquio con '+staff(k).cogn+': +11 intesa'; }

// tetto di spesa: gestione corrente prevista fino a fine anno + stipendi tecnici + sviluppo
const salTec=()=>RK.reduce((a,k)=>a+staff(k).sal,0)+GEN.salVi();
const capPrev=()=>S.cap+(NR()-S.round)*(GEST+PEZ.diff()+REA.costoF()+salTec()/NR());
const capLibero=()=>S.cat==='f1'?Math.max(0,CAP-capPrev()):Infinity; // il tetto di spesa esiste solo in Serie Uno
const slotProg=()=>liv('off')>=3?3:2;
const atr=()=>S.cat==='f1'?1:.78+.045*posSq(0); // più sei indietro, più galleria del vento: come nel regolamento vero
function guadagno(area,z){ if(GOV.spec()) return GOV.resa(area,z); const k=area===1?'pu':'dt', e=eff(staff(k));
  const m=PROG[z].v*C().dev*(S.cat==='wec'&&area!==3?1.35:1)*(1+(ab('tec')-4)*.03)*(.45+e/125)*(1+.07*liv(area===1?'ban':'gal'))*atr()*(area===1&&S.cat==='f1'&&!REA.casaM(T0().nome)?.62:1)*cl(1-Math.max(0,T0().auto[area]-73)/27,.12,1); return [m*.6,m*1.35]; }
const prog=z=>GOV.spec()?GOV.lavoro(z):({n:PROG[z].n,c:rs(PROG[z].c*C().eur*(S.cat==='wec'?1.6:1)),g:Math.max(1,Math.round(PROG[z].g*NR()/24))});
function avvia(area,z,sfora){ const p=prog(z),no=GOV.vieta(area,z); if(no) return no;
  if(REA.fermo()) return 'Sviluppo fermo: la proprietà non paga i fornitori';
  if(S.prog.length>=slotProg()) return 'Reparti pieni: aspetta che finisca un progetto';
  if(S.soldi<p.c) return 'Non hai abbastanza soldi in cassa'; if(capLibero()<p.c&&!sfora) return 'Supereresti il tetto di spesa';
  GOV.paga(area,z); S.soldi-=p.c; S.cap+=p.c; S.prog.push({area,z,m:p.g}); return (GOV.spec()?p.n+': se ne occupa ':'Progetto affidato a ')+staff(area===1?'pu':'dt').cogn; }
const rischio=p=>p.prov?.04:cl(.42-(S.tb&&S.tb.a===S.stag?S.tb.corr:0)-eff(staff(p.area===1?'pu':'dt'))*.0032,.06,.4);
function monta(i,prova){ const p=S.pezzi[i]; if(prova){ if(S.giorni<1) return 'Hai finito le giornate'; S.giorni--; p.prov=1; }
  S.pezzi.splice(i,1); const k=p.area===1?'pu':'dt';
  if(prova) usa('tec'); return STG.monta(p,prova); }
const costoEd=e=>rs(e.c*(1+S.sede[e.k].l*.6)*C().eur*(1-(ab('aff')-4)*.02)), gareEd=e=>Math.max(1,Math.round(e.g*NR()/24));
function costruisci(k){ const e=SEDE.find(x=>x.k===k),c=costoEd(e);
  if(S.cantiere) return 'C’è già un cantiere aperto'; if(S.sede[k].l>=5) return 'È già al massimo'; if(S.soldi<c) return 'Non hai abbastanza soldi in cassa';
  S.soldi-=c; S.cantiere={k,m:gareEd(e),tot:gareEd(e)}; return 'Cantiere aperto: '+e.n; }
const manut=()=>r1(SEDE.reduce((a,e)=>a+liv(e.k),0)*.05*FE);
const mediaAuto=t=>mediaT(S.teams[t]);
const ordSq=()=>S.teams.map((t,i)=>i).sort((a,b)=>S.teams[b].pun-S.teams[a].pun||S.teams[b].vitt-S.teams[a].vitt||S.teams[b].pod-S.teams[a].pod||mediaAuto(b)-mediaAuto(a));
const posSq=i=>ordSq().indexOf(i)+1;
const ordPil=()=>S.teams.flatMap((t,i)=>t.drv.map(d=>({d:S.drv[d],t:i}))).concat((S.inf||[]).map(q=>({d:S.drv[q.d],t:S.teams.findIndex(t=>t.nome===q.t)})).filter(o=>o.d&&o.t>=0&&o.d.pun)).sort((a,b)=>b.d.pun-a.d.pun||b.d.vitt-a.d.vitt||b.d.ritmo-a.d.ritmo);

// --- prestazioni ---
const K_AUTO=.03,K_PIL=.024;
function passo(ti,did,c){ const t=S.teams[ti],d=S.drv[did],w=c.w,p=t.auto[0]*w[0]+t.auto[1]*w[1]+t.auto[2]*w[2];
  let set=ti?t.ip:Math.min(97,eff(staff('ip'))*.96+S.sim*.45+liv('sim')*1.5); let mor=ti?0:(d.mor-60)*.003;
  return GOV.bopT(t)+(!ti&&S.ric&&S.ric.g===S.round&&S.ric.d===did?S.ric.v:0)+(95-p)*K_AUTO+(95-d.ritmo)*K_PIL*C().kp+(80-set)*.006-mor-(!ti&&S.wk&&S.wk.pl?S.wk.pl.g:0)+passoV(ti,did); }
function qualifica(sprint){ if(GOV.spec()) GOV.pari(S.cat); const c=circ(),una=S.cat!=='f1'; if(C().wec) S.teams.forEach(t=>t.drv.forEach(agg)); const bag=!sprint&&R()<c.pioggia*.6; let v=[];
  S.teams.forEach((t,ti)=>t.drv.forEach(d=>v.push({d,t:ti,b:passo(ti,d,c)*.92+(ti?0:REA.aQ()-GOV.giroSecco())+(bag?(90-S.drv[d].bagn)*.03:0),tempi:[]})));
  const giro=x=>c.base+(c.extra||0)+(bag?9:0)-1.1+x.b+Math.abs(gau(R))*.16+(R()<.04?.7+R():0);
  let q=v,elim=[]; if(una){ q.forEach(x=>x.tempi[0]=giro(x)); q.sort((a,b)=>a.tempi[0]-b.tempi[0]); } else [22,16,10].forEach((n,f)=>{ q.forEach(x=>x.tempi[f]=giro(x)-f*.18+(sprint?0:TRN.dq(x,f))); q.sort((a,b)=>a.tempi[f]-b.tempi[f]); if(f<2){ const k=[16,10][f]; elim=q.slice(k).concat(elim); q=q.slice(0,k); } });
  return {bag,una,ord:q.concat(elim).map((x)=>({d:x.d,t:x.t,q:x.tempi.map(z=>Math.round(z*1000)/1000)}))}; }

// --- gomme e strategia ---
const GO={S:{p:-.65,u:.096,v:17},M:{p:0,u:.05,v:27},H:{p:.42,u:.033,v:40},I:{p:0,u:.03,v:45},W:{p:0,u:.03,v:45}};
const usG=r=>r.c.usura*GOMM.us()*((r.co||{}).us||1)*(S.gomN>=S.round&&S.gomN?.88:1); const vitaG=(r,k)=>GO[k].v*r.L/57*1.02/usG(r)/(k==='S'&&(r.co||{}).sof||1);
const degr=(r,k,age)=>{ const v=vitaG(r,k); return GO[k].u*57/r.L*usG(r)*age*(k==='S'&&(r.co||{}).sof||1)+Math.max(0,age-v)*.16*57/r.L; };
function costoStint(r,k,n){ let s=0; for(let a=0;a<n;a++) s+=GO[k].p*(57/r.L)*.9+degr(r,k,a); return s; }
const SEQ=['M','H','S','MH','HM','SH','HS','SM','MS','MM','HH','SMM','SHS','MHM','SMH','MHS','SHH','MSM','MMH'].map(s=>[...s]);
// miglior piano da adesso alla fine. cur: gomma montata {k,age} o null se si sta per montare
function piano(r,x,rim,cur){
  if(r.wec) return {s:[r.f()<x.st/130&&rim<r.F*1.1?'S':r.w<.05&&r.f()<.35?'H':'M'],ln:[rim],c:0};
  const o=[],sk=x.st,rnd=(100-sk)*.16; const min=r.perd*(r.c.diff>.6?1.25:1)+(x.t===0?[4,0,-4][r.dir.st]:0);
  for(const s of SEQ){
    if(cur&&s[0]!==cur.k) continue;
    const us=new Set([...x.used,...s]); us.delete('I'); us.delete('W'); if(!r.sprint&&!r.wet&&us.size<2) continue;
    const vv=s.map((k,i)=>Math.max(1,vitaG(r,k)-(cur&&i===0?cur.age:0))), sum=vv.reduce((a,b)=>a+b,0); let left=rim,ln=[],cost=0;
    s.forEach((k,i)=>{ let n=i===s.length-1?left:Math.max(1,Math.round(rim*vv[i]/sum)); n=Math.min(n,left); ln.push(n); left-=n;
      const off=cur&&i===0?cur.age:s.slice(cur?1:0,i).filter(z=>z===k).length<TRN.nu(r,x,k)?0:TRN.off(r,k); for(let a=0;a<n;a++) cost+=GO[k].p*(57/r.L)*.9+degr(r,k,a+off); });
    if(ln.some(n=>n<1)) continue;
    o.push({s,ln,c:cost+(s.length-1)*min+gau(r.f)*rnd});
  }
  if(!o.length) return {s:[cur?cur.k:'H'],ln:[rim],c:0};
  o.sort((a,b)=>a.c-b.c); const al=o.find(q=>q.s.length!==o[0].s.length); if(al) o[0].alt=[al.s.length-1,al.c-o[0].c]; return o[0];
}
// --- gara ---
// Un giro sul contagiri è un giro vero della pista. La gara è a distanza ridotta: r.tot giri, ciascuno diviso in r.m tratti,
// e il motore avanza un tratto alla volta (r.lap conta i tratti). secGiro = secondi reali per percorrere un giro a 1x.
const secGiro=c=>c.base*.23;
const giriGara=(c,min)=>cl(Math.round(min*60/secGiro(c)),5,c.giri); // 99 = distanza completa
const gv=(r,l)=>cl(Math.ceil(l/r.m),1,r.tot);
const boxU=t=>(-18+(t<0?(-t-1)%11:t)*3.6)/600; // posizione del box lungo la pista, in frazioni di giro
function nuovaGara(grid,dir,sprint){
  const c=circ(),o={rs:S.rs^(sprint?77:991)},f=rng(o),n0=giriGara(c,S.min),m0=Math.max(1,Math.round(c.giri/n0)),n1=sprint?Math.max(3,Math.round(n0/3)):n0,L=n1*m0;
  const nos=sprint||!!C().nosta; const r={ro:o,c,L,m:m0,tot:n1,f,wec:!!C().wec,co:sprint?{}:condFx(),nos,F:c.ore?L/(c.soste+1):0,sprint,dir,lap:0,cars:[],msg:[],sc:0,meteo:[],wet:false,chiam:2,fine:false,perd:c.box,ev:{},nsc:0};
  if(r.wec) grid=grid.concat(S.gt.map((g,i)=>({d:g.id,t:-1-i,gt:1})));
  let w0=0; r.meteo=Array(L+1).fill(0);
  MET.prepara(r,f);
  r.w=r.meteo[0]; if(r.w>.27) r.wet=true;
  grid.forEach((g,i)=>{ const t=g.gt?S.gt[-1-g.t]:S.teams[g.t],d=g.gt?t:S.drv[g.d],me=g.t===0;
    const x={d:g.d,t:g.t,sig:d.sig,col:me?t.col:t.col,g:i+1,tot:i*.35,used:new Set(),soste:[],out:0,st:me?cl(eff(staff('st'))+liv('str')*2.5+(ab('str')-4)*1.1+S.eff.str+(staff('st').car==='aggressivo'?1:0),20,98):t.st,
      bx:me?cl(eff(staff('mec'))+S.box+liv('off')*2,20,98):t.box,cor:me?psi(d.eq?S.drv[d.eq[0]]:d).cor/100:cl((d.duello-22)/100+gau(f)*.1,.15,.95),ego:me?psi(d.eq?S.drv[d.eq[0]]:d).ego/100:.4,cz:me?psi(staff('mec')).cor/100:.5,mp:'nor',rf:gau(f)*.15+(me?S.eff.map:0),gt:g.gt?1:0,eq:d.eq||null,pi:0,fu:0,b:g.gt?(90-t.liv)*.05+.14*c.base/m0:passo(g.t,g.d,c),duello:d.duello+(me?(d.mor-60)*.15:0),gom:d.gomme,bagn:d.bagn,
      rel:t.auto[3]+(me?(eff(staff('pu'))-70)*.18+liv('ban')*1.2+S.eff.rel:4),modo:0,mg:0,nota:'',pit:0,fm:0,nt:0};
    if(x.eq){ x.pi=Math.floor(f()*3); x.b=passo(x.t,x.eq[x.pi],c); } x.b+=x.rf; if(me){ x.b+=REA.aG()-REA.rif(x.d); x.rel+=REA.affid(x.d)+PEZ.rel(); } if(g.box) x.tot+=7.5;
    TRN.dai(r,x); if(r.wet){ x.k=MET.kBag(r); x.pl=null; } else if(r.wec){ x.k='M'; x.pl=null; } else if(nos){ x.k='M'; x.pl=null; } else if(!(me&&STR.alVia(r,x))){ const p=piano(r,x,L,null); x.k=p.s[0]; x.pl=stops(r,x,p,0); x.alt=p.alt; }
    x.age=TRN.monta(r,x,x.k); x.used.add(x.k); x.gap=0; r.cars.push(x); });
  PAR.prepara(r); GOV.alVia(r); const m=r.cars.filter(x=>x.t===0);
  if(r.wec) dico(r,'st','Si parte per '+c.ore+' ore. '+c.soste+' soste previste, e a ogni sosta cambia il pilota.',1);
  else if(nos&&!sprint&&!r.wet) dico(r,'st','Niente soste oggi: le gomme vanno portate fino in fondo.',1);
  else if(!sprint){ if(r.wet) dico(r,'st','Si parte sul bagnato, gomme '+NG[MET.kBag(r)]+' per tutti. Il momento giusto per le slick lo chiamo io.',1);
    else m.forEach(x=>dico(r,'st',x.sig+': partiamo con le '+NG[x.k]+', '+(x.pl.length===0?'nessuna sosta prevista':x.pl.length===1?'una sosta intorno al giro '+gv(r,x.pl[0].l):'due soste, giri '+x.pl.map(p=>gv(r,p.l)).join(' e '))+'.'+(x.alt?' Ho confrontato anche '+(x.alt[0]===0?'nessuna sosta':x.alt[0]===1?'una sosta':x.alt[0]+' soste')+': perdevamo circa '+fmt(Math.max(.1,x.alt[1]))+' secondi.':''),1)); }
  return r;
}
const NG={S:'morbide',M:'medie',H:'dure',I:'intermedie',W:'da bagnato estremo'};
function stops(r,x,p,lap){ let l=lap,o=[]; for(let i=1;i<p.s.length;i++){ l+=p.ln[i-1]; o.push({l:cl(Math.round(l+gau(r.f)*(100-x.st)/22),lap+1,r.L-r.m-1),k:p.s[i]}); } return o; }
// un messaggio può aspettare che la cosa si veda davvero in pista: p sorpasso, s sosta, f bandiera
function poi(r,q,da){ for(let i=da??r.msg.length-1;i<r.msg.length;i++) if(i>=0&&!r.msg[i].q) r.msg[i].q={...q,l:r.lap}; }
function dico(r,chi,t,big){ r.msg.push({l:r.lap?gv(r,r.lap):0,chi,t:vari(t),big:big||0}); }
const eff0=()=>({rel:0,map:0,str:0,pio:0,sc:0}), pilotiDi=d=>(S.drv[d].eq||[d]).map(q=>S.drv[q]);
const giriTx=r=>{ const n=Math.max(1,Math.round(r.L*.16/r.m)); return n>1?n+' giri':'un giro'; };
// danni: ogni parte rotta ha la sua conseguenza. da 0 (sana) a 1 (distrutta)
const PDAN={ala:['Ala anteriore',.2],gom:['Gomma',.05],fon:['Fondo',.34],pos:['Posteriore',.26],sos:['Sospensione',.26],rad:['Radiatore',.2]};
const danno=(x,k,v)=>{ x.dn=x.dn||{ala:0,gom:0,pos:0}; const p=x.dn[k]||0; x.dn[k]=cl(p+v,0,1); x.cd=(x.cd||0)+(x.dn[k]-p)*PDAN[k][1]; (x.dst=x.dst||{})[k]=Math.max(x.dst[k]||0,x.dn[k]); };
const dv0=(x,k)=>x.dn&&x.dn[k]||0;
// secondi persi a ogni giro, consumo delle gomme, probabilità di fermarsi
const perdD=(r,x)=>!x.dn?0:dv0(x,'ala')*1.5+dv0(x,'fon')*1.15+dv0(x,'pos')*.95+dv0(x,'sos')*1.7+dv0(x,'rad')*.45+dv0(x,'gom')*cl(30/(r.m*.5+.5),4.5,26);
const usuD=x=>1+dv0(x,'ala')*.32+dv0(x,'fon')*.22+dv0(x,'sos')*.45+dv0(x,'pos')*.12;
const rottD=(r,x)=>!x.dn?0:(dv0(x,'rad')*(x.modo<0&&x.mg?.3:1)*.85+Math.max(0,dv0(x,'sos')-.12)*1.1+dv0(x,'gom')*.35)/r.L;
const scivD=x=>1+dv0(x,'pos')*1.6+dv0(x,'fon')*.6+dv0(x,'ala')*.7+dv0(x,'sos')*.8;
const listaD=x=>!x.dn?[]:[['gom','Foratura'],['ala',dv0(x,'ala')>.55?'Ala anteriore rotta':'Ala danneggiata'],['sos',dv0(x,'sos')>.55?'Sospensione rotta':'Sospensione piegata'],['fon','Fondo danneggiato'],['pos','Posteriore danneggiato'],['rad','Radiatore bucato']].filter(q=>dv0(x,q[0])>.1).map(q=>({k:q[0],n:q[1],v:dv0(x,q[0])}));
const danT=x=>{ const l=listaD(x); return !l.length?'':l[0].n+(l.length>1?' +'+(l.length-1):''); };
const segna=(r,o)=>{ (r.inc=r.inc||[]).push({l:r.lap,...o}); };
const attrito=i=>{ const t=S.teams[i]&&S.teams[i].tp; return !i||!t?1:t.rel>20?.5:t.rel<-35?1.5:1; };
function urto(r,x,y,f,z){ // x arriva da dietro e tocca y; z è chi segue e può prendere i detriti
  const forte=cl(f()*.85+(r.lap===1?.12:0)+r.w*.1,0,1),tl=x.d+' '; danno(x,'ala',.15+forte*.75); if(forte>.6&&f()<.3) danno(x,'sos',.15+(forte-.5)*(.4+f())); if(f()<.1) danno(x,'rad',.25+f()*.45);
  const u=f(); if(u<.24) danno(y,'gom',1); else if(u<.46) danno(y,'pos',.2+forte*.5); else if(u<.68) danno(y,'fon',.2+forte*.55); else if(u<.78&&forte>.45) danno(y,'sos',.15+forte*.45);
  segna(r,{t:'contatto',x:x.d,y:y.d}); const mx=x.t===0,my=y.t===0,dy=danT(y);
  if(mx||my) dico(r,'ip',mx&&my?'Si sono toccati tra loro! '+x.sig+' e '+y.sig+' hanno dei danni.':mx?x.sig+' ha toccato '+y.sig+': '+danT(x).toLowerCase()+'.':nomeX(x)+' ha colpito '+y.sig+(dy?': '+dy.toLowerCase()+'.':', ma non vedo danni.'),1); else dico(r,'dir','Contatto tra '+x.sig+' e '+y.sig+'.',0); x.nota='Danni'; x.nt=3; if(dy){ y.nota='Danni'; y.nt=3; } STG.contatto(r,x,y,forte);
  if(forte>.55){ r.det=r.lap+r.m; dico(r,'dir','Bandiere gialle: detriti in pista dopo il contatto.',0); if(z&&z.tot-x.tot<1.2&&f()<.14){ danno(z,f()<.5?'ala':'gom',f()<.5?.3:1); dico(r,z.t?'dir':'ip',z.sig+' passa sui detriti: '+(danT(z)||'nessun danno').toLowerCase()+'.',z.t===0); }
    if(!r.sc&&r.L-r.lap>3&&f()<r.c.sc*.16){ r.sc=r.m+3; r.nsc++; } } }
// il meccanico spiega una volta sola cosa comporta ogni danno alle mie auto
const SPD={ala:(r,x)=>'L’ala non carica più: perdiamo '+fmt(dv0(x,'ala')*1.5)+' secondi al giro e le gomme davanti si consumano prima.'+(r.nos?' Fermarsi costa quasi tutta la gara.':' Si cambia ai box, circa sette secondi in più.'),fon:(r,x)=>'Fondo rotto: '+fmt(dv0(x,'fon')*1.15)+' secondi al giro in meno di carico. In gara non si ripara'+(r.wec?', se non fermandosi a lungo in garage.':'.'),pos:(r,x)=>'Dietro la macchina è instabile: '+fmt(dv0(x,'pos')*.95)+' secondi al giro e più rischio di girarsi.',sos:(r,x)=>dv0(x,'sos')>.55?'La sospensione è rotta, così è pericoloso.':'Sospensione piegata: lo sterzo tira da una parte, '+fmt(dv0(x,'sos')*1.7)+' secondi al giro. Potrebbe cedere.',rad:(r,x)=>'Perdiamo acqua dal radiatore. Le temperature salgono: se non rallenta, il motore si ferma.',gom:(r,x)=>'Gomma a terra. Deve rientrare piano, o il cerchio rovina il fondo.'};
function seguiDanni(r,vivi){ for(const x of vivi){ if(!x.dn) continue; const me=x.t===0;
  if(x.dn.gom>.1&&!r.sc&&r.f()<.3) danno(x,'fon',.06+r.f()*.1);
  if(me){ x.dsp=x.dsp||{}; for(const q of listaD(x)) if(q.v>(x.dsp[q.k]||0)+.12){ x.dsp[q.k]=q.v; dico(r,'mec',x.sig+'. '+SPD[q.k](r,x),1); } }
  // auto pericolosa: bandiera nera con cerchio arancione, si rientra per forza
  if(!x.bn&&(dv0(x,'ala')>.78||dv0(x,'pos')>.8||dv0(x,'sos')>.55)&&r.lap<r.L){ x.bn=r.lap; x.stai=0; dico(r,'dir','Bandiera nera e arancione per '+nomeX(x)+': auto danneggiata, deve rientrare ai box.',me); } } }
const fuoriD=(r,x)=>!r.wec&&(dv0(x,'sos')>.55||dv0(x,'pos')>.8); // si può solo ritirare
function ritiraD(r,x,perche){ x.out=r.lap; x.mot='danni'; dico(r,x.t===0?'mec':'dir',x.t===0?x.sig+' si ritira: '+perche+'.':nomeX(x)+' si ritira ai box: '+perche+'.',x.t===0); }
function giro(r){
  if(r.fine) return; const {c,L,f}=r; r.lap++; const lap=r.lap,rim=L-lap; const wP=r.w,pP=r.pw??MET.cade({...r,lap:0}); r.w=r.meteo[lap]||0; r.pw=MET.cade(r); if(r.w>.27) r.wet=true;
  if(lap>1&&pP<=.05&&r.pw>.05) dico(r,'dir','Comincia a piovere.',1); if(pP>.05&&r.pw<=.05&&r.w>.1) dico(r,'dir','Ha smesso di piovere. La pista è ancora bagnata.',1); if(wP>.3&&r.w<=.3) dico(r,'dir','La pista si sta asciugando.',1);
  let vivi=r.cars.filter(x=>!x.out).sort((a,b)=>a.tot-b.tot); const old=vivi.slice(); const scPrima=r.sc;
  old.forEach((x,i)=>{ x.pos=i+1; x.pit=0; if(x.nt&&--x.nt===0) x.nota=''; });
  // ritiri
  if(lap>1) old.forEach((x,i)=>pensaPilota(r,x,i,old));
  old.forEach((x,i)=>{ const mec=(x.t===0?dif().rel:1)*.0046*Math.max(3,100-x.rel)/L*(x.modo>0&&x.mg?1.6:x.modo<0&&x.mg?.6:1)*((r.co||{}).mec||1)*(x.cal>lap?1.8:1), inc=.045*(1+r.w*2.2)*MET.scivola(r,x)*(1.7-x.duello/100)/L*(x.modo>0&&x.mg?1.9:1)*MP[x.mp][2]*(lap===1?5*PAR.ri(x):1)*(r.sc?0.1:1)*((r.co||{}).inc||1)*(x.dn?scivD(x):1),dz=rottD(r,x);
    const u=x.mrt&&lap>=x.mrt?0:f(); if(u>=mec+inc&&u<mec+inc+dz){ const ks=dv0(x,'sos')>.2?'la sospensione ha ceduto':dv0(x,'rad')>.15?'motore surriscaldato':'troppi danni'; ritiraD(r,x,ks); if(dv0(x,'sos')>.2&&!r.sc&&rim>3&&f()<c.sc*.5){ r.sc=r.m+3; r.nsc++; } } else if(u<mec+inc){ x.out=lap; x.mot=u<mec?'guasto':'incidente'; const n=nomeX(x); dico(r,x.t===0?(u<mec?'pu':'ip'):'dir',x.t===0?(u<mec?x.sig+' si ferma, problema alla power unit.':x.sig+' è fuori, incidente.'):n+' si ritira: '+x.mot+'.',x.t===0);
      if(u>=mec){ x.cd=(x.cd||0)+.9; const y=old[i-1]&&x.tot-old[i-1].tot<1.1&&!old[i-1].out?old[i-1]:null,tocca=y&&f()<.55; if(tocca){ if(f()<.6){ const kd=pick(['gom','fon','pos','ala','sos'],f); danno(y,kd,kd==='gom'?1:.25+f()*.5); } dico(r,'dir',x.sig+' e '+y.sig+' si sono toccati.',0); } segna(r,{t:'botto',x:x.d,y:tocca?y.d:null}); }
      if(!r.sc&&rim>3&&f()<(u<mec?c.sc*.35:c.sc*1.15)*(r.wec?.6:1)){ r.sc=r.m+3; r.nsc++; } } });
  if(r.sc&&!scPrima&&!r.fd) dico(r,'dir','Safety car in pista.',1);
  vivi=old.filter(x=>!x.out);
  if(!r.sc) for(let i=1;i<vivi.length;i++){ const x=vivi[i],y=vivi[i-1]; if(x.tot-y.tot<.75&&f()<.1*((r.co||{}).urto||1)*(x.t*y.t===0&&!x.gt&&!y.gt?attrito(x.t||y.t)*STG.foga(x,y):1)*(1+r.w*1.6)*(1.7-x.duello/100)/L*(x.modo>0&&x.mg?1.6:1)*(lap===1?7*PAR.ri(x)*Math.sqrt(PAR.ri(y)):1)) urto(r,x,y,f,vivi[i+1]); }
  if(r.fd&&r.sc&&!scPrima) DGA.ferma(r);
  seguiDanni(r,vivi); GOMM.giro1(r,vivi);
  if(!r.sprint) imprevisti(r,vivi);
  // decisioni ai box: le prende il muretto di ciascuna squadra
  const inBox={};
  vivi.forEach((x,i)=>{ let k=null,why=''; const me=x.t===0,s=x.st,v=bagK(x.k)?99:vitaG(r,x.k);
    // ai box si entra solo passando dal rettilineo di partenza
    const u0=(lap-1)/r.m-(x.gap+.35)/c.base-boxU(x.t),u1=u0+1/r.m,lin=Math.floor(u1),passa=lin>Math.floor(u0)&&lin>0,pr1=p=>1-Math.pow(1-cl(p,0,.97),1.8);
    x.fu++; const pl0=me&&x.pl?x.pl.slice():null;
    const rotta=x.dn&&(x.dn.gom>.1||x.dn.ala>(r.nos?.6:.3)||x.bn&&x.dn.ala>.1||r.wec&&(dv0(x,'sos')>.3||dv0(x,'pos')>.45||dv0(x,'fon')>.5||dv0(x,'rad')>.3));
    if(x.dn&&passa&&(fuoriD(r,x)||x.stop)){ ritiraD(r,x,x.stop?'meglio salvare la macchina':dv0(x,'sos')>.55?'sospensione rotta':'posteriore distrutto'); return; }
    if(me&&x.ordB&&passa&&!r.nos&&rim>r.m*.5){ x.linea=lin; k=x.ordB===1?mioK(r,x):x.ordB; x.ordB=0; why='Come concordato, montiamo '+NG[k]+'.'; if(x.dopo){ x.pl=x.dopo; x.dopo=null; } else if(!r.wec&&!bagK(k)){ const p=piano(r,x,rim,null); if(p&&p.s) x.pl=stops(r,x,p,lap); } }
    else if(rotta&&passa&&!(me&&x.stai>lap&&x.dn.gom<.1&&!x.bn)&&rim>r.m*.5){ x.linea=lin; k=r.w>.3?MET.kBag(r):r.wec||r.nos?'M':rim>vitaG(r,'M')?'H':'M'; why=(x.dn.gom>.1?'Foratura':x.dn.ala>.3?'Ala da cambiare':'Danni da riparare')+', montiamo '+NG[k]+'.'; if(!r.wec&&!r.nos){ const p=piano(r,x,rim,null); if(!bagK(k)&&p&&p.s){ k=p.s[0]; x.pl=stops(r,x,p,lap); } } }
    else if(r.wec){ if((passa||x.fu>=r.F*1.6)&&rim>r.m*.4){ x.linea=lin; const F=r.F,vuole=x.fu>=F-r.m*.5&&rim>1;
      const mb=MET.box(r,x,pr1,s,0); if(mb){ k=mb.k==='slick'?'M':mb.k; why=mb.k==='slick'?'Pista asciutta, si torna sulle slick.':mb.why; }
      else if(r.sc>1&&x.fu>F*.45&&rim>r.m&&f()<.15+s*.007){ k=r.w>.3?MET.kBag(r):'M'; why='Pieno sotto safety car, costa la metà.'; }
      else if(vuole){ k=r.w>.3?MET.kBag(r):rim<F&&f()<s/120?'S':f()<.3?'H':'M'; why='Pieno, gomme '+NG[k]+(x.eq?' e cambio pilota: sale '+cogno(S.drv[x.eq[(x.pi+1)%3]])+'.':'.'); } } }
    else if(passa&&rim>r.m*.5){ x.linea=lin;
      if(!bagK(x.k)&&r.w>.3||bagK(x.k)&&(r.w<.24||x.k==='I'&&r.w>.74||x.k==='W'&&r.w<.62)){ const mb=MET.box(r,x,pr1,s+(me&&!bagK(x.k)?S.eff.pio:0),me?r.dir.st*.05-.05:0); if(mb){ if(mb.k==='slick'){ if(r.nos) k='M'; else { const p=piano(r,x,rim,null); k=p.s[0]; x.pl=stops(r,x,p,lap); } why='Pista asciutta: '+NG[k]+' subito.'; } else { k=mb.k; why=mb.why; } } }
      else if(!bagK(x.k)&&!r.nos){
        const pr=x.pl&&x.pl[0];
        if(r.sc>1&&!(me&&x.man)&&rim>r.m&&x.age>v*.3&&f()<.2+s*.0065+(me?S.eff.sc:0)){ const p=piano(r,x,rim,null); k=p.s[0]; x.pl=stops(r,x,p,lap); why='Sosta sotto safety car, costa la metà.'; }
        else if(me&&!x.man&&pr&&!x.chB&&x.age/v>.92&&pr.l-lap>r.m&&!r.sc){ x.chB=1; dicoP(r,x,'le gomme sono andate, fatemi rientrare.',1); const re=staff('st'),si=x.age/v>1.02||f()<.3+relaz(re)/300; if(si){ const p=piano(r,x,rim,null); k=p.s[0]; x.pl=stops(r,x,p,lap); why='Il pilota ha ragione, anticipiamo: '+NG[k]+'.'; } else dico(r,'st','I dati dicono di resistere: se rientra ora finisce nel traffico.',1); }
        else if(me&&!x.man&&pr&&!x.rif&&lap>=pr.l-r.m/2&&!r.sc&&x.age/v<.7&&rim>r.m*2.5&&f()<x.ego*.3){ x.rif=1; pr.l+=r.m; dicoP(r,x,'le gomme vanno ancora, resto fuori un giro.',1); dico(r,'st',relaz(staff('st'))>55?'Va bene, si fida delle sue sensazioni e io mi fido di lui.':'Non era il piano. Se perdiamo posizioni sa di chi è la colpa.',0); }
        else if(pr&&(lap>=pr.l-r.m/2&&!r.sc||lap>=L-r.m*2)){ k=pr.k; x.pl.shift(); why='Sosta come da piano, '+NG[k]+'.'; }
        else if(pr&&!(me&&x.man)&&i>0&&vivi[i-1].fm&&vivi[i-1].fm>=lap-r.m&&x.tot-vivi[i-1].tot<26&&pr.l-lap<=L*.14&&x.age>v*.45&&f()<s*.009-.25){ k=pr.k; x.pl.shift(); why='Copriamo la sosta di '+vivi[i-1].sig+', '+NG[k]+'.'; }
        else if(x.age>v*1.22&&!(me&&x.man)&&rim>6&&f()<.5){ const p=piano(r,x,rim,null); k=p.s[0]; x.pl=stops(r,x,p,lap); why='Le gomme sono finite, '+NG[k]+'.'; }
      } else if(r.sprint&&!bagK(x.k)&&0){ }
    }
    // doppio pit stop: la seconda auto aspetta
    if(k&&me&&x.stai>lap&&!(r.wec&&x.fu>=r.F*1.02)&&!(x.dn&&x.dn.gom>.1)&&!/concordato/.test(why)){ k=null; if(pl0){ x.pl=pl0; if(x.pl[0]&&x.pl[0].l<=lap+r.m) x.pl[0].l=lap+r.m; } }
    if(k){ x.box={k,why,q:inBox[x.t]?3.5:0}; inBox[x.t]=1; } });
  // tempi sul giro
  vivi.forEach(x=>{ const p=x.modo&&x.mg?x.modo:0; if(x.mg&&--x.mg===0) x.modo=0;
    let t; const deg=bagK(x.k)?x.age*.02:GO[x.k].p*(57/L)*.9+degr(r,x.k,x.age)*(1.12-x.gom*.002);
    const w=r.w, wet=MET.tempo(r,x); const bg=(90-x.bagn)*.02*Math.min(1,w*2);
    const mp=MP[x.mp]; x.puro=x.b+deg+wet+bg+mp[0]-(p>0?.28:p<0?-.24:0); t=c.base+x.puro+gau(f)*.17*((r.co||{}).var||1)+((r.co||{}).h&&x.k==='H'?r.co.h:0)+(x.cal>lap?.25:0); if(x.gira){ t+=x.gira; x.gira=0; } if(lap===1) t+=5+(x.pos*.12)+gau(f)*.45+PAR.tempo(x,f);
    if(x.dn) t+=perdD(r,x)*(r.sc?0:1); if(r.sc) t=c.base*1.32; x.age+=r.sc?.35:(p>0?1.45:p<0?.68:1)*mp[1]*(x.dn?usuD(x):1);
    if(x.box){ const s=x.bx,b0=r.wec?52:2; let st=b0+(100-s)*(r.wec?.09:.017)+Math.abs(gau(f))*(r.wec?1.2:.18); const vic=!r.sc&&vivi.some(y=>y!==x&&!y.gt&&Math.abs(y.tot-x.tot)<2.6),ris=vic&&f()<.25+x.cz*.6; st+=(ris?-.2:.1)*(r.wec?4:1); const err=f()<(.02+(100-s)*.0013)*(ris?2.1:.55); if(err) st+=(1.5+f()*5)*(r.wec?2:1); let gar=0; if(x.dn){ if(x.dn.ala>.1) st+=r.wec?11:6.5; if(dv0(x,'rad')>.1&&!r.wec){ st+=1.6; x.dn.rad*=.45; if(x.t===0) dico(r,'mec','Tolti i detriti dalle prese d’aria di '+x.sig+': le temperature dovrebbero scendere.',1); } if(r.wec){ gar=[['sos',.3,170],['pos',.45,120],['fon',.5,150],['rad',.3,140]].reduce((a,[q,m,g])=>{ if(dv0(x,q)>m){ a+=g*(.5+dv0(x,q)*.7); x.dn[q]=.04; } return a; },0); if(gar) dico(r,x.t===0?'mec':'dir',x.t===0?x.sig+' in garage: servono circa '+Math.round(gar/60)+(gar<90?' minuto':' minuti')+' per ripararla.':nomeX(x)+' portata in garage per riparazioni.',x.t===0); } x.rip=lap; x.dn.ala=x.dn.gom=0; x.bn=0; } t+=gar; t+=(c.box+(r.wec?14:0))*(r.sc?.5:1)+st-b0+x.box.q; x.fu=0; if(x.eq){ x.pi=(x.pi+1)%3; x.b=passo(x.t,x.eq[x.pi],c)+x.rf; } x.pit=1; x.fm=lap; x.soste.push({l:lap,s:st,k:x.box.k,err,sc:!!r.sc,pp:x.pos});
      if(x.t===0){ dico(r,'st',x.sig+' ai box. '+x.box.why,1); dico(r,'mec',(ris?'C’è un avversario vicino, rischiamo la sosta veloce. ':vic?'Avversario vicino, ma vado sul sicuro. ':'Nessuna fretta, sosta sicura. ')+(err?'Dado bloccato! ':'')+fmt(st)+' secondi per '+x.sig+'.',err?1:0); poi(r,{s:x.d}); }
      x.kp=x.k; x.k=x.box.k; x.used.add(x.k); x.age=TRN.monta(r,x,x.k); x.box=null; x.nota='Sosta'; x.nt=2; }
    settori(r,x,t,x.pit); x.nuovo=x.tot+t; });
  // sorpassi, dall'alto in basso
  const res=[]; vivi.forEach(x=>{ let t=x.nuovo,k=res.length;
    while(k>0){ const y=res[k-1]; if(t>=y.nuovo+.22) break;
      let ok; const mate=x.t===y.t;
      if(x.gt!==y.gt){ if(t<y.nuovo){ k--; continue; } break; }
      if(x.pit||y.pit||(lap===1&&f()<.5)) ok=t<y.nuovo; else if(r.sc) ok=false;
      else { const adv=y.puro-x.puro; let p=cl(.42+((r.co||{}).sor||0)-c.diff*.46-(y.mp==='def'?.08:0)+(x.mp==='atk'?.05:0)+adv*.95+(x.duello-y.duello)*.006,.015,.95);
        if(r.swap&&r.swap[0]===x.d&&r.swap[1]===y.d){ p=1; r.swap=null; }
        if(mate&&x.t===0&&r.gela) p=Math.min(p,.02);
        if(mate&&x.t===0&&r.dir.pil){ const fav=S.teams[0].drv[r.dir.pil-1]; p=x.d===fav?Math.max(p,.85):Math.min(p,.02); }
        ok=t<y.nuovo+.2&&f()<p; if(ok){ r.sorT=(r.sorT||0)+1; if(x.t===0&&!mate) { dico(r,'ip',x.sig+' passa '+y.sig+(k<=3&&!r.wec?' ed è '+k+'°!':'!'),0); poi(r,{p:[x.d,y.d]}); x.spd=y.d; x.spl=lap; x.nota='Sorpasso'; x.nt=2; x.sor=(x.sor||0)+1; } else if(k===1&&lap>1) { dico(r,'dir',nomeX(x)+' passa in testa.',0); poi(r,{p:[x.d,y.d]}); } t=Math.min(t,y.nuovo-.15);} }
      if(ok) k--; else { t=Math.max(t,y.nuovo+.25+f()*.35); break; } }
    x.nuovo=t; res.splice(k,0,x); for(let j=k+1;j<res.length;j++) if(res[j].nuovo<res[j-1].nuovo+.2) res[j].nuovo=res[j-1].nuovo+.2+f()*.1; });
  if(r.sc&&!r.vsc){ const gt=res.filter(x=>x.gt); gt.forEach(x=>res.splice(res.indexOf(x),1)); for(let i=1;i<res.length;i++){ const g=res[i].nuovo-res[i-1].nuovo; if(g>c.base*.8) continue; if(!res[i].pit&&!res[i-1].pit) res[i].nuovo=res[i-1].nuovo+Math.min(g,Math.max(.6,g*.68)); else res[i].nuovo=res[i-1].nuovo+Math.min(g,Math.max(.6,g*.75)); }
    gt.forEach(x=>{ x.nuovo=res[0].nuovo+x.gap+(x.pit?c.box*.5:0); res.push(x); }); res.sort((a,b)=>a.nuovo-b.nuovo);
    if(scPrima) r.sc--; if(!r.sc) dico(r,'dir','La safety car rientra, si riparte.',1); } else if(r.sc){ if(scPrima) r.sc--; if(!r.sc){ r.vsc=0; dico(r,'dir','Fine della virtual safety car, si riparte.',1); } }
  if(r.swap&&f()<.2){ const [b,a]=r.swap.map(d=>res.find(x=>x.d===d)); const ia=res.indexOf(a),ib=res.indexOf(b); if(a&&b&&ib===ia+1){ const t=a.nuovo; a.nuovo=b.nuovo; b.nuovo=t; res[ia]=b; res[ib]=a; r.swap=null; } }
  res.forEach((x,i)=>{ x.tot=x.nuovo; x.gp=x.gap; x.gap=x.tot-res[0].tot; x.pos=i+1; });
  MET.rossa(r,res); STG.commissari(r); if((lap>=L||r.basta)&&res.some(x=>x.pen)){ res.forEach(x=>{ if(x.pen){ x.tot+=x.pen; x.nota='+'+x.pen+' s'; x.nt=99; } }); res.sort((a,b)=>a.tot-b.tot); const z=res[0].tot; res.forEach((x,i)=>{ x.gap=x.tot-z; x.pos=i+1; }); }
  if(lap>=L||r.basta){ r.fine=true; const m=res[0]; dico(r,'dir','Bandiera a scacchi: vince '+(r.wec&&!m.gt?S.teams[m.t].nome+' con la ':'')+nomeX(m)+'.',1); poi(r,{f:1}); }
  PAR.dopo(r); GOV.tappa(r); radioP(r,scPrima,wP);
}
// posizione in pista di ogni auto, in giri percorsi dalla partenza. a = giri percorsi dal primo, q = parte già corsa del tratto
function posizioni(r,a,q){ const b=r.c.base,da=Math.max(0,a-(r.pa??a)); r.pa=a; r.cars.forEach(x=>{ if(x.out){ if(x.vu==null) x.vu=0; return; }
  const g=x.gp+(x.gap-x.gp)*q, B=a-(g+.35)/b, pv=x.vu;
  if(x.fm&&x.hl!==x.fm){ x.hl=x.fm; x.ho=x.gp; x.bu=x.linea+boxU(x.t); }
  if(x.bu!=null){ const A=a-(x.ho+.35)/b; x.fermo=A>=x.bu&&B<x.bu; x.vu=A<x.bu?A:Math.max(x.bu,B); if(B>x.bu+.045){ x.bu=null; x.fermo=false; } } else x.vu=B;
  if(pv!=null) x.vu=cl(x.vu,pv,pv+da*1.9); }); } // mai indietro, mai a velocità impossibili
const nomeX=x=>x.gt?S.gt[-1-x.t].nome:S.drv[x.d].nome;
const classGara=(r,gt=0)=>{ const l=r.cars.filter(x=>!!x.gt===!!gt); return l.filter(x=>!x.out).sort((a,b)=>a.tot-b.tot).concat(l.filter(x=>x.out).sort((a,b)=>b.out-a.out)); };
function punti(r,tab){ const o=classGara(r); o.forEach((x,i)=>{ if(x.out) return; const p=Math.round((tab[i]||0)*(r.c.pm||1)),d=S.drv[x.d],t=S.teams[x.t]; d.pun+=p; if(d.eq) d.eq.forEach(q=>S.drv[q].pun+=p); t.pun+=p; if(!r.sprint){ if(i===0){ d.vitt++; t.vitt++; } if(i<3) t.pod++; } }); if(r.wec) classGara(r,1).forEach((x,i)=>{ if(!x.out) S.gt[-1-x.t].pun+=Math.round((tab[i]||0)*(r.c.pm||1)); }); return o; }
function finisciSprint(r){ const o=punti(r,PUNTI_SP); S.wk.spr=o.map(x=>({d:x.d,t:x.t,out:x.out?1:0})); }

function finisciGara(r){ // punti, soldi, pagelle, cantieri: tutto quello che cambia dopo la bandiera
  const o=punti(r,PUNTI), c=circ(), me=o.map((x,i)=>({x,p:i+1})).filter(z=>z.x.t===0), v=[], add=(k,n,t)=>v.push({k,v:cl(Math.round(n),3,10),t});
  const fin=me.filter(z=>!z.x.out), pt=me.reduce((a,z)=>a+(z.x.out?0:Math.round((PUNTI[z.p-1]||0)*(c.pm||1))),0)+(S.wk.spr||[]).reduce((a,x,i)=>a+(x.t||x.out?0:PUNTI_SP[i]||0),0);
  const sst=me.flatMap(z=>z.x.soste), avg=sst.length?sst.reduce((a,s)=>a+s.s,0)/sst.length:0, err=sst.find(s=>s.err);
  // stratega: quanto il risultato supera ciò che dicevano auto e griglia
  const att=o.slice().sort((a,b)=>a.b-b.b); const delta=fin.length?fin.reduce((a,z)=>a+((z.x.g+att.indexOf(z.x)+1)/2-z.p),0)/fin.length:0; const sc=sst.filter(s=>s.sc).length;
  if(fin.length) add('st',6.3+delta*.45+sc*.7+gau(r.f)*.3,sc?'Ha colto al volo la safety car':delta>1.5?'Strategia che vale '+Math.round(delta)+' posizioni':delta<-1.5?'La strategia ci è costata posizioni':'Piano corretto, senza sorprese');
  const ga=me.reduce((a,z)=>a+z.x.g,0)/2, gq=me.reduce((a,z)=>a+att.indexOf(z.x)+1,0)/2;
  add('ip',6.5+(gq-ga)*.45+(staff('ip').int-60)*.012+gau(r.f)*.3,gq-ga>1.2?'Qualifica oltre il valore dell’auto':gq-ga<-1.2?'In qualifica si poteva fare di più':'Weekend pulito, assetto giusto');
  if(sst.length) add('mec',r.wec?9.6-(avg-52.6)*.75:9.6-(avg-2.1)*2.3,err?'Dado bloccato: '+fmt(err.s)+' secondi':'Media soste '+avg.toLocaleString('it-IT',{maximumFractionDigits:2,minimumFractionDigits:2})+' secondi');
  const gu=me.find(z=>z.x.mot==='guasto'); add('pu',gu?3.5:7+(eff(staff('pu'))-70)*.06,gu?'Motore rotto per '+gu.x.sig:'Nessun problema al motore');
  v.forEach(p=>{ dInt(p.k,p.v>=8?3:p.v<=4?-4:p.v===5?-1:1); });
  const spo=sponsorGara(me,pt,r.nov=[]),mer=vendi(me,pt),obS=STG.fineGara(me,r,o,r.nov),puC=REA.fine(me,r,r.nov);
  // soldi
  const inc=[[GOV.spec()?'Contributi e premi':'Diritti TV e premi',r2((3.2+(1-(S.prevPos-1)/(NT()-1))*4.2)*FE*TVD.soldi()-(GOV.spec()?(S.cat==='f3'?10:11.5)/NR():0))],['Sponsor sulla vettura',spo.fissi],['Bonus sponsor',spo.bonus],['Richieste degli sponsor',obS],['Merchandising',mer],['Quota dagli store ufficiali',STW.team()],...(CLI.entra()?[['Partner dalle corse clienti',CLI.entra()]]:[]),['Partner minori',r2((.25+eff(staff('com'))*.012+S.fid*.003)*FE)],['Bonus risultati',r2(pt*.11*FE/(c.pm||1))],['Museo e visitatori',r2(liv('vis')*.35*FE)]];
  const sp=[['Gestione',-GEST],['Stipendi tecnici',-r2(salTec()/NR())],['Stipendi piloti',-r2(pilMiei().reduce((a,d)=>a+S.drv[d].sal,0)/NR())],['Manutenzione sede',-manut()]]; if(CLI.costo()) sp.push(['Reparto corse clienti',-CLI.costo()]); if(costoViv()) sp.push(['Vivaio',-costoViv()]); if(RIS.costo()) sp.push(['Terzo pilota',-r2(RIS.costo()/NR())]); if(S.cat==='f1'){ sp[0][1]=r2(-(GEST-PEZ.B0/NR())); sp.push(['Fornitori dei componenti',-r2(PEZ.anno()/NR())]); } if(SCO.costo()) sp.push(['Osservatori',-SCO.costo()]); if(PGI.costo()) sp.push(['Programma giovani',-r2(PGI.costo()/NR())]); SAT.s().p.forEach(x=>(x.v<0?sp:inc).push([x.r==='madre'?'Satellite '+x.sq:'Accordo con '+x.sq,x.v])); if(REA.costoF()) sp.push(['Fornitura motori',-REA.costoF()]); if(REA.progM()) sp.push(['Programma motore',-REA.progM()]);
  { const cd=me.reduce((a,z)=>a+(z.x.cd||0),0); if(cd>.02){ sp.push(['Riparazione dei danni',-r2(cd*FE*dif().dan)]); S.cap+=r2(cd*FE*dif().dan); } }
  const pr=pt>0?[...RK.map(staff),...pilMiei().map(d=>S.drv[d])].filter(p=>p.bon).reduce((q,p)=>q+p.sal,0)/NR()*.3:0; if(pr) sp.push(['Premi sui risultati',-r2(pr)]);
  { const l=pilMiei().map(d=>S.drv[d]),pg=l.filter(d=>d.st==='prima'); l.forEach(d=>{ if(d.st==='seconda') d.mor=cl(d.mor-.6,0,100); if(d.st==='prima'&&pg.length>(C().wec?2:1)) d.mor=cl(d.mor-1.5,0,100); }); }
  if(MER.doti()) inc.push([GOV.spec()?'Quota portata dai piloti':'Sponsor personali dei piloti',r2(MER.doti()/NR())]); const conti=inc.concat(sp).filter(z=>z[1]); S.soldi+=conti.reduce((a,z)=>a+z[1],0); S.cap+=GEST+PEZ.diff()+REA.costoF()+salTec()/NR();
  // fiducia e reputazione personale
  const best=fin.length?Math.min(...fin.map(z=>z.p)):20, tg=S.obb*1.5+1, vel=Math.sqrt(24/NR()); let df=cl((tg-best)*.55,-2.5,5)*vel; if(df<0) df*=dif().giu; if(S.soldi<0) df-=5*dif().giu; const pf=S.fid; S.fid=cl(S.fid+df,0,100);
  const rp=S.io.rep; S.io.rep=cl(rp+cresce((cl((tg-best)*.13,-.7,1.3)+(best===1?1:0)+(best<=3?.3:0))*vel),0,100); S.io.guad=Math.round((S.io.guad*1+S.io.contr.sal/NR())*1000)/1000;
  // piloti e tecnici
  me.forEach(z=>{ const d=S.drv[z.x.d]; d.mor=cl(d.mor+(z.x.out?-4:cl((z.x.g-z.p)*.8+(z.p<=10?2:-1),-6,8)),0,100); (d.eq||[d.id]).forEach(q=>{ const e=S.drv[q]; if(d.eq) e.mor=d.mor; if(e.eta<26) e.ritmo=cl(e.ritmo+(.03+liv('aca')*.035+(ab('tal')-4)*.008)*24/NR(),0,97); }); });
  RK.forEach(k=>{ dSta(k,8-liv('ben')*1.4); const p=staff(k); p.sta=cl(p.sta-2,0,100); if(p.sta>75) dInt(k,-3); if(p.int>55) dInt(k,-2); }); if(RK.some(k=>staff(k).car==='leader')) RK.forEach(k=>dInt(k,1));
  S.ult={v:Object.fromEntries(v.map(q=>[q.k,q.v])),avg,guasto:me.some(z=>z.x.mot==='guasto'),me:me.map(z=>({d:z.x.d,p:z.p,g:z.x.g,out:!!z.x.out}))}; v.forEach(q=>{ if(q.v>=9) ricorda(staff(q.k),'Una gara da 9',2); if(q.v<=4) ricorda(staff(q.k),'Una gara storta',-1); }); me.forEach(z=>pilotiDi(z.x.d).forEach(d=>{ if(!z.x.out&&z.p<=3) ricorda(d,'Un podio insieme',4); if(z.x.mot==='guasto') ricorda(d,'L’auto mi ha lasciato a piedi',-3); })); S.eff=eff0();
  S.box=Math.max(0,S.box-3); S.sim=Math.max(0,S.sim-8);
  // reparti, cantieri, rivali
  const nov=r.nov; S.prog.forEach(p=>p.m--); S.prog.filter(p=>p.m<=0).forEach(p=>{ if(GOV.spec()) return GOV.fineLavoro(p,nov); const [a,b]=guadagno(p.area,p.z); S.pezzi.push({area:p.area,g:r1(a+R()*(b-a)),z:p.z}); nov.push('Nuovo pezzo pronto: '+AREE[p.area].toLowerCase()); }); S.prog=S.prog.filter(p=>p.m>0);
  if(S.cantiere&&--S.cantiere.m<=0){ const k=S.cantiere.k; S.sede[k].l++; nov.push(SEDE.find(e=>e.k===k).n+': lavori finiti, livello '+S.sede[k].l); S.cantiere=null; }
  // le squadre di vertice inseguono chi ha l'auto migliore
  const mxA=Math.max(...S.teams.map(mediaT)),ins=t=>quota(S.cat,t)>.55?1.25+cl((mxA-mediaT(t))/1.7,0,3.8):1;
  S.teams.forEach((t,i)=>{ if(GOV.spec()) return i?GOV.cresciSpec(t):0; const kI=i?VOT.svil(t)*AUT.riv(t)*ins(t)*(quota(S.cat,t)>.5?1+(S.dom||0)*DOM[3]:1)*(S.cat==='wec'?.62:1):1; if(i) for(let a=0;a<4;a++) t.auto[a]=cl(t.auto[a]+kI*R()*.27*C().dev*24/NR()*(.6+posSq(i)/NT()*.99)*(a===3?.7:1)*[.8,1,1.15][S.diff],0,97); });
  S.wk.ris={o:o.map(x=>({d:x.d,t:x.t,out:x.out,mot:x.mot,g:x.g,gap:x.gap,n:x.soste.length,so:x.soste.map(s=>s.k).join('')})),gt:r.wec?classGara(r,1).map(x=>({n:S.gt[-1-x.t].nome,c:S.gt[-1-x.t].col,out:x.out})):null,me:me.map(z=>({d:z.x.d,p:z.p,g:z.x.g,out:z.x.out?gv(r,z.x.out):0,mot:z.x.mot,sor:z.x.sor||0,n:z.x.soste.length,dst:z.x.dst||null,cd:r2((z.x.cd||0)*FE*dif().dan)})),pt,v,conti,fid:Math.round(S.fid-pf),nov};
  S.wk.ris.via=r.parE||[]; GEN.gara(); GEN.dopoGara(r);  GOV.raccogli(r,me,o); PAN.mie(r,o); GOMM.dopo(r); PAS.dopo(r); STW.dopo(); DUE.gara(r,o); S.ulO=o.filter(x=>!x.gt).map(x=>S.teams[x.t]?S.teams[x.t].nome:''); memoria(r,me,pt); S.wk.ris.dec=bilancioDec(r); STG.dopoGara(r,o); CAS.gara(me,nov); VER.dopo(r,o);
  { const q=o.map((x,i)=>({x,p:i+1})).filter(z=>!z.x.out).sort((a,b)=>(b.x.g-b.p)-(a.x.g-a.p))[0]; if(q&&q.x.g-q.p>3&&(!S.rim||S.rim.a!==S.anno||q.x.g-q.p>S.rim.g-S.rim.p)) S.rim={a:S.anno,d:q.x.d,g:q.x.g,p:q.p,c:c.luogo}; }
  S.storia.push({gp:c.gp,p:me.map(z=>z.x.out?0:z.p),pt});
  ricambi(r,me,nov); S.wk.st='dopo'; if(S.fid<=0){ if(S.diff===0&&S.stag===1) S.fid=8; else S.wk.licenziato=true; }
}
// dopo una botta forte i pezzi nuovi possono mancare: alla gara dopo quella macchina corre con una versione vecchia
function ricambi(r,me,nov){ S.ric=null; if(r.wec||S.round+1>=NR()) return; for(const z of me){ const d=z.x.dst||{},g=z.x.out&&z.x.mot==='incidente'?.38:Math.max(d.fon||0,d.pos||0)>.6?.3:0; if(g&&r.f()<g-liv('off')*.04&&!S.ric){ S.ric={d:z.x.d,g:S.round+1,v:.09}; nov.push('Ricambi finiti: alla prossima gara '+z.x.sig+' corre con il fondo vecchio, circa un decimo al giro in meno'); } } }
function avanti(){ // chiude il weekend e passa alla gara dopo
  GOV.chiudiB(); GOV.usaOre(); STG.turno();  const lic=S.wk.licenziato,ri=S.wk.ris; MER.riponi(); S.riv=(S.riv||[]); S.round++; VER.turno(lic); RIT.pre(ri); if(!lic) MER.turno(); if(!lic){ OBI.gara(ri); RIS.turno(); PGI.turno(); SAT.turno(); DUE.turno(); CDA.turno(); VOT.turno(); PEZ.turno(); ANN.dopo(); FIA.turno(); SCO.turno(); } REA.rientro(); ACC.turno(ri); if(!lic) AUT.turno(); if(!lic) CLI.turno(); if(!lic) vivTurno(); if(S.round<NR()) PAN.avanza(); if(S.round%Math.max(2,Math.round(NR()/6))===0) mkMercato(); if(S.round>=NR()){ S.inverno=true; fineAnno(lic); } else { nuovoTurno(); if(lic) licenzia(); else { cercaOfferte(); pensaTutti(); mercatoVivo(); stampa(ri); rivaliMuovono(); notizia(); passoArco(); STG.dopoTurno(); REA.turno(); GOV.turno(ri); GEN.turno(ri); RIT.turno(ri); } } }
function fineAnno(lic){ const p=posSq(0),op=ordPil(),cam=op[0]; const premio=r1((NT()+1-p)/NT()*17.6*C().eur); simulaAltre(); S.soldi+=premio; const tiene=budgetT(S.cat,T0())*1.3; const div=S.soldi>tiene?r1((S.soldi-tiene)*.65):0; S.soldi=r1(S.soldi-div); const ok=p<=S.obb; if(GOV.spec()) T0().st=cl((T0().st||72)+(atteso(0)-p)*.5+(p===1?1:0),52,92); S.fid=cl(S.fid+(ok?14:-22),0,100);
  S.campioni[S.cat]={sq:S.teams[ordSq()[0]].nome,pil:cam.d.nome}; S.albo.push({anno:S.anno,cat:S.cat,mia:T0().nome,p,pun:T0().pun,vitt:T0().vitt,sq:S.teams[ordSq()[0]].nome,pil:cam.d.nome}); S.prevPos=p; ordSq().forEach((i,k)=>S.teams[i].pp=k+1);
  const io=S.io,cr=io.car[io.car.length-1]; if(cr) Object.assign(cr,{a:S.anno,p,pt:T0().pun,vt:T0().vitt}); io.rep=cl(io.rep+cresce(cl((S.obb-p)*2.6,-9,11)+(p===1?9:0)+(T0().drv.includes(cam.d.id)?5:0)),2,100);
  S.scad=[...RK.filter(k=>--staff(k).con<=0).map(k=>['t',k]),...pilMiei().filter(d=>--S.drv[d].con<=0).map(d=>['p',d])]; MER.clausole();
  svendi(); S.offP=[]; S.prop=[];
  S.bil={p,premio,ok,obb:S.obb,div}; S.io.punti=(S.io.punti||0)+(ok?2:1); if(S.fid<=0) lic=true;
  io.contr.anni=lic?0:io.contr.anni-1; io.scad=io.contr.anni<=0?1:0; S.lic=lic?1:0; if(lic) io.rep=cl(io.rep-8,3,100);
  if(S.futuro){ S.off=[]; io.scad=0; } else { const mv=serveT(S.cat,T0()); S.off=genOfferte(io.scad?4:3,false,[T0().nome],Object.keys(CAT)).filter(o=>io.scad||simpT(o.cat,sqO(o))>=-2&&serveT(o.cat,sqO(o))>mv+1); if(io.scad&&!lic&&S.fid>=30){ const o=offerta(S.cat,T0(),false); o.sal=rs(Math.max(o.sal,io.contr.sal*(ok?1.15:.95))); S.off.unshift(conClau(o)); } }   STO.chiudi(); FIA.chiudiAnno(); FIA.elezioni(); if(S.feP){ io.scad=0; S.off=[]; S.lic=0; } }
const DOM=[1.6,1.35,2.6,.3];
function nuovoAnno(){
  GEN.fineAnno(); DEB.fine(); RIS.anno(); INJ.anno(); GOV.primaAnno(); REA.assegna(); REA.archivia(); S.rit0=ritiriFine(); chiudiContratti(); MER.anno(); ACC.anno();
  promozioni(); PGI.anno(); mercatoRivali(); GOV.ricambio();
  // chi domina diventa il bersaglio: i rivali investono, copiano e si rinforzano
  { const p=S.bil?S.bil.p:9; S.dom=cl((S.dom||0)+(p===1?[.6,1,1.15][S.diff]:p===2?.3:p>4?-1:-.4),0,5); }
  const e=eff(staff('dt'));
  const mg=1; Object.keys(CAT).forEach(k=>mondo(k).forEach((t,i)=>{ if(k!==S.cat) i=i+1; else if(i){ const m=76+quota(k,t)*12+S.dom*DOM[2]; for(const z of ['st','ip','box']) t[z]=cl(Math.round(t[z]+(m-t[z])*.35+gau(R)*2),50,97); } t.pun=t.vitt=t.pod=0; for(let a=0;a<4;a++){ const q=i?gau(R)*3*CAT[k].dev+(k===S.cat&&mg&&quota(k,t)>.55?S.dom*DOM[0]:0):gau(R)*2+(e-72)*.12+liv('gal')*.5-S.dom*DOM[1]; t.auto[a]=cl(72+(t.auto[a]-72)*.68+q+(a===3?4:0),50,95); } })); S.gt.forEach(g=>{ g.pun=0; g.liv=cl(g.liv+gau(R)*3,72,90); });
  Object.values(S.drv).forEach(d=>{ d.pun=d.vitt=0; if(d.eq) return; d.eta++; const aca=pilMiei().includes(d.id)?liv('aca')*.35:0; d.ritmo=cl(d.ritmo+(d.eta<25?Math.max(0,(d.pot||d.ritmo+3)-d.ritmo)*.24+R()*.7+aca:d.eta>35?-R()*1.5:0),50,97); });
  mondo('wec').forEach(t=>t.drv.forEach(agg)); pulisci();
  const sc=scadSponsor();
  RK.forEach(k=>{ staff(k).sta=10; staff(k).eta++; });
  PEZ.omoAnno(); S.anno++; VOT.anno(); PEZ.nuovoAnno(); GOMM.anno(); AUT.anno(); CLI.anno(); PAS.anno(); STW.anno(); TVD.anno(); ANN.anno(); imposta(); S.stag++; S.round=0; S.cap=0; S.pre=[]; S.persi={}; S.vend={}; RK.forEach(k=>staff(k).chR=0); pilMiei().forEach(d=>S.drv[d].chR=0); S.scad=[]; S.bil=null; S.inverno=false; S.storia=[]; S.off=[]; if(S.futuro){ const o=S.futuro; S.futuro=null; passa(o); } else { S.io.car.push({anno:S.anno,cat:S.cat,sq:T0().nome,da:0}); S.obb=cl(obbPer(atteso(0))+(S.io.contr.soft||0),1,NT()-1); S.fid=Math.max(S.fid,40); mkMercato(); } S.lic=0; STG.cambioRegole(); REA.annoF(); REA.annoP(); GOV.dopoAnno(); GEN.nuovoAnno(); RIT.anno(); SAT.anno(); nuovoTurno(); pensaTutti(); vivAnno(); STG.chiedono(); SCO.anno(); FIA.anno();
}
// dalla versione 45 categorie, piste e gare hanno nomi nostri: le carriere vecchie si aggiornano da sole
const NOMI45={"Suzuka": "Nagoya", "Sakhir": "Manama", "Interlagos": "San Paolo", "Silverstone": "Northampton", "Spa": "Stavelot", "Spielberg": "Stiria", "Hungaroring": "Budapest", "Zandvoort": "Haarlem", "Monza": "Brianza", "Imola": "Faenza", "Montmeló": "Barcellona", "Marina Bay": "Singapore", "Yas Marina": "Abu Dhabi", "Lusail": "Doha", "Le Mans": "Alençon", "Fuji": "Gotemba", "Portimão": "Algarve", "Nürburgring": "Coblenza", "Sepang": "Kuala Lumpur", "Kyalami": "Johannesburg"};
function nomi45(s){ if(!s||s.nm45) return s; let j=JSON.stringify(s); const k=Object.keys(NOMI45).sort((a,b)=>b.length-a.length).join('|'); j=j.replace(new RegExp('(^|[^\\p{L}\\p{N}])('+k+')(?![\\p{L}\\p{N}])','gu'),(_,a,b)=>a+NOMI45[b]).replace(/Tramontana F1/g,'Tramontana Racing').replace(/Prisma F4/g,'Prisma Giovani').replace(/Formula 1/g,'Serie Uno').replace(/Formula 2/g,'Serie Due').replace(/Formula 3/g,'Serie Tre').replace(/Formula 4/g,'Serie Quattro').replace(/\bGP (?=[A-ZÀ-Ý])/g,'Trofeo '); const n=JSON.parse(j); for(const q of Object.keys(s)) delete s[q]; Object.assign(s,n); s.nm45=1; return s; }
function aggiorna(s){ nomi45(s); const v=S; S=s; GOV.adatta(); imposta(); if(s.round&&s.io) PAN.avanza(1); S=v; return s; }
if (typeof module!=='undefined') Object.assign(globalThis,{getS:()=>S,getCAL:()=>CAL,mondo,serveT,simpT,sqO,pilMiei,NR,circ,r1,r2,rs,R,cl,gau,mkStaff,RK,liv,staff,imposta,mediaT,quota,C,T0,S_:0,prog,nuova,qualifica,aggiorna,tratta,firma,atteso,simpatia,disponibile,nuovaGara,giro,posizioni,gv,giriGara,classGara,finisciGara,finisciSprint,avanti,avvia,monta,costruisci,attivita,posSq,capLibero,mediaAuto,slotProg,nuovoAnno,eff,intesaMedia,applica,epi,fxTesto});
