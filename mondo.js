// Le altre serie che vivono in parallelo, il vivaio dei piloti, gli equipaggi Endurance e gli sponsor.
const cogno=d=>d.eq?d.nome:d.nome.split(' ').slice(1).join(' ')||d.nome;
const pilMiei=()=>T0().drv.flatMap(d=>S.drv[d].eq||[d]);
function metti(slot,id){ if(C().wec){ const e=S.drv[T0().drv[Math.floor(slot/3)]]; e.eq[slot%3]=id; agg(e.id); } else T0().drv[slot]=id; }
// l'equipaggio prende la media dei suoi tre piloti
function agg(id){ const e=S.drv[id],q=e.eq.map(x=>S.drv[x]),m=k=>q.reduce((a,x)=>a+x[k],0)/3; for(const k of ['ritmo','duello','gomme','bagn','mor']) e[k]=Math.round(m(k)*10)/10; }
const cresce=v=>v>0&&S.io.rep>C().tetto?v*.25:v; // in Serie Tre e Serie Due la fama arriva fino a un certo punto
const flat=t=>t.drv.flatMap(d=>S.drv[d]&&S.drv[d].eq||[d]);
const serieDi=id=>Object.keys(CAT).find(k=>mondo(k).some(t=>flat(t).includes(id))||(k===S.cat?S.liberi:S.lib[k]||[]).includes(id));
const inUso=(id,soloSq)=>Object.keys(CAT).some(k=>mondo(k).some(t=>flat(t).includes(id))||!soloSq&&(k===S.cat?S.liberi:S.lib[k]||[]).includes(id));
const siglaL=c=>{ const t=c.normalize('NFD').replace(/[^A-Za-z]/g,'').toUpperCase(),us=new Set(Object.values(S.drv).map(d=>d.sig)); for(let i=2;i<t.length;i++) if(!us.has(t.slice(0,2)+t[i])) return t.slice(0,2)+t[i]; return t.slice(0,3); };
function genPil(k,lv=.5){ const c=CAT[k],f=R()<.16,id='g'+(++S.uid),us=new Set(Object.values(S.drv).map(d=>d.nome.split(' ').pop())),lc=CP.filter(c=>!us.has(c)),n=pick(f?NP.f:NP.m)+' '+pick(lc.length?lc:CP),eta=c.eta[0]+Math.floor(R()*(c.eta[1]-c.eta[0]+1)),ri=Math.round(cl(c.pil[0]+lv*(c.pil[1]-c.pil[0])+gau(R)*2.6,c.pil[0]-3,c.pil[1]+1)),st=()=>Math.round(cl(ri+gau(R)*6,50,95));
  S.drv[id]={id,nome:n,naz:pick(NAZ),eta,ritmo:ri,duello:st(),gomme:st(),bagn:st(),sal:Math.max(.01,r2((SALK[k][0])+Math.pow(cl((ri-c.pil[0])/(c.pil[1]-c.pil[0]),0,1.1),SALK[k][2])*SALK[k][1]*(k==='f1'?.3:.9))),con:1+Math.floor(R()*2),mor:65,pun:0,vitt:0,g:f?'f':'m',
    pot:Math.round(cl(ri+(eta<25?4+R()*(k==='f3'?27:k==='f2'?18:6):0),ri,96)),sig:siglaL(n.split(' ').pop()),look:look(R)}; return id; }
