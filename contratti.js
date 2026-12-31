// Contratti: valore, rinnovi, acquisti, cessioni, svincoli. E il negozio della squadra.
// w: 't' tecnico, 'p' pilota. k: ruolo del tecnico o id del pilota.
const fas=()=>C().pil, qPil=d=>cl((d.ritmo-fas()[0])/(fas()[1]-fas()[0]),0,1.15), qTec=p=>cl((p.ab-50)/42,0,1.1);
const valQ=p=>p.ruolo?qTec(p):qPil(p);
const salM=p=>p.ruolo?rz((.3+Math.pow(Math.max(0,p.ab-50)/40,2)*4*(p.ruolo==='dt'?1.4:1))*C().eur):salPil(p);
// stipendio: conta la categoria in cui correrà, il salto che fa per arrivarci e come sta andando
const DEBU={f1:{f2:6,f3:12,wec:3},f2:{f3:5},wec:{f2:3,f3:8}},SALK={f1:[.45,42,3],wec:[.2,3,2],f2:[.03,.32,2.4],f3:[.015,.07,2.4]};
const PARTE={f1:{f2:.2,f3:.1,wec:.4},f2:{f3:.02},wec:{f2:.1,f3:.04}}; // da dove parte chi arriva da una serie minore
function salPil(p){ const k=serieP(p),q=cl((p.ritmo-(DEBU[S.cat]&&DEBU[S.cat][k]||0)-fas()[0])/(fas()[1]-fas()[0]),0,1.15),[a0,b,e]=SALK[S.cat],a=PARTE[S.cat]&&PARTE[S.cat][k]||a0,v=(a+Math.pow(q,e)*b)*(1+resaP(p.id)*.3); return rz(k!==S.cat&&LIVK[k]<LIVK[S.cat]?Math.min(v,{f1:2.2,wec:.7,f2:.12,f3:1}[S.cat]*(1+Math.max(0,resaP(p.id))*.6)):v); }
// indennizzo: vale la categoria in cui corre adesso, non quella di chi lo vuole
const VALK={f3:[.02,.42],f2:[.08,1.3],f1:[.6,34],wec:[.12,3]};
function valPil(p){ const k=serieP(p),c=CAT[k].pil,q=cl((p.ritmo-c[0])/(c[1]-c[0]),0,1.15),[a,b]=VALK[k],f=resaP(p.id),t=p.eta<24&&p.pot?cl((p.pot-p.ritmo)/18,0,1)*cl(.55+f,0,1.4):0; return (a+Math.pow(q,2.2)*b)*cl(1+f*.5,.5,1.5)*(1+t*(k==='f1'?.5:1.1))*eta(p); }
const eta=p=>p.ruolo?1:p.eta<24?1.2:p.eta>33?.55:1;
const valM=p=>rz((p.ruolo?salM(p)*(S.cat==='f3'?.7:S.cat==='f2'?.9:1.6):valPil(p))*(.55+.25*Math.max(1,p.con)));
const slotDi=id=>pilMiei().indexOf(id);
// quello che si vede di chi non lavora per te dipende dal tuo occhio per il talento
const vista=(p,v,q)=>{ const w=Math.max(0,9-ab('tal'))*(p.ruolo?1:1-(q??SCO.prec(p.id))); if(w<.6&&w) return ''+Math.round(v); if(!w) return ''+Math.round(v); const h=[...String(p.id)+p.eta].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7),o=((h>>>3)%100/100-.5)*w*.9; return Math.round(cl(v+o-w/2,40,99))+'-'+Math.round(cl(v+o+w/2,41,99)); };
const sqDi=id=>{ for(const k of Object.keys(CAT)) for(const t of mondo(k)) if(flat(t).includes(id)) return {t,k}; return null; };

