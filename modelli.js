// Modelli 3D curati: monoposto, persone, alberi. Superfici curve con normali morbide, costruite in codice.
const mix=(a,b,t)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),t).getHexString();
const PELLE=['#f3d3ba','#efc7a0','#d9a273','#a86f47','#6e4630'],CAPEL=['#1b1614','#5b2f1d','#c99a4b','#8b8d93','#7a3b1c','#2b1a14','#e6d3a3','#a5532a','#d9dbe0','#4a4d55'];
// ogni persona ha un viso suo, sempre lo stesso: i tratti nascono dal nome e invecchiano con lei
const FEMM=new Set('Lena Sofia Aiko Chiara Emma Aya Lina Bianca Marta'.split(' ')),donna=p=>p.g?p.g==='f':FEMM.has((p.nome||'').split(' ')[0]);
const volto=p=>{ const n=(p.nome||'')+(p.cogn||''); let q=[...n].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619),2166136261)>>>0; const f=()=>{ q=(q+0x6D2B79F5)|0; let t=Math.imul(q^q>>>15,q|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; for(let i=0;i<3;i++) f(); const k=m=>Math.floor(f()*m),w=donna(p),e=p.eta||30,l=[...(p.look||[k(5),k(6),k(3)])]; if(p.naz&&l[0]>2&&!['BRA','USA','GBR','FRA','NED'].includes(p.naz)&&f()<.8) l[0]=p.naz==='JPN'?1:k(2); const asia=p.naz==='JPN'||/^(Yuki|Akira|Kenji|Kaito|Hiroto|Jun)\b/.test(p.nome||''); if(asia&&l[0]>2) l[0]=1; if(asia) l[1]=0;
 const v={w,e,asia,pelle:mix(PELLE[l[0]],['#ffdcc8','#c98f63','#8d5a3a'][k(3)],f()*.22),viso:k(5),occhi:['#4a2f1c','#6b4a2a','#3f6b4a','#4b78a8','#6f8791','#2a1d15'][l[0]>2?[0,1,5][k(3)]:k(6)],sopr:k(4),naso:k(5),bocca:k(5),len:f()<.22&&l[0]<3&&e<36,riga:f()<.5,mod:k(4)};
 v.cap=w?[ 'liscio','caschetto','coda','chignon','ricci','cortoF','frangia'][k(7)]:e>44&&f()<.45?['calvo','stempiato'][k(2)]:['corto','rasato','ciuffo','riccio','mosso','spazzola','riga','lungo','afro'][k(9)]; if(v.cap==='afro'&&l[0]<2) v.cap='riccio';
 const base=[...CAPEL.slice(0,6),'#a5532a','#d8b06a','#3a2a20'][k(9)]; v.capelli=l[0]>2&&['#c99a4b','#d8b06a','#a5532a','#7a3b1c'].includes(base)?'#1b1614':base; if(e<38&&base==='#8b8d93') v.capelli='#4a2f1c'; if(e>42) v.capelli=mix(v.capelli,'#b9bcc2',Math.min(.9,(e-42)/26*(.5+f()*.8)));
 v.barba=w||e<21?0:[0,0,0,1,1,2,3,4,5][k(9)]; v.occh=f()<(e>45?.5:.2)?1+k(3):0; v.cuffia=f()<.45; if(v.asia){ v.occhi='#2a1d15'; if(e<43) v.capelli='#1b1614'; } return v; };
const MOD={
 // solido che segue sezioni ellittiche: s=[{x,y,z,w,h,e}] lungo z (o lungo x se asse='x'); e = squadratura della sezione
 loft(s,n=22,asse='z'){ const p=[],ix=[],c=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),2/(e||2)); const cur=[]; const k=3; for(let i=0;i<s.length-1;i++) for(let j=0;j<k;j++){ const t=j/k,a=s[Math.max(0,i-1)],b=s[i],d=s[i+1],f=s[Math.min(s.length-1,i+2)],o={}; for(const q of ['x','y','z','w','h','e']){ const g=v=>v[q]??(q==='e'?2:0),m1=(g(d)-g(a))/2,m2=(g(f)-g(b))/2; o[q]=(2*t**3-3*t*t+1)*g(b)+(t**3-2*t*t+t)*m1+(-2*t**3+3*t*t)*g(d)+(t**3-t*t)*m2; } o.w=Math.max(.01,o.w); o.h=Math.max(.01,o.h); cur.push(o); } const l=s[s.length-1]; cur.push({x:0,y:0,z:0,e:2,...l});
  cur.forEach(o=>{ for(let i=0;i<n;i++){ const a=i/n*Math.PI*2,u=c(Math.cos(a),o.e)*o.w/2,v=c(Math.sin(a),o.e)*o.h/2; asse==='z'?p.push(o.x+u,o.y+v,o.z):p.push(o.x,o.y+v,o.z+u); } });
  const m=cur.length; for(let r=0;r<m-1;r++) for(let i=0;i<n;i++){ const a=r*n+i,b=r*n+(i+1)%n; ix.push(a,b,a+n,b,b+n,a+n); }
  for(const [r,g] of [[0,1],[m-1,0]]){ const o=cur[r],q=p.length/3; p.push(o.x,o.y,o.z); for(let i=0;i<n;i++) g?ix.push(q,r*n+(i+1)%n,r*n+i):ix.push(q,r*n+i,r*n+(i+1)%n); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); g.setIndex(ix); g.computeVertexNormals();
  // orienta le normali verso l'esterno rispetto all'asse del solido
  const N=g.attributes.normal,P=g.attributes.position; let su=0; for(let i=0;i<n;i++){ const j=Math.floor(m/2)*n+i,o=cur[Math.floor(m/2)]; su+=(P.getX(j)-o.x)*N.getX(j)+(P.getY(j)-o.y)*N.getY(j)+(P.getZ(j)-o.z)*N.getZ(j); } if(su<0){ const I=g.index.array; for(let i=0;i<I.length;i+=3){ const t=I[i]; I[i]=I[i+1]; I[i+1]=t; } g.computeVertexNormals(); } return g; },
 tubo(pt,r,seg=18,rad=8,ch=false){ return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt.map(p=>new THREE.Vector3(...p)),ch),seg,r,rad,ch); },
 asta(a,b,r,rad=6){ return MOD.tubo([a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b],r,2,rad); },
 lastra(pt,sp){ const s=new THREE.Shape(); pt.forEach((p,i)=>p.length===2?(i?s.lineTo(...p):s.moveTo(...p)):s.quadraticCurveTo(...p)); return new THREE.ExtrudeGeometry(s,{depth:sp,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:8}); },
 ruota(w,r,n){ const h=w/2,c=.16,p=[[.5,-h+.06],[r-.3,-h],[r-c,-h+.02],[r-.05,-h+.09],[r,-h+c+.06],[r,h-c-.06],[r-.05,h-.09],[r-c,h-.02],[r-.3,h],[.5,h-.06]]; return new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n); },
 anello(a,b,y0,y1,n){ return new THREE.LatheGeometry([new THREE.Vector2(a,y0),new THREE.Vector2(b,y1)],n); },

 // muso verso +z, lunga circa 12
 auto(g,col,acc,q=1){ const N='#101114',C='#1b1d22',n=q>.8?26:q<.45?10:16,W=q>.8?40:24,L=MOD.loft,k=(x,c)=>mix(x,'#000000',c);
  // fondo e bordi
  const f=[[-1,4.3],[-1.2,3],[-2.05,1.9],[-2.2,.6],[-2.2,-2.1],[-1.6,-3],[-1.45,-4.7],[1.45,-4.7],[1.6,-3],[2.2,-2.1],[2.2,.6],[2.05,1.9],[1.2,3],[1,4.3]]; g.add(MOD.lastra(f,.12),N,0,.42,0,Math.PI/2);
  for(const s of [1,-1]) g.add(MOD.tubo([[s*2.05,.5,1.9],[s*2.24,.6,.5],[s*2.22,.56,-1.8],[s*1.7,.5,-2.9]],.06,14,6),acc);
  // scocca: muso, abitacolo, cofano fino al retrotreno
  g.add(L([{z:6,y:.66,w:.3,h:.16},{z:5.5,y:.72,w:.62,h:.3,e:2.6},{z:4.4,y:.86,w:.8,h:.46,e:2.8},{z:3,y:1,w:1.02,h:.72,e:3},{z:1.6,y:1.08,w:1.42,h:.94,e:3.2},{z:.5,y:1.08,w:1.72,h:1,e:3},{z:-.8,y:1.12,w:1.7,h:1.2,e:2.6},{z:-2.4,y:1.08,w:1.2,h:1.12,e:2.3},{z:-3.8,y:1,w:.74,h:.8},{z:-4.7,y:.96,w:.44,h:.48}],n),col);
  g.add(L([{z:6.03,y:.67,w:.3,h:.17},{z:5.6,y:.73,w:.62,h:.32,e:2.6},{z:4.9,y:.81,w:.75,h:.42,e:2.7}],n),acc,0,.015,0);
  // presa d'aria e pinna
  g.add(L([{z:-.35,y:1.92,w:.66,h:.62,e:2.4},{z:-.7,y:1.9,w:.8,h:.86,e:2.4},{z:-1.8,y:1.7,w:.66,h:.94},{z:-3.2,y:1.42,w:.36,h:.7},{z:-4.4,y:1.2,w:.14,h:.36}],n),acc);
  g.add(new THREE.SphereGeometry(.24,14,10),N,0,1.94,-.36,0,0,0,[1,.92,.25]);
  g.add(MOD.lastra([[-1.6,1.9],[-2.6,2.34,-3.9,2.3],[-4.3,1.7],[-4.3,1.25],[-1.6,1.7]],.05),col,.025,0,0,0,-Math.PI/2,0);
  g.add(L([{z:.1,y:0,w:.2,h:.12},{z:-.35,y:0,w:.26,h:.16},{z:-.6,y:0,w:.1,h:.08}],10),N,0,2.36,-.3);
  // abitacolo, pilota, halo
  g.add(L([{z:1.55,y:1.53,w:.5,h:.1},{z:1,y:1.58,w:.86,h:.14,e:2.6},{z:0,y:1.6,w:.98,h:.16,e:2.8},{z:-.4,y:1.6,w:.8,h:.12}],18),N);
  g.add(new THREE.SphereGeometry(.4,24,18),acc,0,1.84,.05,0,0,0,[.92,.98,1.08]); g.add(new THREE.SphereGeometry(.41,24,10,-.95+Math.PI/2+Math.PI,1.9,1.25,.5),'#16243a',0,1.84,.05,0,Math.PI,0,[.95,1,1.1]); g.add(new THREE.TorusGeometry(.33,.035,6,24),col,0,2.04,.03,Math.PI/2);
  g.add(MOD.tubo([[-.72,1.62,-.65],[-.78,2.1,-.1],[-.6,2.22,.85],[0,2.2,1.38],[.6,2.22,.85],[.78,2.1,-.1],[.72,1.62,-.65]],.085,32,10),C); g.add(MOD.tubo([[0,2.18,1.36],[0,1.9,1.62],[0,1.42,1.9]],.075,8,8),C);
  for(const s of [1,-1]){
   // pance scavate sotto, con bocca del radiatore
   g.add(L([{x:s*1.24,z:1.35,y:1.2,w:.8,h:.52,e:3.2},{x:s*1.32,z:.8,y:1.13,w:1.16,h:.78,e:3.2},{x:s*1.34,z:-.4,y:1.08,w:1.22,h:.86,e:2.8},{x:s*1.12,z:-1.8,y:.96,w:1,h:.76,e:2.4},{x:s*.72,z:-3.2,y:.82,w:.6,h:.5},{x:s*.42,z:-4.2,y:.76,w:.26,h:.26}],n),col);
   g.add(new THREE.SphereGeometry(.34,14,8),N,s*1.24,1.21,1.38,0,0,0,[1,.6,.22]);
   g.add(L([{x:s*1.72,z:.9,y:.66,w:.16,h:.1},{x:s*1.92,z:.2,y:.68,w:.12,h:.16},{x:s*1.86,z:-.8,y:.68,w:.12,h:.16},{x:s*1.5,z:-1.9,y:.62,w:.1,h:.1}],10),acc); g.add(new THREE.BoxGeometry(.05,.34,2.5),N,s*2.27,.5,-.78);
   g.add(MOD.asta([s*.76,1.56,1.05],[s*1.24,1.68,1.1],.03),C); g.add(new THREE.SphereGeometry(.17,12,8),acc,s*1.36,1.71,1.1,0,0,0,[1.25,.7,.45]);
   // sospensioni
   for(const [z,a,b] of [[3.3,.38,.95],[-3.7,.3,.95]]) for(const [y0,y1,dz] of [[.8,.7,.55],[.8,.7,-.55],[1.12,1.2,.45],[1.12,1.2,-.45],[.7,1.2,0]]) g.add(MOD.asta([s*a,y0,z+dz],[s*1.72,y1,z],.045,5),C);
   // paratie ala davanti e dietro
   g.add(MOD.lastra([[4.5,.3],[5.95,.3],[6.05,.62,5.6,.92],[4.7,1.05],[4.45,1,4.5,.3]],.06),acc,s*2.32-.03,0,0,0,-Math.PI/2,0,[1,1,1]);
   g.add(MOD.lastra([[-5.9,.95],[-4.75,.95],[-4.6,1.6,-4.45,2.5],[-4.6,2.68],[-5.85,2.68],[-5.95,2.6,-5.9,.95]],.06),acc,s*1.5-.03,0,0,0,-Math.PI/2,0); }
  // ala anteriore a tre elementi, curva e rialzata verso le estremità
  const ala=(z,y,cd,sp,cc,sw)=>g.add(L([-2.3,-1.6,-.8,0,.8,1.6,2.3].map(x=>({x,y:y+Math.pow(Math.abs(x)/2.3,2)*.12-(Math.abs(x)<.5?.03:0),z:z-Math.abs(x)*sw,w:cd,h:sp})),12,'x'),cc);
  ala(5.78,.42,.62,.07,col,.17); ala(5.4,.56,.48,.06,col,.14); ala(5.08,.7,.42,.055,col,.12); for(const s of [1,-1]) g.add(MOD.asta([s*.2,.62,5.5],[s*.24,.42,5.7],.05),C);
  // ala posteriore, piloni, scarichi, luce
  const al2=(z,y,cd,sp,cc)=>g.add(L([-1.48,-.7,0,.7,1.48].map(x=>({x,y:y+(1-Math.abs(x)/1.48)*.05,z,w:cd,h:sp})),14,'x'),cc); al2(-5,2.42,.72,.11,col); g.add(new THREE.BoxGeometry(2.92,.5,.06),col,0,2.5,-5.6,.22,0,0); al2(-5.1,1.12,.5,.07,C);
  g.add(MOD.tubo([[0,1.1,-4.5],[0,1.8,-4.95],[0,2.36,-4.95]],.08,8,8),C); g.add(new THREE.CylinderGeometry(.17,.19,.5,16,1,true),'#6b6f78',0,1.22,-4.8,Math.PI/2); g.add(MOD.lastra([[-.95,.4],[.95,.4],[.8,.95],[-.8,.95]],.5),N,0,0,-5.3); g.add(new THREE.BoxGeometry(.22,.34,.08),'#ff2b1f',0,.78,-5.4);
  // ruote
  if(!g.noR) for(const [z,w] of [[3.3,.92],[-3.7,1.16]]) for(const s of [1,-1]){ const x=s*2.02,h=w/2; g.add(MOD.ruota(w,.82,W),'#17181b',x,.82,z,0,0,Math.PI/2); for(const e of [h+.004,-h-.004]) g.add(MOD.anello(.55,.65,e,e,W),'#ffd400',x,.82,z,0,0,Math.PI/2); g.add(new THREE.CylinderGeometry(.48,.51,w-.02,W),'#2c2f36',x,.82,z,0,0,Math.PI/2); g.add(new THREE.CylinderGeometry(.16,.2,w+.05,14),acc,x,.82,z,0,0,Math.PI/2); if(q>.8) for(let i=0;i<7;i++){ const a=i/7*Math.PI*2; g.add(MOD.asta([x+s*(h),.82+Math.cos(a)*.15,z+Math.sin(a)*.15],[x+s*(h-.02),.82+Math.cos(a+.25)*.46,z+Math.sin(a+.25)*.46],.035,5),'#8a8f9a'); } }
  return g; },

 persona(g,o,col,acc,pilota){ const A=o.av,F=o.av||(v=>({cap:v.w?({coda:3,chignon:3,ricci:4,cortoF:0}[v.cap]??2):({rasato:1,calvo:6,stempiato:1,riccio:4,afro:4,spazzola:5,ciuffo:5}[v.cap]??0),barba:[0,1,2,3,2,1][v.barba],occh:v.occh?1:0,hc:v.capelli,sk:v.pelle}))(volto(o)),sk=F.sk||PELLE[o.look[0]],h=F.hc||CAPEL[o.look[1]],pan=pilota?col:A&&A.abito===1?'#1d2230':'#262932',f=o.g==='f',L=MOD.loft,sh=f?.92:1,b=o.look[2]; const S=(r,c,x,y,z,s)=>g.add(new THREE.SphereGeometry(r,22,16),c,x,y,z,0,0,0,s);
  // gambe e scarpe
  for(const s of [1,-1]){ g.add(L([{x:s*.23,y:0,z:2.02,w:.46,h:.5},{x:s*.24,y:.02,z:1.5,w:.4,h:.44},{x:s*.25,y:0,z:1,w:.31,h:.34},{x:s*.26,y:-.03,z:.6,w:.3,h:.33},{x:s*.27,y:0,z:.16,w:.23,h:.26}],16),pan,0,0,0,-Math.PI/2,0,0,[1,-1,1]); g.add(L([{z:-.16,y:.09,w:.2,h:.17},{z:0,y:.12,w:.25,h:.23},{z:.22,y:.09,w:.25,h:.17},{z:.4,y:.06,w:.16,h:.1}],14),'#f2f3f5',s*.28,0,.02,0,s*.15); }
  g.add(L([{y:0,z:1.62,w:.5,h:.42},{y:0,z:1.82,w:.82,h:.52},{y:0,z:2.06,w:.79,h:.49}],22),pan,0,0,0,-Math.PI/2,0,0,[1,-1,1]);
  if(A&&A.abito===1){ o.colB='#262d40'; } const colP=col; if(A&&A.abito===1) col='#262d40';
  // busto, colletto, fascia
  g.add(L([{y:0,z:1.86,w:.84,h:.5},{y:0,z:2.15,w:.74*sh,h:.48},{y:.02,z:2.55,w:.94*sh,h:.56},{y:0,z:2.92,w:1.1*sh,h:.52,e:2.3},{y:0,z:3.12,w:.8*sh,h:.38},{y:0,z:3.24,w:.34,h:.32}],24),col,0,0,0,-Math.PI/2,0,0,[1,-1,1]);
  if(!A) g.add(L([{y:0,z:2.6,w:.99*sh,h:.6},{y:0,z:2.72,w:1.05*sh,h:.6}],24),acc,0,0,0,-Math.PI/2,0,0,[1,-1,1]); g.add(new THREE.TorusGeometry(.4,.04,8,24),pilota?acc:'#15161a',0,2.02,0,Math.PI/2,0,0,[1,.62,1]);
  if(A){ const cam=A.abito===1; if(cam||A.abito===2){ g.add(L([{y:.27,z:2.1,w:.2,h:.06},{y:.31,z:2.6,w:.26,h:.06},{y:.27,z:3.05,w:.34,h:.06},{y:.2,z:3.2,w:.22,h:.08}],14),'#f4f5f7',0,0,.02,-Math.PI/2,0,0,[1,-1,1]); if(cam) g.add(L([{y:.325,z:2.15,w:.06,h:.03},{y:.36,z:2.35,w:.12,h:.03},{y:.35,z:2.95,w:.07,h:.03},{y:.31,z:3.06,w:.1,h:.05}],10),acc,0,0,.02,-Math.PI/2,0,0,[1,-1,1]); for(const s of [1,-1]) g.add(MOD.tubo([[s*.1,2.1,.31],[s*.17,2.7,.33],[s*.2,3.12,.2]],.035,8,6),cam?'#11151f':acc); } g.add(new THREE.BoxGeometry(.22,.3,.02),'#ffffff',-.27,2.45,.3); g.add(new THREE.BoxGeometry(.2,.08,.025),acc,-.27,2.56,.3); }
  // braccia: posa diversa per ciascuno
  for(const s of [1,-1]){ const su=!pilota&&b===1&&s>0,cr=!pilota&&b===2; const sp=[s*.52*sh,2.98,0],go=[s*(cr?.68:.74),2.36,su?.12:.02],ma=su?[s*.52,3,.62]:cr?[-s*.12,2.46,.48]:[s*.74,1.82,.24]; g.add(MOD.tubo([sp,[s*.64,2.72,0],go],.135,10,12),col); S(.125,col,...go); g.add(MOD.tubo([go,[(go[0]+ma[0])/2,(go[1]+ma[1])/2-.02,(go[2]+ma[2])/2+.04],ma],A&&A.abito?.115:.1,8,12),pilota||A&&A.abito?col:sk); S(.115,sk,...ma,[.85,1.2,1]); S(.17,col,...sp); if(su){ g.add(new THREE.BoxGeometry(.5,.66,.05),'#20242c',s*.34,3.06,.7,-.35); g.add(new THREE.BoxGeometry(.42,.56,.02),'#6fc3ee',s*.34,3.075,.675,-.35); } }
  // testa
  g.add(new THREE.CylinderGeometry(.14,.17,.34,16),sk,0,3.3,0); g.add(L([{y:.06,z:3.4,w:.2,h:.22},{y:.04,z:3.5,w:.4,h:.46},{y:.02,z:3.72,w:.52,h:.6},{y:0,z:3.95,w:.54,h:.62},{y:-.02,z:4.12,w:.38,h:.44},{y:-.02,z:4.2,w:.1,h:.12}],24),sk,0,0,0,-Math.PI/2,0,0,[1,-1,1]);
  S(.055,sk,0,3.72,.33,[.8,1.2,1]); for(const s of [1,-1]){ S(.06,sk,s*.27,3.74,0,[.5,1.2,.8]); S(.045,'#ffffff',s*.11,3.81,.275,[1.2,.8,.5]); S(.026,'#2a1d15',s*.11,3.81,.297,[1,1,.6]); g.add(MOD.asta([s*.055,3.895,.298],[s*.175,3.9,.268],.016,6),h); } g.add(MOD.tubo([[-.08,3.6,.29],[0,3.58,.305],[.08,3.6,.29]],.016,6,6),'#a8574a');
  { const cp=pilota&&(F.cap===4||F.cap===5)?0:F.cap; if(cp===6){ if(!pilota) g.add(new THREE.TorusGeometry(.255,.05,8,24,3.6),h,0,3.8,-.03,Math.PI/2,0,-.23+Math.PI); } else if(cp!==1){ g.add(new THREE.SphereGeometry(.3,30,18,0,7,0,1.45),h,0,3.93,-.035,-.32,0,0,[1,cp===4?1.12:1.04,1.1]); } else g.add(new THREE.SphereGeometry(.292,30,18,0,7,0,1.4),mix(h,sk,.45),0,3.92,-.02,-.3,0,0,[.98,1,1.07]);
   if(cp===0) g.add(L([{z:.1,w:.4,h:.1},{z:.28,w:.42,h:.12},{z:.36,w:.3,h:.06}],14),h,0,4.13,-.02);
   if(cp===2) g.add(L([{y:-.2,z:4.05,w:.56,h:.32},{y:-.22,z:3.7,w:.62,h:.3},{y:-.23,z:3.3,w:.58,h:.24},{y:-.22,z:2.95,w:.3,h:.12}],20),h,0,0,0,-Math.PI/2,0,0,[1,-1,1]);
   if(cp===3){ S(.11,h,0,4.0,-.36); g.add(L([{y:-.4,z:4,w:.16,h:.16},{y:-.5,z:3.7,w:.2,h:.18},{y:-.46,z:3.3,w:.12,h:.12},{y:-.42,z:3.1,w:.04,h:.04}],14),h,0,0,0,-Math.PI/2,0,0,[1,-1,1]); }
   if(cp===4) for(let i=0;i<34;i++){ const a=i*2.4,e=.25+i/34*1.25; S(.105,h,Math.sin(e)*Math.cos(a)*.3,3.95+Math.cos(e)*.3,Math.sin(e)*Math.sin(a)*.32-.05); }
   if(cp===5) for(let i=0;i<5;i++) g.add(L([{z:-.1,y:0,w:.14,h:.1},{z:.12,y:.1,w:.15,h:.13},{z:.33,y:.09,w:.1,h:.1},{z:.44,y:.02,w:.03,h:.03}],10),h,-.16+i*.08,4.14-Math.abs(i-2)*.015,0);
   if(F.barba===1) g.add(L([{y:.13,z:3.41,w:.27,h:.25},{y:.1,z:3.52,w:.44,h:.42},{y:.03,z:3.66,w:.53,h:.44}],20),mix(h,sk,.5),0,-.012,0,-Math.PI/2,0,0,[1,-1,1]); if(F.barba===2) g.add(L([{y:.14,z:3.34,w:.24,h:.22},{y:.12,z:3.48,w:.46,h:.45},{y:.03,z:3.68,w:.55,h:.46}],20),h,0,0,0,-Math.PI/2,0,0,[1,-1,1]); if(F.barba>=1&&F.barba<4&&F.barba!==1||F.barba===3) g.add(MOD.tubo([[-.12,3.625,.27],[0,3.655,.315],[.12,3.625,.27]],.028,8,8),h);
   if(F.occh) for(const s of [1,-1]){ g.add(new THREE.TorusGeometry(.075,.012,8,24),F.occh===2?'#15161a':'#3a3d46',s*.112,3.81,.315,0,s*.18); if(F.occh===2) g.add(new THREE.CircleGeometry(.074,22),'#16181d',s*.112,3.81,.318,0,s*.18); g.add(MOD.asta([s*.185,3.82,.3],[s*.275,3.81,.02],.01,5),'#2a2c33'); if(s>0) g.add(MOD.asta([-.04,3.82,.325],[.04,3.82,.325],.01,5),'#2a2c33'); } }
  if(pilota){ g.add(new THREE.SphereGeometry(.31,24,18),acc,.78,1.72,.42); g.add(new THREE.SphereGeometry(.318,20,8,Math.PI*.15,Math.PI*.7,1.2,.5),'#16243a',.78,1.72,.42); g.add(new THREE.SphereGeometry(.31,24,12,0,7,0,1.3),col,0,3.95,-.02,-.12,0,0,[.98,.95,1.06]); g.add(L([{z:.2,w:.5,h:.04},{z:.42,w:.44,h:.035},{z:.54,w:.2,h:.02}],14),col,0,3.98,0); }
  else if(!A){ g.add(MOD.tubo([[-.32,3.78,0],[-.3,4.1,0],[0,4.27,0],[.3,4.1,0],[.32,3.78,0]],.03,18,8),'#15161a'); for(const s of [1,-1]) g.add(new THREE.CylinderGeometry(.115,.115,.1,20),acc,s*.32,3.76,0,0,0,Math.PI/2); g.add(MOD.tubo([[-.33,3.72,.04],[-.29,3.58,.22],[-.12,3.56,.36]],.014,8,6),'#15161a'); }
  return g; },

 albero(g,x,z,s,f,q=1){ const v=['#3f7d3a','#568f42','#336b3a','#6a9a45'][Math.floor(f()*4)],n=q>.8?12:8; g.add(new THREE.CylinderGeometry(.22*s,.42*s,2.8*s,n),'#69503a',x,1.4*s,z);
  if(f()<.38){ for(let i=0;i<4;i++) g.add(new THREE.ConeGeometry((2.1-i*.42)*s,2.3*s,n+4),mix(v,'#ffffff',i*.045),x,(2.6+i*1.25)*s,z,0,i); }
  else { const c=q>.8?6:4; for(let i=0;i<c;i++){ const a=i/(c-1)*6.28+f(),r=i?1.15*s:0; g.add(new THREE.SphereGeometry((i?1.25+f()*.4:1.9)*s,n,Math.round(n*.7)),mix(v,i%2?'#ffffff':'#000000',.05+f()*.05),x+Math.cos(a)*r,(i?3.5+f()*1.1:4.2)*s,z+Math.sin(a)*r,0,f()*3,0,[1,.86,1]); } } }
};
