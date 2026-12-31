// Dati del gioco: circuiti, squadre, piloti, tecnici, episodi. Squadre e persone sono inventate.
// Circuito: gp, luogo, giri, tempo base, pesi [aero, power unit, telaio], difficoltà di sorpasso 0-1,
// usura gomme, secondi persi ai box, probabilità pioggia, probabilità safety car, sprint, tracciato stilizzato
const CIRC = [
['Australia','Melbourne',58,79,[.4,.25,.35],.55,.9,20,.2,.5,0,'62,52 40,52 24,48 16,40 20,32 30,30 34,22 30,12 40,7 56,9 66,14 78,14 88,20 86,30 78,34 80,44 74,51'],
['Cina','Shanghai',56,95,[.4,.3,.3],.35,1.15,23,.2,.35,1,'70,50 84,48 88,40 82,36 78,42 72,38 74,28 66,24 58,30 50,26 44,16 34,12 26,18 30,26 22,32 12,30 10,40 20,46 40,50'],
['Giappone','Nagoya',53,90,[.5,.2,.3],.6,1.15,23,.25,.35,0,'86,44 92,36 86,28 78,32 72,26 64,30 58,24 50,28 42,20 36,24 40,36 48,42 40,48 28,42 16,46 8,38 14,30 26,34 40,30 56,38 70,46'],
['Bahrain','Manama',57,92,[.3,.35,.35],.25,1.25,23,.01,.35,0,'30,52 78,52 86,46 78,42 82,34 90,20 82,14 74,24 64,30 56,24 60,14 50,8 44,18 48,32 40,40 26,36 18,44 20,51'],
['Arabia Saudita','Gedda',50,89,[.4,.4,.2],.45,.75,20,.01,.7,0,'14,46 10,38 18,34 30,36 44,30 58,32 72,24 86,22 94,14 90,8 80,12 66,16 52,20 40,22 28,26 20,24 8,28 5,40 8,50'],
['Miami','Miami',57,88,[.35,.35,.3],.4,.95,20,.2,.5,1,'24,40 34,36 42,42 50,34 60,36 66,28 78,30 90,34 94,26 84,20 74,22 70,14 54,12 30,10 12,14 10,24 18,28 14,36'],
['Canada','Montréal',70,73,[.25,.45,.3],.35,.85,19,.35,.6,1,'12,30 8,24 14,20 22,26 32,24 40,30 52,28 62,34 74,32 84,38 94,36 92,44 82,46 66,42 50,40 34,38 22,36'],
['Monaco','Monte Carlo',78,73,[.4,.1,.5],.97,.6,20,.25,.55,0,'34,46 44,38 52,28 60,18 68,16 72,24 80,26 84,20 90,26 82,36 70,38 60,36 54,42 46,44 40,52 28,54 16,56 14,50 24,50'],
['Barcellona','Barcellona',66,76,[.5,.25,.25],.55,1.2,22,.1,.25,0,'20,52 74,52 82,46 78,40 86,32 80,22 70,24 64,32 52,34 46,26 54,16 44,8 32,12 26,22 34,30 28,38 16,36 10,44'],
['Austria','Stiria',71,67,[.3,.4,.3],.25,.9,20,.3,.35,0,'28,50 70,46 84,42 80,32 64,22 50,10 42,8 44,18 54,28 60,36 48,38 38,30 26,28 16,34 18,46'],
['Gran Bretagna','Northampton',52,88,[.5,.25,.25],.35,1.2,21,.35,.45,1,'58,48 68,42 64,34 72,30 78,36 86,30 78,18 64,12 52,6 42,10 44,18 34,20 24,14 14,22 20,32 34,40 30,48 42,54'],
['Belgio','Stavelot',44,106,[.35,.4,.25],.2,1.05,19,.45,.45,0,'16,16 10,10 18,8 24,16 34,14 52,8 74,6 84,10 82,18 72,20 74,30 86,34 90,44 80,50 68,44 60,34 48,36 36,42 26,38 20,28'],
['Ungheria','Budapest',70,78,[.45,.1,.45],.75,1.05,21,.2,.25,0,'26,52 72,52 82,44 74,38 66,44 58,38 66,28 80,24 76,14 64,12 58,20 48,16 40,24 32,18 22,22 26,32 40,36 34,44 20,42 16,50'],
['Olanda','Haarlem',72,72,[.5,.15,.35],.8,.95,18,.35,.5,1,'36,50 24,52 16,46 24,40 32,42 38,34 30,26 20,28 12,20 22,10 38,8 50,14 62,10 76,14 84,24 74,28 66,24 60,34 72,40 64,48 50,46'],
['Italia','Brianza',53,82,[.15,.55,.3],.25,.75,24,.12,.45,0,'92,52 26,52 12,48 7,38 9,28 14,22 15,16 22,8 30,8 38,18 50,28 55,28 60,33 84,34 95,39 96,47'],
['Spagna','Madrid',57,92,[.4,.3,.3],.5,1,21,.1,.5,0,'30,48 54,48 62,42 74,46 86,42 84,32 72,30 66,22 74,12 62,6 50,12 44,22 36,18 26,10 14,14 16,26 28,30 24,38 14,42 18,49'],
['Azerbaigian','Baku',51,103,[.2,.5,.3],.25,.7,20,.05,.6,0,'94,50 60,52 30,50 8,48 7,38 22,38 34,36 34,28 24,26 26,16 34,12 42,18 46,28 58,30 66,24 78,28 90,36 96,44'],
['Singapore','Singapore',62,95,[.4,.15,.45],.8,1,28,.3,.75,1,'88,40 92,30 84,26 80,34 70,32 68,20 56,14 38,10 22,12 14,20 22,26 34,24 40,32 30,38 34,46 46,42 54,48 64,42 76,46'],
['Stati Uniti','Austin',56,96,[.4,.3,.3],.3,1.15,21,.15,.4,0,'34,50 14,42 22,36 32,38 40,30 50,32 60,24 72,26 86,14 94,10 90,20 76,32 66,36 70,44 60,44 58,50 48,52'],
['Messico','Città del Messico',71,79,[.3,.4,.3],.45,.8,22,.15,.4,0,'88,48 34,50 14,50 10,42 18,38 12,28 18,18 28,20 38,26 48,20 58,26 68,20 78,22 84,14 92,18 88,28 94,36'],
['Brasile','San Paolo',71,72,[.35,.35,.3],.25,1,20,.4,.5,0,'60,52 40,54 24,48 30,42 24,34 12,22 18,14 30,18 44,28 56,30 54,20 42,16 40,8 54,6 64,14 66,24 78,26 88,34 84,44 74,50'],
['Las Vegas','Las Vegas',50,95,[.15,.55,.3],.2,.7,20,.02,.5,0,'20,44 14,36 22,32 34,34 40,26 32,18 38,10 48,14 62,10 78,8 90,10 88,18 84,30 82,44 74,50 66,44 56,48 40,46'],
['Qatar','Doha',57,84,[.55,.2,.25],.5,1.3,25,.01,.3,0,'28,50 72,50 84,44 82,34 72,34 66,26 76,20 72,10 58,8 48,14 52,24 44,32 32,28 34,16 22,10 12,18 14,30 24,36 16,44'],
['Abu Dhabi','Abu Dhabi',58,86,[.35,.35,.3],.4,.95,21,.01,.35,0,'52,48 66,50 76,44 72,36 62,34 50,28 34,20 18,10 10,14 20,24 34,32 28,38 38,40 40,48']
].map(a => ({gp:a[0],luogo:a[1],giri:a[2],base:a[3],w:a[4],diff:a[5],usura:a[6],box:a[7],pioggia:a[8],sc:a[9],sprint:a[10],
  pts:a[11].split(' ').map(p=>p.split(',').map(Number))}));