let nEq=0; function genEq(ids,num){ const id='e'+(++S.uid); S.drv[id]={id,eq:ids,nome:'N. '+num,naz:'',sig:'#'+num,eta:30,pun:0,vitt:0,sal:0,con:9,look:[0,0,0]}; agg(id); return id; }
function creaMondi(){ // S2, S3 e Endurance nascono insieme alla Serie Uno
  for(const k of ['f3','f2','wec']){ const q=SQ2[k]; const num=[7,8,15,16,50,51,5,6,93,94,2,3,35,36,38,12,20,99];
    S.mondi[k]=q.map((t,i)=>{ const L=t[4],sp=CAT[k].dev<.7,a=()=>Math.round(cl((sp?74+(L-72)*.5:77+(L-77)*.82)+gau(R)*1.5,50,95)),lv=(L-64)/(k==='wec'?27:21),st=Math.round(k==='wec'?L-3:58+(L-65)*.9);
      const o={nome:t[0],naz:t[1],col:t[2],acc:t[3],auto:[a(),a(),a(),a()+3],st,box:st+Math.round(gau(R)*2),ip:st+Math.round(gau(R)*2),drv:[],pun:0,vitt:0,pod:0}; for(let j=0;j<2;j++) o.drv.push(k==='wec'?genEq([genPil(k,lv),genPil(k,lv*.9),genPil(k,lv*.8)],num[i*2+j]):genPil(k,lv*.85)); livreaSp(o); return o; });
    S.lib[k]=Array.from({length:7},()=>genPil(k,.15+R()*.5)); }
  S.gt=GTS.map((g,i)=>({id:'gt'+i,nome:g[0],col:g[1],acc:i%2?'#1b1d22':'#ffffff',sig:g[0].replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase(),liv:78+(i*5)%11,ritmo:80,duello:76,gomme:78,bagn:78,mor:65,auto:[80,80,80,82],st:75,box:75,ip:75,pun:0})); }
function cambiaSerie(k){ if(k===S.cat) return; S.mondi[S.cat]=S.teams; S.lib[S.cat]=S.liberi; S.teams=S.mondi[k]; S.liberi=S.lib[k]; S.mondi[k]=null; S.lib[k]=null; S.cat=k; imposta(); }
function simulaAltre(){ for(const k of Object.keys(CAT)) if(k!==S.cat){ const c=CAT[k]; PAN.chiudi(k); const cp=PAN.classP(k)[0];
  const sq=mondo(k).slice().sort((a,b)=>b.pun-a.pun); sq.forEach((t,i)=>t.pp=i+1); sq.forEach((t,i)=>{ for(let q=0;q<4;q++) t.auto[q]=cl(t.auto[q]+(.8+R()*.4)*3.24*c.dev*(.6+(i+1)/sq.length*.99)*(q===3?.7:1)*[.8,1,1.15][S.diff],0,97); }); if(GOV.spec(k)) GOV.pari(k); S.campioni[k]={sq:sq[0].nome,pil:cp.nome}; } }
// toglie un pilota dalla sua squadra; al suo posto entra "nuovo" oppure un debuttante
function togli(id,nuovo){ for(const k of Object.keys(CAT)){ if(k===S.cat) S.liberi=S.liberi.filter(x=>x!==id); else S.lib[k]=S.lib[k].filter(x=>x!==id);
  for(const t of mondo(k)) for(let i=0;i<t.drv.length;i++){ const e=S.drv[t.drv[i]]; if(e.eq&&e.eq.includes(id)){ e.eq[e.eq.indexOf(id)]=nuovo||genPil(k,.4); agg(e.id); return k; } if(t.drv[i]===id){ t.drv[i]=nuovo||genPil(k,.35); return k; } } } }
