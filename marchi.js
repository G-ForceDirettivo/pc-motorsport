// Sponsor inventati: ogni marchio ha simbolo, scritta, colori, motto e storia. L'ordine e i settori restano quelli delle carriere già iniziate.
const MARCHI=(()=>{
 // nome, sfondo, scritta, secondo colore, carattere, forma del testo, motto, sede, storia
 const D=[
 ['Zanka','#1a0f2e','#ff5a36','#ffd9c9','mExo','A','Sveglia tutto','Rotterdam','Nata in un garage di skater, oggi è la lattina dei concerti e degli sport estremi.'],
 ['Telfora','#0b3bd1','#ffffff','#5fe0ff','mMont','a','Ci sei sempre','Milano','Rete mobile cresciuta portando il segnale nei paesi di montagna.'],
 ['Banca Solenne','#0d3b2e','#e8c766','#ffffff','mCinz','A','Dal 1871','Torino','Banca di famiglia da cinque generazioni. Firma poco e legge tutto.'],
 ['Zefira','#f3f8fd','#0a4fa0','#ff6b5a','mPlai','T','Voli leggeri','Lisbona','Compagnia aerea con aerei bianchi e la coda corallo. Cerca rotte nuove.'],
 ['Quarzi','#15151a','#e6c36a','#8b7a4a','mPlay','L','Orologeria 1887','Bienne','Cronografi montati a mano. Ogni gara vinta vale una serie numerata.'],
 ['Nimbora','#4a22d4','#ffffff','#b9a6ff','mComf','a','I tuoi dati, in alto','Tallinn','Servizi in rete per ospedali e scuole. Vuole numeri, non promesse.'],
 ['Oleostra','#0c4a4e','#ffb52e','#ffffff','mOrbi','A','Scorre meglio','Ravenna','Oli per navi, treni e motori da corsa. Analizza l’olio dopo ogni gara.'],
 ['Molino Trebbia','#143f8a','#ffd84a','#ffffff','mPaci','T','Pasta dal 1924','Piacenza','Grano della valle e trafile di bronzo. In mensa si mangia bene.'],
 ['Rondina','#ff6a13','#ffffff','#1c2452','mExo','A','Arriva domani','Bologna','Corrieri partiti con tre furgoni. Oggi consegnano in quaranta Paesi.'],
 ['Acqua Serra','#d8f3fb','#0b5f94','#39b6d8','mPlai','T','Sorgente a 1840 metri','Belluno','Un solo pozzo e una bottiglia di vetro. Non ha mai fretta.'],
 ['Filara','#009481','#ffffff','#c8ff6b','mComf','a','Un filo di luce','Trieste','Porta la fibra dove gli altri dicono che non conviene.'],
 ['Volpea','#c8402a','#fff1e6','#1d1a1a','mOswa','L','Fatta per muoversi','Prato','Abbigliamento sportivo cucito con lane rigenerate.'],
 ['Drovo','#0d1b14','#2fe08a','#ffffff','mOrbi','A','Corrente continua','Modena','Moto e scooter elettrici. Vuole dimostrare che pulito è anche veloce.'],
 ['Domani','#233f86','#ffffff','#ffc94d','mMont','T','Assicurazioni','Verona','Assicura famiglie e botteghe. Ogni incidente le costa una smorfia.'],
 ['Mirelle','#fff7fa','#b3124f','#2a1a22','mPlay','T','Occhiali','Parigi','Montature disegnate da due sorelle. Tiene molto alle foto.'],
 ['Exabora','#14181f','#59c3ff','#ffffff','mOrbi','A','Calcolo puro','Zurigo','Computer per chi progetta. Chiede i grafici prima del podio.'],
 ['Brusio','#3b2114','#f3dfc1','#d9823b','mPaci','a','Caffè di quartiere','Trieste','Torrefazione con duecento bar. Vuole simpatia, non solo vittorie.'],
 ['Cromea','#ffd000','#16171b','#e0355f','mBung','A','Colore vero','Sassuolo','Vernici per carrozzerie. La livrea è la sua vetrina.'],
 ['Ferramonti','#a3211b','#ffffff','#f2b705','mOswa','A','Utensili','Lecco','Chiavi e cricchetti forgiati sul lago. In officina li usano davvero.'],
 ['Poldo','#ffd6e7','#b3124f','#5cc8b0','mPaci','T','Gelato','Rimini','Carretti rosa sul lungomare. È qui per divertirsi.'],
 ['Tessaro','#1d2033','#e7d8b1','#a08a55','mCinz','L','Sartoria','Napoli','Abiti su misura. Veste la squadra nelle serate importanti.'],
 ['Quercia','#245c2b','#f4f1dc','#a9d36b','mPlay','T','Vivai','Pistoia','Per ogni punto conquistato pianta dieci alberi.'],
 ['Bruno Ricambi','#343b47','#ffb52e','#ffffff','mBung','A','Trova tutto','Frosinone','Capannoni pieni di pezzi introvabili. Se rompete, almeno vende.'],
 ['Da Gino','#7c1717','#fff4e0','#e8b04a','mPlai','T','Trattoria','Roma','Tavoli di carta e tovaglie a quadri. Il lunedì commenta la gara ai clienti.'],
 ['Marlin','#0092bb','#ffffff','#073b5c','mExo','A','Piscine','Latina','Piscine su misura. Cerca visibilità prima dell’estate.'],
 ['Lampo','#ffffff','#15161a','#ff3d2e','mBung','A','Stampa in un’ora','Bari','Manifesti, adesivi, cataloghi. Paga sempre puntuale.'],
 ['Nove Luppoli','#d18f14','#2a1a05','#fff3d6','mOswa','A','Birra analcolica','Rieti','Birrificio di montagna. Il podio è l’occasione giusta per brindare.'],
 ['Casa Lume','#fff3c4','#7a4e00','#ff9d1e','mComf','a','Lampade','Murano','Lampade in vetro soffiato. Si accontenta di poco, se è ben illuminato.']];
 // simboli in un quadrato 100 x 100: a = primo colore, b = secondo colore
 const P={
 Zanka:['M8 24 H70 L46 50 H92 L30 96 L46 64 H14 L40 38 H8Z','M74 24 H94 L78 42 H58Z'],
 Telfora:['M50 6 A44 44 0 1 0 94 50 H76 A26 26 0 1 1 50 24Z','M62 6 A40 40 0 0 1 94 38 H78 A26 26 0 0 0 62 22Z M50 40 A10 10 0 1 0 50.1 40Z'],
 'Banca Solenne':['M50 6 L94 30 V38 H6 V30Z M14 44 H26 V76 H14Z M44 44 H56 V76 H44Z M74 44 H86 V76 H74Z M6 82 H94 V94 H6Z','M50 16 A6 6 0 1 0 50.1 16Z'],
 Zefira:['M6 62 C34 60 60 46 94 8 C86 48 62 78 24 82 C40 76 50 70 56 62 C40 68 22 68 6 62Z','M20 90 C48 90 72 78 88 52 C84 78 60 98 30 96Z'],
 Quarzi:['M50 4 L90 27 V73 L50 96 L10 73 V27Z M50 16 L20 33 V67 L50 84 L80 67 V33Z','M47 26 H53 V48 L68 58 L64 63 L47 52Z'],
 Nimbora:['M28 80 A22 22 0 0 1 24 37 A28 28 0 0 1 77 34 A23 23 0 0 1 76 80Z','M50 42 L66 60 H56 V74 H44 V60 H34Z'],
 Oleostra:['M50 4 C72 34 84 48 84 64 A34 34 0 0 1 16 64 C16 48 28 34 50 4Z','M30 62 C38 54 46 54 52 60 S66 66 74 58 C74 78 62 86 50 86 S30 78 30 62Z'],
 'Molino Trebbia':['M50 40 L42 6 H58Z M60 50 L94 42 V58Z M50 60 L58 94 H42Z M40 50 L6 58 V42Z','M50 38 A12 12 0 1 0 50.1 38Z M68 20 C80 22 84 30 82 38 C72 36 68 30 68 20Z M32 80 C20 78 16 70 18 62 C28 64 32 70 32 80Z'],
 Rondina:['M4 30 C30 28 44 38 50 50 C60 34 76 22 96 18 C88 36 74 50 60 58 L74 90 L52 70 L30 88 L42 58 C28 52 14 44 4 30Z','M50 50 C56 44 62 42 68 42 C66 50 62 55 58 58Z'],
 'Acqua Serra':['M4 78 L34 22 L50 50 L62 32 L96 78Z','M34 22 L43 38 L36 46 L28 40 L24 41Z M10 86 C24 80 34 92 50 86 S76 80 90 86 V94 C76 88 64 100 50 94 S24 88 10 94Z'],
 Filara:['M14 90 V40 A30 30 0 0 1 74 40 H60 A16 16 0 0 0 28 40 V90Z M36 90 V46 H50 V90Z','M58 54 H86 A7 7 0 1 1 86 66 H58Z'],
 Volpea:['M10 8 L38 30 H62 L90 8 L86 52 L50 94 L14 52Z','M50 94 L30 56 L50 66 L70 56Z M32 44 L42 48 L34 52Z M68 44 L58 48 L66 52Z'],
 Drovo:['M12 12 H50 A38 38 0 0 1 50 88 H12 V60 H28 V72 H50 A22 22 0 0 0 50 28 H12Z','M46 34 L22 54 H40 L32 70 L62 46 H42Z'],
 Domani:['M8 62 A42 42 0 0 1 92 62Z','M8 70 H92 V77 H8Z M22 84 H78 V90 H22Z M46 4 H54 V14 H46Z M12 22 L18 17 L25 25 L19 30Z M88 22 L82 17 L75 25 L81 30Z'],
 Mirelle:['M6 36 H42 A4 4 0 0 1 46 40 C46 62 38 72 26 72 S6 62 6 36Z M58 36 H94 C94 62 86 72 74 72 S54 62 54 40 A4 4 0 0 1 58 36Z','M46 40 H54 V46 H46Z M14 42 L24 42 L16 56Z M62 42 L72 42 L64 56Z'],
 Exabora:['M50 4 L90 27 L50 50 L10 27Z','M10 36 L46 57 V96 L10 73Z M90 36 V73 L54 96 V57Z'],
 Brusio:['M10 36 H74 V58 A28 28 0 0 1 46 86 H38 A28 28 0 0 1 10 58Z M76 42 H82 A14 14 0 0 1 82 70 H74 L78 60 H82 A5 5 0 0 0 82 51 H76Z','M26 28 C18 20 34 16 26 4 C42 14 32 20 34 28Z M48 28 C40 20 56 16 48 4 C64 14 54 20 56 28Z'],
 Cromea:['M50 6 A44 44 0 0 1 88 28 L60 44 A12 12 0 0 0 50 38Z M12 28 A44 44 0 0 1 42 7 L46 38 L40 44Z M8 38 L38 50 L40 56 L12 72 A44 44 0 0 1 8 38Z','M92 38 A44 44 0 0 1 88 72 L60 56 L62 50Z M82 80 A44 44 0 0 1 18 80 L44 62 H56Z'],
 Ferramonti:['M30 4 L42 16 V34 H58 V16 L70 4 A30 30 0 0 1 62 58 V96 H38 V58 A30 30 0 0 1 30 4Z','M50 74 A7 7 0 1 0 50.1 74Z'],
 Poldo:['M22 44 A28 28 0 0 1 78 44 A9 9 0 0 1 70 54 H30 A9 9 0 0 1 22 44Z','M30 60 H70 L50 98Z M64 6 A7 7 0 1 0 64.1 6Z'],
 Tessaro:['M50 4 L58 30 L88 50 L58 70 L50 96 L42 70 L12 50 L42 30Z','M50 34 L55 50 L50 66 L45 50Z'],
 Quercia:['M50 6 C60 4 66 12 64 20 C76 18 82 28 76 36 C88 40 88 54 76 58 C78 70 66 76 56 70 V96 H44 V70 C34 76 22 70 24 58 C12 54 12 40 24 36 C18 28 24 18 36 20 C34 12 40 4 50 6Z','M47 24 H53 V66 H47Z M53 44 L66 34 L68 39 L53 51Z M47 52 L34 42 L32 47 L47 59Z'],
 'Bruno Ricambi':['M42 4 H58 L61 18 L73 11 L84 22 L77 34 L92 38 V54 L77 58 L84 70 L73 81 L61 74 L58 88 H42 L39 74 L27 81 L16 70 L23 58 L8 54 V38 L23 34 L16 22 L27 11 L39 18Z','M50 28 A18 18 0 1 0 50.1 28Z'],
 'Da Gino':['M22 6 H27 V28 H31 V6 H36 V28 H40 V6 H45 V34 A12 12 0 0 1 38 45 V94 H29 V45 A12 12 0 0 1 22 34Z','M62 94 V6 C78 10 82 34 78 56 H71 V94Z'],
 Marlin:['M4 58 L34 46 C46 28 58 18 72 10 C68 22 68 32 72 42 C80 44 86 42 96 30 C94 44 94 54 96 70 C88 62 80 60 70 62 C50 72 34 66 30 56Z','M14 82 C28 74 38 90 52 82 S76 74 88 82 V90 C76 82 64 98 52 90 S28 82 14 90Z'],
 Lampo:['M10 10 H90 V62 H62 L38 94 L44 62 H10Z','M56 16 L30 40 H46 L40 56 L70 32 H52Z'],
 'Nove Luppoli':['M50 6 L64 20 L50 34 L36 20Z M32 26 L46 38 L38 54 L22 42Z M68 26 L78 42 L62 54 L54 38Z M50 44 L62 58 L50 74 L38 58Z','M26 52 L38 64 L32 78 L20 66Z M74 52 L80 66 L68 78 L62 64Z M50 78 L58 87 L50 97 L42 87Z'],
 'Casa Lume':['M30 40 A20 20 0 0 1 70 40 C70 52 60 56 60 68 H40 C40 56 30 52 30 40Z M40 73 H60 V79 H40Z M44 84 H56 V90 H44Z','M46 2 H54 V13 H46Z M10 36 H21 V44 H10Z M79 36 H90 V44 H79Z M19 12 L25 7 L33 16 L27 21Z M81 12 L75 7 L67 16 L73 21Z']};
 const EO={Quarzi:1,Telfora:1,'Bruno Ricambi':1};
 D.forEach((d,i)=>{ const s=SPON[i]; if(s) Object.assign(s,{n:d[0],bg:d[1],fg:d[2],c2:d[3],fo:d[4],st:d[5],mot:d[6],sede:d[7],sto:d[8]}); });
 const pa={},pt=n=>pa[n]||(pa[n]=P[n].map(d=>new Path2D(d))),testo=s=>s.st==='a'?s.n.toLowerCase():s.st==='A'||s.st==='L'?s.n.toUpperCase():s.n;
 const scala={mBung:.80,mCinz:.98,mComf:1.0,mExo:.94,mMont:.90,mOrbi:.82,mOswa:1.0,mPaci:.86,mPlay:1.0,mPlai:1.08},ls=s=>s.st==='L'?.16:s.st==='A'?.015:0;
 const F=(x,s,f)=>{ x.font=(f*scala[s.fo])+'px '+s.fo+',"Saira Semi Condensed","Arial Narrow",Arial,sans-serif'; };
 const lar=(x,s,t,f)=>{ F(x,s,f); return x.measureText(t).width+ls(s)*f*(t.length-1); };
 const scrivi=(x,s,t,X,Y,f)=>{ F(x,s,f); x.textAlign='left'; x.textBaseline='alphabetic'; const m=x.measureText('H'),h=m.actualBoundingBoxAscent||f*.7; let y=Y+h/2; if(s.st==='a') y=Y+(x.measureText('x').actualBoundingBoxAscent||f*.5)/2+h*.06; if(ls(s)) for(const c of t){ x.fillText(c,X,y); X+=x.measureText(c).width+ls(s)*f; } else x.fillText(t,X,y); };
 const segno=(x,i,cx,cy,r,k,k2,al)=>{ const s=SPON[i],[a,b]=pt(s.n); x.save(); x.translate(cx-r,cy-r); x.scale(r/50,r/50); x.fillStyle=k; x.fill(a,EO[s.n]?'evenodd':'nonzero'); x.fillStyle=k2; x.globalAlpha=al; x.fill(b); x.restore(); };
 // sopra il segno pieno il secondo colore deve staccare: con un solo inchiostro lascia vedere lo sfondo
 const sopra={'Banca Solenne':1,Nimbora:1,Oleostra:1,'Acqua Serra':1,Volpea:1,Ferramonti:1,Tessaro:1,Quercia:1,'Bruno Ricambi':1,Lampo:1,Rondina:1,Mirelle:1};
 // compone il marchio in un riquadro: in riga, su due righe o solo scritta, quello che riempie meglio
 function componi(x,i,X,Y,w,h,ink,fondo,motto){ const s=SPON[i],t=testo(s),p=t.split(' '),k=ink||s.fg,mono=!!ink; let best=null; const prova=(ri,sim)=>{ const m=ri.length,mo=motto&&m===1&&s.mot; let f=h*(m===1?(mo?.62:.80):.50); const W=q=>Math.max(...ri.map(r=>lar(x,s,r,q)))+(sim?q*(m===1?1.12:1.95):0); const mx=w*.93,z=W(f); if(z>mx) f*=mx/z; const v=f*(m===1?1:1.62)*(sim?1.12:1); if(!best||v>best.v) best={v,f,ri,sim,l:W(f)}; }; prova([t],1); if(!motto) prova([t],0); if(p.length>1){ prova([p[0],p.slice(1).join(' ')],1); if(!motto) prova([p[0],p.slice(1).join(' ')],0); } const {f,ri,sim,l}=best,m=ri.length,mo=motto&&m===1&&s.mot,x0=X+(w-l)/2,si=sim?f*(m===1?1.12:1.95):0,cy=Y+h/2-(mo?h*.12:0); if(sim){ const r=f*(m===1?.44:.78); segno(x,i,x0+r,Y+h/2-(mo?h*.02:0),r*(mo?1.18:1),k,mono?(sopra[s.n]?(fondo||'#000'):k):s.c2,mono&&!sopra[s.n]?.62:1); } x.fillStyle=k; ri.forEach((r,n)=>scrivi(x,s,r,x0+si+(m>1&&!sim?(l-lar(x,s,r,f))/2:0),cy+(n-(m-1)/2)*f*.98,f)); if(mo){ const f2=h*.165; x.fillStyle=mono?k:s.c2; x.font='600 '+f2+'px "Saira Semi Condensed",Arial,sans-serif'; x.textAlign='left'; x.textBaseline='middle'; x.fillText(s.mot,x0+si+f*.03,Math.max(cy+f*.60+f2*.35,Y+h*.88),w-si); } }
 LOGO.disegna=(x,i,X,Y,w,h,ink)=>{ const s=SPON[i]; if(!ink){ x.fillStyle=s.bg; x.fillRect(X,Y,w,h); } componi(x,i,X+w*.02,Y+h*.07,w*.96,h*.86,ink,null,!ink); };
 LOGO.cella=(x,i,X,Y,w,h,ink,targa)=>{ const s=SPON[i]; x.save(); x.beginPath(); x.rect(X,Y,w,h); x.clip(); if(targa){ x.fillStyle=s.bg; x.fillRect(X,Y,w,h); } if(!targa&&ink){ x.shadowColor=LOGO.lum(ink)>.4?'rgba(12,14,20,.75)':'rgba(255,255,255,.7)'; x.shadowBlur=Math.max(2,h*.045); componi(x,i,X,Y,w,h,ink,LOGO.fondo||null,0); x.shadowBlur=0; } componi(x,i,X,Y,w,h,targa?null:ink,targa?s.bg:LOGO.fondo||null,0); x.restore(); };
 const pronti=(async()=>{ try{ await Promise.all(Object.entries(CARATT).map(async([n,b])=>{ const q=atob(b),u=new Uint8Array(q.length); for(let i=0;i<q.length;i++) u[i]=q.charCodeAt(i); const f=new FontFace(n,u.buffer); await f.load(); document.fonts.add(f); })); }catch(e){} LOGO.t={}; DECAL.foto={}; })();
 return {D,componi,segno,pronti}; })();
