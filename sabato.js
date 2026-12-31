// Treni di gomme contati, voto sui regolamenti, debuttanti nelle prove libere. Solo Serie Uno.
const NOR0={tetto:0,vento:0,sprint:10,gomme:0,motori:0,debut:2},nor=()=>S&&S.cat==='f1'&&S.nor||NOR0;
// --- treni di gomme ---
const TRN=(()=>{ const on=()=>S.cat==='f1',KS=['S','M','H'],P={min:['Risparmia gomme','In Q1 un treno usato: rischi di uscire, ma in gara hai più morbide nuove'],eq:['Equilibrato','Un treno nuovo per ogni turno, due in Q3'],max:['Tutto sulla qualifica','Due tentativi con gomme nuove in ogni turno: in gara restano quasi solo treni usati']};
 // quanti treni nuovi si usano in Q1, Q2 e Q3, e quanto rendono in secondi
 const US={min:[[0],[1],[1]],eq:[[1],[1],[2]],max:[[2],[2,1],[1]]},DT={min:[.13,.03,.06],eq:[0,0,0],max:[-.1,-.1,-.04]};
 const base=()=>({S:(circ().sprint?3:5)-nor().gomme,M:1,H:1}),rango=d=>{ const c=circ(),l=S.teams.flatMap((t,i)=>t.drv.map(x=>[x,passo(i,x,c)])).sort((a,b)=>a[1]-b[1]); return l.findIndex(x=>x[0]===d)+1; };
 const cons=d=>{ const p=rango(d); return p<=4?'min':p>=13?'max':'eq'; },piano0=d=>((S.wk||{}).gq||{})[d]||cons(d);
 const dq=(x,f)=>on()&&!x.t?DT[piano0(x.d)][f]:0;
 function resto(d,t){ const b=base(),q=S.wk&&S.wk.quali,e=q&&q.ord.find(x=>x.d===d); if(!e||q.bag) return b; const u=US[t?'eq':piano0(d)]; for(let f=0;f<e.q.length&&f<3;f++){ b.S-=u[f][0]; b.M-=u[f][1]||0; } KS.forEach(k=>b[k]=Math.max(0,b[k])); return b; }
 const off=(r,k)=>({S:3,M:4,H:4}[k]||0)*r.L/57,nu=(r,x,k)=>{ const t=r.lap?x.tr:x.tr0; return t&&t[k]!=null?t[k]:9; };
 function dai(r,x){ if(on()&&!r.sprint&&!r.wet&&!x.gt){ x.tr=resto(x.d,x.t); x.tr0={...x.tr}; } }
 // monta un treno: nuovo se c'è, altrimenti uno già usato
 function monta(r,x,k){ if(!x.tr||!KS.includes(k)) return 0; if(x.tr[k]>0){ x.tr[k]--; return 0; } if(x.t===0&&r.lap) dico(r,'mec','Per '+x.sig+' gomme '+NG[k]+' già usate: i treni nuovi sono finiti.',0); return off(r,k); }
 const parole=b=>KS.map(k=>b[k]+' '+({S:['morbida','morbide'],M:['media','medie'],H:['dura','dure']}[k][b[k]===1?0:1])).join(', ');
 return {on,P,base,cons,piano:piano0,dq,resto,off,nu,dai,monta,parole,KS}; })();
