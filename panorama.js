// Gli altri campionati, corsi gara per gara insieme al tuo, e i numeri dietro alle schede di piloti e scuderie.
const PAN=(()=>{
 const nuovo=()=>({a:S.anno,da:S.round,k:{},mio:{}}),P=()=>!S.par||S.par.a!==S.anno?S.par=nuovo():S.par,NC=k=>k===S.cat?NR():CAT[k].cal?CAT[k].cal.length:24;
 const calen=k=>k===S.cat?CAL:calendario(k),bv=(t,d,w,k)=>(t.auto[0]*w[0]+t.auto[1]*w[1]+t.auto[2]*w[2])*.03+d.ritmo*.024*CAT[k].kp;
 const nomE=(d,t)=>d.eq?t.nome+' '+d.sig:d.nome;
 function serie(k){ const q=P(),s=q.k[k]=q.k[k]||{n:0,p:{},t:{},g:[]}; for(const t of mondo(k)){ s.t[t.nome]=s.t[t.nome]||{pun:0,vitt:0,pod:0}; for(const d of t.drv){ const e=s.p[d]=s.p[d]||{pun:0,vitt:0,pod:0,fo:[],s:0,n:0}; e.sq=t.nome; e.nome=nomE(S.drv[d],t); } } return s; }
 const segna=(e,p,att)=>{ e.fo=[...e.fo,p].slice(-5); if(p){ e.s+=att-p; e.n++; } };
 // una gara vera: auto, pilota, tipo di pista, giornata storta, ritiri
 function corri(k){ const s=serie(k),c=calen(k)[s.n],T=CAT[k]; if(!c) return null; const l=mondo(k).flatMap(t=>t.drv.map(d=>({t,id:d,d:S.drv[d]}))); l.forEach(x=>x.b=bv(x.t,x.d,c.w,k)); const att=l.slice().sort((a,b)=>b.b-a.b),pm=c.pm||1;
  const da=(o,tab,m)=>o.forEach((x,i)=>{ const v=Math.round((tab[i]||0)*m); s.p[x.id].pun+=v; s.t[x.t.nome].pun+=v; }); let spr=null;
  if(c.sprint){ const q=l.map(x=>({x,v:x.b+gau(R)*.24})).sort((a,b)=>b.v-a.v).map(z=>z.x),iv=T.inv||0; const o=q.map((x,i)=>({x,v:x.b+gau(R)*.3+(i<iv?i*.045:0)+(R()<.05?-9:0)})).sort((a,b)=>b.v-a.v).map(z=>z.x); da(o,T.sp,1); spr=nomE(o[0].d,o[0].t); }
  const rit=x=>R()<(k==='wec'?.10:.045)+Math.max(0,90-x.t.auto[3])*.0018,fo=l.map(x=>({x,v:x.b+gau(R)*.34,r:rit(x)})).sort((a,b)=>(a.r?1:0)-(b.r?1:0)||b.v-a.v),ok=fo.filter(z=>!z.r).map(z=>z.x); da(ok,T.punti,pm);
  fo.forEach((z,i)=>segna(s.p[z.x.id],z.r?0:i+1,att.indexOf(z.x)+1)); ok.slice(0,3).forEach((x,i)=>{ const e=s.p[x.id],t=s.t[x.t.nome]; e.pod++; t.pod++; if(!i){ e.vitt++; t.vitt++; } });
  const g={l:c.luogo,gp:c.gp,o:ok.slice(0,3).map(x=>[nomE(x.d,x.t),x.t.nome,x.id]),spr,rit:fo.length-ok.length}; s.g.push(g); s.n++; return g; }
 function fino(k,n){ const s=serie(k),o=[]; while(s.n<n){ const g=corri(k); if(!g) break; o.push(g); } return o; }
 // dopo ogni tua gara anche gli altri campionati vanno avanti, in proporzione al loro calendario
 function avanza(zitto){ if(!S||S.scelta||S.inverno) return; const r=[]; for(const k of Object.keys(CAT)) if(k!==S.cat){ const o=fino(k,Math.min(NC(k),Math.floor(S.round/NR()*NC(k)+1e-6))); if(o.length) r.push([k,o]); }
  if(r.length&&!zitto){ const q=P(); q.ul={g:S.round,r:r.map(([k,o])=>({k,g:o.map(z=>[z.l,z.o[0][0],z.o[0][1]]),cap:classP(k)[0]}))}; q.ul.r.forEach(z=>z.cap={nome:z.cap.nome,pun:z.cap.pun}); } }
 // fine anno: si corrono le gare rimaste e i punti finiscono nelle schede, da cui passano promozioni e superlicenza
 function chiudi(k){ fino(k,NC(k)); const s=serie(k); for(const t of mondo(k)){ Object.assign(t,s.t[t.nome]); for(const d of t.drv){ const e=s.p[d],p=S.drv[d]; p.pun=e.pun; p.vitt=e.vitt; (p.eq||[]).forEach(q=>S.drv[q].pun=e.pun); } } }
 // le mie gare: qui servono solo forma e confronto con l'auto
 function mie(r,o){ if(r.sprint) return; const m=P().mio,l=o.filter(x=>!x.gt),att=l.slice().sort((a,b)=>a.b-b.b); l.forEach((x,i)=>{ const e=m[x.d]=m[x.d]||{fo:[],s:0,n:0,pod:0}; segna(e,x.out?0:i+1,att.indexOf(x)+1); if(!x.out&&i<3) e.pod++; }); }
 const inv=k=>S.inverno&&!(S.par&&S.par.a===S.anno&&S.par.k[k]);
 function classP(k){ if(k===S.cat||inv(k)){ const m=P().mio,l=k===S.cat?ordPil().map(o=>({d:o.d,t:S.teams[o.t]})):mondo(k).flatMap(t=>t.drv.map(d=>({d:S.drv[d],t}))).sort((a,b)=>b.d.pun-a.d.pun); return l.map(({d,t})=>{ const e=m[d.id]||{fo:[],s:0,n:0,pod:0}; return {id:d.id,nome:nomE(d,t),sq:t.nome,pun:d.pun,vitt:d.vitt,pod:k===S.cat&&P().da?null:e.pod||0,fo:e.fo,s:e.s,n:e.n,mio:t===T0()}; }); }
  const s=serie(k); return Object.entries(s.p).map(([id,e])=>({id,...e})).filter(e=>e.n||e.fo.length||mondo(k).some(t=>t.drv.includes(e.id))).sort((a,b)=>b.pun-a.pun||b.vitt-a.vitt||b.pod-a.pod||(S.drv[b.id]?S.drv[b.id].ritmo:0)-(S.drv[a.id]?S.drv[a.id].ritmo:0)); }
 function classS(k){ if(k===S.cat) return ordSq().map(i=>S.teams[i]); if(inv(k)) return mondo(k).slice().sort((a,b)=>b.pun-a.pun); const s=serie(k); return mondo(k).map(t=>({nome:t.nome,naz:t.naz,...s.t[t.nome]})).sort((a,b)=>b.pun-a.pun||b.vitt-a.vitt||b.pod-a.pod); }
 const delta=e=>e.n?e.s/e.n:0,mF=e=>{ const f=e.fo.filter(Boolean).slice(-4); return f.length>1?f.reduce((a,b)=>a+b,0)/f.length:99; };
 const forma=k=>classP(k).filter(e=>mF(e)<99).sort((a,b)=>mF(a)-mF(b)).slice(0,5).map(e=>({...e,m:mF(e)})),oltre=k=>classP(k).filter(e=>e.n>1&&delta(e)>.4).sort((a,b)=>delta(b)-delta(a)).slice(0,5);
 const fatte=k=>k===S.cat?Math.min(S.round,NR()):S.inverno?NC(k):serie(k).n,gare=k=>k===S.cat?null:serie(k).g;
 // chi è e dove corre
 function dove(id){ for(const k of Object.keys(CAT)) for(const t of mondo(k)){ if(t.drv.includes(id)) return {k,t,id}; const e=t.drv.find(d=>S.drv[d].eq&&S.drv[d].eq.includes(id)); if(e) return {k,t,id:e,eq:1}; } for(const k of Object.keys(CAT)) if((libK(k)||[]).includes(id)) return {k,t:null,lib:1}; return null; }
 function stagione(id){ const w=dove(id); if(!w||!w.t) return null; const l=classP(w.k),i=l.findIndex(e=>e.id===w.id); return i<0?null:{...l[i],pos:i+1,su:l.length,k:w.k}; }
 function squadra(n){ for(const k of Object.keys(CAT)){ const t=mondo(k).find(t=>t.nome===n); if(t) return {k,t}; } return null; }
 // quanto cambia in pista tra due piloti sulla stessa auto, in secondi al giro
 const vale=(a,b)=>(a-b)*K_PIL*C().kp;
 return {P,NC,avanza,chiudi,mie,classP,classS,forma,oltre,delta,fatte,gare,dove,stagione,squadra,vale,calen,corri,fino,nomE}; })();