const AREE = ['Aerodinamica','Power unit','Telaio','Affidabilità'];
const PUNTI = [25,18,15,12,10,8,6,4,2,1], PUNTI_SP = [8,7,6,5,4,3,2,1];

// nome, nazione, colore, auto [aero, pu, telaio, affid], stratega, box, ingegnere
const RIVALI = [
['Falkenberg','GER','#7d8494',[89,91,87,90],86,88,86],
['Aurelia Corse','ITA','#c9a227',[90,86,88,85],78,84,85],
['Northgate Racing','GBR','#7a4fd0',[86,91,86,88],88,86,84],
['Vanterra','AUT','#d6336c',[85,84,88,86],85,90,82],
['Kestrel GP','GBR','#2b8a3e',[80,88,79,82],76,76,78],
['Lumière Sport','FRA','#4dabf7',[76,75,78,76],74,74,75],
['Hoshino','JPN','#d9480f',[74,80,73,80],72,78,74],
['Blackwood','USA','#8d5524',[72,79,71,74],68,70,70],
['Helvetia Rennsport','SUI','#1098ad',[67,73,69,77],72,72,70],
['Norrland','SWE','#12b886',[64,71,66,70],66,66,66]];
// l'undicesima squadra e i colori secondari delle livree
const MERID=['Scuderia Meridiana','ITA','#1c3fd6',[70,73,70,75],74,68,73];
const LIVREA={'Scuderia Meridiana':'#ffd400',Falkenberg:'#e6e9ef','Aurelia Corse':'#7a1022','Northgate Racing':'#ffb52e',Vanterra:'#1b2a63','Kestrel GP':'#f2e9c9','Lumière Sport':'#ffffff',Hoshino:'#ffffff',Blackwood:'#f0d9a8','Helvetia Rennsport':'#ffffff',Norrland:'#ffe14d'};
// cosa dice la proprietà quando ti chiama
const VOCI={'Scuderia Meridiana':'Siamo piccoli e testardi. Ci serve qualcuno che metta ordine tra gente brava.',Falkenberg:'Qui si vince o si cambia. Non le offro tempo, le offro i mezzi.','Aurelia Corse':'Un Paese intero guarda questa macchina. Se la sente?','Northgate Racing':'Abbiamo metodo e dati. Ci manca chi sappia decidere.',Vanterra:'Ci piace chi rischia. Gli altri vadano pure altrove.','Kestrel GP':'Siamo a un passo dai grandi da troppi anni.','Lumière Sport':'Abbiamo talento e poca pazienza. Lei ne ha?',Hoshino:'Il motore è nostro ed è forte. Il resto va costruito con calma.',Blackwood:'I soldi ci sono, l’esperienza no. Ce la porti lei.','Helvetia Rennsport':'Precisione, conti in ordine, un passo alla volta.',Norrland:'Partiamo da dietro. Da qui si può solo salire.'};