// --- apertura di una trattativa: rin rinnovo, lib svincolato, acq acquisto da un'altra squadra ---
function pers(q){ return q.tipo==='rin'?(q.w==='t'?staff(q.k):S.drv[q.k]):q.w==='p'?S.drv[q.k]:q.tipo==='lib'?S.merc.find(m=>m.id===q.k):S.teams.find(t=>t.nome===q.da).staff[q.ruolo]; }
function entra(t,p,o){ if(t.w==='t'){ const v=staff(p.ruolo); if(t.tipo==='acq'){ const T=S.teams.find(z=>z.nome===t.da); perde(T,p.ruolo); } else S.merc=S.merc.filter(m=>m!==p); buona(v); v.int=40; S.merc.push(v); S.staff[p.ruolo]=p; T0().staff=S.staff; p.int=Math.round(48+ab('lead')*1.5); p.sta=10; psi(p); return p.nome+' '+p.cogn+' lavora per te'; }
  const v=pilMiei()[t.slot],V=S.drv[v]; if(t.tipo==='acq'){ const sc=t.fee&&t.fee.sc&&t.serie===S.cat; togli(t.k,sc?v:pescaRiserva(t.serie,t.k)); metti(t.slot,t.k); if(!sc){ buona(V); S.liberi.push(v); } else V.con=2; } else { S.liberi=S.liberi.filter(x=>x!==t.k); buona(V); S.liberi.push(v); metti(t.slot,t.k); } delete S.vend[v]; p.mor=74; p.ex=1; return p.nome+' corre per te'; }
const buonus=p=>rz(p.sal*Math.max(1,p.con)*.4);
function buona(p){ S.soldi=r2(S.soldi-buonus(p)); TRA.cacciato(p); }            // buonuscita a chi lascia prima della scadenza
function pescaRiserva(k,no){ const l=libK(k).filter(x=>x!==no).sort((a,b)=>S.drv[b].ritmo-S.drv[a].ritmo); const id=l[0]; if(!id) return null; if(k===S.cat) S.liberi=S.liberi.filter(x=>x!==id); else S.lib[k]=S.lib[k].filter(x=>x!==id); S.drv[id].con=1; return id; }
function perde(T,ruolo){ T.staff[ruolo]=mkStaff(ruolo,{f3:55,f2:60,f1:68,wec:68}[S.cat]); if(ruolo==='st') T.st-=4; if(ruolo==='mec') T.box-=4; if(ruolo==='ip') T.ip-=4; if(ruolo==='dt') T.auto[0]-=1; if(ruolo==='pu') T.auto[1]-=1; }
function vice(ruolo){ const v=staff(ruolo),n=GEN.sale(ruolo)||Object.assign(mkStaff(ruolo,Math.max(52,v.ab-9)),{int:52,con:1}); n.da=S.anno; S.staff[ruolo]=n; T0().staff=S.staff; psi(n); return n; }
function rimpiazza(id,sost){ const s=slotDi(id),ok=sost&&S.liberi.includes(sost); if(ok){ S.liberi=S.liberi.filter(x=>x!==sost); S.drv[sost].con=1; } const n=ok?sost:pescaRiserva(S.cat,id)||genPil(S.cat,.3); metti(s,n); S.drv[n].mor=70; psi(S.drv[n]); return S.drv[n]; }
function svincola(w,k){ const p=w==='t'?staff(k):S.drv[k],c=buonus(p); if(S.soldi<c) return 'Non hai abbastanza soldi per la buonuscita'; S.soldi=r2(S.soldi-c); TRA.cacciato(p); let n; if(w==='t'){ n=vice(k); p.int=35; S.merc.push(p); } else { n=rimpiazza(k); S.liberi.push(k); p.con=1; } delete S.vend[k]; RK.forEach(z=>dInt(z,-2)); return nomeP(p)+' è libero. Al suo posto '+nomeP(n); }

// --- cessioni: le altre squadre si fanno avanti da sole ---
function organicoT(t){ const i=S.teams.indexOf(t); if(i>=0) organico(i); }