// --- il voto sulle regole dell'anno dopo ---
const VOT=(()=>{ const T={
  tetto:{t:v=>v>0?'Alzare il tetto di spesa del 10%':'Abbassare il tetto di spesa del 10%',x:v=>v>0?'Chi ha più soldi potrà spenderli. Le squadre piccole restano indietro.':'Le squadre ricche dovranno tagliare. Il gruppo si avvicina.',d:q=>[1,-1].filter(v=>Math.abs(q.tetto+v)<=2),s:(t,v)=>v*(quota('f1',t)-.5)*2.4},
  vento:{t:v=>v>0?'Più galleria del vento a chi è indietro':'Meno differenze nelle ore di galleria',x:v=>v>0?'I primi in classifica perdono ore, gli ultimi ne guadagnano.':'Chi vince torna ad avere quasi le stesse ore degli altri.',d:q=>q.vento?[-1]:[1],s:(t,v)=>v*(posN(t)-.5)*2.4},
  sprint:{t:v=>v>0?'Dodici weekend Sprint':'Otto weekend Sprint',x:v=>v>0?'Più gare e più spettacolo, ma meno prove libere e più rischi di danni.':'Più prove libere e meno danni da riparare.',d:q=>q.sprint>=12?[-1]:q.sprint<=8?[1]:[1,-1],s:(t,v)=>v*((quota('f1',t)-.5)*-.7+.12)},
  gomme:{t:v=>v>0?'Un treno di morbide in meno':'Ridare il treno di morbide tolto',x:v=>v>0?'Si spende e si spreca meno, e in qualifica le scelte pesano di più.':'Si torna alla dotazione di prima.',d:q=>q.gomme?[-1]:[1],s:(t,v)=>v*(quota('f1',t)-.45)*.8},
  motori:{t:v=>v>0?'Un componente del motore in più a stagione':'Tornare a meno componenti del motore',x:v=>v>0?'Meno penalità in griglia. Aiuta chi rompe spesso.':'Conta di più l’affidabilità.',d:q=>q.motori?[-1]:[1],s:(t,v)=>v*(82-t.auto[3])*.09},
  debut:{t:v=>v>0?'Tre prove per auto ai debuttanti':'Due prove per auto ai debuttanti',x:v=>v>0?'Più chilometri per i giovani, meno per i titolari.':'I titolari riprendono una sessione.',d:q=>q.debut>2?[-1]:[1],s:(t,v)=>v*(posN(t)-.45)*.9}};
 const posN=t=>(posSq(S.teams.indexOf(t))-1)/(NT()-1),hh=s=>{ let h=7; for(const c of s) h=(h*31+c.charCodeAt(0))>>>0; return h; };
 const V=()=>S.cat==='f1'&&S.vot&&S.vot.a===S.anno&&!S.vot.es?S.vot:null,serve=()=>Math.ceil(NT()*.6);
 function apri(){ const q=nor(),l=Object.keys(T).filter(k=>k!==(S.votU||[])[0]&&k!==(S.votU||[])[1]).sort(()=>R()-.5).slice(0,2); S.votU=l; S.vot={a:S.anno,g:S.round,l:l.map(k=>{ const v=pick(T[k].d(q)); const s={}; S.teams.forEach((t,i)=>{ if(i) s[t.nome]=r2(cl(T[k].s(t,v)+.12+((hh(t.nome+k+S.anno)%100)/100-.5)*.9,-1.4,1.4)); }); return {k,v,s,p:{},io:0}; })}; }
 const idea=x=>{ const s=T[x.k].s(T0(),x.v); return s>.15?1:s<-.15?-1:0; };
 const dove=s=>s>.3?1:s<-.3?-1:0,conta=x=>{ const o={si:0,no:0,in:0}; for(const n in x.s){ const d=dove(x.s[n]); o[d>0?'si':d<0?'no':'in']++; } if(x.io>0) o.si++; if(x.io<0) o.no++; return o; };
 const prob=(x,n)=>{ const t=sqN(n),dir=x.io||1,contro=Math.max(0,-x.s[n]*dir); return cl(.32+(probAb('aff')-.4)*.6+((t&&t.tp?t.tp.rel:0)||0)/220-contro*.32,.05,.9); };
 function parla(i,n){ const v=V(),x=v&&v.l[i]; if(!x||x.s[n]==null) return ''; if(!x.io) return 'Prima decidi come votiamo noi'; if(x.p[n]) return 'Gli hai già parlato di questa proposta'; if(S.giorni<1) return 'Hai finito le giornate'; const p=prob(x,n),t=sqN(n),c=t&&t.tp?t.tp.cogn:n; S.giorni--; x.p[n]=1; usa('aff'); if(R()<p){ x.s[n]=r2(cl(x.s[n]+x.io*.75,-1.4,1.4)); if(t&&t.tp) relR(t,3); return c+(dove(x.s[n])===x.io?' voterà con noi':' ci pensa, ma non promette niente'); } if(t&&t.tp) relR(t,-1); return c+' non cambia idea'; }
 function vota(i,v){ const q=V(); if(!q||!q.l[i]) return ''; q.l[i].io=+v; return +v>0?'Voteremo a favore':'Voteremo contro'; }
 function turno(){ if(S.cat!=='f1'||FIA.on()) return; const v=V(); if(v&&(S.round>=v.g+2||S.round>=NR())) return chiudi(v); if((!S.vot||S.vot.a!==S.anno)&&S.round===Math.round(NR()*.4)) apri(); }
 function chiudi(v){ v.es=[]; const no=[]; for(const x of v.l){ if(!x.io) x.io=idea(x)||-1; let si=x.io>0?1:0; const come={}; for(const n in x.s){ const ok=dove(x.s[n])||(R()<.5+x.s[n]?1:-1); come[n]=ok; if(ok>0) si++; const t=sqN(n); if(t&&t.tp) relR(t,ok===x.io?1:-1); } const ok=si>=serve(); v.es.push({k:x.k,v:x.v,ok:ok?1:0,si}); no.push(T[x.k].t(x.v)+': '+(ok?'approvata':'respinta')+' con '+si+' voti su '+NT()+(ok?'. Vale dal '+(S.anno+1):'')); } S.mon=[{t:'La votazione sulle regole',x:no.join('. ')+'. Servivano '+serve()+' voti.',g:S.round,a:S.anno},...(S.mon||[])]; MER.notizia('Regole '+(S.anno+1)+': '+v.es.filter(e=>e.ok).length+' proposte approvate su '+v.es.length,1); }
 const APP={tetto:(q,v)=>q.tetto+=v,vento:(q,v)=>q.vento=v>0?1:0,sprint:(q,v)=>q.sprint=cl(q.sprint+2*v,8,12),gomme:(q,v)=>q.gomme=v>0?1:0,motori:(q,v)=>q.motori=v>0?1:0,debut:(q,v)=>q.debut=v>0?3:2};
 const poi=()=>{ const q={...(S.nor||NOR0)}; if(S.vot&&S.vot.es) S.vot.es.filter(e=>e.ok).forEach(e=>APP[e.k](q,e.v)); return q; };
 // S.anno è già quello nuovo
 function anno(){ if(S.vot&&S.vot.a===S.anno-1){ S.nor=poi(); } S.vot=null; }
 // quanto sviluppano i rivali con le regole votate
 const svil=t=>{ if(S.cat!=='f1'||!S.nor) return 1; const q=S.nor; return cl(1+q.tetto*(quota('f1',t)-.5)*.16+q.vento*(posN(t)-.5)*.16,.8,1.2); };
 const vigenti=()=>{ const q=nor(),l=[]; if(q.tetto) l.push('Tetto di spesa '+(q.tetto>0?'più alto':'più basso')+' del '+Math.abs(q.tetto)*10+'%'); if(q.vento) l.push('Più galleria del vento a chi è indietro'); if(q.sprint!==10) l.push(q.sprint+' weekend Sprint'); if(q.gomme) l.push('Un treno di morbide in meno a weekend'); if(q.motori) l.push('Un componente del motore in più'); if(q.debut>2) l.push('Tre prove per auto ai debuttanti'); return l; };
 return {T,V,serve,idea,dove,conta,prob,parla,vota,turno,anno,svil,poi,vigenti}; })();