// nome, nazione, età, ritmo, duello, gomme, bagnato, stipendio M€/anno
const PILOTI = [
['Luca Ferrante','ITA',24,79,78,72,74,5],['Oskar Lindahl','SWE',31,77,74,84,78,6],
['Jonas Weidmann','GER',28,94,90,90,88,42],['Emil Rasch','DEN',22,88,84,80,82,12],
['Dario Montalti','ITA',26,92,93,82,85,34],['Théo Marchal','FRA',30,90,85,92,86,28],
['Callum Hartley','GBR',25,93,87,86,83,30],['Ewan Prescott','GBR',34,89,91,91,92,32],
['Ruben Koerts','NED',27,95,95,85,94,48],['Felix Aigner','AUT',21,84,79,72,76,4],
['Miles Ashdown','GBR',29,87,83,85,80,16],['Santiago Varela','ARG',23,85,88,74,81,9],
['Bastien Corvin','FRA',26,84,82,80,79,11],['Aiko Tanabe','JPN',24,82,80,78,83,6],
['Ren Sudo','JPN',27,83,86,75,77,8],['Pietro Salvemini','ITA',33,80,79,88,81,9],
['Tyler Vance','USA',25,80,82,70,70,7],['Mateus Coelho','BRA',22,81,84,71,85,3],
['Nico Zellweger','SUI',28,79,76,82,78,6],['Hugo Lacasse','CAN',30,78,80,79,84,5],
['Viktor Halonen','FIN',23,78,74,76,79,2],['Declan Moyes','IRL',26,76,78,75,82,2]];
const LIBERI = [
['Tommaso Arrighi','ITA',19,74,76,62,70,.8],['Javier Bastida','ESP',36,81,82,90,85,9],['Kaito Mizuno','JPN',20,75,70,70,68,.8],
['Lena Brückner','GER',23,78,75,79,80,2],['Rafael Quintão','BRA',29,79,85,68,83,4],['Noah Whitcombe','AUS',21,77,78,66,72,1.2],
['Milan Petrovec','SLO',27,77,72,83,74,2.5],['Sofia Lantieri','ITA',22,76,79,72,77,1.5]];

