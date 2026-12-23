# Nuova homepage: prototipo

`index.html` è il prototipo in HTML, CSS e JavaScript puro. Si apre nel browser senza installare nulla. Il sito Next.js non è ancora stato modificato.

Anteprima online (privata): https://claude.ai/artifact/Y6Ai1YNFxsb8V381eprtra

## Scelte attuali
- Tema scuro ovunque, blu cobalto come unico accento, niente pannelli bianchi.
- Font: Red Hat Display per i titoli, Red Hat Text per i testi.
- Stile sobrio, per aziende: niente scene 3D, testi non troppo grandi ma ben leggibili, copy naturale.
- Animazioni diverse per ogni sezione, con `prefers-reduced-motion` rispettato.
- Apertura: LM piccolo che si riempie con il caricamento reale, poi va nel menu.
- Hero: luce dietro un vetro a canne (canvas 2D). Il logo LM in grande è stato scartato.
- Progetti: tre schede con schermate a mazzo; il clic apre il caso studio.
- Competenze: griglia di loghi con filtri. La mappa con i fili è stata scartata.

## Da fare
1. Approvazione finale del design.
2. Portarlo nel sito Next.js. Prima leggere `AGENTS.md` e le guide in `node_modules/next/dist/docs/`.
3. Collegare il modulo contatti a `app/api/contact/route.ts`: nel prototipo non invia.
4. Provare la fluidità su un computer e un telefono veri.