// --- fine anno: chi parte, chi arriva ---
function chiudiContratti(){ const via=[]; const ent=S.pre.slice();
  for(const e of ent.filter(e=>e.w==='p')){ const v=pilMiei()[e.slot],p=S.drv[e.k]; if(!p||slotDi(e.k)>=0) continue; togli(e.k,null); metti(e.slot,e.k); if(!inUso(v)) S.liberi.push(v); Object.assign(p,{sal:e.o.sal,st:e.o.st,obb:e.o.obb||0,bon:e.o.bon,con:e.o.anni,usc:e.o.uscP||0,opz:e.o.opz||0,mor:76,ex:1}); S.scad=S.scad.filter(x=>x[1]!==v); via.push(p.nome+' arriva in squadra'); }
  for(const e of ent.filter(e=>e.w==='t')){ const T=S.teams.find(t=>t.nome===e.da),p=T&&T.staff&&T.staff[e.ruolo]; if(!p) continue; perde(T,e.ruolo); S.merc.push(staff(e.ruolo)); S.staff[e.ruolo]=p; T0().staff=S.staff; Object.assign(p,{sal:e.o.sal,bon:e.o.bon,con:e.o.anni,usc:e.o.uscP||0,opz:e.o.opz||0,int:52,sta:10}); S.scad=S.scad.filter(x=>x[1]!==e.ruolo); via.push(p.nome+' '+p.cogn+' arriva in squadra'); }
  for(const k of Object.keys(S.persi)) if(!S.scad.some(x=>x[1]===k)&&(RUOLI[k]?staff(k).con<=0:slotDi(k)>=0&&S.drv[k].con<=0)) S.scad.push([RUOLI[k]?'t':'p',k]);
  for(const [t,k] of S.scad){ if(t==='t'){ const p=staff(k),sq=S.persi[k]; vice(k); if(sq){ const T=S.teams.find(z=>z.nome===sq); if(T&&T.staff) T.staff[k]=p; } else S.merc.push(p); via.push(p.nome+' '+p.cogn+' lascia'+(sq?' per '+sq:'')); }
    else if(slotDi(k)>=0){ const p=S.drv[k],sq=S.teams.find(z=>z.nome===S.persi[k]),su=!sq&&S.persi[k]?Object.keys(CAT).find(q=>q!==S.cat&&mondo(q).some(t=>t.nome===S.persi[k])):0,n=rimpiazza(k); p.con=2; if(sq&&!C().wec){ const i=S.drv[sq.drv[0]].ritmo<S.drv[sq.drv[1]].ritmo?0:1; S.liberi.push(sq.drv[i]); sq.drv[i]=k; } else if(su) RIS.entra(mondo(su).find(t=>t.nome===S.persi[k]),su,k); else S.liberi.push(k); via.push(p.nome+' lascia'+(sq?' per '+sq.nome:su?' e sale in '+CAT[su].b+' con '+S.persi[k]:'')+', arriva '+n.nome); } }
  S.mov=via; }
function mercatoRivali(){ if(C().wec) return; const l=S.teams.slice(1),q=t=>mediaT(t); S.movR=[]; for(let i=0;i<8&&S.movR.length<3;i++){ const a=pick(l),b=pick(l); if(a===b||q(a)<=q(b)+1) continue; const x=S.drv[a.drv[0]].ritmo<S.drv[a.drv[1]].ritmo?0:1,y=S.drv[b.drv[0]].ritmo>S.drv[b.drv[1]].ritmo?0:1,dx=S.drv[a.drv[x]],dy=S.drv[b.drv[y]]; if(dy.ritmo<dx.ritmo+1.5) continue; [a.drv[x],b.drv[y]]=[b.drv[y],a.drv[x]]; S.movR.push(dy.nome+' passa a '+a.nome); } }