const libK=k=>k===S.cat?S.liberi:S.lib[k];
function promozioni(){ const mia=new Set([...pilMiei(),...(S.ris?[S.ris.id]:[])]),sal=[];
  const su=(da,a,n)=>{ const c=mondo(da).flatMap(t=>flat(t)).filter(d=>!mia.has(d)&&(a!=='f1'||REA.licOk(d)&&!PGI.mio(d))).sort((p,q)=>S.drv[q].pun-S.drv[p].pun||S.drv[q].ritmo-S.drv[p].ritmo).slice(0,5); let fatti=0;
    for(const id of c){ if(fatti>=n) break; const d=S.drv[id],deb=mondo(a).filter(t=>t!==T0()).flatMap(t=>t.drv.map(x=>({t,x,v:S.drv[x].ritmo+(a==='f1'&&S.drv[x].eta<23?4:0)-Math.max(0,S.drv[x].eta-32)*1.6}))).sort((p,q)=>p.v-q.v)[0]; if(!deb||d.ritmo+(d.pot-d.ritmo)*.45<deb.v-1) continue;
      togli(id); deb.t.drv[deb.t.drv.indexOf(deb.x)]=id; d.con=2; d.sal=rs(CAT[a].sal*(a==='f1'?1.2:1)); const v=S.drv[deb.x]; if(a==='f1'&&v.eta>29) libK('wec').push(deb.x); else if(v.eta<CAT[a].eta[1]+1) libK(a).push(deb.x); fatti++; sal.push(d.nome+(d.ex?', cresciuto con te,':'')+' sale in '+CAT[a].b); } };
  pilMiei().forEach(d=>S.drv[d].ex=1); su('f2','f1',2); su('f3','f2',3);
  // chi è fuori età lascia il posto
  for(const k of Object.keys(CAT)) for(const t of mondo(k)) if(t!==T0()) for(const id of flat(t)){ if(S.ris&&S.ris.id===id) continue; const d=S.drv[id],mx={f3:20,f2:24,f1:38,wec:45}[k]; if(d.eta>mx||(d.eta===mx&&R()<.4)){ togli(id); if(k==='f1'||k==='f2') libK('wec').push(id); } }
  for(const k of Object.keys(CAT)){ let l=[...new Set(libK(k))].filter(id=>!inUso(id,1)).filter(id=>S.drv[id].eta<=({f3:20,f2:24,f1:39,wec:46}[k])).sort((a,b)=>S.drv[b].ritmo-S.drv[a].ritmo).slice(0,9); while(l.length<6) l.push(genPil(k,.2+R()*.45)); if(k===S.cat) S.liberi=l; else S.lib[k]=l; }
  S.promossi=sal; SAT.promuovi(); }
function pulisci(){ const u=new Set(); Object.keys(CAT).forEach(k=>{ mondo(k).forEach(t=>t.drv.forEach(d=>{ u.add(d); (S.drv[d].eq||[]).forEach(q=>u.add(q)); })); libK(k).forEach(d=>u.add(d)); }); S.pre.forEach(e=>e.w==='p'&&u.add(e.k)); if(S.ris) u.add(S.ris.id); Object.keys(S.drv).forEach(d=>{ if(!u.has(d)) delete S.drv[d]; }); }

// --- il personaggio ---
const avBase=()=>({g:'m',pelle:0,capelli:0,cap:0,barba:0,occh:0,abito:0,posa:0});
const ab=k=>S&&S.io&&S.io.ab?S.io.ab[k]:4;
const abMax=10; function migliora(k){ if(!(S.io.punti>0)||S.io.ab[k]>=abMax) return ''; S.io.punti--; S.io.ab[k]++; return ABIL[k][0]+' sale a '+S.io.ab[k]; }
const vedeTal=()=>ab('tal')>=7||liv('aca')>=1;
// --- ora del giorno nelle gare endurance ---
const oraGara=(r,p)=>(r.c.via+r.c.ore*Math.min(1,p/r.tot))%24;
const luceOra=h=>{ const s=(a,b)=>{ const t=cl((h-a)/(b-a),0,1); return t*t*(3-2*t); }; return Math.min(s(5.6,8),1-s(18.3,21)); };
const oraT=h=>Math.floor(h)+':'+String(Math.floor(h%1*60)).padStart(2,'0');

