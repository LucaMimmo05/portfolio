# Nuova homepage: prototipo

`index.html` è il prototipo in HTML, CSS e JavaScript puro. Si apre nel browser senza installare nulla. Il sito Next.js lo riproduce: i file veri sono in `app/`, `components/` e `lib/`.

Anteprima online (privata): https://claude.ai/artifact/Y6Ai1YNFxsb8V381eprtra

## Scelte attuali
- Tema scuro ovunque, blu cobalto come unico accento, niente pannelli bianchi.
- Font: Red Hat Display per i titoli, Red Hat Text per i testi.
- Stile sobrio, per aziende: niente 3D in tempo reale, testi non troppo grandi ma ben leggibili, copy naturale.
- Animazioni diverse per ogni sezione, con `prefers-reduced-motion` rispettato.
- Apertura: LM piccolo che si riempie con il caricamento reale, poi va nel menu.
- Hero: una frase grande al centro con due elementi dentro il testo (marchi dei progetti, render 3D). Dietro c'è solo colore blu scuro, liquido (canvas 2D a bassa risoluzione, senza WebGL): il mouse lo trascina, un clic manda un'onda. Scartati: vetro a canne, logo LM in grande, render 3D in grande.
- Progetti nella frase e nel menu: i marchi dei tre progetti (`img/h-*.webp`), come nella variante `mark` di `components/ProjectCover.tsx`. Fanno un solo giro dopo l'apertura, poi si aprono col mouse. Scartate: foto di Luca e schermate rimpicciolite.
- Render 3D fatto con Blender: tre livelli sovrapposti (interfaccia, API, dati), 32 fotogrammi in `img/stack/`. Segue il mouse e a riposo sta fermo. La scena è in `blender/stack.py`.
- Progetti: carosello con un progetto al centro e gli altri due dietro, ai lati. Sopra nome grande e una frase; lo sfondo sfuma nel colore del progetto. Si cambia con frecce, puntini, trascinamento, tastiera o cliccando quelli dietro; non gira da solo. La sezione è alta quanto lo schermo e la schermata usa lo spazio che resta sotto la barra. Immagini `img/f-*.webp`, su telefono le versioni mobili (`-m`, e `-b` più bassa per gli schermi corti), quasi a tutta larghezza e con i comandi su una riga: nascono dalle pagine in `mock/` (`node mock/render.mjs`), ridisegnate a 1200x750 perché i testi restino leggibili (quelle mobili a 500x750 e 500x513, uno schermo intero e non un dettaglio ingrandito). Il pulsante bianco al passaggio prende il colore del progetto. Scartati: schede con mazzo di schermate, pannelli a schermo intero, riquadri in fila o impilati.
- Barra e menu: come nel portfolio attuale (`components/Navbar.tsx`), con i colori nuovi. Barra sospesa, pillola che scorre tra le voci, menu a tutto schermo che si apre a cerchio dal pulsante (1,4 s) e ci rientra (1,1 s); col menu aperto la barra non cambia larghezza, così il pulsante resta fermo. Manca il cambio lingua, perché il prototipo è solo in italiano.
- Pulsanti: a pillola. Al passaggio un cerchio di colore si apre dal punto in cui entra il mouse. Scartati quelli con lo spessore e a vetro.
- Il pulsante o un clic sulla schermata del progetto aprono il caso studio.
- Caso studio: stessa struttura e testi del portfolio attuale (`app/[lang]/work/[slug]`), nei colori del progetto: apertura con schermata che esce dal bordo, scelte e sfide, panoramica, ruolo, schermi, screenshot ingrandibili, prossimo progetto. Testi in `casi.js`, immagini in `img/c/`. Ha un indirizzo suo (`#caso-devhub`); nel sito resta una pagina vera.
- Applicazione: tre livelli in fila (interfaccia, API, database), col blu che si spegne scendendo. Niente numeri nei testi: dicono cosa faccio e con quali strumenti. Un segnale li attraversa e torna indietro una volta, all'arrivo e quando il mouse entra. Scartati: riquadro con tre numeri in fila.
- Esperienza: nomi grandi a sinistra, pannello con ruolo, date e tecnologie a destra (mouse, clic, tastiera). ITMEDIANET è una voce sola, tirocinio compreso. Sotto i 900 px diventa una fila di schede: nome e periodo sempre visibili, il resto si apre al tocco (la prima è già aperta). Scartata: tabella con riga evidenziata.
- Competenze: griglia di loghi con filtri. Il blu della scheda dice il livello, come nella fascia dei tre livelli: acceso per l'interfaccia, scuro per i dati. La mappa con i fili è stata scartata.
- Fondo liquido: uno solo, fermo dietro tutta la pagina (`#sfondo`) e uno dietro il caso studio. Non va mai dentro i pannelli e non si taglia: le sezioni non hanno sfondo, ogni riga prende il colore della sezione che ha davanti e tra una e l'altra i colori si mescolano. Calmo per scelta di Luca: lento, colori al 42%, scia del mouse leggera, nessuna onda al clic. Con il movimento ridotto resta fermo.
- TanStack Query non va citato (scelta di Luca); in Competenze c'è Supabase, usato in Newmann.
- Esperienza: pannello pieno a tinta unita, blu notte `#101f4d` (scelta di Luca), senza liquido dentro. Footer: nero pieno, il liquido si spegne sfumando prima. Il nome grande (Red Hat Display) ha il liquido dentro le lettere: tela moltiplicata sopra testo bianco su nero (`nome()`, anche nella copia del footer dei case study), il mouse lo schiarisce, le lettere salgono una volta sola. Contatti: senza pannello, sul fondo; a sinistra titolo e recapiti (email con «Copia», LinkedIn, GitHub), a destra il modulo su fondo scuro.
- Piede: recapiti, sezioni, casi studio e CV, poi «Luca Mimmo» a tutta larghezza con le lettere che si accendono sotto il mouse. C'è anche in fondo ai casi studio. Solo dati già pubblici sul sito, niente telefono.

## Da fare
1. Provare la fluidità su un computer e un telefono veri.
2. Decidere se eliminare `design/vecchio-sito/`, le immagini in `public/work/` e le vecchie immagini `img/[ndp][1-4].webp`, non più usate.