// --- debuttanti nelle prove libere ---
const DEB=(()=>{ const on=()=>S.cat==='f1',utili=(da=S.round)=>CAL.filter((c,i)=>i>=da&&!c.sprint).length;
 const D=()=>{ if(!S.deb||S.deb.a!==S.stag||S.deb.sq!==T0().nome){ const N=nor().debut,re=utili(0)?utili()/utili(0):0,fa=2*N-Math.ceil(2*N*re); S.deb={a:S.stag,sq:T0().nome,n:[Math.ceil(fa/2),Math.floor(fa/2)]}; } return S.deb; };
 const N=()=>nor().debut,manca=()=>Math.max(0,N()-D().n[0])+Math.max(0,N()-D().n[1]),fatte=()=>Math.min(N(),D().n[0])+Math.min(N(),D().n[1]),puo=()=>on()&&!circ().sprint&&S.round<NR();
 const esterno=()=>{ const no=new Set([...pilMiei(),S.ris&&S.ris.id,...(S.prg?S.prg.l.map(x=>x.id):[])]); return mondo('f2').flatMap(t=>t.drv).filter(d=>!no.has(d)&&S.drv[d]&&!S.drv[d].f1).sort((a,b)=>S.drv[b].ritmo-S.drv[a].ritmo)[0]; };
 function lista(){ const l=[]; viv0().r.filter(r=>r.eta>=17&&puoFP(r)).sort((a,b)=>ritV(b)-ritV(a)).slice(0,2).forEach(r=>l.push({k:'v:'+r.id,n:r.nome,p:r,v:1,x:'Dalla tua Academy'})); const t=RIS.P(); if(t&&!t.f1&&REA.serie(t.id)!=='f1') l.push({k:'r:'+t.id,n:t.nome,p:t,x:'Il nostro terzo pilota'}); PGI.l().filter(x=>x.p.eta>=17).forEach(x=>l.push({k:'g:'+x.id,n:x.p.nome,p:x.p,x:'Programma giovani'})); const e=esterno(); if(e) l.push({k:'x:'+e,n:S.drv[e].nome,p:S.drv[e],x:'Viene dalla Serie Due, non è nostro'}); return l; }
 const auto0=()=>D().n[0]<=D().n[1]?0:1;
 function scegli(k){ const w=S.wk; if(!w||w.pl) return; if(k==='no'){ w.deb=null; return; } w.deb={k,c:w.deb?w.deb.c:auto0()}; }
 const macchina=c=>{ if(S.wk&&S.wk.deb) S.wk.deb.c=+c; },obbl=()=>puo()&&manca()>=utili();
 // durante le prove libere
 function prova(){ const w=S.wk; if(!on()||!w) return; const V=viv0(); if(!puo()){ w.deb=null; return; } if(V.fp&&!w.deb) w.deb={k:'v:'+V.fp,c:auto0()}; if(!w.deb&&obbl()){ const l=lista(); if(l.length) w.deb={k:l[0].k,c:auto0(),au:1}; } const q=w.deb; if(!q) return; if(manca()>=utili()&&D().n[q.c]>=N()) q.c=auto0(); const o=lista().find(x=>x.k===q.k)||(q.k[0]==='v'&&ragazzo(q.k.slice(2))?{p:ragazzo(q.k.slice(2)),n:ragazzo(q.k.slice(2)).nome,v:1}:null); if(!o){ w.deb=null; return; }
  D().n[q.c]++; const v=T0().drv[q.c]; q.d=v; S.drv[v].mor=cl(S.drv[v].mor-1.5,0,100); if(o.v){ V.fp=o.p.id; w.debR={n:o.n,p:o.p.id,v:1,au:q.au}; return; }
  const p=o.p,b=R()<.07,gap=cl((S.drv[v].ritmo-p.ritmo)*.05+R()*.3,.1,4); p.fpt=(p.fpt||0)+1; if(q.k[0]!=='x'){ p.ritmo=Math.min(Math.max(p.ritmo,p.pot||p.ritmo),p.ritmo+.35); p.mor=cl((p.mor||65)+7,0,100); ricorda(p,'La mia prova in Serie Uno',5); } if(b) S.soldi=r2(S.soldi-.25*FE); w.debR={n:o.n,p:p.id,au:q.au,t:b?'Un errore e l’auto finisce contro le barriere. Danni per '+fmt(.25*FE)+' M€.':'A '+gap.toFixed(1).replace('.',',')+' secondi da '+cogno(S.drv[v])+'. '+(gap<.8?'I dati sono ottimi, se ne parla in tutto il paddock.':'Prova pulita, tanti chilometri e un punto per la superlicenza.')}; }
 // il titolare che cede l'auto conosce meno la pista
 const passo=(ti,d)=>!ti&&S.wk&&S.wk.deb&&S.wk.deb.d===d?.035:0;
 // a fine stagione chi non ha rispettato la regola paga
 function fine(){ if(!on()||!S.deb||S.deb.a!==S.stag) return; const m=manca(); if(m){ const c=r2(.2*m); S.soldi=r2(S.soldi-c); S.mon=[{t:'Multa per le prove dei debuttanti',x:'Mancavano '+m+(m>1?' sessioni':' sessione')+' con un debuttante. La Federazione ci fa pagare '+fmt(c)+' M€.',g:S.round,a:S.anno},...(S.mon||[])]; } }
 return {on,D,N,manca,fatte,utili,puo,lista,scegli,macchina,obbl,prova,passo,fine}; })();
if (typeof module!=='undefined') Object.assign(globalThis,{NOR0,nor,TRN,VOT,DEB});