// --- sponsor ---
const spLib=(liv,no)=>SPON.map((s,i)=>i).filter(i=>liv.includes(SPON[i].liv)&&!(no||[]).includes(i));
const livSerie=()=>({f3:[1,2],f2:[1,2],f1:[2,3],wec:[2,3]})[S.cat];
function livreaSp(t){ const n=t.nome.length*7+t.nome.charCodeAt(1); const l=SPON.length; t.liv=[n%l,(n*5+3)%l]; if(t.liv[0]===t.liv[1]) t.liv[1]=(t.liv[1]+1)%l; }
const attrat=()=>.55+quota(S.cat,T0())*.5+S.io.rep*.0015;
const valSp=(k,i)=>SPAZI.find(s=>s.k===k).v*FE*SPON[i].gen*(.82+SPON[i].liv*.07)*attrat()*TVD.pubb()*PAS.spo(S.cat);
function sponsorSq(t){ if(t.spons) return; t.spons={}; const n=2+Math.round(quota(S.cat,t)*2+R()*.8),us=[],set=new Set(); const l=spLib(livSerie()).sort(()=>R()-.5); for(const s of ['post','hal','mus','ant','tit'].slice(0,n).concat(['pal','nas','pin'].slice(0,n-1))){ const i=l.find(x=>!us.includes(x)&&!set.has(SPON[x].set)); if(i==null) break; us.push(i); set.add(SPON[i].set); t.spons[s]={i,fisso:r2(valSp(s,i)*(.8+R()*.15)),bonus:'no',bq:0,anni:1+Math.floor(R()*2),um:60}; } }
function mkSponsor(){ const us=Object.values(S.spons||{}).map(x=>x.i); S.spno=[]; const top=quota(S.cat,T0())>.6; let L=livSerie(); if((S.cat==='f2'||S.cat==='f3')&&top) L=L.concat(3); if((S.cat==='f1'||S.cat==='wec')&&!top) L=[1,2,3]; S.spm=spLib(L,us).sort(()=>R()-.5).slice(0,12); }
const conflitto=(k,i)=>Object.entries(S.spons).find(([q,x])=>q!==k&&x.i!==i&&SPON[x.i].set===SPON[i].set);
function apriTr(k,i){ const V=valSp(k,i)*TRA.ctx(),tp=TRA.tipoS(i)[0],anni=tp==='fedele'?3:1+Math.floor(R()*3); S.tr={k,i,V,tp,max:V*(tp==='esigente'?.95:1)*(1.02-.20*TRA.DUR()+R()*.27+eff(staff('com'))*.0010+(ab('aff')-4)*.028),pref:anni,sit:TRA.situa().slice(0,3).map(a=>a.slice(0,2)),paz:tp==='frettoloso'?2:3,gi:0,loro:{fisso:r2(V*.78),bonus:'no',anni},mia:{fisso:r2(V),bonus:'no',anni},msg:'“Partiamo da '+eurs(V*.78)+' a gara per '+(anni>1?anni+' anni':'un anno')+'. Ci faccia la sua proposta.”'}; }
const eurs=v=>v.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2})+' M€';
const bonQ=(V,b)=>r2(V*BONUS[b][1]);
const costoTr=(t,p)=>(p.fisso+bonQ(t.V,p.bonus)*BONUS[p.bonus][2]*(t.tp==='esigente'?1.1:1.6))*(1+Math.abs(p.anni-t.pref)*(t.tp==='fedele'?.10:.05));
function firmaSp(p){ const t=S.tr; S.spons[t.k]={i:t.i,fisso:p.fisso,bonus:p.bonus,bq:bonQ(t.V,p.bonus),anni:p.anni,um:65}; T0().spons=S.spons; S.spm=S.spm.filter(x=>x!==t.i); S.tr=null; return SPON[t.i].n+' è sulla vettura: '+eurs(p.fisso)+' a gara'; }
function proponi(){ const t=S.tr,p=t.mia,lim=t.max*(t.gi?1.12:1),c=costoTr(t,p); if(c<=lim) return firmaSp({...p});
  const q=c/lim; t.paz-=q>1.3?2:1; t.no=(t.no||0)+1; const via=t.no>1&&R()<.16*TRA.DUR(); if(t.paz<=0||via){ S.spno.push(t.i); const n=SPON[t.i].n; S.tr=null; TRA.rotta(); if(via){ S.spm=S.spm.filter(x=>x!==t.i); const l=S.teams.slice(1); return n+' ha firmato con '+l[Math.floor(R()*l.length)].nome+' mentre trattavate'; } return n+' si alza dal tavolo. Riprova più avanti'; }
  t.loro.fisso=r2(Math.min(lim*(t.tp==='furbo'?.90:.95),t.loro.fisso+(lim-t.loro.fisso)*(t.tp==='furbo'?.22:.3))); t.msg=q>1.3?'“Siamo molto lontani. Così perdiamo tempo tutti e due.”':q>1.1?'“Troppo per noi. Possiamo salire a '+eurs(t.loro.fisso)+'.”':'“Ci siamo quasi. Le offriamo '+eurs(t.loro.fisso)+', ci pensi.”'; if(t.tp==='furbo') t.msg='“'+eurs(t.loro.fisso)+', ultima offerta. Fuori c’è la fila.”'; const st=TRA.situa().filter(a=>a[1]<0)[0]; if(st&&q>1.1&&t.no===1) t.msg='“'+({ris:'Con questi risultati il marchio si vede poco.',post:'Non sappiamo nemmeno se lei ci sarà a fine anno.',conti:'I vostri conti ci preoccupano.',gente:'Avete cambiato troppe persone, serve continuità.',ko:'Le promesse sui risultati le abbiamo già lette sui giornali.',pre:'Sappiamo che lei tira molto. Noi no.'})[st[2]]+' Arriviamo a '+eurs(t.loro.fisso)+'.”'; return ''; }
