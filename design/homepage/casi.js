/* testi dei casi studio, dal portfolio attuale (lib/translations.ts); shots[0] descrive la schermata di apertura */
const casi={
 "newmann": {
  "quando": "feb – nov 2026",
  "url": "newmann.ai",
  "tags": [
   "Java",
   "Spring Boot",
   "Next.js",
   "API REST",
   "OAuth2",
   "Gmail API",
   "Microsoft Graph",
   "Stripe"
  ],
  "desc": "Founding Software Developer in Newmann, assistente AI per le email: API REST in Spring Boot, integrazioni Gmail e Outlook, dashboard di amministrazione in Next.js e billing.",
  "overview": "Newmann è un assistente AI per le email pensato per i team: si collega a Gmail o Outlook, capisce il contesto dei messaggi e prepara le bozze di risposta, tenendo ordinata la casella con label e regole. Ci ho lavorato come Founding Software Developer da febbraio a novembre 2026, completamente da remoto, tra un backend Spring Boot (Java 21), un frontend Next.js e una dashboard di amministrazione in Next.js.",
  "context": "Entrare in una startup dall'inizio significava non avere una divisione rigida dei ruoli: le funzionalità si costruivano, si rilasciavano e si correggevano in fretta, e il prodotto aveva bisogno di persone che lo conoscessero da cima a fondo. Il lavoro era organizzato in ticket Jira, e ogni modifica passava da un branch e una pull request dedicati.",
  "role": "Ho lavorato soprattutto sulle API REST e sul loro collegamento con il frontend. Ho costruito quasi interamente la dashboard di amministrazione e mi sono occupato delle integrazioni con Google e Microsoft, oltre ai bug emersi man mano che il prodotto cresceva.",
  "story": [
   [
    "Gmail e Outlook, un solo prodotto",
    "Newmann deve funzionare allo stesso modo su due provider email molto diversi. Lato Google ho lavorato all'accesso OAuth e alla Gmail API (label, regole e i filtri che generano), chiedendo solo i permessi davvero necessari. Lato Microsoft ho corretto le query sulle conversazioni Outlook tramite Graph API e migliorato la diagnostica dei token, e su entrambi i provider ho introdotto una cache con scadenze dedicate per ridurre le chiamate ripetute."
   ],
   [
    "Dashboard di amministrazione",
    "Le aziende devono poter gestire chi usa Newmann. Ho costruito quasi interamente la dashboard di amministrazione in Next.js, insieme alle API che la alimentano: un modello a tre ruoli (owner, admin, member), posti per azienda, inviti, approvazione dei nuovi utenti prima del primo accesso, statistiche di utilizzo e una sezione abbonamenti e fatturazione con Stripe."
   ],
   [
    "Affidabilità mentre il prodotto cresce",
    "In un prodotto in sviluppo continuo i bug emergono man mano che arrivano nuove funzionalità. Li riproducevo, trovavo la causa e li correggevo dove nascevano (frontend, API o database) e ho lavorato anche sull'infrastruttura che teneva il prodotto stabile: migrazioni del database, email transazionali con Resend e test eseguiti su un Postgres usa e getta."
   ]
  ],
  "highlights": [
   [
    "API REST",
    "API Spring Boot per utenti, workspace, ruoli, regole, label, fatturazione e statistiche, con validazione e gestione centralizzata degli errori."
   ],
   [
    "Integrazioni Gmail e Outlook",
    "Google OAuth e Gmail API (label, regole, filtri) e Microsoft Graph per Outlook, con cache dedicata per ogni provider."
   ],
   [
    "Dashboard di amministrazione",
    "App Next.js per l'amministrazione: ruoli, posti, inviti, approvazioni, statistiche di utilizzo e billing con Stripe."
   ],
   [
    "Autenticazione e sicurezza",
    "Accesso OAuth2 e JWT, sessione admin separata, regole sulle password e controllo degli accessi per gli utenti beta."
   ]
  ],
  "shots": [
   "Dashboard di Newmann: etichette, bozze automatiche e regole attive in un colpo d'occhio",
   "Pagina Etichette: bozze automatiche per ogni etichetta (sì, no o lascia scegliere all'AI) e le regole collegate",
   "L'assistente AI (beta): organizza etichette, regole e automazioni semplicemente chiedendolo",
   "Modifica di una regola: il prompt AI che decide quali email ricevono l'etichetta",
   "Le bozze scritte dall'AI, pronte da rivedere, modificare e inviare"
  ]
 },
 "devhub": {
  "quando": "Progetto personale, 2025",
  "url": "devhub-fe.vercel.app",
  "tags": [
   "React",
   "TypeScript",
   "Java",
   "Quarkus",
   "PostgreSQL",
   "GitHub API"
  ],
  "desc": "Dashboard full-stack per sviluppatori: task del giorno, progetti, note markdown, snippet CLI e un'integrazione GitHub con le review da fare. Frontend React 19 + TypeScript, API REST Quarkus, PostgreSQL.",
  "overview": "DevHub è la mia dashboard personale da sviluppatore: progetti, task, note in markdown, i comandi CLI che uso ogni giorno e la mia attività su GitHub, tutto in un unico posto. La home è costruita attorno al lavoro di oggi: cosa scade, cosa è in ritardo e quali pull request aspettano la mia review. Il frontend è in React 19 + TypeScript con Vite e Tailwind, su Vercel; il backend è un'API REST in Quarkus 3 su Java 21 con PostgreSQL, autenticazione JWT e le API REST e GraphQL di GitHub.",
  "context": "Mi è sempre piaciuto avere una dashboard personale per tenere sotto controllo i miei progetti informatici. DevHub nasce da questa esigenza ed è diventato anche il mio banco di prova per approfondire React. Questa è la seconda versione, riscritta da zero: l'ultimo giro di lavoro ha aggiunto l'integrazione con GitHub e ridisegnato la home, la pagina dei progetti e l'accesso.",
  "role": "Progetto personale: ho curato tutto, dal design delle API alla UI, fino al deploy di frontend e backend.",
  "story": [
   [
    "GitHub dentro la dashboard",
    "L'aggiunta più grande. Si può collegare un account GitHub con OAuth, oppure accedere e registrarsi direttamente con GitHub. Lo state OAuth è firmato con HMAC, così il callback completa solo il flusso che l'ha avviato, e il token GitHub è salvato cifrato con AES-256-GCM. Una sola query GraphQL costruisce la inbox: richieste di review, le mie pull request con stato della review e della CI, e le issue assegnate, che si possono importare come task. Il resto (repository, README, run di Actions, release) passa dall'API REST, con le risposte in cache per un minuto per non consumare il rate limit passando da una pagina all'altra."
   ],
   [
    "Una home costruita attorno a oggi",
    "La prima versione mostrava dei contatori. La nuova mi dice su cosa lavorare: una riga di riepilogo della giornata (in scadenza oggi, in ritardo, review in attesa), il prossimo task con Inizia e Segna come fatto, una striscia dei prossimi 7 giorni, i task raggruppati per urgenza e completabili al volo, avanzamento e scadenza di ogni progetto, le note recenti e i comandi salvati da copiare in un clic. Ogni risorsa ha la sua cache, così cambiando pagina non si riscarica ciò che ho appena visto."
   ],
   [
    "L'accesso, rifatto",
    "Registrazione e reset della password passano da un codice di 6 cifre inviato via email. Lato backend il codice è salvato con hash bcrypt su PostgreSQL, uno per email e scopo, con scadenza di 5 minuti e una pulizia pianificata. Le sessioni usano un access token JWT più un refresh token in un cookie HttpOnly che ruota a ogni rinnovo. Lato frontend: schermata divisa con un'anteprima del prodotto, validazione in linea con le stesse regole del backend, indicatore di robustezza della password, un input a sei caselle che accetta l'incolla e si invia da solo, conto alla rovescia della scadenza con attesa prima del reinvio, e indicatori di passaggio per verifica e reset."
   ],
   [
    "Cosa ho imparato",
    "Oltre a React, DevHub mi ha insegnato a pensare a un'applicazione intera: progettare le API prima della UI, gestire in modo sicuro l'autenticazione e i token di servizi esterni, lavorare dentro i limiti delle API di un altro servizio e mettere in produzione due servizi separati che comunicano tra loro."
   ]
  ],
  "highlights": [
   [
    "Home centrata su oggi",
    "Saluto con il riepilogo della giornata, azioni rapide, un task in evidenza (“Up next”), la striscia dei 7 giorni, i task raggruppati per urgenza, avanzamento e scadenze dei progetti, un widget GitHub, le note recenti e la copia in un clic dei comandi salvati."
   ],
   [
    "Integrazione con GitHub",
    "Inbox delle review, le tue pull request con stato della review, della CI e righe +/−, issue assegnate da importare come task. Grafico dei contributi con totali annuali e repository principali, feed delle attività, una tabella dei repository per collegarli ai progetti e una pagina per repository con README, run di Actions, release, contributor, attività settimanale, issue, PR e commit."
   ],
   [
    "Progetti e task",
    "Vista a schede e a lista con un riepilogo dei numeri chiave e le scadenze dei prossimi 60 giorni, un colore per progetto, uno stato di salute calcolato (In linea, A rischio, In ritardo), avanzamento e task in ritardo, ordinamento e schede Attivi / Completati / Archiviati. La pagina di un progetto si modifica in linea, con membri del team e repository collegato. I task nascono da un composer in un'unica schermata (Ctrl/Cmd+Invio, “crea un altro”) e si completano al volo."
   ],
   [
    "Note markdown e snippet CLI",
    "Editor markdown che formatta mentre scrivi, un'emoji per ogni nota e salvataggio automatico. Archivio di comandi CLI per categoria (Bash, Git, Docker, SQL, NPM) con copia in un clic."
   ],
   [
    "Command palette",
    "Command palette globale Ctrl+K per cercare progetti, task, note e comandi, o eseguire azioni come creare un task, senza toccare il mouse."
   ]
  ],
  "shots": [
   "Home di DevHub: riepilogo della giornata, prossimo task, striscia dei 7 giorni, task per urgenza, progetti e GitHub",
   "Una nota markdown nell'editor, con la sua emoji e la barra di formattazione",
   "Panoramica GitHub: grafico dei contributi, repository principali, inbox delle review e progetti collegati ai repository",
   "Pagina di un repository: README, run di GitHub Actions, attività dei commit e ultima release",
   "Progetti: numeri chiave, scadenze in arrivo e schede con stato di salute e avanzamento",
   "Pagina di un progetto con task, avanzamento, team e repository GitHub collegato",
   "Command palette Ctrl+K che cerca tra task e progetti",
   "Registrazione con GitHub o email, validazione in linea e indicatore di robustezza della password"
  ]
 },
 "pokezone": {
  "quando": "Progetto di gruppo ITS, 2025",
  "url": "pokezone-phi.vercel.app",
  "tags": [
   "Angular",
   "TypeScript",
   "PokéAPI",
   "ApexCharts"
  ],
  "desc": "Pokédex interattivo realizzato in team all'ITS: ricerca in tempo reale, filtri per tipo e abilità, dashboard di statistiche e pagine di dettaglio. Angular e PokéAPI.",
  "overview": "Pokezone è un Pokédex interattivo costruito con Angular e TypeScript sulla PokéAPI. Permette di sfogliare oltre 1.300 Pokémon, cercarli mentre si scrive, filtrarli per tipo e abilità, esplorare una dashboard di statistiche e aprire una pagina di dettaglio per ognuno.",
  "context": "Progetto di gruppo all'ITS Incom: in cinque, avevamo due settimane per realizzare il sito partendo da un design Figma già pronto e usando la PokéAPI come fonte dati. La sfida era doppia: rispettare fedelmente il design e lavorare in parallelo sullo stesso codice Angular.",
  "role": "Ho impostato il progetto e la sua struttura (componenti, pagine, routing) e sviluppato la home: il carosello animato dell'hero, la ricerca, i filtri e la lista dei Pokémon. Ho lavorato anche alla UI della pagina di dettaglio, alla pagina 404, alla versione mobile e al README.",
  "story": [
   [
    "Una home che cambia colore",
    "L'hero è un carosello automatico: a ogni slide cambiano lo sfondo, la Poké Ball e il colore di tutte le icone SVG. Per farlo ho trasformato ogni icona in un componente che riceve il colore come input, invece di avere un file diverso per ogni variante."
   ],
   [
    "Ricerca e filtri sulla PokéAPI",
    "La PokéAPI non offre una ricerca combinata, quindi il filtro per tipo e abilità insieme viene risolto lato client: si scaricano le due liste e si incrociano. La ricerca per nome aspetta che l'utente smetta di scrivere (debounce di 500 ms) prima di chiamare l'API, e la lista si carica a blocchi con il pulsante «Carica altri»."
   ],
   [
    "In cinque, in due settimane",
    "Con cinque persone sullo stesso repository e una scadenza di due settimane, la prima cosa che ho fatto è stata impostare la struttura: componenti piccoli, pagine separate e un unico servizio per tutte le chiamate all'API. Così ognuno poteva lavorare sulla propria parte e integrarla."
   ]
  ],
  "highlights": [
   [
    "Pokédex completo",
    "Oltre 1.300 Pokémon con nome, tipi e immagine, caricati a blocchi per mantenere la pagina veloce."
   ],
   [
    "Ricerca in tempo reale",
    "Ricerca per nome mentre scrivi, con debounce per non chiamare l'API a ogni tasto."
   ],
   [
    "Filtri per tipo e abilità",
    "Filtra per tipo, per abilità o per entrambi insieme. Su mobile i filtri stanno in un menu dedicato."
   ],
   [
    "Pagine di dettaglio",
    "Statistiche base, abilità, altezza, peso, debolezze ed evoluzioni di ogni Pokémon."
   ]
  ],
  "shots": [
   "Home di Pokezone con il carosello dell'hero",
   "Dashboard di statistiche: Pokémon per colore e forma (ApexCharts)",
   "Pagina di dettaglio di Charizard: tipi, debolezze e statistiche"
  ]
 }
};
