// Sponsor inventati: ogni marchio ha simbolo, scritta, colori, motto e storia. L'ordine e i settori restano quelli delle carriere già iniziate.
const FMAR={},MK=i=>typeof i==='string'?FMAR[i]:SPON[i];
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
 ['Casa Lume','#fff3c4','#7a4e00','#ff9d1e','mComf','a','Lampade','Murano','Lampade in vetro soffiato. Si accontenta di poco, se è ben illuminato.'],
 ['Voltea','#063b2f','#7dffb0','#ffffff','mOrbi','A','Energia dal vento','Oslo','Parchi eolici in mezzo al mare del Nord. Vuole vedere squadre che consumano meno e vincono lo stesso.'],
 ['Cifrario','#11131f','#ffffff','#ff4d6d','mMont','T','Al sicuro','Berna','Protegge i dati di banche e ospedali. Non ama le sorprese, nemmeno belle.'],
 ['Frizzola','#e4002f','#ffffff','#ffd21f','mPaci','T','','Bruxelles','Bibite in bottiglia di vetro dal 1931. Dove c’è un podio vuole esserci una sua bollicina.'],
 ['Pixeldoro','#2a0f5e','#ffd23f','#ff5fa2','mBung','A','Premi e gioca','Montréal','Quattro amici e un garage pieno di vecchi videogiochi. Oggi ci gioca mezzo mondo.'],
 ['Cargomar','#0a2d5c','#ffffff','#ff8a1f','mOswa','A','Ogni porto, ogni giorno','Rotterdam','Navi portacontainer su sette rotte. Porta anche le casse della squadra da una gara all’altra.'],
 ['Banco Levante','#f2ede1','#8a1538','#c99a3a','mCinz','A','Dal 1904','Bari','Banca nata per i pescatori. Presta con calma e pretende che si torni al traguardo.'],
 ['Albaria','#f7e7d3','#b2542c','#2f5d62','mPlai','T','Alberghi sul mare','Palermo','Diciotto alberghi con le finestre a est. Invita gli ospiti ai box.'],
 ['Sonara','#ff4f87','#ffffff','#2b1039','mComf','a','Senti tutto','Barcellona','Cuffie disegnate da un gruppo di fonici. Vuole la radio di bordo nel suo spot.'],
 ['Orsello','#3a2417','#f0c98b','#c4552d','mPlay','T','Valigie da viaggio','Firenze','Pelle conciata a mano e serrature d’ottone. Ogni pilota ne riceve una con le iniziali.'],
 ['Proteka','#0e6ff0','#ffffff','#c6ff4a','mExo','A','Ti copre le spalle','Vicenza','Caschi, guanti e paraschiena. Dopo ogni botta chiede i dati.'],
 ['Nonna Ilde','#fff1d6','#a5331b','#e0a02f','mPaci','T','Biscotti','Cuneo','Forno di paese diventato fabbrica. Manda una scatola a ogni meccanico.'],
 ['Vento','#bfe9dd','#13453a','#ff6b3d','mComf','a','Ciclofficina','Mantova','Biciclette riparate e rimesse a nuovo. Il titolare viene alle gare pedalando.']];
 // simboli in un quadrato 100 x 100: a = primo colore, b = secondo colore
 const P={
 Voltea:['M50 44 C46 28 50 12 62 4 C66 20 62 34 54 46Z M56 52 C72 48 88 54 94 68 C78 72 64 66 54 58Z M46 56 C40 72 26 82 10 80 C14 64 28 54 44 52Z','M47 58 H53 L57 98 H43Z M50 45 A6 6 0 1 0 50.1 45Z'],
 Cifrario:['M50 4 L90 18 V48 C90 72 72 88 50 97 C28 88 10 72 10 48 V18Z M50 16 L22 26 V48 C22 65 34 77 50 84 C66 77 78 65 78 48 V26Z','M50 34 A11 11 0 0 1 56 54 L59 70 H41 L44 54 A11 11 0 0 1 50 34Z'],
 Frizzola:['M38 4 H62 V22 C62 32 74 36 74 52 V88 A8 8 0 0 1 66 96 H34 A8 8 0 0 1 26 88 V52 C26 36 38 32 38 22Z','M26 56 C38 50 48 64 60 58 S70 54 74 56 V78 C62 84 52 70 40 76 S30 80 26 78Z M80 18 A5 5 0 1 0 80.1 18Z M88 32 A4 4 0 1 0 88.1 32Z M16 26 A4 4 0 1 0 16.1 26Z'],
 Pixeldoro:['M30 10 H70 V20 H80 V30 H90 V70 H80 V80 H70 V90 H30 V80 H20 V70 H10 V30 H20 V20 H30Z','M30 36 H42 V50 H30Z M58 36 H70 V50 H58Z M30 60 H70 V70 H30Z'],
 Cargomar:['M4 62 H96 L84 88 H18Z M20 40 H40 V58 H20Z M44 40 H64 V58 H44Z M44 18 H64 V36 H44Z','M68 40 H86 V58 H68Z M4 92 H96 V97 H4Z M20 18 H40 V36 H20Z'],
 'Banco Levante':['M4 60 A46 46 0 0 1 96 60 H80 A30 30 0 0 0 20 60Z M4 66 H96 V74 H4Z M14 80 H86 V88 H14Z','M50 36 A22 22 0 0 1 72 60 H28 A22 22 0 0 1 50 36Z'],
 Albaria:['M14 94 V40 A36 36 0 0 1 86 40 V94 H70 V42 A20 20 0 0 0 30 42 V94Z','M36 94 V70 A14 14 0 0 1 64 70 V94Z M50 34 A8 8 0 1 0 50.1 34Z'],
 Sonara:['M8 60 V52 A42 42 0 0 1 92 52 V60 H80 V52 A30 30 0 0 0 20 52 V60Z','M8 58 H26 A6 6 0 0 1 32 64 V88 A6 6 0 0 1 26 94 H20 A12 12 0 0 1 8 82Z M92 58 H74 A6 6 0 0 0 68 64 V88 A6 6 0 0 0 74 94 H80 A12 12 0 0 0 92 82Z'],
 Orsello:['M34 22 V12 A8 8 0 0 1 42 4 H58 A8 8 0 0 1 66 12 V22 H86 A8 8 0 0 1 94 30 V84 A8 8 0 0 1 86 92 H14 A8 8 0 0 1 6 84 V30 A8 8 0 0 1 14 22Z M42 22 H58 V12 H42Z','M22 22 H32 V92 H22Z M68 22 H78 V92 H68Z M42 48 H58 V62 H42Z'],
 Proteka:['M50 6 C78 6 94 26 94 50 V74 A10 10 0 0 1 84 84 H62 L54 66 H12 C6 60 6 52 6 50 C6 26 22 6 50 6Z','M40 34 H92 V54 H46 A6 6 0 0 1 40 48Z'],
 'Nonna Ilde':['M50 4 A46 46 0 0 1 96 50 A46 46 0 1 1 50 4Z','M34 26 A7 7 0 1 0 34.1 26Z M64 24 A6 6 0 1 0 64.1 24Z M74 50 A7 7 0 1 0 74.1 50Z M46 48 A8 8 0 1 0 46.1 48Z M26 60 A6 6 0 1 0 26.1 60Z M58 72 A7 7 0 1 0 58.1 72Z'],
 Vento:['M26 42 A24 24 0 1 0 26.1 42Z M26 52 A14 14 0 1 1 25.9 52Z M74 42 A24 24 0 1 0 74.1 42Z M74 52 A14 14 0 1 1 73.9 52Z','M22 68 L38 30 H32 V23 H48 V30 H46 L50 40 H66 L62 28 H54 V21 H68 L80 66 L73 68 L68 48 L50 72 H46 L38 46 L29 70Z'],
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
 // --- marchi dei fornitori: stessa forma degli sponsor ---
 const po=(n,r,o=0,c=[50,50])=>'M'+Array.from({length:n},(_,i)=>{ const q=Array.isArray(r)?r[i%r.length]:r,a=-Math.PI/2+(i+o)/n*Math.PI*2; return (c[0]+Math.cos(a)*q).toFixed(1)+' '+(c[1]+Math.sin(a)*q).toFixed(1); }).join(' L')+'Z',ce=(x,y,r)=>`M${x-r} ${y} a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0Z`,ing=(n,r,h,c)=>'M'+Array.from({length:n*4},(_,i)=>{ const q=i%4<2?r:r*.8,a=((Math.floor(i/4)+[-.2,.2,.32,.68][i%4])/n)*Math.PI*2; return (c[0]+Math.cos(a)*q).toFixed(1)+' '+(c[1]+Math.sin(a)*q).toFixed(1); }).join(' L')+'Z '+ce(c[0],c[1],h),br=(a,w,r0,r1)=>{ const c=Math.cos(a),s=Math.sin(a),p=(r,o)=>(50+c*r-s*o).toFixed(1)+' '+(50+s*r+c*o).toFixed(1); return 'M'+p(r0,-w)+' L'+p(r1,-w)+' L'+p(r1,w)+' L'+p(r0,w)+'Z'; };
 const FD={
 ze:['Zentra','#0f2a5c','#ffffff','#ff7a1a','mOrbi','A',ing(12,47,30,[50,50]),'M34 32 H66 V41 L48 60 H66 V69 H34 V60 L52 41 H34Z',1],
 hw:['Hallworth','#f4f1e8','#14513a','#c79a2b','mPlay','T','M10 8 H32 V42 H68 V8 H90 V92 H68 V58 H32 V92 H10Z','M38 8 H62 L50 32Z M38 92 H62 L50 68Z'],
 tm:['Emiliana','#b3122d','#ffffff','#ffd23f','mOswa','A',ing(10,34,13,[36,60]),ing(8,24,9,[76,28]),1],
 kd:['Kaido','#101114','#ffffff','#ff3b30','mExo','A','M8 24 L50 6 L92 24 V40 L50 22 L8 40Z M8 54 L50 36 L92 54 V70 L50 52 L8 70Z','M8 84 L50 66 L92 84 V99 L50 82 L8 99Z'],
 ol:['Nordmark','#ffcf00','#0d2340','#d9291f','mExo','A','M20 14 L80 25 V37 L20 26Z M20 37 L80 48 V60 L20 49Z M20 60 L80 71 V83 L20 72Z','M12 3 H88 V10 H12Z M12 88 H88 V95 H12Z'],
 mu:['Mühlbach','#1e2126','#f3f4f6','#4fc79a','mMont','T','M41 3 H59 V38 H41Z M24 42 H76 V84 A11 11 0 0 1 65 95 H35 A11 11 0 0 1 24 84Z','M24 54 H76 V61 H24Z M24 68 H76 V75 H24Z',2],
 sa:['Altavalle','#0a6b4f','#ffffff','#c9f25f','mComf','a','M4 72 C26 16 74 16 96 72 H82 C68 34 32 34 18 72Z M4 78 H96 V88 H4Z','M30 54 H36 V78 H30Z M47 46 H53 V78 H47Z M64 54 H70 V78 H64Z'],
 cr:['Corbridge','#4b1d3f','#ffe9d6','#f08a4b','mCinz','A','M8 92 V50 A42 42 0 0 1 92 50 V92 H72 V50 A22 22 0 0 0 28 50 V92Z','M42 60 H58 V92 H42Z M50 40 A7 7 0 1 0 50.1 40Z'],
 br:['Adda Freni','#c9141c','#ffffff','#1a1a1d','mOrbi','A',ce(46,54,42)+' '+ce(46,54,17)+Array.from({length:8},(_,i)=>' '+ce(+(46+Math.cos(i*.785)*29).toFixed(1),+(54+Math.sin(i*.785)*29).toFixed(1),3.6)).join(''),'M56 2 A48 48 0 0 1 98 44 L80 48 A32 32 0 0 0 52 20Z',1],
 ca:['Carbonor','#17191d','#e8eaee','#35c2ff','mExo','A',po(6,25,0,[28,66])+' '+po(6,25,0,[72,66]),po(6,25,0,[50,28])],
 ap:['Apex','#ff7b00','#16171a','#ffffff','mBung','A','M50 5 L97 93 H73 L50 48 L27 93 H3Z','M33 93 C38 72 62 72 67 93Z'],
 tk:['Takumi','#ffffff','#b01030','#20242b','mPaci','a','M84 24 A43 43 0 1 0 93 56 L78 54 A28 28 0 1 1 73 34Z','M45 34 H55 V45 H66 V55 H55 V66 H45 V55 H34 V45 H45Z'],
 al:['Alpental','#e9f4ff','#0b4ea2','#f0452f','mMont','T','M10 86 V56 L22 44 V86Z M28 86 V38 L40 26 V86Z M46 86 V20 L50 10 L54 20 V86Z M60 86 V26 L72 38 V86Z M78 86 V44 L90 56 V86Z','M6 90 H94 V97 H6Z'],
 mo:['Montebello','#5a1020','#f6dfa4','#5a1020','mPlai','T','M12 6 H88 V50 C88 74 70 88 50 96 C30 88 12 74 12 50Z','M26 20 H74 V29 H26Z M26 37 H74 V46 H26Z M29 54 H71 V63 H29Z',2],
 nd:['Northdale','#0a2e3f','#8be3ff','#ffffff','mComf','a',[0,1,2,3,4,5].map(i=>br(i*Math.PI/3+Math.PI/6,4.5,18,48)+' '+br(i*Math.PI/3+Math.PI/6,11,30,37)).join(' '),po(6,13)],
 sk:['Sakura Heat','#ffe3ec','#c2185b','#f29b00','mPaci','T',[0,1,2,3,4].map(i=>ce(+(50+Math.cos(-Math.PI/2+i*1.2566)*28).toFixed(1),+(50+Math.sin(-Math.PI/2+i*1.2566)*28).toFixed(1),18)).join(' '),ce(50,50,9)],
 m_fal:['Falkenberg','#16243f','#ffffff','#e2b13c','mCinz','A','M2 26 L44 46 L50 32 L56 46 L98 26 L80 60 L60 58 L50 96 L40 58 L20 60Z','M42 6 H58 L50 26Z'],
 m_aur:['Aurelia','#7d0f16','#ffd76a','#ffffff','mCinz','A','M44 92 A43 43 0 0 1 20 12 L33 21 A29 29 0 0 0 46 77Z M56 92 A43 43 0 0 0 80 12 L67 21 A29 29 0 0 1 54 77Z','M50 16 L59 40 L50 64 L41 40Z'],
 m_nor:['Northgate','#1d3b2a','#ffffff','#ffcf33','mOswa','A','M8 94 V6 H92 V94 H76 V22 H24 V94Z','M36 94 V52 L50 36 L64 52 V94Z'],
 m_hos:['Hoshino','#ffffff','#d3202f','#1b1d22','mExo','A',po(10,[48,20]),'M4 92 H96 V98 H4Z'],
 m_lum:['Lumière','#1437a8','#ffe14d','#ffffff','mPlai','T',po(24,[48,30])+' '+ce(50,50,20),ce(50,50,12),1],
 de:['Valtaro','#0c4a63','#ffffff','#ff8a3d','mOrbi','A','M3 12 H29 L50 62 L71 12 H97 L62 94 H38Z','M39 12 H61 L50 40Z'],
 or:['Tricastel','#e8e2d3','#30405e','#c8502c','mPlay','T','M6 94 V44 H12 V51 H18 V44 H24 V51 H30 V94Z M70 94 V44 H76 V51 H82 V44 H88 V51 H94 V94Z','M36 94 V12 H42 V21 H47 V12 H53 V21 H58 V12 H64 V94Z'],
 li:['Lignières','#0e1a4f','#ffffff','#38d6c4','mExo','A','M22 14 H98 L90 30 H14Z M12 62 H74 L66 78 H4Z','M8 38 H88 L80 54 H0Z'],
 mx:['Matrix Works','#23262d','#ffffff','#9be22d','mBung','A','M6 6 H30 V30 H6Z M38 6 H62 V30 H38Z M6 38 H30 V62 H6Z M70 38 H94 V62 H70Z M38 70 H62 V94 H38Z M70 70 H94 V94 H70Z','M70 6 H94 V30 H70Z M38 38 H62 V62 H38Z M6 70 H30 V94 H6Z'],
 me:['Mécatronique','#f2f4f7','#1b2f63','#e23a2e','mMont','T','M6 94 V24 H26 L50 62 L74 24 H94 V94 H76 V56 L50 94 L24 56 V94Z',ce(16,10,8)+' '+ce(50,10,8)+' '+ce(84,10,8)],
 un:['Unica','#3a3f4b','#ffffff','#ffd400','mOswa','A','M22 22 H78 V78 H22Z M30 8 H36 V18 H30Z M47 8 H53 V18 H47Z M64 8 H70 V18 H64Z M30 82 H36 V92 H30Z M47 82 H53 V92 H47Z M64 82 H70 V92 H64Z M8 30 H18 V36 H8Z M8 47 H18 V53 H8Z M8 64 H18 V70 H8Z M82 30 H92 V36 H82Z M82 47 H92 V53 H82Z M82 64 H92 V70 H82Z','M36 36 H64 V64 H36Z',2]};
 const EO={Cifrario:1,Vento:1,Orsello:1,Quarzi:1,Telfora:1,'Bruno Ricambi':1};
 const FMO={'ze': 'Ingranaggi dal 1938', 'hw': 'Cambi da corsa', 'tm': 'Trasmissioni', 'kd': 'Cambiate secche', 'ol': 'Sospensioni da gara', 'mu': 'Ammortizzatori', 'sa': 'Tutto in equilibrio', 'cr': 'Ammortizzatori inglesi', 'br': '', 'ca': 'Carbonio che frena', 'ap': 'Frizioni e freni', 'tk': 'Freni di precisione', 'al': 'Aria fredda', 'mo': '', 'nd': 'Raffreddamento', 'sk': '', 'm_fal': 'Motori da corsa', 'm_aur': 'Motori', 'm_nor': 'Power units', 'm_hos': 'Engines', 'm_lum': 'Énergie', 'de': 'Telai da corsa', 'or': 'Costruttori di prototipi', 'li': 'Telai sport', 'mx': '', 'me': 'Motori', 'un': 'Centralina del campionato'};
 for(const k in FD){ const d=FD[k]; FMAR[k]={n:d[0],bg:d[1],fg:d[2],c2:d[3],fo:d[4],st:d[5],mot:FMO[k]||'',sim:'cerchio'}; P[d[0]]=[d[6],d[7]]; if(d[8]===1) EO[d[0]]=1; }
 D.forEach((d,i)=>{ const s=SPON[i]; if(s) Object.assign(s,{n:d[0],bg:d[1],fg:d[2],c2:d[3],fo:d[4],st:d[5],mot:d[6],sede:d[7],sto:d[8]}); });
 const pa={},pt=n=>pa[n]||(pa[n]=P[n].map(d=>new Path2D(d))),testo=s=>s.st==='a'?s.n.toLowerCase():s.st==='A'||s.st==='L'?s.n.toUpperCase():s.n;
 const scala={mBung:.80,mCinz:.98,mComf:1.0,mExo:.94,mMont:.90,mOrbi:.82,mOswa:1.0,mPaci:.86,mPlay:1.0,mPlai:1.08},ls=s=>s.st==='L'?.16:s.st==='A'?.015:0;
 const F=(x,s,f)=>{ x.font=(f*scala[s.fo])+'px '+s.fo+',"Saira Semi Condensed","Arial Narrow",Arial,sans-serif'; };
 const lar=(x,s,t,f)=>{ F(x,s,f); return x.measureText(t).width+ls(s)*f*(t.length-1); };
 const scrivi=(x,s,t,X,Y,f)=>{ F(x,s,f); x.textAlign='left'; x.textBaseline='alphabetic'; const m=x.measureText('H'),h=m.actualBoundingBoxAscent||f*.7; let y=Y+h/2; if(s.st==='a') y=Y+(x.measureText('x').actualBoundingBoxAscent||f*.5)/2+h*.06; if(ls(s)) for(const c of t){ x.fillText(c,X,y); X+=x.measureText(c).width+ls(s)*f; } else x.fillText(t,X,y); };
 const segno=(x,i,cx,cy,r,k,k2,al)=>{ const s=MK(i),[a,b]=pt(s.n); x.save(); x.translate(cx-r,cy-r); x.scale(r/50,r/50); x.fillStyle=k; x.fill(a,EO[s.n]?'evenodd':'nonzero'); x.fillStyle=k2; x.globalAlpha=al; x.fill(b); x.restore(); };
 // sopra il segno pieno il secondo colore deve staccare: con un solo inchiostro lascia vedere lo sfondo
 const sopra={Frizzola:1,Pixeldoro:1,Orsello:1,Proteka:1,'Nonna Ilde':1,'Banca Solenne':1,Nimbora:1,Oleostra:1,'Acqua Serra':1,Volpea:1,Ferramonti:1,Tessaro:1,Quercia:1,'Bruno Ricambi':1,Lampo:1,Rondina:1,Mirelle:1,'Mühlbach':1,Montebello:1,Unica:1};
 // compone il marchio in un riquadro: in riga, su due righe o solo scritta, quello che riempie meglio
 function componi(x,i,X,Y,w,h,ink,fondo,motto){ const s=MK(i),t=testo(s),p=t.split(' '),k=ink||s.fg,mono=!!ink; let best=null; const prova=(ri,sim)=>{ const m=ri.length,mo=motto&&m===1&&s.mot; let f=h*(m===1?(mo?.62:.80):.50); const W=q=>Math.max(...ri.map(r=>lar(x,s,r,q)))+(sim?q*(m===1?1.12:1.95):0); const mx=w*.93,z=W(f); if(z>mx) f*=mx/z; const v=f*(m===1?1:1.62)*(sim?1.12:1); if(!best||v>best.v) best={v,f,ri,sim,l:W(f)}; }; prova([t],1); if(!motto) prova([t],0); if(p.length>1){ prova([p[0],p.slice(1).join(' ')],1); if(!motto) prova([p[0],p.slice(1).join(' ')],0); } const {f,ri,sim,l}=best,m=ri.length,mo=motto&&m===1&&s.mot,x0=X+(w-l)/2,si=sim?f*(m===1?1.12:1.95):0,cy=Y+h/2-(mo?h*.12:0); if(sim){ const r=f*(m===1?.44:.78); segno(x,i,x0+r,Y+h/2-(mo?h*.02:0),r*(mo?1.18:1),k,mono?(sopra[s.n]?(fondo||'#000'):k):s.c2,mono&&!sopra[s.n]?.62:1); } x.fillStyle=k; ri.forEach((r,n)=>scrivi(x,s,r,x0+si+(m>1&&!sim?(l-lar(x,s,r,f))/2:0),cy+(n-(m-1)/2)*f*.98,f)); if(mo){ const f2=h*.165; x.fillStyle=mono?k:s.c2; x.font='600 '+f2+'px "Saira Semi Condensed",Arial,sans-serif'; x.textAlign='left'; x.textBaseline='middle'; x.fillText(s.mot,x0+si+f*.03,Math.max(cy+f*.60+f2*.35,Y+h*.88),w-si); } }
 LOGO.disegna=(x,i,X,Y,w,h,ink)=>{ const s=MK(i); if(!ink){ x.fillStyle=s.bg; x.fillRect(X,Y,w,h); } componi(x,i,X+w*.02,Y+h*.07,w*.96,h*.86,ink,null,!ink); };
 LOGO.cella=(x,i,X,Y,w,h,ink,targa)=>{ const s=MK(i); x.save(); x.beginPath(); x.rect(X,Y,w,h); x.clip(); if(targa){ x.fillStyle=s.bg; x.fillRect(X,Y,w,h); } if(!targa&&ink){ x.shadowColor=LOGO.lum(ink)>.4?'rgba(12,14,20,.75)':'rgba(255,255,255,.7)'; x.shadowBlur=Math.max(2,h*.045); componi(x,i,X,Y,w,h,ink,LOGO.fondo||null,0); x.shadowBlur=0; } componi(x,i,X,Y,w,h,targa?null:ink,targa?s.bg:LOGO.fondo||null,0); x.restore(); };
 const pronti=(async()=>{ try{ await Promise.all(Object.entries(CARATT).map(async([n,b])=>{ const q=atob(b),u=new Uint8Array(q.length); for(let i=0;i<q.length;i++) u[i]=q.charCodeAt(i); const f=new FontFace(n,u.buffer); await f.load(); document.fonts.add(f); })); }catch(e){} LOGO.t={}; DECAL.foto={}; })();
 return {D,componi,segno,pronti}; })();