function giornataSp(){ if(S.giorni<1||S.tr.gi) return; S.giorni--; S.tr.gi=1; S.tr.msg='“Una giornata con i piloti ci interessa. Possiamo spingerci più in là.”'; }
function sponsorGara(me,pt,nov){ let fissi=0,bonus=0; const fin=me.filter(z=>!z.x.out),best=fin.length?Math.min(...fin.map(z=>z.p)):99,rit=me.length-fin.length,at=S.obb*1.5+1;
  for(const k of Object.keys(S.spons)){ const x=S.spons[k],s=SPON[x.i]; fissi+=x.fisso; if(x.bonus==='punti'&&pt>0||x.bonus==='podio'&&best<=3||x.bonus==='vitt'&&best===1) bonus+=x.bq;
    x.um=cl(Math.round(x.um+cl((at-best)*.9,-5,6)+(best<=3?5:0)-rit*(s.car.includes('ritiri')||s.car.includes('affidabilità')?6:2)+(s.car.includes('Paziente')?2:0)),0,100);
    if(x.um<12&&R()<.5){ nov.push(s.n+' è deluso e rompe il contratto'); delete S.spons[k]; } }
  return {fissi:r2(fissi),bonus:r2(bonus)}; }
// uno sponsor che è già con noi può comparire in più punti, oppure cambiare posto
const quotaEst=(k,i)=>r2(Math.max(.01,valSp(k,i)*.82));
function estendi(k,i){ const x=Object.values(S.spons).find(z=>z.i===i); if(!x||S.spons[k]) return ''; S.spons[k]={i,fisso:quotaEst(k,i),bonus:'no',bq:0,anni:x.anni,um:cl(x.um+3,0,100)}; T0().spons=S.spons; return SPON[i].n+' compare anche qui: +'+eurs(S.spons[k].fisso)+' a gara'; }
function spostaSp(da,a){ const x=S.spons[da],y=S.spons[a]; if(!x||da===a) return ''; const v=k=>SPAZI.find(p=>p.k===k).v,q=v(a)/v(da),mv=(z,m)=>({...z,fisso:r2(Math.max(.01,z.fisso*m)),um:cl(z.um+(m>1?6:-Math.min(14,(1-m)*16)),0,100)}); S.spons[a]=mv(x,q); if(y) S.spons[da]=mv(y,1/q); else delete S.spons[da]; T0().spons=S.spons; return SPON[x.i].n+' si sposta: ora vale '+eurs(S.spons[a].fisso)+' a gara'; }
function scadSponsor(){ const via=OBI.chiudi(); S.spVia=via; return via; }
if (typeof module!=='undefined') Object.assign(globalThis,{ab,migliora,oraGara,luceOra,avBase,cogno,pilMiei,metti,agg,cresce,flat,serieDi,inUso,genPil,genEq,creaMondi,cambiaSerie,simulaAltre,togli,promozioni,pulisci,livreaSp,sponsorSq,mkSponsor,apriTr,proponi,firmaSp,sponsorGara,scadSponsor,eurs,conflitto,giornataSp,libK});