const RUOLI = {
dt:{n:'Direzione tecnica',b:'Tecnica',cosa:'Sviluppa l’auto e dice se un pezzo è pronto.',st:'Progetto'},
st:{n:'Capo stratega',b:'Strategia',cosa:'Decide soste, gomme e reazioni a pioggia e safety car.',st:'Lettura gara'},
ip:{n:'Ingegnere di pista',b:'Pista',cosa:'Cura assetto e piloti, e trasmette i tuoi ordini.',st:'Assetto'},
mec:{n:'Capo meccanici',b:'Meccanici',cosa:'Guida i pit stop e prepara l’auto.',st:'Pit stop'},
pu:{n:'Capo power unit',b:'Power unit',cosa:'Sviluppa il motore e tiene bassi i guasti.',st:'Motore'},
com:{n:'Capo commerciale',b:'Sponsor',cosa:'Porta i soldi degli sponsor.',st:'Trattativa'}};
const RK = Object.keys(RUOLI);
// caratteri: effetto spiegato al giocatore
const CAR = {
aggressivo:'Aggressivo: rischia di più, nel bene e nel male',
prudente:'Prudente: pochi errori, pochi colpi di genio',
metodico:'Metodico: si stanca meno',
geniale:'Geniale e lunatico: alza il livello, ma l’intesa cala prima',
leader:'Trascinatore: alza l’intesa di tutti a ogni gara',
testardo:'Testardo: segue meno i tuoi ordini'};
const TECNICI = [
['dt','Marta','Cerrani','f',47,75,68,2.6,'metodico'],['st','Elias','Brandt','m',44,74,55,1.6,'aggressivo'],
['ip','Noor','Vermeulen','f',36,73,58,1.4,'testardo'],['mec','Gaetano','Lisi','m',52,68,74,.9,'leader'],
['pu','Kenji','Morita','m',49,71,64,1.8,'prudente'],['com','Claire','Aubry','f',41,69,66,1.1,'metodico']];
const NOMI = {m:['Andrea','Pablo','Henrik','Marcus','Yann','Stefan','Ivo','Ravi','Tomás','Gareth','Dirk','Paolo','Akira','Anton'],f:['Ines','Greta','Paula','Yuki','Helena','Sara','Ingrid','Amara','Lucie','Teresa','Priya','Nadia']};
const COGN = ['Rovati','Steiner','Olsson','Delacroix','Ibarra','Nakano','Whitlock','Bergmann','Fontanesi','Kaur','Moreau','Lindqvist','Sartori','Okafor','Haas','Pellegri','Van Dijck','Mahler','Quinn','Costa','Reyes','Tanaka','Varga','Novak','Ferraris','Holm'];

