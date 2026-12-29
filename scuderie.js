// Scuderie di Formula 1: forma della vettura, livrea dipinta sulla carrozzeria, storia e carattere. Tutto inventato.
const SCU=(()=>{
 const li=c=>new THREE.Color(c).convertSRGBToLinear();
 // forma: nw nz ny nh muso · pan pance · aw ah ay ae presa d'aria · cw cy cofano · pin pinna · pa pp paratie · ou ala anteriore · fer sfoghi · can canale
 // livrea: tipo, colori A B C, finitura [ruvidità, metallo, trasparente], quota di carbonio dietro, basi per i loghi
 const D={
 'Scuderia Meridiana':{f:{nw:1.05,ny:.02,pan:'scivolo',aw:1,ah:1,pin:'larga',pa:'tonda',pp:'onda',ou:.10},cer:'#ffd400',l:[0,'#1c3fd6','#ffd400','#ffffff',[.24,.05,1],0,{tit:'A',hal:'B',pin:'B',mus:'A',nas:'A',sop:'A'}],
  sede:'Lecce, Italia',nata:1998,tit:0,car:'La piccola testarda',tif:'Pochi ma rumorosi: tamburi, trombe e bandiere cucite in casa.',riv:'Norrland',
  sto:'Nata nell’officina di due fratelli che preparavano auto da rally. È salita in Formula 1 con metà del personale degli altri e non ha mai chiuso un anno in rosso.'},
 'Falkenberg':{f:{nw:.86,nh:.9,pan:'scavate',aw:.92,ah:.94,pin:'tesa',pa:'taglio',pp:'quadra',ou:.16,fer:7},cer:'#c8692f',l:[1,'#aab0ba','#2b2f37','#d0702f',[.42,.85,.25],.3,{tit:'A',hal:'A',pin:'B',mus:'A',nas:'A',sop:'A'}],
  sede:'Kassel, Germania',nata:1954,tit:9,car:'La macchina perfetta',tif:'Esigenti. Un secondo posto si commenta in silenzio.',riv:'Aurelia Corse',
  sto:'Fabbrica di turbine diventata scuderia. Ha vinto in quattro decenni diversi, cambiando tutto ogni volta tranne il metodo. Qui nessuno è indispensabile.'},
 'Aurelia Corse':{f:{nw:1.16,nh:1.12,ny:.05,pan:'tonde',aw:1.05,ah:1.12,ay:.02,ae:2,cw:1.12,pin:'normale',pa:'tonda',pp:'onda',fer:3},cer:'#7a1022',l:[2,'#c9a227','#7a1022','#fff1d6',[.2,.55,1],0,{tit:'B',hal:'A',pin:'A',mus:'A',nas:'A',sop:'A'}],
  sede:'Viterbo, Italia',nata:1949,tit:14,car:'La storia',tif:'Tribune piene ovunque. Perdonano tutto, tranne la mancanza di coraggio.',riv:'Falkenberg',
  sto:'Prende il nome dalla strada dove provava le prime vetture, all’alba, tra i carretti. La squadra con più titoli e con più discussioni a tavola.'},
 'Northgate Racing':{f:{nw:.94,nz:.06,pan:'alte',aw:.96,ah:1.05,cy:.08,pin:'bassa',pa:'taglio',pp:'normale',ou:.12,can:1},cer:'#ffb52e',l:[3,'#5a2fb0','#ffb52e','#1a1030',[.3,.25,1],.15,{tit:'A',hal:'A',pin:'C',mus:'A',nas:'A',sop:'A'}],
  sede:'Durham, Regno Unito',nata:1971,tit:6,car:'La scuola di metodo',tif:'Studenti, ingegneri e appassionati di numeri.',riv:'Kestrel GP',
  sto:'Fondata da tre ricercatori con una galleria del vento costruita in un ex mulino. Metà dei tecnici del paddock ha imparato il mestiere da loro.'},
 'Vanterra':{f:{nw:.9,ny:-.03,pan:'scavate',aw:.86,ah:1.0,ae:3.4,pin:'larga',pa:'normale',pp:'quadra',ou:.2,can:1,fer:6},cer:'#1b2a63',l:[4,'#d6336c','#15204f','#a8e3f2',[.62,.05,0],.1,{tit:'A',hal:'B',pin:'B',mus:'A',nas:'A',sop:'A'}],
  sede:'Graz, Austria',nata:2005,tit:4,car:'La sfrontata',tif:'Giovani, musica alta e fumogeni prima del via.',riv:'Falkenberg',
  sto:'Comprata da un’imprenditrice degli sport di montagna quando era ultima. Ha vinto rischiando strategie che gli altri non osavano nemmeno simulare.'},
 'Kestrel GP':{f:{nw:1.0,nh:.94,pan:'strette',aw:1.1,ah:.9,ae:3,cw:.86,pin:'tesa',pa:'normale',pp:'onda',ou:.08},cer:'#f2e9c9',l:[5,'#efe6c8','#1f6e33','#d98e1f',[.28,.0,1],0,{tit:'A',hal:'B',pin:'A',mus:'A',nas:'A',sop:'A'}],
  sede:'Norfolk, Regno Unito',nata:1963,tit:2,car:'L’eterna promessa',tif:'Famiglie con il cestino del picnic, da tre generazioni.',riv:'Northgate Racing',
  sto:'Corre dal campo d’aviazione dove è nata. Due titoli negli anni Settanta, poi una lunga serie di quasi. Bella da vedere anche quando perde.'},
 'Lumière Sport':{f:{nw:.92,nz:.04,ny:.03,pan:'scivolo',aw:.9,ah:1.08,ae:2.1,pin:'bassa',pa:'tonda',pp:'onda',ou:.14,cw:.92},cer:'#ffffff',l:[6,'#f6f8fb','#6fc0f2','#ff7d5e',[.22,.12,1],0,{tit:'A',hal:'A',pin:'B',mus:'A',nas:'A',sop:'A'}],
  sede:'Lione, Francia',nata:1986,tit:1,car:'L’artista impaziente',tif:'Eleganti in tribuna, feroci sui giornali.',riv:'Hoshino',
  sto:'Nata da una vetreria, porta la luce anche nella livrea. Trova sempre un giovane fenomeno e quasi sempre lo perde troppo presto.'},
 'Hoshino':{f:{nw:1.1,nh:1.0,ny:-.01,pan:'alte',aw:1.12,ah:.96,ae:3.2,cy:.05,pin:'normale',pa:'taglio',pp:'normale',fer:5},cer:'#d9480f',l:[7,'#fbfaf6','#d9480f','#23306b',[.3,.0,1],0,{tit:'A',hal:'A',pin:'A',mus:'A',nas:'A',sop:'A'}],
  sede:'Hamamatsu, Giappone',nata:2001,tit:0,car:'Il costruttore paziente',tif:'Cappelli fatti a mano e applausi anche per chi arriva ultimo.',riv:'Lumière Sport',
  sto:'Fa motori da ottant’anni e telai da venticinque. Ogni stagione corregge un solo difetto, ma lo corregge per sempre.'},
 'Blackwood':{f:{nw:1.2,nh:1.1,pan:'tonde',aw:1.16,ah:1.04,ae:3.6,cw:1.16,cy:.04,pin:'larga',pa:'taglio',pp:'quadra',fer:6},cer:'#f0d9a8',l:[8,'#5d3418','#f0d9a8','#1f4a3a',[.2,.3,1],0,{tit:'B',hal:'A',pin:'A',mus:'A',nas:'A',sop:'A'}],
  sede:'Asheville, Stati Uniti',nata:2016,tit:0,car:'La ricca inesperta',tif:'Barbecue nel parcheggio due giorni prima della gara.',riv:'Vanterra',
  sto:'Una famiglia del legname che si è innamorata delle corse a una cena. Sede splendida, risorse vere e un’esperienza ancora tutta da fare.'},
 'Helvetia Rennsport':{f:{nw:.96,nh:.92,pan:'strette',aw:.88,ah:.92,ae:4,cw:.9,pin:'bassa',pa:'normale',pp:'quadra',ou:.1,fer:4},cer:'#1098ad',l:[9,'#0f8ea3','#ffffff','#23282f',[.5,.1,.1],.2,{tit:'A',hal:'A',pin:'N',mus:'A',nas:'A',sop:'A'}],
  sede:'Winterthur, Svizzera',nata:1992,tit:0,car:'La formica',tif:'Puntuali. Arrivano presto e portano via i rifiuti.',riv:'Hoshino',
  sto:'Nata da una fabbrica di strumenti di misura. Le linee della livrea sono le curve di livello della valle dove ha sede. Spende poco e finisce le gare.'},
 'Norrland':{f:{nw:.88,nz:-.05,ny:.04,pan:'alte',aw:.94,ah:1.1,ae:2.2,pin:'tesa',pa:'tonda',pp:'normale',ou:.06,can:1,cy:.03},cer:'#12b886',l:[10,'#1d2b33','#12b886','#ffe14d',[.34,.35,1],.1,{tit:'A',hal:'A',pin:'A',mus:'A',nas:'A',sop:'A'}],
  sede:'Umeå, Svezia',nata:2019,tit:0,car:'L’ultima arrivata',tif:'Un paese intero sveglio di notte per vedere le gare.',riv:'Scuderia Meridiana',
  sto:'Metà cooperativa, metà squadra corse: duemila soci hanno pagato la prima vettura. Parte da dietro, dove l’aurora si vede meglio.'}};
 Object.entries(D).forEach(([n,d],i)=>{ d.f.id='q'+i; d.i=i; });
 const GL=`uniform vec3 lA,lB,lC; uniform vec4 lF; uniform vec2 lV; uniform int lT; float piU=0.;
 float hS(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); } float nS(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hS(i),hS(i+vec2(1.,0.)),f.x),mix(hS(i+vec2(0.,1.)),hS(i+1.),f.x),f.y); }
 float E(float d){ float w=max(fwidth(d)*.75,.004); return smoothstep(-w,w,d); } float bo(vec3 v,vec3 a){ return step(distance(v,a),.022); }
 vec3 livr(vec3 p){ float s=abs(p.x),z=p.z+lV.x,y=p.y,al=y-.38*s; vec3 c=lA; float k=0.;
  if(lT==0){ vec2 q=vec2(z+.35,(y-1.0)*1.25-s*.10); float a=atan(q.y,-q.x),r=length(q); k=E(sin(a*13.)-mix(1.25,-.75,smoothstep(1.0,3.6,r)))*E(-1.45-p.z); c=mix(lA,lB,k); c=mix(c,lB,E(p.z-4.55-(y-.6)*.9)); c=mix(c,lC,E(.05-abs(p.z-4.42-(y-.6)*.9))); c=mix(c,lB,E(.07-abs(y-.80-.02*p.z))*E(1.3-abs(p.z+.4))); }
  else if(lT==1){ float d=y-(.98+.26*sin((z+.2)*.62)-.10*smoothstep(1.5,5.,p.z)); if(p.z<1.4&&p.z>-1.55) d=max(d,y-.86); c=mix(lB,lA,E(d)); c=mix(c,lC,E(.026-abs(d+.012))); c=mix(c,lB,E(-2.55-p.z+(y-1.4)*1.3)); c=mix(c,lC,E(.045-abs(-2.55-p.z+(y-1.4)*1.3))); }
  else if(lT==2){ float d=y-(1.30+.03*p.z)+.0; if(p.z>1.3) d=y-(.98-.085*(p.z-1.3)); if(p.z<-1.5) d=y-(1.30+.10*(p.z+1.5)*-1.); c=mix(lB,lA,E(d)); c=mix(c,lC,E(.030-abs(d))); float st=E(.055-abs(s-.17)); c=mix(c,lB,st*step(1.4,abs(p.z+.1))*E(y-(p.z>1.?.62:1.5))); c=mix(c,lC,E(.018-abs(s-.262))*step(1.4,abs(p.z+.1))*E(y-(p.z>1.?.62:1.5))); }
  else if(lT==3){ vec2 u=vec2(p.z*.9+al*.55,al*1.05-p.z*.18)*6.2; vec2 g=fract(u)-.5; float t=smoothstep(-1.1,-3.7,z)+smoothstep(3.0,5.6,p.z); k=E(t*.78-length(g)); c=mix(lA,lB,k); c=mix(c,lC,E(.78-y)*E(1.55-abs(p.z+.4))); c=mix(c,lB,E(.025-abs(y-.78))*E(1.55-abs(p.z+.4))); }
  else if(lT==4){ vec2 u=vec2(z*1.35+al*.7,al*2.1-z*.35); vec2 i=floor(u),f=fract(u); float tr=step(f.x,f.y),h=hS(i*1.7+tr*13.+2.); float t=smoothstep(-.9,-3.2,p.z)*1.15+smoothstep(2.6,5.4,p.z)*.75+smoothstep(.95,.66,y)*.6; k=step(h,t); float q=step(hS(i+tr*5.+31.),.13)*step(.15,t)*step(t,1.05); c=mix(lA,lB,k); c=mix(c,mix(lA,lB,.45),step(h,t+.22)*(1.-k)); c=mix(c,lC,q); }
  else if(lT==5){ float u=p.z+(y-1.)*.75; k=E(.42-abs(u+2.25))+E(.17-abs(u+3.15))+E(.07-abs(u+3.62))+E(.30-abs(u-2.05)*1.)*0.+E(.34-abs(u-4.0))+E(.12-abs(u-4.72)); c=mix(lA,lB,min(1.,k)); c=mix(c,lC,E(.035-abs(abs(u+2.25)-.52))+E(.03-abs(abs(u-4.0)-.43))); c=mix(c,lB,E(.80-y)*E(1.5-abs(p.z+.4))); c=mix(c,lB,E(y-1.5)*E(-.35-p.z)*E(p.z+1.9)); }
  else if(lT==6){ vec2 u=vec2(z*1.05,al*1.25); mat2 m=mat2(1.,0.,-.57735,1.1547); vec2 a=m*u*1.55,i=floor(a),f=fract(a); float tr=step(f.x,f.y),h=hS(i+tr*17.+4.); float t=smoothstep(-1.2,-3.6,p.z)+smoothstep(2.4,5.2,p.z)*.8+smoothstep(.92,.66,y)*.55; vec3 b=mix(lA,lB,smoothstep(.0,1.,h*1.05)*t); b=mix(b,lB*lB*.55,step(.80,h)*t); b=mix(b,lC,step(h,.17)*step(.25,t)); float e2=min(min(f.x,f.y),min(min(1.-f.x,1.-f.y),abs(f.x-f.y)*.75)); c=mix(b,vec3(1.),(1.-E(e2-.025))*min(1.,t*1.6)*.9); }
  else if(lT==7){ float d=length(vec2(p.z+2.28,(y-1.30)*1.08)); k=E(.78-d)*step(p.z,-1.2); c=mix(lA,lB,k); vec2 u=vec2(p.z*2.6,(.90+.10*sin(p.z*.5)-y)*5.2); if(p.z>2.2) u.y=(.84-.075*(p.z-2.2)-y)*5.2; float ri=floor(u.y),m9=0.; vec3 w=lC; vec2 q=vec2(fract(u.x+.5*mod(ri,2.))-.5,fract(u.y)); float r=length(vec2(q.x,q.y))*2.; w=mix(lC,lA,E(.10-abs(r-.55))+E(.09-abs(r-.98))); c=mix(c,w,E(u.y)); c=mix(c,lB,E(p.z-5.0)); }
  else if(lT==8){ float d1=y-(.90+.035*p.z*step(p.z,1.4)),d2=y-(1.34+.02*p.z); if(p.z>1.35){ d1=y-(.90-.075*(p.z-1.35)); d2=y-(1.12-.10*(p.z-1.35)); } k=E(d1)*(1.-E(d2)); c=mix(lA,lB,k); c=mix(c,lC,E(.022-abs(d1+.05))+E(.022-abs(d2-.05))); c=mix(c,lC,E(.12-s)*E(y-(p.z>1.?.62:1.55))); c=mix(c,lB,E(.022-abs(s-.17))*E(y-(p.z>1.?.62:1.55))); float gr=nS(vec2(p.z*1.2,al*26.+nS(p.zy*2.)*4.)); c*=mix(1.,.80+.4*gr,(1.-k)); }
  else if(lT==9){ float f=nS(vec2(z*.8+3.,al*1.3))*.7+nS(vec2(z*1.9,al*2.8+7.))*.3; float t=smoothstep(-1.0,-1.9,p.z)+smoothstep(1.3,2.4,p.z)+E(y-1.52); float g=abs(fract(f*17.)-.5),w=fwidth(f*17.); k=(1.-smoothstep(.07-w*.0,.07+w*1.2,g))*min(1.,t); c=mix(lA,lB,k*.95); c=mix(c,lC,E(.78-y-.0)); c=mix(c,lB,E(.018-abs(y-.80))); c=mix(c,lC,E(p.z-5.15)); }
  else if(lT==10){ float w1=1.02+.24*sin(z*.95+.6)+.10*sin(z*2.3+1.),w2=.80+.16*sin(z*1.25+2.4)+.07*sin(z*3.1); float ca=smoothstep(1.55,1.0,p.z)*smoothstep(-1.75,-1.2,p.z); float a=smoothstep(.62,0.,w1+.42-al*1.0)*0.; float d=al+.10-w1,e2=al+.12-w2; float st=.62+.38*nS(vec2(z*7.,1.)); float g1=smoothstep(.78,0.,d)*E(d)*st,g2=smoothstep(.45,0.,e2)*E(e2)*.7*st; k=max(g1,g2)*(1.-ca*.93); c=mix(lA,lB,k); c=mix(c,lC,E(.016-abs(d))*(1.-ca)); c=mix(c,lB,E(p.z-5.25)); }
  if(lV.y>.5){ float u=p.z+(y-1.)*.75; c=mix(c,lC,E(.36-abs(u+2.2))); c=mix(c,lA,E(.03-abs(abs(u+2.2)-.42))); c=mix(c,lC,E(.26-abs(u-4.1))); }
  return c; }`;
 // dipinge il materiale di una vettura con la livrea della squadra
 function dipingi(M,t,anno=0,spec=0){ const l=livrea(t,anno,spec); if(!l) return M; const f0=M.onBeforeCompile,k0=M.customProgramCacheKey?M.customProgramCacheKey():'',u={lA:{value:li(l.A)},lB:{value:li(l.B)},lC:{value:li(l.C)},lF:{value:new THREE.Vector4(...l.fin,l.car)},lV:{value:new THREE.Vector2(l.sp,l.tin?1:0)},lT:{value:l.t},vA:{value:li(t.col)},vB:{value:li(t.acc)}};
  M.onBeforeCompile=(s,r)=>{ if(f0) f0.call(M,s,r); Object.assign(s.uniforms,u); if(!/varying vec3 pO/.test(s.vertexShader)){ s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 pO;').replace('#include <begin_vertex>','#include <begin_vertex>\n pO=position;'); s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 pO;'); }
   s.fragmentShader=s.fragmentShader.replace('varying vec3 pO;','varying vec3 pO; uniform vec3 vA,vB;\n'+GL).replace('#include <color_fragment>',`#include <color_fragment>
   { float iA=bo(vColor.rgb,vA),iB=bo(vColor.rgb,vB); piU=max(iA,iB); vec3 p=pO; if(piU>.5){ bool cas=p.y>1.42&&abs(p.z)<.52&&abs(p.x)<.45; bool al=p.z>4.45&&(abs(p.x)>.42||p.y<.46)||p.z<-4.62||abs(p.x)>1.76; vec3 c=iA>.5?lA:lB; if(!cas&&!al) c=livr(p); else if(al&&iB>.5&&abs(p.x)>1.4) c=mix(lB,lC,E(.035-abs(p.y-(p.z>0.?.62:2.28)))); diffuseColor.rgb=c;
     float ck=lF.w*step(.01,lF.w)*(smoothstep(-2.9,-3.1,p.z)+smoothstep(.70,.66,p.y)*step(abs(p.z),2.2)); if(!al&&!cas&&ck>.02){ float q=step(.5,fract((p.x+p.y+p.z)*11.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.014,.017)*(.7+.6*q),min(1.,ck*8.)); } } }`).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n if(piU>.5){ roughnessFactor=lF.x; metalnessFactor=lF.y; }').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef CLEARCOAT\n if(piU>.5) material.clearcoat=lF.z;\n#endif'); };
  M.customProgramCacheKey=()=>k0+'scu2'; M.needsUpdate=true; return M; }
 // livrea di una squadra per un anno: stessa idea, ogni stagione cambia ritmo, dettagli e finitura
 const ALT={0:[4,10],1:[3,9],2:[5,0],3:[1,6],4:[10,3],5:[8,2],6:[9,7],7:[6,1],8:[2,5],9:[7,4],10:[0,8]},BT=Object.values(D).reduce((o,d)=>(o[d.l[0]]=d.l[6],o),{});
 const C3=[null,['#ffffff','#ff5a36','#16181d'],['#ffd9a0','#0f6f8c','#ffffff'],['#d7ff4f','#16181d','#ff7d5e']],FIN=[null,[.62,.05,0],[.22,.7,1],[.36,.2,.6]];
 // colore preso dallo sponsor principale, se il giocatore lo ha scelto
 const tintaDi=t=>{ if(t.tinta) return t.tinta; if(!(S&&S.tinta&&S.teams&&t===S.teams[0]&&S.spons&&S.spons.tit)) return null; const p=SPON[S.spons.tit.i],A=new THREE.Color(D[t.nome].l[1]),ds=c=>{ const q=new THREE.Color(c); return Math.hypot(q.r-A.r,q.g-A.g,q.b-A.b); }; return ds(p.bg)>.45?p.bg:ds(p.fg)>.45?p.fg:p.c2; };
 const anno=()=>S&&S.stag?S.stag-1:0;
 function livrea(t,anno=0,spec=0){ const d=D[t.nome]; if(!d) return null; let [ti,A,B,C,fin,car]=d.l; const n=anno%4; if(n){ C=C3[n][(d.i+n)%3]; fin=FIN[n]; if(n===1) ti=ALT[ti][0]; else if(n===2) [A,B]=[B,A]; else ti=ALT[ti][1]; } let tin=0; { const q=tintaDi(t); if(q){ C=q; tin=1; } } if(spec){ [A,C]=[C,A]; } return {t:ti,tin,A,B,C,fin,car:n===1?.3:n===3?0:car,sp:[0,.9,-.8,1.7][n]}; }
 // da chiamare prima di costruire la vettura e dopo averla finita
 function prepara(t,ev,luce,da,rg){ const d=t&&S.cat==='f1'&&D[t.nome]; VET.forma=d?{...d.f,id:d.f.id,ev:ev||STG.evoDi(t),luce,da,rg:rg!==undefined?rg:STG.reg().att}:null; VET.cer=d?d.cer:null; }
 const libero=()=>{ VET.forma=null; VET.cer=null; DECAL.basi=null; };
 // le ali portano sempre il primo colore, le loro paratie il secondo
 const basi=(t,anno,spec)=>{ const d=D[t.nome],l=livrea(t,anno,spec); return d&&l?{post:l.A,ant:l.A,pal:l.B,...Object.fromEntries(Object.entries(BT[l.t]).map(([k,v])=>[k,v==='N'?'#15161a':l[v]]))}:null; };
 // vettura completa: carrozzeria, livrea, sponsor
 function auto(t,sp,mat,env,q=1,anno=0,spec=0,mini=0,ev,luce,da,rg){ prepara(t,ev,luce,da,rg); const g=MOD.auto(new TRE.Geo(),t.col,t.acc,q),m=g.mesh(1,dipingi(mat,t,anno,spec)); DECAL.basi=basi(t,anno,spec); DECAL.metti(m,'f',sp,t.col,t.acc,env,mini); libero(); return m; }
 return {D,anno,tintaDi,dipingi,livrea,prepara,libero,basi,auto}; })();