// --- tifosi e negozio ---
const TIFB={f3:60,f2:180,f1:2000,wec:700};
const NEG={cap:{n:'Cappellini',p:30,c:9,q:.34},mag:{n:'Maglie dei piloti',p:70,c:24,q:.3},mod:{n:'Modellini',p:55,c:20,q:.16},fel:{n:'Felpe',p:90,c:34,q:.2}};
const PRZ=[['Popolare',.8,1.32],['Normale',1,1],['Alto',1.35,.66]];
function tifoSq(t){ if(!t.tif) t.tif=Math.round(TIFB[S.cat]*(.35+quota(S.cat,t)*1.5)); S.tif=t.tif; }
function tifosi(p){ const mx=TIFB[S.cat]*3; if(p>0) p*=cl(1-S.tif/mx,0,1); S.tif=Math.max(5,Math.round(S.tif*(1+p/100)*10)/10); T0().tif=S.tif; }
const convT=()=>.95*FE*1000/(58*TIFB[S.cat]);
const hype=()=>{ const u=S.ult,b=u&&u.me.filter(z=>!z.out).map(z=>z.p); return .85+(b&&b.length?cl((S.obb*1.5+1-Math.min(...b))*.035,-.2,.4):0)+S.io.rep*.001; };
const domanda=k=>S.tif*convT()*NEG[k].q*PRZ[S.shop[k].pr][2]*hype()*CAS.folla()*(k==='mag'?.75+Math.max(...pilMiei().map(d=>valQ(S.drv[d])))*.6:1);
function negozio0(){ S.shop={}; for(const k in NEG){ S.shop[k]={s:0,pr:1,v:0}; S.shop[k].s=r2(domanda(k)*1.1); } }
const costoM=(k,n)=>r2(n*NEG[k].c/1000*(1-(ab('aff')-4)*.015));
const lotto=k=>Math.max(.01,r2(domanda(k)*2));
function ordinaM(k){ const n=lotto(k),c=costoM(k,n); if(S.soldi<c) return 'Non hai abbastanza soldi in cassa'; S.soldi=r2(S.soldi-c); S.shop[k].s=r2(S.shop[k].s+n); usa('aff',.5); return 'Ordinati '+pezzi(n)+' pezzi per '+eurs(c); }
const pezzi=n=>Math.round(n*1000).toLocaleString('it-IT');
function riordina(p){ let c=0; for(const k in NEG){ const d=domanda(k)*2.1*(1+gau(R)*(100-eff(p))/320),n=r2(d-S.shop[k].s); if(n>domanda(k)*.5){ const x=costoM(k,n); if(x<S.soldi*.25){ S.soldi=r2(S.soldi-x); S.shop[k].s=r2(S.shop[k].s+n); c+=x; } } } if(c) S.diario.push({n:p.cogn,r:'Sponsor',t:'Rifornisce il negozio per '+eurs(c),x:'Ha stimato le vendite delle prossime due gare.'}); }
function vendi(me,pt){ const f=me.filter(z=>!z.x.out),b=f.length?Math.min(...f.map(z=>z.p)):25; tifosi((b===1?3.5:b<=3?1.8:cl((S.obb*1.5+1-b)*.25,-.9,1.1))*Math.sqrt(24/NR())+liv('vis')*.15); let g=0; for(const k in NEG){ const s=S.shop[k],v=r2(Math.min(s.s,domanda(k)*(.82+R()*.36)*(b<=3?1.25:1))); s.s=r2(s.s-v); s.v=v; s.f=s.s<=.001; g+=v*NEG[k].p*PRZ[s.pr][1]/1000; } S.incM=r2(g); return S.incM; }
function svendi(){ let g=0; const b=TIFB[S.cat]*(.35+quota(S.cat,T0())*1.5); S.tif=Math.round(S.tif*.75+b*.25); T0().tif=S.tif; for(const k in NEG){ const s=S.shop[k],n=s.s*.7; g+=n*NEG[k].p*.3/1000; s.s=r2(s.s-n); } S.soldi=r1(S.soldi+g); S.sald=r2(g); }