// Episodi tra una gara e l'altra. a e b sono i tecnici coinvolti (ruoli); gli effetti sono in fx.
// fx: {i:{ruolo:delta intesa}, tutti, stanchi, soldi, fid (proprietà), giorni, mor (piloti), box, sim, abil:{ruolo:delta}}
const EPIS = [
{id:'lite',a:'st',b:'ip',t:'{A} e {B} litigano',x:'“{B} ha tenuto fuori il pilota contro il mio parere. Due posizioni buttate.”',o:[
 ['Dai ragione a {A}',{i:{st:9,ip:-9}}],['Dai ragione a {B}',{i:{st:-9,ip:9}}],['Falli parlare',{giorni:1,i:{st:6,ip:6}}]]},
{id:'offerta',a:'dt',t:'Una rivale tenta {A}',x:'“Mi offrono il doppio. Io resterei, ma vorrei un segnale.”',o:[
 ['Bonus da 1,5 M€',{soldi:-1.5,i:{dt:14}}],['Parole, niente soldi',{i:{dt:-6}}],['Più libertà sul progetto',{i:{dt:9,pu:-6}}]]},
{id:'notte',a:'mec',t:'I meccanici sono sfiniti',x:'“Tre notti in bianco. Così sbagliamo una sosta, è matematico.”',o:[
 ['Dai un giorno libero',{giorni:1,stanchi:-14,i:{mec:6}}],['Assumi due rinforzi, 0,8 M€',{soldi:-.8,i:{mec:5},stanchiR:{mec:-18}}],['Stringete i denti',{i:{mec:-9},stanchiR:{mec:6}}]]},
{id:'sponsor',a:'com',t:'Uno sponsor vuole i piloti',x:'“Pagano bene una giornata di eventi, ma i piloti saltano il simulatore.”',o:[
 ['Accetta, 3 M€',{soldi:3,sim:-6,mor:-3}],['Rifiuta',{i:{com:-6,ip:6}}],['Vai tu al loro posto',{giorni:1,soldi:1.8,i:{com:5}}]]},
{id:'stampa',a:'ip',t:'Una frase finisce sui giornali',x:'{A} ha detto a un giornalista che l’auto “è nata storta”. {B} è fuori di sé.',b:'dt',o:[
 ['Difendi {A}',{i:{ip:7,dt:-10}}],['Chiedi scuse pubbliche',{i:{ip:-9,dt:7}}],['Parla tu alla stampa',{giorni:1,i:{ip:4,dt:4},fid:2}]]},
{id:'motore',a:'pu',t:'{A} vuole più potenza',x:'“Posso alzare la mappa. Più cavalli, ma il motore soffre.”',o:[
 ['Alza la mappa',{auto:[0,1.5,0,-3],i:{pu:6}}],['Resta così',{i:{pu:-4}}],['Prima fai le prove al banco',{giorni:1,auto:[0,1,0,-.5],i:{pu:4}}]]},
{id:'giovane',a:'ip',t:'Un talento in fabbrica',x:'“C’è una giovane ingegnera bravissima. Se la faccio crescere io, rende tutto il reparto.”',o:[
 ['Investi 1 M€',{soldi:-1,abil:{ip:2.5}}],['Affidala alla strategia, 1 M€',{soldi:-1,abil:{st:2.5},i:{ip:-5}}],['Non ora',{i:{ip:-3}}]]},
{id:'spia',a:'dt',t:'Foto dell’auto rivale',x:'“Hanno un’idea nuova sul fondo. Copiarla ci costa tempo, ma so come fare.”',o:[
 ['Copiatela, 2 M€',{soldi:-2,auto:[1.4,0,0,0]}],['Seguiamo la nostra strada',{i:{dt:5}}],['Segnala alla Federazione',{fid:2,i:{dt:-3}}]]},
{id:'radio',a:'ip',t:'Un pilota contesta gli ordini',x:'“In radio mi ha detto di tacere. Davanti a tutto il mondo.”',o:[
 ['Richiama il pilota',{mor:-6,i:{ip:8}}],['Sta dalla parte del pilota',{mor:6,i:{ip:-9}}],['Cena di squadra',{giorni:1,mor:4,tutti:3}]]},
{id:'pistola',a:'mec',t:'Pistole nuove per i box',x:'“Costano, ma ci tolgono due decimi a sosta e qualche dado bloccato.”',o:[
 ['Comprale, 1,8 M€',{soldi:-1.8,box:9}],['Bastano le vecchie',{i:{mec:-5}}],['Allenatevi di più',{giorni:1,box:6,stanchiR:{mec:6}}]]},
{id:'proprieta',a:'com',t:'La proprietà chiede conto',x:'“Vogliono sapere perché dovrebbero credere in noi anche l’anno prossimo.”',o:[
 ['Presenta un piano serio',{giorni:1,fid:8}],['Prometti risultati subito',{fid:5,tutti:-3}],['Lascia parlare la pista',{fid:-3,tutti:2}]]},
{id:'software',a:'st',t:'{A} vuole un nuovo software',x:'“Il nostro simulatore di gara è vecchio. Gli altri vedono la pioggia prima di noi.”',o:[
 ['Compralo, 2 M€',{soldi:-2,abil:{st:3},i:{st:5}}],['Sviluppatelo in casa',{abil:{st:1.5},stanchiR:{st:16}}],['No',{i:{st:-7}}]]},
{id:'compleanno',a:'mec',t:'Vent’anni in officina per {A}',x:'Il reparto prepara una sorpresa. Ti chiedono se ci sarai.',o:[
 ['Vacci e fermati a cena',{giorni:1,tutti:4,stanchi:-5}],['Manda un regalo, 0,1 M€',{soldi:-.1,i:{mec:5}}],['Hai troppo da fare',{i:{mec:-6}}]]},
{id:'priorita',a:'dt',b:'pu',t:'Chi viene prima, aria o motore?',x:'{A} e {B} vogliono lo stesso turno al banco prova.',o:[
 ['Prima l’aerodinamica',{auto:[1,0,0,0],i:{dt:5,pu:-7}}],['Prima il motore',{auto:[0,1,0,0],i:{dt:-7,pu:5}}],['Dividete il turno',{auto:[.4,.4,0,0],stanchiR:{dt:6,pu:6}}]]}];
const PROG = [{n:'Piccolo',c:4,g:2,v:1.7},{n:'Medio',c:9,g:4,v:4},{n:'Grande',c:16,g:6,v:7.4}];
// Edifici della sede: costo per livello (M€), gare di cantiere, effetto spiegato. Stanno fuori dal tetto di spesa.
const SEDE = [
{k:'gal',n:'Galleria del vento',c:7,g:3,d:'I progetti rendono il 7% in più per livello'},
{k:'off',n:'Officina',c:5,g:2,d:'Soste più rapide. Dal livello 3 un progetto in più'},
{k:'ban',n:'Banco motori',c:6,g:3,d:'Meno guasti e power unit migliore'},
{k:'sim',n:'Simulatore',c:5,g:2,d:'Assetto migliore in ogni weekend'},
{k:'str',n:'Centro strategia',c:4,g:2,d:'Lo stratega legge meglio gara e meteo'},
{k:'ben',n:'Centro benessere',c:3,g:2,d:'I tecnici recuperano più in fretta'},
{k:'aca',n:'Academy',c:4,g:3,d:'I tuoi piloti crescono e arrivano talenti migliori'},
{k:'vis',n:'Museo e visitatori',c:4,g:2,d:'0,35 M€ in più a gara per livello'}];
if (typeof module!=='undefined') Object.assign(globalThis,{CIRC,AREE,PUNTI,PUNTI_SP,RIVALI,PILOTI,LIBERI,RUOLI,RK,CAR,TECNICI,NOMI,COGN,EPIS,PROG,SEDE,MERID,LIVREA,VOCI});
