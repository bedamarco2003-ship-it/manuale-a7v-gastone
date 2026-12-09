/* SCHEDE DEL MANUALE A7V PER GASTONE
 * Qui sta TUTTO il sapere dell'app. Come aggiungerne una: docs/COME-AGGIUNGERE-SCHEDE.md
 * "pagine" = pagine del PDF in fonti/ (Guida Sony ILCE-7M5 in italiano).
 * "consiglio: true" = esperienza fotografica, non frase del manuale.
 */
(function (root) {
  "use strict";

  const SCHEDE = [
    /* ───────────── PRIMI PASSI ───────────── */
    {
      id: "inizio",
      cat: "Primi passi",
      titolo: "Appena presa in mano: da dove comincio?",
      chiavi: ["da dove comincio", "come inizio", "prima volta", "non ho mai usato sony", "appena comprata", "impostazioni base", "impostazioni iniziali", "principiante", "come si usa"],
      breve: "Parti semplice: manopola su A, ISO AUTO, fuoco continuo. Bastano per il 90% delle foto.",
      immagini: [
        { src: "img/guida/leva-foto-filmato.png", didascalia: "Leva Foto / Filmato / S&Q sotto la manopola del modo (Guida Sony, pag. 67)." },
        { src: "img/guida/manopola-modi.png", didascalia: "Manopola del modo: scegli A per iniziare (Guida Sony, pag. 67)." }
      ],
      passi: [
        "Carica la batteria, inserisci la scheda nello slot 1 e formattala nella fotocamera.",
        "Sopra: leva su foto (non filmato) e manopola del modo su A.",
        "Premi ISO (lato destro della rotellina dietro) e scegli ISO AUTO.",
        "Imposta il fuoco su AF continuo, area Ampia, riconoscimento soggetto attivo.",
        "Premi a metà il pulsante per mettere a fuoco, poi fino in fondo per scattare."
      ],
      trucco: "Se ti perdi del tutto, metti la manopola su AUTO (verde): fa tutto lei.",
      consiglio: true,
      pagine: [109, 112],
      vedi: ["modo-a", "iso-auto", "fuoco-modo", "formattare"]
    },
    {
      id: "tasti",
      cat: "Primi passi",
      titolo: "A cosa servono tasti e manopole?",
      chiavi: ["tasti", "pulsanti", "manopole", "rotellina", "ghiere", "a cosa serve il tasto", "dove sono i comandi", "joystick"],
      breve: "Con le manopole cambi i valori, con i tasti richiami le funzioni.",
      immagini: [
        { src: "img/guida/a7v-anteriore.png", didascalia: "Davanti: 1 Pulsante di scatto, 2 ON/OFF, 3 Manopola anteriore, 4 Sblocco obiettivo, 6 Illuminatore AF (Guida Sony, pag. 42)." },
        { src: "img/guida/a7v-posteriore.png", didascalia: "Dietro: 1 Mirino, 3 C3, 4 MENU, 5 Monitor, 7 Diottria, 8 AF-ON, 9 Joystick, 11 Fn, 13 Rotellina di controllo (Guida Sony, pag. 44)." },
        { src: "img/guida/a7v-superiore.png", didascalia: "Sopra: 1 Leva Foto/Filmato/S&Q, 2 Manopola del modo, 3-4 Manopole posteriori L e R, 5 MOVIE, 6 C2, 7 Slitta flash (Guida Sony, pag. 47)." }
      ],
      impostazioni: [
        ["Manopola anteriore e posteriore L", "diaframma e tempo"],
        ["Manopola posteriore R", "foto più chiara o più scura (va sbloccata col tasto al centro)"],
        ["Rotellina dietro: destra", "ISO"],
        ["Rotellina dietro: sinistra", "singolo, raffica, autoscatto"],
        ["Rotellina dietro: sopra (DISP)", "cambia le informazioni a schermo"],
        ["Fn", "menu rapido con le funzioni più usate"],
        ["AF-ON", "mette a fuoco senza premere il pulsante di scatto"],
        ["AEL", "blocca l'esposizione"],
        ["C2 (sopra)", "area di messa a fuoco"],
        ["Joystick", "sposta il punto di fuoco"]
      ],
      trucco: "I tasti C1, C2, C3 e C4 si possono cambiare: vedi la scheda sui tasti personalizzati.",
      pagine: [44, 47, 76, 79, 86],
      vedi: ["tasti-personalizzati", "menu-fn"]
    },
    {
      id: "menu-fn",
      cat: "Primi passi",
      titolo: "Come cambio le cose in fretta, senza cercare nei menu?",
      chiavi: ["menu rapido", "tasto fn", "troppi menu", "menu complicato", "mi perdo nel menu", "veloce"],
      breve: "Premi Fn: compare un menu con le 12 funzioni che usi di più.",
      immagini: [
        { src: "img/guida/menu-fn.png", didascalia: "Menu rapido Fn: scegli la funzione e cambia valore con la manopola (Guida Sony, pag. 76)." }
      ],
      passi: [
        "Premi il tasto Fn (dietro).",
        "Scegli la funzione con la rotellina o toccando lo schermo.",
        "Gira la manopola anteriore per cambiare il valore."
      ],
      dove: "Il menu completo si apre con il tasto MENU.",
      trucco: "Nel menu, premendo il tasto cestino puoi aggiungere una voce a Il Mio Menu.",
      pagine: [70, 76, 83],
      vedi: ["tasti-personalizzati"]
    },
    {
      id: "tasti-personalizzati",
      cat: "Primi passi",
      titolo: "Come personalizzo i tasti?",
      chiavi: ["personalizzare tasti", "tasto c1", "tasto c2", "tasti c", "assegnare funzione a un tasto", "imp t pers man"],
      breve: "Puoi dare a quasi ogni tasto la funzione che vuoi.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli il tasto e premi al centro della rotellina.",
        "Scegli la nuova funzione."
      ],
      dove: "MENU → Impostazione → Funz. personaliz. → Imp. T. pers./Man.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 3 (Funz. personaliz.) → Voce 2 (Imp. T. pers./Man.)",
      trucco: "Utile: assegnare 'AF ricon. soggetto' al tasto AEL, per agganciare l'occhio quando lo tieni premuto.",
      pagine: [79, 433],
      vedi: ["occhio"]
    },
    {
      id: "memorie",
      cat: "Primi passi",
      titolo: "Posso salvare le mie impostazioni preferite? (posizioni 1, 2, 3)",
      chiavi: ["salvare impostazioni", "memorizzare impostazioni", "posizione 1 2 3", "manopola 1 2 3", "memoria impostazioni", "preset"],
      breve: "Sì: prepari la fotocamera come ti piace e la salvi sulla manopola in 1, 2 o 3.",
      immagini: [
        { src: "img/guida/manopola-modi.png", didascalia: "Posizioni 1, 2 e 3 sulla manopola del modo per richiamare le tue memorie (Guida Sony, pag. 67)." }
      ],
      passi: [
        "Imposta tutto come lo vuoi (modo, ISO, fuoco, scatto).",
        "Apri il percorso qui sotto e scegli il numero 1, 2 o 3.",
        "Quando serve, gira la manopola del modo su quel numero."
      ],
      dove: "MENU → Ripresa → Modo ripresa → Mem. imp. ripr.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 4 (Modo ripresa) → Voce 2 (Mem. imp. ripr.)",
      trucco: "Idea: 1 = ritratti, 2 = bambini e sport, 3 = paesaggi.",
      pagine: [437, 438],
      vedi: ["ritratto", "sport", "paesaggio"]
    },
    {
      id: "batteria",
      cat: "Primi passi",
      titolo: "Batteria: come si carica e quanto dura?",
      chiavi: ["batteria", "caricare", "ricarica", "quanto dura la batteria", "usb", "power bank", "si scarica"],
      breve: "Si carica dentro la fotocamera con un cavo USB-C. Dura circa 750 foto usando lo schermo, 630 col mirino.",
      immagini: [
        { src: "img/guida/batteria-usb.png", didascalia: "Collega il cavo USB-C al lato della fotocamera per caricare la batteria (Guida Sony, pag. 94)." }
      ],
      passi: [
        "Spegni la fotocamera.",
        "Collega un cavo USB-C a un caricatore USB-PD (18 W o più).",
        "Spia arancione accesa = in carica; spenta = carica finita (circa 3 ore con 27 W)."
      ],
      trucco: "Se la accendi mentre è collegata, la alimenti ma la batteria non si carica. Tieni una seconda batteria, specie col freddo.",
      pagine: [34, 94, 638],
      vedi: []
    },
    {
      id: "schede",
      cat: "Primi passi",
      titolo: "Che scheda di memoria devo usare?",
      chiavi: ["scheda di memoria", "scheda sd", "cfexpress", "quale scheda", "slot", "due schede", "memory card"],
      breve: "Slot 1: CFexpress Type A oppure SD. Slot 2: solo SD.",
      immagini: [
        { src: "img/guida/schede-slot.png", didascalia: "Sportello laterale: Slot 1 (CFexpress Type A o SD) e Slot 2 (solo SD) (Guida Sony, pag. 104)." }
      ],
      passi: [
        "Per le foto va benissimo una buona SD UHS-II.",
        "Per i video 4K serve almeno una SDXC V60 (per i formati più pesanti V90 o CFexpress).",
        "Con due schede puoi registrare la stessa foto su entrambe, come copia di sicurezza."
      ],
      dove: "MENU → Ripresa → Supporti → Imp. supp. registr.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 2 (Supporti) → Voce 4 (Imp. supp. registr.: Comm. aut. sc. mult.)",
      pagine: [99, 104, 105],
      vedi: ["formattare"]
    },
    {
      id: "formattare",
      cat: "Primi passi",
      titolo: "Come formatto la scheda?",
      chiavi: ["formattare", "formattazione", "cancellare tutta la scheda", "svuotare la scheda", "formattare scheda", "inizializzare scheda", "pulire scheda sd"],
      breve: "Formattare cancella TUTTO per sempre: prima salva le foto sul computer.",
      passi: ["Salva le foto altrove.", "Apri il percorso qui sotto.", "Scegli lo slot e conferma."],
      dove: "MENU → Ripresa → Supporti → Formatta",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 2 (Supporti) → Voce 1 (Formatta)",
      trucco: "Formatta sempre nella fotocamera, non nel computer.",
      pagine: [516],
      vedi: ["schede"]
    },
    {
      id: "obiettivo",
      cat: "Primi passi",
      titolo: "Come monto e smonto l'obiettivo?",
      chiavi: ["montare obiettivo", "smontare obiettivo", "cambiare lente", "cambiare obiettivo", "polvere sensore"],
      breve: "A fotocamera spenta, allinea i due segni bianchi e ruota fino al clic.",
      immagini: [
        { src: "img/guida/obiettivo-montaggio.png", didascalia: "Allinea i due segni bianchi su corpo e obiettivo e ruota fino al clic (Guida Sony, pag. 107)." }
      ],
      passi: [
        "Spegni la fotocamera.",
        "Tienila con l'attacco rivolto verso il basso, così entra meno polvere.",
        "Per montare: segni bianchi allineati, ruota fino al clic.",
        "Per smontare: tieni premuto il tasto di rilascio e ruota."
      ],
      trucco: "Cambia obiettivo in fretta e lontano dalla polvere.",
      pagine: [106, 107],
      vedi: ["apsc"]
    },

    /* ───────────── MODI DELLA MANOPOLA ───────────── */
    {
      id: "modi",
      cat: "Modi della manopola",
      titolo: "AUTO, P, A, S, M: quale modo uso e quando?",
      chiavi: ["modi di scatto", "modo di scatto", "quale modo", "auto quale modo uso", "p a s m", "manopola del modo", "differenza tra a s m", "modalita"],
      breve: "Scegli in base a cosa ti interessa controllare.",
      immagini: [
        { src: "img/guida/manopola-modi.png", didascalia: "Manopola del modo: AUTO, P, A, S, M e memorie 1, 2, 3 (Guida Sony, pag. 67)." }
      ],
      impostazioni: [
        ["AUTO", "non vuoi pensare a niente"],
        ["P", "decide lei tempo e diaframma, tu puoi cambiare ISO e colori"],
        ["A", "vuoi decidere lo sfondo sfocato o nitido (il più usato)"],
        ["S", "vuoi decidere il movimento: bloccato o mosso"],
        ["M", "decidi tutto tu: luce difficile o che non cambia"],
        ["1 / 2 / 3", "le tue impostazioni salvate"]
      ],
      trucco: "Nel dubbio: A. Se il soggetto corre: S.",
      consiglio: true,
      pagine: [67, 140, 141, 142, 143],
      vedi: ["modo-a", "modo-s", "modo-m", "modo-auto", "memorie"]
    },
    {
      id: "modo-auto",
      cat: "Modi della manopola",
      titolo: "Modo AUTO: quando va bene?",
      chiavi: ["modo auto", "automatico", "auto verde", "intelligent auto", "fa tutto lei"],
      breve: "La fotocamera riconosce la scena e fa tutto da sola. Ottimo per iniziare o se la passi a qualcuno.",
      passi: ["Manopola su AUTO.", "Inquadra, premi a metà, scatta."],
      trucco: "In AUTO non puoi schiarire o scurire la foto, e non scegli ISO né colori. Se ti serve, passa ad A o P.",
      pagine: [138, 230, 244],
      vedi: ["modi", "modo-a"]
    },
    {
      id: "modo-p",
      cat: "Modi della manopola",
      titolo: "Modo P: cos'è?",
      chiavi: ["modo p", "programma", "program auto", "quando uso modo p", "differenza tra auto e p", "modalita programma"],
      breve: "Un automatico che ti lascia decidere ISO, colori e luminosità.",
      passi: ["Manopola su P.", "Scatta normalmente.", "Gira la manopola anteriore per provare altre coppie tempo/diaframma."],
      pagine: [140],
      vedi: ["modi"]
    },
    {
      id: "modo-a",
      cat: "Modi della manopola",
      titolo: "Modo A (priorità diaframma): sfondo sfocato o tutto nitido",
      chiavi: ["modo a", "priorita diaframma", "diaframma", "apertura", "valore f", "numero f", "profondita di campo"],
      breve: "Tu scegli il numero F, la fotocamera sceglie il tempo.",
      passi: [
        "Manopola su A.",
        "Gira la manopola anteriore.",
        "F piccolo (F2, F2.8) = sfondo sfocato e più luce.",
        "F grande (F8, F11) = più cose nitide e meno luce."
      ],
      trucco: "Il numero F più piccolo disponibile dipende dall'obiettivo.",
      pagine: [141],
      vedi: ["sfondo-sfocato", "paesaggio", "modo-s"]
    },
    {
      id: "modo-s",
      cat: "Modi della manopola",
      titolo: "Modo S (priorità tempi): bloccare o mostrare il movimento",
      chiavi: ["modo s", "priorita tempi", "tempo di scatto", "tempi di scatto", "velocita otturatore", "tempo di otturazione"],
      breve: "Tu scegli il tempo, la fotocamera sceglie il diaframma.",
      passi: ["Manopola su S.", "Gira la manopola per scegliere il tempo.", "Con ISO AUTO la luce resta sotto controllo."],
      impostazioni: [
        ["Persone ferme", "1/125"],
        ["Persone che camminano", "1/250"],
        ["Bambini, cani, sport", "1/1000 o più veloce"],
        ["Uccelli in volo", "1/2000 o più veloce"],
        ["Acqua effetto seta", "1/2 secondo o più lento, con treppiede"]
      ],
      consiglio: true,
      pagine: [142],
      vedi: ["sport", "acqua-seta", "mosso"]
    },
    {
      id: "modo-m",
      cat: "Modi della manopola",
      titolo: "Modo M (manuale): decidi tutto tu",
      chiavi: ["modo m", "manuale", "esposizione manuale", "quando uso modo m", "come si usa il manuale", "regolare tutto a mano"],
      breve: "Scegli tu diaframma e tempo; l'ISO puoi lasciarlo in AUTO.",
      passi: [
        "Manopola su M.",
        "Manopola anteriore: diaframma.",
        "Manopola posteriore L: tempo.",
        "Scegli l'ISO, oppure ISO AUTO.",
        "Con ISO fisso guarda l'indicatore M.M.: verso + è più chiara, verso − più scura, 0 è la misura della fotocamera."
      ],
      trucco: "M con ISO AUTO è comodissimo: blocchi sfocato e movimento, la luce la sistema lei.",
      pagine: [143],
      vedi: ["iso-auto", "modi"]
    },

    /* ───────────── LUCE ED ESPOSIZIONE ───────────── */
    {
      id: "iso",
      cat: "Luce ed esposizione",
      titolo: "Cosa sono gli ISO?",
      chiavi: ["cosa sono gli iso", "iso", "sensibilita", "che iso uso", "valore iso", "iso alti"],
      breve: "Gli ISO sono quanto la fotocamera amplifica la luce: più alti = vedi al buio, ma con più grana (disturbo).",
      impostazioni: [
        ["Sole", "ISO 100"],
        ["Cielo coperto o ombra", "ISO 200–800"],
        ["In casa", "ISO 800–6400"],
        ["Sera, concerti", "ISO 3200–12800"]
      ],
      dove: "Tasto ISO (lato destro della rotellina), oppure MENU → Esposizione/Colore → Esposizione → ISO",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 3 (Esposizione) → Voce 2 (ISO)",
      trucco: "Meglio una foto con un po' di grana che una foto mossa.",
      consiglio: true,
      pagine: [244],
      vedi: ["iso-auto", "grana", "buio-interni"]
    },
    {
      id: "iso-auto",
      cat: "Luce ed esposizione",
      titolo: "ISO AUTO: quando usarlo e quando no?",
      chiavi: ["iso auto", "iso automatico", "quando uso iso auto", "iso in automatico", "limite iso"],
      breve: "Usalo quasi sempre. Mettilo fisso solo quando la luce non cambia e vuoi la massima pulizia.",
      impostazioni: [
        ["SÌ: a mano libera, luce che cambia, bambini, feste, viaggi", "ISO AUTO"],
        ["NO: treppiede, paesaggi, notte con esposizioni lunghe", "ISO 100"],
        ["NO: studio o flash con luce sempre uguale", "ISO fisso"]
      ],
      passi: [
        "Premi il tasto ISO e scegli ISO AUTO.",
        "Premi ancora a destra per impostare minimo e massimo.",
        "Di fabbrica va da 100 a 12800: per iniziare va bene così."
      ],
      dove: "MENU → Esposizione/Colore → Esposizione → ISO → ISO AUTO",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 3 (Esposizione) → Voce 2 (ISO)",
      trucco: "Se le foto in A vengono mosse, alza la velocità con 'ISO AUTO Min. VO'.",
      consiglio: true,
      pagine: [244, 246, 247, 687],
      vedi: ["iso-minimo-tempo", "iso", "grana"]
    },
    {
      id: "iso-minimo-tempo",
      cat: "Luce ed esposizione",
      titolo: "ISO AUTO Min. VO: evitare foto mosse in A e P",
      chiavi: ["iso auto min vo", "tempo minimo", "tempo troppo lento in a", "iso auto tempo minimo", "evitare foto mosse in automatico", "limite tempo di scatto"],
      breve: "Dice alla fotocamera sotto quale tempo deve alzare gli ISO invece di rallentare.",
      passi: [
        "Vale solo in P e A con ISO AUTO.",
        "Persone ferme: scegli Veloce. Bambini: scegli un tempo fisso, per esempio 1/500."
      ],
      dove: "MENU → Esposizione/Colore → Esposizione → ISO AUTO Min. VO",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 3 (Esposizione) → Voce 4 (ISO AUTO Min. VO)",
      trucco: "Se la luce è pochissima e gli ISO arrivano al massimo, il tempo rallenta comunque.",
      pagine: [247],
      vedi: ["iso-auto", "mosso"]
    },
    {
      id: "alte-luci",
      cat: "Luce ed esposizione",
      titolo: "Come faccio a non bruciare le alte luci?",
      chiavi: ["bruciare le alte luci", "alte luci", "foto bruciata", "sovraesposta", "cielo bianco", "bianco senza dettagli", "highlight"],
      breve: "Una zona bruciata non si recupera: meglio scattare un po' più scuro e schiarire dopo.",
      passi: [
        "Sblocca la manopola posteriore R e vai a −0,7 o −1 quando c'è tanto cielo, neve o un vestito bianco.",
        "Attiva le zebre: le righe sullo schermo mostrano dove stai bruciando.",
        "Se le vedi su una parte importante, scurisci finché spariscono.",
        "Scatta in RAW: hai più margine per recuperare."
      ],
      impostazioni: [
        ["Misurazione", "Highlight (protegge le parti chiare)"],
        ["Zebre", "Attiv., livello 100+ per iniziare"],
        ["Formato", "RAW o RAW & JPEG"]
      ],
      dove: "Zebre: MENU → Esposizione/Colore → Vis. mot. zebrato. Misurazione: MENU → Esposizione/Colore → Misurazione esp. → Modo mis.esp.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 9 (Vis. mot. zebrato) → Voce 1 (Vis. mot. zebrato)",
      trucco: "Con la misurazione Highlight il soggetto può venire scuro: è normale, lo schiarisci dopo. Il sole o un lampione possono restare bianchi.",
      consiglio: true,
      pagine: [229, 231, 236, 243],
      vedi: ["zebre", "istogramma", "raw-jpeg", "compensazione"]
    },
    {
      id: "zebre",
      cat: "Luce ed esposizione",
      titolo: "Cosa sono le zebre?",
      chiavi: ["zebre", "zebra", "zebrato", "righe sullo schermo", "strisce sullo schermo"],
      breve: "Righe a strisce che compaiono dove l'immagine è molto chiara. Nella foto non restano.",
      passi: ["Apri il percorso qui sotto.", "Metti Vis. mot. zebrato su Attiv.", "Scegli il livello: 100+ avvisa quando stai per bruciare."],
      dove: "MENU → Esposizione/Colore → Vis. mot. zebrato",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 9 (Vis. mot. zebrato) → Voce 1 (Vis. mot. zebrato)",
      pagine: [243],
      vedi: ["alte-luci", "istogramma"]
    },
    {
      id: "istogramma",
      cat: "Luce ed esposizione",
      titolo: "Come leggo l'istogramma?",
      chiavi: ["istogramma", "grafico", "leggere esposizione", "grafico sullo schermo", "controllare esposizione col grafico", "esposizione giusta istogramma"],
      breve: "È un grafico della luce: a sinistra gli scuri, a destra i chiari.",
      immagini: [
        { src: "img/guida/schermo-disp.png", didascalia: "Premi DISP in alto sulla rotellina per far comparire istogramma e livella (Guida Sony, pag. 80)." },
        { src: "img/guida/schermo-icone.png", didascalia: "Le informazioni e le icone visibili sullo schermo durante lo scatto (Guida Sony, pag. 53)." }
      ],
      passi: [
        "Picco schiacciato a destra = stai bruciando: scurisci.",
        "Picco schiacciato a sinistra = ombre nere: schiarisci.",
        "Per vederlo premi DISP finché compare."
      ],
      dove: "Se non compare: MENU → Impostazione → Funz. personaliz. → DISP (Vis. sch.) e metti la spunta su Istogramma.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 3 (Funz. personaliz.) → Voce 7 (DISP (Vis. sch.))",
      pagine: [80, 231],
      vedi: ["alte-luci"]
    },
    {
      id: "compensazione",
      cat: "Luce ed esposizione",
      titolo: "Esposizione: foto troppo chiara o troppo scura, come correggo?",
      chiavi: ["foto chiara", "troppo scura", "troppo chiara", "immagine troppo chiara", "schiarire", "scurire", "compensazione esposizione", "esposizione", "sottoesposta", "piu luminosa"],
      breve: "Usa la compensazione dell'esposizione: + schiarisce, − scurisce.",
      immagini: [
        { src: "img/guida/schema-esposizione.svg", didascalia: "Scala dell'esposizione: 0 è il centro, − scurisce e + schiarisce." }
      ],
      passi: [
        "Premi il tasto al centro della manopola posteriore R per sbloccarla.",
        "Girala verso + o − e guarda lo schermo.",
        "Alla fine riportala a 0."
      ],
      dove: "MENU → Esposizione/Colore → Comp. esposiz.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 4 (Comp. esposiz.) → Voce 1 (Comp.esposiz.)",
      trucco: "Non funziona in AUTO. In M funziona solo con ISO AUTO.",
      pagine: [229, 230],
      vedi: ["alte-luci", "controluce"]
    },
    {
      id: "misurazione",
      cat: "Luce ed esposizione",
      titolo: "Modo di misurazione: Multipla, Centro, Spot, Highlight?",
      chiavi: ["misurazione", "esposimetro", "spot", "multipla", "media a prevalenza centrale", "come misura la luce"],
      breve: "Decide quale parte dell'inquadratura la fotocamera usa per capire la luce.",
      impostazioni: [
        ["Multipla", "quasi sempre (è quella di fabbrica)"],
        ["Centro", "dà più peso al centro"],
        ["Spot", "misura solo un puntino: palco, luna, volto illuminato"],
        ["Media sche. int.", "esposizione stabile anche se ricomponi"],
        ["Highlight", "protegge le parti chiare"]
      ],
      dove: "MENU → Esposizione/Colore → Misurazione esp. → Modo mis.esp.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 5 (Misurazione esp.) → Voce 1 (Modo mis.esp.)",
      pagine: [236],
      vedi: ["alte-luci", "concerto"]
    },
    {
      id: "ael",
      cat: "Luce ed esposizione",
      titolo: "Blocco dell'esposizione (tasto AEL)",
      chiavi: ["ael", "blocco esposizione", "bloccare esposizione", "a cosa serve ael", "bloccare la luce", "mantenere esposizione uguale"],
      breve: "Misuri la luce in un punto, la blocchi e poi ricomponi la foto.",
      passi: ["Punta la zona con la luce giusta.", "Tieni premuto AEL.", "Ricomponi e scatta."],
      pagine: [84, 240],
      vedi: ["controluce"]
    },
    {
      id: "dro",
      cat: "Luce ed esposizione",
      titolo: "Ombre troppo nere: cos'è DRO?",
      chiavi: ["dro", "ombre nere", "ombre scure", "gamma dinamica", "ottimizzatore", "contrasto forte"],
      breve: "DRO (Ottimizz. gm. din.) schiarisce da solo le ombre nelle foto JPEG.",
      passi: ["Lascia Automatico per iniziare.", "Se serve di più, prova i livelli da 1 a 5."],
      dove: "MENU → Esposizione/Colore → Colore/Tonalità → Ottimizz. gm. din.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 8 (Colore/Tonalità) → Voce 1 (Ottimizz. gm. din.)",
      trucco: "Livelli alti possono aumentare la grana.",
      pagine: [235],
      vedi: ["controluce", "alte-luci"]
    },
    {
      id: "bianco",
      cat: "Luce ed esposizione",
      titolo: "Colori troppo gialli o blu: il bilanciamento del bianco",
      chiavi: ["bilanciamento del bianco", "colori gialli", "colori arancioni", "colori blu", "colori sbagliati", "white balance", "wb", "colori strani"],
      breve: "Dice alla fotocamera che luce c'è, così il bianco resta bianco.",
      impostazioni: [
        ["Quasi sempre", "Automatico"],
        ["Sole", "Luce giorno"],
        ["Ombra", "Ombra"],
        ["Nuvole", "Cielo coperto"],
        ["Lampadine calde", "A incandescenza"]
      ],
      dove: "MENU → Esposizione/Colore → Bilanc. bianco",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 7 (Bilanc. bianco) → Voce 1 (Bilanc.bianco)",
      trucco: "Scattando in RAW lo puoi correggere dopo senza problemi.",
      pagine: [249],
      vedi: ["raw-jpeg", "tramonto"]
    },

    /* ───────────── MESSA A FUOCO ───────────── */
    {
      id: "fuoco-modo",
      cat: "Messa a fuoco",
      titolo: "AF-S, AF-C, AF-A: che fuoco uso?",
      chiavi: ["af-s", "af-c", "af-a", "af singolo", "af continuo", "modo di messa a fuoco", "autofocus", "messa a fuoco", "come metto a fuoco"],
      breve: "Soggetto fermo = AF singolo. Soggetto che si muove = AF continuo.",
      impostazioni: [
        ["AF singolo", "mette a fuoco e si blocca: oggetti, paesaggi"],
        ["AF continuo", "segue sempre: persone, bambini, animali, sport"],
        ["AF automatico", "sceglie lei (è quello di fabbrica)"],
        ["DMF", "automatico + ritocco a mano: macro"],
        ["Mes. fuo. man.", "giri tu l'anello"]
      ],
      dove: "Tasto Fn, oppure MENU → Messa a fuoco → AF/MF → Modo mes. a fuo.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 1 (AF/MF) → Voce 1 (Modo mes. a fuo.)",
      trucco: "Se non vuoi pensarci: AF continuo.",
      consiglio: true,
      pagine: [159],
      vedi: ["fuoco-area", "occhio", "inseguimento", "non-mette-a-fuoco"]
    },
    {
      id: "fuoco-area",
      cat: "Messa a fuoco",
      titolo: "Area di messa a fuoco: Ampia, Zona, Spot?",
      chiavi: ["area di messa a fuoco", "area fuoco", "punto di fuoco", "trovare punto di fuoco", "ampia", "zona", "spot di fuoco", "mette a fuoco la cosa sbagliata", "mette a fuoco lo sfondo", "spostare il punto di fuoco"],
      breve: "Decidi dove la fotocamera deve cercare il fuoco.",
      impostazioni: [
        ["Ampia", "sceglie lei in tutto lo schermo"],
        ["Zona", "scegli tu una parte dello schermo"],
        ["Al centro", "solo al centro"],
        ["Spot (da XS a XL)", "un punto preciso che sposti col joystick"],
        ["Inseguimento", "aggancia il soggetto e lo segue (solo con AF continuo)"]
      ],
      dove: "Tasto C2, oppure MENU → Messa a fuoco → Area mes. a fuo.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 2 (Area mes. a fuo.) → Voce 1 (Area mes. a fuoco)",
      trucco: "Se mette a fuoco lo sfondo o un ramo davanti: passa a Spot e mettilo sul soggetto.",
      pagine: [161, 162],
      vedi: ["inseguimento", "fuoco-modo"]
    },
    {
      id: "occhio",
      cat: "Messa a fuoco",
      titolo: "Come metto a fuoco l'occhio (persone, animali, uccelli)?",
      chiavi: ["occhio", "occhi", "eye af", "riconoscimento soggetto", "riconoscimento uccello", "riconoscimento volatile", "riconoscimento animale", "occhio del cane", "riconoscimento persone", "af-c riconoscimento", "riconosce il viso", "volto", "faccia", "soggetto da riconoscere"],
      breve: "La A7 V riconosce da sola il soggetto: basta attivarlo e dirle cosa cercare.",
      passi: [
        "Metti Ricon. sogg. in AF su Attiv.",
        "In 'Soggetto da ricon.' scegli: Umano, Animale, Volatile, Insetto, Auto/Treno, Aereo, oppure Automatico.",
        "Premi a metà il pulsante: vedrai il riquadro sull'occhio."
      ],
      dove: "MENU → Messa a fuoco → Ricon. soggetto",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 3 (Ricon. soggetto) → Voce 1 (Ricon. sogg. in AF)",
      trucco: "Se aggancia il soggetto sbagliato, scegli il tipo preciso invece di Automatico. Occhiali da sole, capelli o poca luce lo mettono in difficoltà.",
      pagine: [170, 173, 174],
      vedi: ["ritratto", "animali", "tasti-personalizzati"]
    },
    {
      id: "inseguimento",
      cat: "Messa a fuoco",
      titolo: "Come faccio a seguire un soggetto che si muove?",
      chiavi: ["inseguimento", "tracking", "seguire il soggetto", "soggetto in movimento", "tenere a fuoco chi corre"],
      breve: "AF continuo + area Inseguimento: lo agganci e lei lo segue.",
      passi: [
        "Metti AF continuo.",
        "Scegli l'area Inseguimento.",
        "Metti il riquadro sul soggetto, premi a metà e tieni premuto."
      ],
      dove: "MENU → Messa a fuoco → Area mes. a fuo.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 2 (Area mes. a fuo.) → Voce 1 (Area mes. a fuoco)",
      trucco: "Con il tocco attivo puoi anche toccare il soggetto sullo schermo.",
      pagine: [161, 166],
      vedi: ["sport", "raffica", "occhio"]
    },
    {
      id: "non-mette-a-fuoco",
      cat: "Messa a fuoco",
      titolo: "Non mette a fuoco: perché?",
      chiavi: ["non mette a fuoco", "non riesce a mettere a fuoco", "sfocata", "foto non a fuoco", "il fuoco non funziona", "foto sfocate"],
      breve: "Di solito sei troppo vicino, c'è poco contrasto, poca luce o un vetro in mezzo.",
      passi: [
        "Allontanati un po': ogni obiettivo ha una distanza minima.",
        "Controlla che l'obiettivo o la fotocamera non siano su manuale (MF).",
        "Prova area Spot su una zona con bordi netti.",
        "Al buio, o dietro un vetro, usa il fuoco manuale."
      ],
      trucco: "Se invece è tutta la foto a essere 'strisciata', è mosso: serve un tempo più veloce.",
      pagine: [48, 159],
      vedi: ["mosso", "fuoco-area", "macro"]
    },
    {
      id: "fuoco-manuale",
      cat: "Messa a fuoco",
      titolo: "Come metto a fuoco a mano?",
      chiavi: ["fuoco manuale", "a mano", "metto a fuoco a mano", "mf", "anello di messa a fuoco", "focus manuale", "dmf"],
      breve: "Scegli Mes. fuo. man. e gira l'anello dell'obiettivo.",
      passi: [
        "Modo messa a fuoco: Mes. fuo. man. (se l'obiettivo ha l'interruttore AF/MF, usa quello).",
        "Gira l'anello.",
        "Ingrandisci l'immagine per controllare il dettaglio."
      ],
      dove: "MENU → Messa a fuoco → AF/MF → Modo mes. a fuo.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 1 (AF/MF) → Voce 1 (Modo mes. a fuo.)",
      pagine: [159, 168],
      vedi: ["fuochi", "stelle", "macro"]
    },

    /* ───────────── SCATTO ───────────── */
    {
      id: "avanzamento",
      cat: "Scatto",
      titolo: "Singolo, raffica, autoscatto, bracketing: quando?",
      chiavi: ["modo di avanzamento", "avanzamento", "modi di scatto raffica singolo", "scatto singolo", "quale modo avanzamento"],
      breve: "È il 'quante foto fa quando premi'.",
      impostazioni: [
        ["Scatto singolo", "una pressione, una foto"],
        ["Scatto multiplo", "raffica finché tieni premuto"],
        ["Autoscatto", "per entrare nella foto o non muovere la fotocamera"],
        ["Esposizione a forcella", "più foto con luminosità diverse"],
        ["Forcella di messa a fuoco", "più foto con fuoco diverso, per macro"]
      ],
      dove: "Lato sinistro della rotellina, oppure MENU → Ripresa → Modo avanzam.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 5 (Modo avanzam.) → Voce 1 (Modo avanzam.)",
      pagine: [273],
      vedi: ["raffica", "autoscatto", "modi"]
    },
    {
      id: "raffica",
      cat: "Scatto",
      titolo: "Come faccio la raffica e quanto è veloce?",
      chiavi: ["raffica", "scatto multiplo", "scatto continuo", "30 fps", "quante foto al secondo", "hi+"],
      breve: "Fino a 10 foto al secondo con l'otturatore meccanico, fino a 30 con quello elettronico (dipende anche dall'obiettivo).",
      impostazioni: [
        ["Hi+", "10 (meccanico) / 30 (elettronico)"],
        ["Hi", "8 / 20"],
        ["Mid", "6 / 15"],
        ["Lo", "3 / 5"]
      ],
      passi: ["Premi il lato sinistro della rotellina.", "Scegli Scatto multiplo.", "Con destra/sinistra scegli la velocità."],
      trucco: "Per iniziare usa Mid: 30 foto al secondo riempiono la scheda in un attimo.",
      pagine: [276],
      vedi: ["pre-acquisizione", "silenzioso", "sport"]
    },
    {
      id: "pre-acquisizione",
      cat: "Scatto",
      titolo: "Prescatto (Pre-acquisizione): salvare le foto di un attimo prima",
      chiavi: [
        "prescatto",
        "pre scatto",
        "pre acquisizione",
        "pre capture",
        "impost pre acquisiz",
        "scattare prima di premere",
        "salvare foto prima dello scatto",
        "perdo l'attimo",
        "non perdere l'attimo",
        "uccello che decolla",
        "arrivo tardi",
        "quanti secondi indietro pre scatto",
        "quanti secondi prima prescatto",
        "non si attiva pre acquisizione",
        "prescatto tasto af on"
      ],
      breve: "Registra fino a 1 secondo PRIMA che tu prema fino in fondo il pulsante, mentre lo tieni premuto a metà (o premi AF-ON).",
      impostazioni: [
        ["Requisiti obbligatori", "Tipo di scatto su Ottur.re elettron. + Modo avanzam. su Scatto Multiplo"],
        ["Pre-acquisizione", "Attiv."],
        ["Tempo reg. pre-acq.", "da 0.03 secondi a 1.0 secondo (quanto torna indietro)"],
        ["Inizio att. pre-acquis.", "Ott. prem. metà, Tasto ass. AF (AF-ON) oppure Validi entrambi"]
      ],
      passi: [
        "Imposta Tipo di scatto su Ottur.re elettron. (MENU → Ripresa → Scatto/Silenz. → Tipo di scatto).",
        "Metti il modo di avanzamento su Scatto Multiplo (lato sinistro della rotellina).",
        "Attiva la funzione dal percorso qui sotto e scegli quanti secondi salvare prima (es. 0.5 o 1.0 sec).",
        "Inquadra tenendo premuto a metà; quando accade l'azione premi fino in fondo e trovi salvato anche l'attimo precedente."
      ],
      dove: "MENU → Ripresa → Modo avanzam. → Impost. pre-acquisiz.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 5 (Modo avanzam.) → Voce 5 (Impost. pre-acquisiz.)",
      trucco: "Perfetto per uccelli che decollano, tuffi o candeline. Spegnila quando non ti serve perché consuma più batteria, scalda prima e riempie la scheda in fretta.",
      pagine: [281, 282],
      vedi: ["raffica", "silenzioso", "animali"]
    },
    {
      id: "autoscatto",
      cat: "Scatto",
      titolo: "Come metto l'autoscatto?",
      chiavi: ["autoscatto", "timer", "autoscatto gruppo", "entrare nella foto", "scatto ritardato", "impostare 2 secondi 10 secondi", "autoscatto ritardato"],
      breve: "10 o 5 secondi per entrare nella foto, 2 secondi per non muovere la fotocamera.",
      passi: ["Premi il lato sinistro della rotellina.", "Scegli Autoscatto e i secondi.", "Alla fine torna su Scatto singolo."],
      pagine: [284],
      vedi: ["gruppo", "paesaggio"]
    },
    {
      id: "silenzioso",
      cat: "Scatto",
      titolo: "Otturatore meccanico o elettronico? Scattare in silenzio",
      chiavi: ["silenzioso", "senza rumore", "otturatore elettronico", "otturatore meccanico", "tipo di scatto", "scattare senza rumore", "chiesa senza rumore"],
      breve: "Meccanico per l'uso normale e col flash; elettronico per il silenzio e la raffica veloce.",
      passi: ["Per il silenzio, attiva il Modo silenzioso."],
      dove: "MENU → Ripresa → Scatto/Silenz. → Impost. modo sil.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 7 (Scatto/Silenz.) → Voce 1 (Impost. modo sil.)",
      trucco: "Con l'elettronico non funziona il flash, e sotto luci al neon o LED possono comparire bande: in quel caso torna al meccanico.",
      pagine: [347, 349, 350],
      vedi: ["sfarfallio", "concerto"]
    },
    {
      id: "sfarfallio",
      cat: "Scatto",
      titolo: "Bande o colori che cambiano sotto neon e LED",
      chiavi: ["bande", "righe nelle foto", "sfarfallio", "flicker", "neon", "luci led", "palestra"],
      breve: "Le luci artificiali lampeggiano: attiva l'anti-flicker.",
      passi: ["Usa l'otturatore meccanico.", "Attiva Ripr. anti-flicker.", "Premi a metà e controlla che compaia l'icona."],
      dove: "MENU → Ripresa → Scatto/Silenz. → Impost. anti-flicker",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 7 (Scatto/Silenz.) → Voce 7 (Impost. anti-flicker)",
      pagine: [358],
      vedi: ["silenzioso"]
    },
    {
      id: "stabilizzatore",
      cat: "Scatto",
      titolo: "Lo stabilizzatore (SteadyShot): quando acceso?",
      chiavi: ["stabilizzatore", "stabilizzazione", "steadyshot", "treppiede", "a cosa serve steadyshot", "togliere il tremolio", "quando disattivare stabilizzatore"],
      breve: "Acceso a mano libera, spento sul treppiede.",
      dove: "MENU → Ripresa → Stabilizz. imm. → SteadyShot (se l'obiettivo ha un interruttore, si usa quello)",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 8 (Stabilizz. imm.) → Voce 1 (SteadyShot)",
      trucco: "Compensa il tremolio delle tue mani, NON il movimento del soggetto.",
      pagine: [383],
      vedi: ["mosso"]
    },

    /* ───────────── COME OTTENERE... ───────────── */
    {
      id: "ritratto",
      cat: "Come ottenere...",
      titolo: "Impostazioni per un ritratto",
      chiavi: ["ritratto", "ritratti", "foto a una persona", "fotografare una persona", "foto del viso"],
      breve: "Diaframma aperto, fuoco sull'occhio, e allontana la persona dallo sfondo.",
      impostazioni: [
        ["Modo", "A"],
        ["Diaframma", "F1.8 – F4"],
        ["Tempo", "almeno 1/160"],
        ["ISO", "AUTO"],
        ["Fuoco", "AF continuo + riconoscimento Umano"],
        ["Obiettivo ideale", "50–85 mm (o lo zoom tutto su 70)"]
      ],
      trucco: "Metti la persona con la finestra di lato, o all'ombra: la luce è più morbida che in pieno sole.",
      consiglio: true,
      vedi: ["sfondo-sfocato", "occhio", "gruppo", "controluce"]
    },
    {
      id: "gruppo",
      cat: "Come ottenere...",
      titolo: "Impostazioni per una foto di gruppo",
      chiavi: ["foto di gruppo", "gruppo", "piu persone", "famiglia", "tutti a fuoco"],
      breve: "Diaframma più chiuso, altrimenti qualcuno resta sfocato.",
      impostazioni: [
        ["Modo", "A"],
        ["Diaframma", "F5.6 – F8"],
        ["Tempo", "almeno 1/200"],
        ["ISO", "AUTO"],
        ["Scatto", "raffica Lo: almeno una avrà tutti con gli occhi aperti"]
      ],
      trucco: "Disponi le persone alla stessa distanza da te.",
      consiglio: true,
      vedi: ["autoscatto", "ritratto"]
    },
    {
      id: "sfondo-sfocato",
      cat: "Come ottenere...",
      titolo: "Come faccio lo sfondo sfocato (bokeh)?",
      chiavi: ["sfondo sfocato", "sfocare lo sfondo", "bokeh", "effetto sfocato dietro", "sfocare dietro al soggetto", "ritratto con sfondo sfocato", "come faccio il bokeh"],
      breve: "Quattro cose: F piccolo, zoom lungo, tu vicino al soggetto, sfondo lontano.",
      passi: [
        "Manopola su A e scegli il numero F più piccolo.",
        "Zooma verso il tele (70 mm o più).",
        "Avvicinati al soggetto.",
        "Allontana il soggetto dallo sfondo."
      ],
      trucco: "Con un obiettivo F1.8 viene molto più sfocato che con uno zoom F3.5–5.6.",
      consiglio: true,
      vedi: ["modo-a", "ritratto"]
    },
    {
      id: "paesaggio",
      cat: "Come ottenere...",
      titolo: "Impostazioni per un paesaggio",
      chiavi: ["paesaggio", "paesaggi", "panorama", "campagna", "colline", "tutto nitido"],
      breve: "Diaframma medio-chiuso, ISO basso, e attenzione al cielo.",
      impostazioni: [
        ["Modo", "A"],
        ["Diaframma", "F8"],
        ["ISO", "100 (AUTO se a mano libera)"],
        ["Fuoco", "AF singolo, a circa un terzo della scena"],
        ["Esposizione", "−0,3 / −0,7 se il cielo è chiaro"]
      ],
      trucco: "Con il treppiede: autoscatto 2 secondi e stabilizzatore spento.",
      consiglio: true,
      vedi: ["alte-luci", "tramonto", "stabilizzatore"]
    },
    {
      id: "tramonto",
      cat: "Come ottenere...",
      titolo: "Impostazioni per un tramonto o un'alba",
      chiavi: ["tramonto", "alba", "cielo rosso", "sole che scende", "fotografare il tramonto", "fotografare l'alba", "impostazioni tramonto", "foto al sole che tramonta", "sole che sorge"],
      breve: "Scurisci un po' per tenere i colori intensi ed evitare che il sole bruci il cielo.",
      impostazioni: [
        ["Modo", "A, F8 (o F11 per raggi del sole più definiti)"],
        ["ISO", "100 (o AUTO se a mano libera quando cala la luce)"],
        ["Esposizione", "da −0,7 a −1,3"],
        ["Bilanc. bianco", "Luce giorno o Ombra (più caldo): evita Automatico che spegne l'arancione"],
        ["Fuoco", "AF singolo sul punto più luminoso o sull'orizzonte"],
        ["Formato", "RAW (per recuperare ombre e cielo)"]
      ],
      trucco: "Resta anche 20 minuti dopo il tramonto (o arriva 30 minuti prima dell'alba): spesso arrivano i colori migliori. Non guardare il sole diretto nel mirino.",
      consiglio: true,
      vedi: ["alte-luci", "bianco", "ora-blu-oro"]
    },
    {
      id: "controluce",
      cat: "Come ottenere...",
      titolo: "Controluce: viso scuro o silhouette",
      chiavi: ["controluce", "viso scuro", "faccia scura", "silhouette", "davanti a una finestra", "sole dietro"],
      breve: "Scegli: vuoi vedere il viso (schiarisci) o la sagoma nera (scurisci).",
      impostazioni: [
        ["Vedere il viso", "+1 / +2 di compensazione, riconoscimento Umano; oppure flash"],
        ["Silhouette", "−1,5 / −2, misurazione sul cielo"]
      ],
      trucco: "Schiarendo il viso lo sfondo può bruciarsi: è normale. In RAW puoi invece scattare scuro e schiarire dopo.",
      consiglio: true,
      vedi: ["compensazione", "ael", "dro"]
    },
    {
      id: "sport",
      cat: "Come ottenere...",
      titolo: "Bambini che corrono, sport: soggetto fermo nella foto",
      chiavi: ["sport", "bambini che corrono", "bambino", "figlio", "nipote", "calcio", "movimento", "tasto menu movimento", "bloccare il movimento", "partita", "corsa"],
      breve: "Tempo veloce, fuoco continuo, raffica.",
      impostazioni: [
        ["Modo", "S"],
        ["Tempo", "1/1000 (1/500 al chiuso se c'è poca luce)"],
        ["ISO", "AUTO"],
        ["Fuoco", "AF continuo + Inseguimento, riconoscimento Umano"],
        ["Scatto", "raffica Mid o Hi"]
      ],
      trucco: "Abbassati all'altezza dei bambini: la foto cambia completamente.",
      consiglio: true,
      vedi: ["inseguimento", "raffica", "modo-s"]
    },
    {
      id: "animali",
      cat: "Come ottenere...",
      titolo: "Impostazioni per cani, gatti e uccelli",
      chiavi: ["cane", "gatto", "animali", "uccelli", "uccello in volo", "gabbiano"],
      breve: "Di' alla fotocamera che è un animale e usa un tempo veloce.",
      impostazioni: [
        ["Modo", "S"],
        ["Tempo", "fermo 1/500, in corsa 1/1000, in volo 1/2000"],
        ["ISO", "AUTO"],
        ["Fuoco", "AF continuo + riconoscimento Animale o Volatile"],
        ["Scatto", "raffica; pre-acquisizione per il decollo"]
      ],
      trucco: "Mettiti alla loro altezza e metti a fuoco l'occhio.",
      consiglio: true,
      vedi: ["occhio", "pre-acquisizione"]
    },
    {
      id: "buio-interni",
      cat: "Come ottenere...",
      titolo: "In casa, feste, compleanni: poca luce senza flash",
      chiavi: ["poca luce", "in casa", "interni", "al buio", "festa", "compleanno", "candeline", "ristorante", "sera in casa"],
      breve: "Diaframma tutto aperto e lascia salire gli ISO.",
      impostazioni: [
        ["Modo", "M con ISO AUTO (o S)"],
        ["Diaframma", "il più piccolo (F1.8–F4)"],
        ["Tempo", "1/160 persone, 1/250 se si muovono"],
        ["ISO", "AUTO, massimo 12800"],
        ["Fuoco", "AF continuo + Umano"]
      ],
      trucco: "Avvicina le persone a una lampada o a una finestra. Un obiettivo F1.8 qui fa miracoli.",
      consiglio: true,
      vedi: ["grana", "flash", "iso-auto"]
    },
    {
      id: "notte-citta",
      cat: "Come ottenere...",
      titolo: "Città di notte e luci",
      chiavi: ["notte", "notturna", "citta di notte", "luci della citta", "monumento di notte"],
      breve: "Treppiede e ISO basso per foto pulite; a mano libera ISO AUTO.",
      impostazioni: [
        ["Con treppiede", "A, F8, ISO 100, autoscatto 2 sec, stabilizzatore spento"],
        ["A mano libera", "S 1/60, ISO AUTO, stabilizzatore acceso"],
        ["Esposizione", "−0,7 per non bruciare le insegne"]
      ],
      consiglio: true,
      vedi: ["stabilizzatore", "alte-luci", "scie"]
    },
    {
      id: "stelle",
      cat: "Come ottenere...",
      titolo: "Fotografia notturna alle stelle e Via Lattea",
      chiavi: ["stelle", "cielo stellato", "via lattea", "astrofotografia", "fotografare le stelle", "fotografia notturna alle stelle", "foto notturna al cielo", "come scattare le stelle", "impostazioni stelle"],
      breve: "Treppiede stabile, tutto manuale, lontano dalle luci della città.",
      impostazioni: [
        ["Modo", "M"],
        ["Diaframma", "il più piccolo (F1.4–F2.8)"],
        ["Tempo", "15–20 sec con grandangolo 14–20 mm (con 24 mm max 10–13 sec per non avere stelle strisciate)"],
        ["ISO", "3200 – 6400"],
        ["Fuoco", "manuale su una stella luminosa usando Ingrandim. mes. fuo."],
        ["Extra", "autoscatto 2 sec, SteadyShot spento, Espos. lunga NR su Disattiv. o Attiv., formato RAW"]
      ],
      trucco: "Se sullo schermo è tutto nero e non riesci a inquadrare, assegna 'Monitoraggio lumin.' a un tasto personalizzato (pag. 401).",
      consiglio: true,
      pagine: [390, 401],
      vedi: ["fuoco-manuale", "ingrandimento-fuoco", "tasti-personalizzati"]
    },
    {
      id: "fuochi",
      cat: "Come ottenere...",
      titolo: "Fuochi d'artificio",
      chiavi: ["fuochi d'artificio", "fuochi artificiali", "botti", "capodanno", "fotografare fuochi d'artificio", "impostazioni fuochi", "scattare i fuochi"],
      breve: "Treppiede, esposizione lunga, fuoco manuale.",
      impostazioni: [
        ["Modo", "M"],
        ["Diaframma", "F8 – F11"],
        ["Tempo", "2–4 secondi, oppure BULB"],
        ["ISO", "100"],
        ["Fuoco", "manuale, lontano (infinito)"]
      ],
      passi: ["Per BULB: in M gira la manopola posteriore L fino a BULB; l'otturatore resta aperto finché tieni premuto."],
      trucco: "BULB non funziona in raffica né con l'otturatore elettronico. Stabilizzatore spento.",
      consiglio: true,
      pagine: [145],
      vedi: ["fuoco-manuale", "scie"]
    },
    {
      id: "scie",
      cat: "Come ottenere...",
      titolo: "Scie delle auto e light painting",
      chiavi: ["scie", "scie delle auto", "esposizione lunga", "lunga esposizione", "light painting", "scia di luce"],
      breve: "Fotocamera ferma e tempo lungo.",
      impostazioni: [
        ["Modo", "M"],
        ["Diaframma", "F8 – F11"],
        ["Tempo", "5 – 30 secondi"],
        ["ISO", "100"],
        ["Extra", "treppiede, autoscatto 2 sec, stabilizzatore spento"]
      ],
      consiglio: true,
      vedi: ["fuochi", "stabilizzatore"]
    },
    {
      id: "acqua-seta",
      cat: "Come ottenere...",
      titolo: "Cascate e acqua effetto seta",
      chiavi: ["cascata", "acqua effetto seta", "fiume", "acqua setosa", "effetto seta"],
      breve: "Tempo lento e fotocamera immobile.",
      impostazioni: [
        ["Modo", "S"],
        ["Tempo", "da 1/2 a 2 secondi"],
        ["ISO", "100 (o 50)"],
        ["Extra", "treppiede, autoscatto 2 sec; di giorno serve un filtro ND"]
      ],
      consiglio: true,
      vedi: ["modo-s", "stabilizzatore"]
    },
    {
      id: "concerto",
      cat: "Come ottenere...",
      titolo: "Concerti, teatro, recite",
      chiavi: ["concerto", "teatro", "palco", "recita", "saggio", "spettacolo"],
      breve: "Misura la luce sul volto illuminato, non sul buio attorno.",
      impostazioni: [
        ["Modo", "M con ISO AUTO"],
        ["Diaframma", "il più piccolo"],
        ["Tempo", "1/250"],
        ["Misurazione", "Spot o Highlight"],
        ["Fuoco", "AF continuo + Umano"],
        ["Scatto", "silenzioso se richiesto; niente flash"]
      ],
      consiglio: true,
      vedi: ["misurazione", "silenzioso", "sfarfallio"]
    },
    {
      id: "macro",
      cat: "Come ottenere...",
      titolo: "Fiori, insetti, oggetti piccoli (macro)",
      chiavi: ["macro", "fiori", "fiore", "insetti", "oggetti piccoli", "da vicino", "close up", "fotografare dettagli"],
      breve: "Da vicino il fuoco è sottilissimo: chiudi un po' il diaframma.",
      impostazioni: [
        ["Modo", "A, F5.6 – F11"],
        ["Tempo", "almeno 1/200"],
        ["Fuoco", "DMF o manuale; per insetti riconoscimento Insetto"]
      ],
      trucco: "Per avvicinarti davvero serve un obiettivo macro. La forcella di messa a fuoco aiuta ad avere tutto nitido.",
      consiglio: true,
      pagine: [292],
      vedi: ["fuoco-manuale", "avanzamento"]
    },

    /* ───────────── PROBLEMI ───────────── */
    {
      id: "mosso",
      cat: "Problemi",
      titolo: "Le foto vengono mosse",
      chiavi: ["mosso", "foto mosse", "viene mossa", "tremolio", "scie sulle persone"],
      breve: "Il tempo è troppo lento. Rendilo più veloce.",
      passi: [
        "Vai in S e metti 1/500 (persone) o 1/1000 (movimento).",
        "Lascia ISO AUTO.",
        "A mano libera con soggetti fermi: non scendere sotto 1/(millimetri dello zoom), per esempio 1/70 a 70 mm.",
        "Impugna bene, gomiti vicini al corpo."
      ],
      consiglio: true,
      vedi: ["modo-s", "stabilizzatore", "iso-minimo-tempo"]
    },
    {
      id: "grana",
      cat: "Problemi",
      titolo: "Le foto hanno tanta grana (rumore)",
      chiavi: ["grana", "rumore", "disturbo", "puntini", "foto granulosa", "sgranata"],
      breve: "Gli ISO sono alti perché c'è poca luce.",
      passi: [
        "Apri il diaframma (numero F più piccolo).",
        "Usa il tempo più lento che non fa venire mosso.",
        "Aggiungi luce.",
        "In RAW la riduzione rumore sul computer funziona molto bene."
      ],
      trucco: "Non sottoesporre troppo di sera: schiarire dopo aumenta la grana.",
      consiglio: true,
      pagine: [244],
      vedi: ["iso", "buio-interni"]
    },
    {
      id: "non-scatta",
      cat: "Problemi",
      titolo: "La fotocamera non scatta",
      chiavi: ["non scatta", "non fa la foto", "non scatta la foto", "bloccata", "pulsante non funziona", "errore scheda"],
      breve: "Di solito è la scheda o il fuoco.",
      passi: [
        "C'è la scheda, nello slot giusto?",
        "La SD ha la linguetta su LOCK? Sbloccala.",
        "La scheda è piena o dà errore? Salva le foto, poi formattala.",
        "Il fuoco non aggancia? Allontanati o cambia area.",
        "Sta ancora elaborando una posa lunga? Aspetta."
      ],
      pagine: [357, 695],
      vedi: ["formattare", "non-mette-a-fuoco"]
    },
    {
      id: "reset",
      cat: "Problemi",
      titolo: "Ho pasticciato le impostazioni: come torno a come era?",
      chiavi: ["reset", "ripristinare", "ripristino impostaz", "impostazioni di fabbrica", "ho pasticciato", "azzerare", "tornare come prima"],
      breve: "Puoi ripristinare: le foto sulla scheda NON si cancellano.",
      passi: ["Apri il percorso qui sotto.", "Scegli 'Riprist. impost. fotocamera' (azzera le impostazioni di ripresa).", "'Inizializzazione' azzera proprio tutto."],
      dove: "MENU → Impostazione → Reim./Salva imp. → Ripristino impostaz.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 2 (Reim./Salva imp.) → Voce 1 (Ripristino impostaz.)",
      pagine: [594],
      vedi: ["inizio"]
    },

    /* ───────────── FILE, VIDEO, TELEFONO ───────────── */
    {
      id: "raw-jpeg",
      cat: "File, video e telefono",
      titolo: "RAW, JPEG o HEIF: cosa scelgo?",
      chiavi: ["raw", "jpeg", "jpg", "heif", "formato file", "formato foto", "qualita immagine", "impostaz qual imm"],
      breve: "JPEG è la foto pronta. RAW è il 'negativo' da sistemare sul computer.",
      impostazioni: [
        ["Non ritocchi le foto", "JPEG"],
        ["Vuoi poter recuperare", "RAW & JPEG"],
        ["Tipo di RAW", "Compresso(HQ) è un buon compromesso"]
      ],
      dove: "MENU → Ripresa → Qualità im./Reg. → Impostaz. qual. imm.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 1 (Qualità im./Reg.) → Voce 3 (Impostaz. qual. imm.: Tipo di file RAW)",
      trucco: "Per aprire i RAW serve un programma adatto (Sony offre Imaging Edge Desktop).",
      pagine: [307, 309],
      vedi: ["alte-luci"]
    },
    {
      id: "telefono",
      cat: "File, video e telefono",
      titolo: "Come passo le foto al telefono?",
      chiavi: ["telefono", "smartphone", "conn smartphone", "passare le foto", "trasferire foto", "bluetooth", "wifi", "creators app", "telecomando"],
      breve: "Con l'app Sony Creators' App.",
      passi: [
        "Installa Creators' App sul telefono.",
        "Sulla fotocamera apri il percorso qui sotto e attiva il Bluetooth.",
        "Apri l'app e segui le istruzioni per l'abbinamento."
      ],
      dove: "MENU → Rete → Coll/Ripr. rem. → Conn. smartphone",
      doveNum: "Scheda 7 · Rete (icona globo) → Gruppo 1 (Coll/Ripr. rem.) → Voce 1 (Conn. smartphone)",
      trucco: "L'app serve anche come telecomando.",
      pagine: [597, 600, 603],
      vedi: []
    },
    {
      id: "video",
      cat: "File, video e telefono",
      titolo: "Come faccio un video?",
      chiavi: ["video", "filmato", "registrare video", "4k", "riprendere"],
      breve: "Porta la leva su filmato e premi il tasto MOVIE.",
      immagini: [
        { src: "img/guida/leva-foto-filmato.png", didascalia: "Sposta la leva su Filmato tenendo premuto il tasto di sblocco davanti (Guida Sony, pag. 67)." }
      ],
      passi: [
        "Tieni premuto lo sblocco e gira la leva su filmato.",
        "Manopola su AUTO o P per iniziare.",
        "Premi MOVIE per partire e di nuovo per fermare."
      ],
      impostazioni: [
        ["Aspetto naturale", "25p, tempo 1/50 (50p con 1/100)"],
        ["Fuoco", "AF continuo + riconoscimento soggetto"],
        ["4K a 120p", "possibile solo con inquadratura ritagliata (APS-C/S35)"]
      ],
      dove: "MENU → Ripresa → Qualità im./Reg.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 1 (Qualità im./Reg.) → Voce 9 (Formato file)",
      trucco: "In Italia usa PAL (25/50p) per evitare sfarfallii con le luci di casa.",
      consiglio: true,
      pagine: [115, 317, 331],
      vedi: ["rallentatore", "schede"]
    },
    {
      id: "rallentatore",
      cat: "File, video e telefono",
      titolo: "Rallentatore e time-lapse (S&Q)",
      chiavi: ["rallentatore", "slow motion", "s&q", "impostazioni ler", "time lapse", "timelapse", "accelerato", "intervallo"],
      breve: "Metti la leva su S&Q e scegli se rallentare o accelerare.",
      immagini: [
        { src: "img/guida/leva-foto-filmato.png", didascalia: "Sposta la leva su S&Q tenendo premuto il tasto di sblocco davanti (Guida Sony, pag. 67)." }
      ],
      passi: [
        "Leva su S&Q.",
        "Scegli Movimento L&R (rallentato o accelerato) oppure Time-lapse.",
        "Premi MOVIE."
      ],
      dove: "MENU → Ripresa → Qualità im./Reg. → Impostazioni L&R",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 1 (Qualità im./Reg.) → Voce 3 (Impostazioni L&R, visibile con leva su S&Q)",
      trucco: "Il rallentatore non registra l'audio.",
      pagine: [151, 322],
      vedi: ["video"]
    },
    {
      id: "flash",
      cat: "File, video e telefono",
      titolo: "Il flash: serve? Come si usa?",
      chiavi: ["flash", "lampo", "occhi rossi", "come uso il flash", "quando serve il flash", "ridurre occhi rossi"],
      breve: "La A7 V non ha un flash incorporato: va comprato a parte e montato sulla slitta.",
      impostazioni: [
        ["Flash autom.", "scatta solo se serve"],
        ["Flash forzato", "sempre: utile in controluce"],
        ["Sinc. lenta", "persona illuminata e sfondo notturno visibile"]
      ],
      trucco: "Spegni la fotocamera prima di montarlo. Non funziona con l'otturatore elettronico.",
      pagine: [349, 371, 373],
      vedi: ["controluce", "buio-interni"]
    },
    {
      id: "apsc",
      cat: "File, video e telefono",
      titolo: "Posso usare obiettivi APS-C? Cos'è il ritaglio 1,5x?",
      chiavi: ["aps-c", "apsc", "crop", "ritaglio", "obiettivo aps", "super 35", "bordi neri"],
      breve: "Sì: la fotocamera usa solo la parte centrale del sensore, e l'inquadratura è come 1,5 volte più zoomata.",
      passi: ["Lascia Ripresa APS-C S35 su Automatico."],
      trucco: "Se vedi gli angoli neri, controlla che non sia su Disattiv.",
      pagine: [331],
      vedi: ["obiettivo"]
    },

    /* ───────────── DOMANDE FREQUENTI IN PIÙ ───────────── */
    {
      id: "rivedere-cancellare",
      cat: "Primi passi",
      titolo: "Rivedere, ingrandire e cancellare le foto",
      chiavi: ["cancellare una foto", "eliminare una foto", "cestino", "rivedere le foto", "guardare le foto", "ingrandire la foto", "foto ingrandita", "zoom sulla foto scattata"],
      breve: "Tasto ▶ per rivedere, AF-ON per ingrandire, cestino per cancellare quella che vedi.",
      passi: [
        "Premi il tasto ▶ (riproduzione).",
        "Scorri con la rotellina o con le manopole.",
        "AF-ON ingrandisce: controlla se gli occhi sono nitidi.",
        "Premi il tasto cestino, scegli Canc. e premi al centro."
      ],
      trucco: "Una foto cancellata non torna. Nel dubbio tienila e decidi al computer. Per cancellare UNA foto non serve formattare la scheda.",
      pagine: [45, 83, 472],
      vedi: ["formattare"]
    },
    {
      id: "data-lingua",
      cat: "Primi passi",
      titolo: "Come cambio data, ora e lingua?",
      chiavi: ["data", "ora sbagliata", "orologio", "lingua", "fuso orario", "ora legale"],
      breve: "Sono nel menu Impostazione.",
      dove: "MENU → Impostazione → Fuso orario/Data",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 1 (Fuso orario/Data) → Voce 2 (Imp. F. or./Data/Ora)",
      pagine: [573, 574],
      vedi: []
    },
    {
      id: "si-spegne",
      cat: "Problemi",
      titolo: "La fotocamera si spegne da sola",
      chiavi: ["si spegne da sola", "si spegne", "spegnimento automatico", "temp ali dis auto", "schermo nero", "risparmio energia", "allungare tempo spegnimento", "la macchina va in standby"],
      breve: "Di solito è il risparmio energia, oppure la batteria è scarica.",
      passi: [
        "Premi a metà il pulsante di scatto per risvegliarla.",
        "Controlla la batteria.",
        "Puoi allungare il tempo prima dello spegnimento dal menu qui sotto."
      ],
      dove: "MENU → Impostazione → Opzione imp. al. → Temp. ali. DIS. auto.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 9 (Opzione imp. al.) → Voce 5 (Temp. ali. DIS. auto.)",
      trucco: "Se è nero solo lo schermo, guarda nel mirino o premi DISP.",
      pagine: [80, 561],
      vedi: ["batteria"]
    },
    {
      id: "quale-obiettivo",
      cat: "Primi passi",
      titolo: "Zoom e obiettivi: quale mi serve?",
      chiavi: ["che obiettivo compro", "quale obiettivo", "zoom", "grandangolo", "teleobiettivo", "millimetri"],
      breve: "Pochi millimetri = inquadri largo; tanti millimetri = avvicini. Lo zoom si usa girando l'anello sull'obiettivo.",
      impostazioni: [
        ["Tuttofare", "uno zoom tipo 28-70 mm"],
        ["Ritratti e poca luce", "50 o 85 mm F1.8"],
        ["Paesaggi e interni stretti", "grandangolo 16-35 mm"],
        ["Sport e animali lontani", "tele 70-200 o 200-600 mm"]
      ],
      trucco: "Devono essere obiettivi con attacco Sony E; per usare tutto il sensore scegli quelli FE.",
      consiglio: true,
      pagine: [107, 363],
      vedi: ["obiettivo", "apsc"]
    },
    {
      id: "luna",
      cat: "Come ottenere...",
      titolo: "Fotografare la luna",
      chiavi: ["luna", "luna piena", "come fotografo la luna", "impostazioni per la luna", "la luna viene bianca", "foto alla luna"],
      breve: "La luna è molto luminosa: se lasci fare all'automatico diventa una macchia bianca.",
      impostazioni: [
        ["Modo", "M"],
        ["Diaframma", "F8"],
        ["Tempo", "1/250"],
        ["ISO", "200"],
        ["Obiettivo", "il tele più lungo che hai"]
      ],
      consiglio: true,
      vedi: ["alte-luci", "fuoco-manuale"]
    },
    {
      id: "neve-spiaggia",
      cat: "Come ottenere...",
      titolo: "Neve e spiaggia",
      chiavi: ["neve", "spiaggia", "sulla neve", "al mare in pieno sole", "sciare"],
      breve: "Tanto bianco inganna la fotocamera: la neve può venire grigia, la sabbia al sole può bruciarsi.",
      impostazioni: [
        ["Modo", "A, F8"],
        ["ISO", "100"],
        ["Neve grigia", "compensazione +0,7 / +1,3"],
        ["Zone bruciate (zebre)", "compensazione −0,3 / −0,7"]
      ],
      trucco: "Proteggi la fotocamera da sabbia, acqua salata e neve; non cambiare obiettivo col vento.",
      consiglio: true,
      vedi: ["alte-luci", "zebre", "compensazione"]
    },
    {
      id: "viaggio",
      cat: "Come ottenere...",
      titolo: "Impostazioni tuttofare per viaggi e passeggiate",
      chiavi: ["viaggio", "vacanza", "vacanze", "passeggiata", "tuttofare", "configurazione tuttofare", "foto in vacanza"],
      breve: "Una sola configurazione che va bene quasi ovunque.",
      impostazioni: [
        ["Modo", "A, F5.6"],
        ["ISO", "AUTO"],
        ["Fuoco", "AF continuo, area Ampia, riconoscimento Automatico"],
        ["Scatto", "singolo"],
        ["Formato", "RAW & JPEG"]
      ],
      trucco: "Salvala sulla posizione 1 della manopola.",
      consiglio: true,
      vedi: ["memorie", "batteria"]
    },
    /* ───────────── BASI E PRINCIPIANTI ───────────── */
    {
      id: "diaframma-spiegato",
      cat: "Luce ed esposizione",
      titolo: "Cos'è il diaframma (f/2.8, f/8...) e cosa cambia?",
      chiavi: ["cos'e il diaframma", "cosa significa f2.8", "numero f piccolo o grande", "apertura diaframma", "differenza tra f2.8 e f8", "piu piccolo il numero piu sfoca"],
      breve: "È l'apertura dentro l'obiettivo: regola quanta luce entra e quanto viene sfocato lo sfondo.",
      immagini: [
        { src: "img/guida/schema-diaframma.svg", didascalia: "F1.8 lascia passare tanta luce e sfoca lo sfondo; F11 tiene tutto nitido." }
      ],
      impostazioni: [
        ["Numero piccolo (F1.8, F2.8)", "entra tanta luce e lo sfondo dietro si sfoca molto"],
        ["Numero medio (F5.6, F8)", "nitido quasi tutto, ideale per gruppi e paesaggi"],
        ["Numero grande (F11, F16)", "entra poca luce, tutto a fuoco da vicino a lontano"]
      ],
      trucco: "Sembra al contrario: numero f piccolo = buco grande; numero f grande = buco stretto.",
      consiglio: true,
      vedi: ["modo-a", "sfondo-sfocato", "paesaggio"]
    },
    {
      id: "tempo-spiegato",
      cat: "Luce ed esposizione",
      titolo: "Cos'è il tempo di scatto (1/1000, 1/30...)?",
      chiavi: ["cos'e il tempo di scatto", "velocita dell'otturatore", "cosa significa 1/1000", "tempo lungo o corto", "tempo veloce o lento", "frazioni di secondo"],
      breve: "È per quanto tempo resta aperto l'otturatore: decide se fermi il movimento o se viene mosso.",
      immagini: [
        { src: "img/guida/schema-tempo.svg", didascalia: "1/1000 congela chi corre; 1/15 mostra il movimento (serve treppiede)." }
      ],
      impostazioni: [
        ["Tempo veloce (1/1000, 1/500)", "congela chi corre, bambini, sport e uccelli"],
        ["Tempo medio (1/125, 1/60)", "va bene per persone ferme e passeggiate"],
        ["Tempo lento (1/15, 1 sec)", "serve il treppiede: fa venire l'acqua effetto seta e le scie"]
      ],
      trucco: "A mano libera cerca di non scendere sotto 1/60 con obiettivi normali, altrimenti la foto viene mossa.",
      consiglio: true,
      vedi: ["modo-s", "sport", "mosso"]
    },
    {
      id: "triangolo-esposizione",
      cat: "Luce ed esposizione",
      titolo: "Come lavorano insieme diaframma, tempo e ISO?",
      chiavi: ["triangolo dell'esposizione", "esposizione corretta", "diaframma tempo iso", "come si bilanciano", "regolare la luce", "rapporto tra iso diaframma tempo"],
      breve: "Sono i tre rubinetti della luce: se ne chiudi uno, un altro deve aprirsi per mantenere la foto né troppo chiara né troppo scura.",
      impostazioni: [
        ["Diaframma (F)", "regola la luce e quanto è sfocato lo sfondo"],
        ["Tempo (1/x)", "regola la luce e se fermi il movimento"],
        ["ISO", "amplifica la luce al buio, ma se esageri aggiunge grana"]
      ],
      trucco: "In Modo A con ISO AUTO scegli tu solo il diaframma: la fotocamera bilancia tempo e ISO da sola.",
      consiglio: true,
      vedi: ["modo-a", "modo-s", "iso", "iso-auto"]
    },
    {
      id: "diottria",
      cat: "Primi passi",
      titolo: "Vedo sfocato nel mirino ma la foto viene nitida",
      chiavi: ["vedo sfocato nel mirino", "regolare il mirino", "diottria", "rotellina vicino al mirino", "occhiali mirino", "mirino sfuocato"],
      breve: "Devi regolare la piccola rotellina della diottria sul lato del mirino, come gli occhiali da vista.",
      immagini: [
        { src: "img/guida/a7v-posteriore.png", didascalia: "Il numero 7 indica la rotellina di regolazione diottria sul lato del mirino (Guida Sony, pag. 44)." }
      ],
      passi: [
        "Accendi la fotocamera e guarda dentro il mirino.",
        "Gira la rotellina piccola sul lato del mirino finché le scritte e i numeri dentro al mirino non diventano perfettamente nitidi.",
        "Fatto una volta, non la tocchi più (a meno che non metti o togli gli occhiali)."
      ],
      trucco: "Questo regola solo quello che vede il tuo occhio nel mirino, non cambia la messa a fuoco della foto.",
      pagine: [168],
      vedi: ["mirino-monitor", "non-mette-a-fuoco"]
    },
    {
      id: "cibo-piatti",
      cat: "Come ottenere...",
      titolo: "Fotografare cibo e piatti al ristorante",
      chiavi: ["fotografare cibo", "foto ai piatti", "cibo al ristorante", "food photography", "foto di una torta", "piatto sfocato"],
      breve: "Usa la luce della finestra (niente flash!) e apri il diaframma per sfocare il tavolo dietro.",
      impostazioni: [
        ["Modo", "A, diaframma F2.8 o F4"],
        ["ISO", "AUTO (con tempo minimo 1/60)"],
        ["Fuoco", "AF singolo sul punto più vicino del piatto"],
        ["Luce", "vicino a una finestra, evita il flash diretto"]
      ],
      trucco: "Se i colori sembrano troppo gialli per le luci del locale, controlla il bilanciamento del bianco.",
      consiglio: true,
      vedi: ["buio-interni", "macro", "bianco"]
    },
    {
      id: "architettura",
      cat: "Come ottenere...",
      titolo: "Fotografare palazzi, chiese ed edifici dritti",
      chiavi: ["fotografare palazzi", "edifici dritti", "architettura", "chiese", "linee storte", "palazzi storti"],
      breve: "Tieni la fotocamera ben dritta con la livella e chiudi un po' il diaframma per avere tutto nitido.",
      impostazioni: [
        ["Modo", "A, diaframma F8 o F11"],
        ["ISO", "100 (o AUTO se sei dentro una chiesa)"],
        ["Schermo", "premi DISP finché vedi la livella (bolla) e la griglia"]
      ],
      trucco: "Se inclini troppo la fotocamera verso l'alto i palazzi sembrano cadere indietro: fai qualche passo indietro e tienila più dritta.",
      consiglio: true,
      vedi: ["griglia-livella", "paesaggio"]
    },
    /* ───────────── MENU PRINCIPALI A7 V ───────────── */
    {
      id: "griglia-livella",
      cat: "Primi passi",
      titolo: "Come attivo la griglia o la livella per fare foto dritte?",
      chiavi: ["griglia sullo schermo", "linea griglia", "livella elettronica", "bolla per foto dritte", "orizzonte storto", "regola dei terzi"],
      breve: "La griglia si attiva dal menu Ripresa; la livella compare premendo più volte il tasto DISP.",
      immagini: [
        { src: "img/guida/schermo-disp.png", didascalia: "Premi in alto sulla rotellina (DISP) per cambiare vista sullo schermo e mostrare la livella (Guida Sony, pag. 80)." }
      ],
      passi: [
        "Per la griglia: apri il percorso qui sotto e scegli Attiv. (puoi anche scegliere Tipo linea griglia).",
        "Per la livella: mentre inquadri, premi in alto sulla rotellina dietro (DISP) finché compare l'indicatore di livellamento (diventa verde quando è dritto)."
      ],
      dove: "MENU → Ripresa → Visualizz. ripresa → Vis. linea griglia",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 10 (Visualizz. ripresa) → Voce 1 (Vis. linea griglia)",
      trucco: "La griglia dei terzi aiuta a non mettere sempre il soggetto al centro e a tenere dritto l'orizzonte.",
      pagine: [80, 395, 396],
      vedi: ["tasti", "architettura"]
    },
    {
      id: "mirino-monitor",
      cat: "Primi passi",
      titolo: "Come passo dal mirino allo schermo dietro (o regolo la luminosità)?",
      chiavi: ["passare da mirino a schermo", "mirino o monitor", "schermo non si accende", "luminosita schermo", "luminosita monitor", "tempo soleggiato"],
      breve: "Di solito passa in automatico quando avvicini l'occhio al mirino, ma puoi forzarlo o regolare la luminosità sotto il sole.",
      passi: [
        "Per scegliere tra automatico, solo mirino o solo schermo: apri Sel. mirino/monitor.",
        "Se fuori al sole non vedi bene lo schermo: imposta Luminosità monitor su Tempo solegg."
      ],
      dove: "MENU → Impostazione → Mirino/Monitor → Sel. mirino/monitor",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 7 (Mirino/Monitor) → Voce 1 (Sel. mirino/monitor)",
      trucco: "Ricorda di rimettere Luminosità monitor su Manuale quando rientri al chiuso, altrimenti consuma più batteria.",
      pagine: [457, 553],
      vedi: ["diottria", "si-spegne"]
    },
    {
      id: "pulizia-sensore",
      cat: "Problemi",
      titolo: "Macchie scure o puntini sulle foto: come pulisco il sensore?",
      chiavi: ["pulire il sensore", "polvere sul sensore", "macchie scure sulle foto", "puntini neri nelle foto", "funzione anti polvere", "pulizia sensore"],
      breve: "La fotocamera ha una vibrazione interna per staccare la polvere, poi puoi soffiare con una pompetta.",
      passi: [
        "Controlla che la batteria sia almeno al 51%.",
        "Apri il percorso qui sotto e premi Immissione: il sensore vibra per staccare la polvere.",
        "Con la fotocamera rivolta verso il basso, togli l'obiettivo e soffia delicatamente con una pompetta ad aria (mai soffiare con la bocca)."
      ],
      dove: "MENU → Impostazione → Opzione imp. → Funz. anti-polvere → Pulizia del sensore",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 13 (Opzione imp.) → Voce 2 (Funz. anti-polvere)",
      trucco: "Non toccare mai il sensore con le dita o con panni qualsiasi.",
      pagine: [38],
      vedi: ["obiettivo"]
    },
    {
      id: "aspetto-personale",
      cat: "Luce ed esposizione",
      titolo: "Posso scegliere colori pronti o bianco e nero (Asp. personale)?",
      chiavi: ["bianco e nero", "filtri colore", "aspetto personale", "creative look", "colori piu vivaci", "foto in bianco e nero"],
      breve: "Sì: in Asp. personale trovi profili già pronti (Standard, Vivido, Ritratto, Bianco e Nero, ecc.) per le tue foto.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli un profilo (es. ST Standard, VV Vivido, BW Bianco e nero) e premi OK.",
        "Se vuoi, spingendo a destra sulla rotellina puoi regolare contrasto, saturazione e nitidezza."
      ],
      dove: "MENU → Esposizione/Colore → Colore/Tonalità → Asp. personale",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 8 (Colore/Tonalità) → Voce 2 (Asp. personale)",
      trucco: "Se scatti in RAW+JPEG, l'effetto si vede subito sul JPEG ma il RAW conserva comunque tutti i colori originali.",
      pagine: [264],
      vedi: ["raw-jpeg", "bianco"]
    },
    {
      id: "pelle-morbida",
      cat: "Come ottenere...",
      titolo: "Pelle più liscia e uniforme nei ritratti (Effetto pelle morb.)",
      chiavi: ["pelle morbida", "pelle liscia", "togliere rughe ritratto", "effetto bellezza", "levigare la pelle", "ritratto pelle uniforme"],
      breve: "Attenua leggermente imperfezioni e rughe sul viso quando la fotocamera riconosce un volto.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv. e scegli il livello: Basso, Medio o Alto."
      ],
      dove: "MENU → Esposizione/Colore → Colore/Tonalità → Effetto pelle morb.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 8 (Colore/Tonalità) → Voce 4 (Effetto pelle morb.)",
      trucco: "Funziona solo quando scatti in JPEG o HEIF (non si applica se scatti solo in RAW).",
      pagine: [272],
      vedi: ["ritratto", "raw-jpeg"]
    },
    {
      id: "rapporto-aspetto",
      cat: "File, video e telefono",
      titolo: "Foto quadrate 1:1 o panoramiche 16:9 (Rapp.aspetto)",
      chiavi: ["rapporto aspetto", "foto quadrate", "formato 16:9", "formato 3:2", "foto per instagram", "cambiare proporzioni foto"],
      breve: "Di base scatta in 3:2 (formato classico), ma puoi impostare 16:9, 4:3 o 1:1 quadrato.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli tra 3:2 (usa tutto il sensore), 4:3, 16:9 (schermo TV/telefono) o 1:1 (quadrato)."
      ],
      dove: "MENU → Ripresa → Qualità im./Reg. → Rapp.aspetto",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 1 (Qualità im./Reg.) → Voce 8 (Rapp.aspetto)",
      trucco: "Se scatti in 3:2 puoi sempre ritagliare dopo senza perdere nulla all'inizio; 16:9 e 1:1 tagliano già in ripresa.",
      pagine: [313],
      vedi: ["raw-jpeg", "ritaglio-indice"]
    },
    {
      id: "slot-registrazione",
      cat: "Primi passi",
      titolo: "Scegliere su quale scheda salvare o fare la copia doppia",
      chiavi: ["quale slot usa", "supp registraz", "imp supp registr", "salvare su due schede", "salvo su due schede insieme", "salvare su due schede insieme", "salvare su entrambe", "copia di backup schede", "slot 1 o slot 2", "registrazione simultanea", "raw su una scheda jpeg sull'altra"],
      breve: "Puoi decidere se salvare sullo Slot 1, sullo Slot 2, su entrambi insieme (copia di sicurezza) oppure separare RAW e JPEG.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Slot 1, Slot 2, Registr. simult. (copia identica su tutte e due) oppure Ordin.to registr. (formati diversi sui due slot)."
      ],
      dove: "MENU → Ripresa → Supporti → Imp. supp. registr. → Supp. registraz.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 2 (Supporti) → Voce 4 (Imp. supp. registr.: Comm. aut. sc. mult.)",
      trucco: "Per eventi importanti come cerimonie o viaggi, Registr. simult. ti mette al sicuro se una scheda si guasta.",
      pagine: [517],
      vedi: ["schede", "formattare"]
    },
    {
      id: "bracketing",
      cat: "Scatto",
      titolo: "Fare più foto con esposizioni diverse (bracketing / HDR)",
      chiavi: ["bracketing", "foto piu chiara e piu scura insieme", "hdr", "esposizione a forcella", "esp a forc cont", "salvare ombre e luci"],
      breve: "Scatta automaticamente una serie di foto (una normale, una più scura, una più chiara) per scegliere la migliore o unirle.",
      passi: [
        "Premi a sinistra sulla rotellina dietro (Modo avanzam.) e scegli Esp. a forc. cont.",
        "Con il lato destro della rotellina scegli quanti scatti fare e di quanto variare la luce.",
        "Tieni premuto il pulsante di scatto finché non ha finito tutta la serie."
      ],
      dove: "MENU → Ripresa → Modo avanzam. → Modo avanzam.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 5 (Modo avanzam.) → Voce 1 (Modo avanzam.)",
      trucco: "Utile quando hai un cielo molto luminoso e un primo piano scuro e non sei sicuro dell'esposizione.",
      pagine: [286],
      vedi: ["avanzamento", "alte-luci"]
    },
    {
      id: "intervallometro",
      cat: "Scatto",
      titolo: "Scattare foto automatiche a intervalli regolari (Funz. ripr. interv.)",
      chiavi: ["intervallometro", "scatti automatici ogni tot secondi", "ripresa intervallata", "funz ripr interv", "foto ogni 5 secondi", "sequenza automatica"],
      breve: "Fa scattare la fotocamera da sola ogni tot secondi per creare sequenze o time-lapse in alta qualità.",
      passi: [
        "Metti la fotocamera su un treppiede.",
        "Apri il percorso qui sotto, attiva Ripresa intervallata e imposta ogni quanti secondi scattare e quante foto fare.",
        "Premi il pulsante di scatto per avviare la sequenza."
      ],
      dove: "MENU → Ripresa → Modo avanzam. → Funz. ripr. interv.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 5 (Modo avanzam.) → Voce 7 (Funz. ripr. interv.)",
      trucco: "Se vuoi direttamente un video accelerato già pronto in camera, usa invece la manopola su S&Q (vedi Time-lapse).",
      pagine: [299],
      vedi: ["rallentatore"]
    },
    {
      id: "live-view",
      cat: "Luce ed esposizione",
      titolo: "Lo schermo non mostra la luminosità reale (Imp. vis. Live View)",
      chiavi: ["schermo troppo scuro in manuale", "anteprima esposizione", "live view", "imp vis live view", "non vedo cosa inquadro al buio", "schermo nero con flash"],
      breve: "Di norma lo schermo mostra la foto esattamente chiara o scura come verrà; puoi disattivarlo quando usi flash da studio o al buio.",
      passi: [
        "Apri il percorso qui sotto.",
        "Lascia Eff. imp. attivato per vedere subito l'effetto di esposizione e colori.",
        "Scegli Eff. imp. disattiv. se usi un flash da studio in manuale e lo schermo diventa troppo buio per inquadrare."
      ],
      dove: "MENU → Ripresa → Visualizz. ripresa → Imp. vis. Live View",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 10 (Visualizz. ripresa) → Voce 3 (Imp. vis. Live View)",
      trucco: "Se vedi l'icona VIEW barrata sullo schermo, la luminosità che vedi non corrisponde alla foto finale.",
      pagine: [397],
      vedi: ["modo-m", "flash"]
    },
    {
      id: "focus-peaking",
      cat: "Messa a fuoco",
      titolo: "Evidenziare a colori cosa è a fuoco in manuale (Visual. eff. cont.)",
      chiavi: ["focus peaking", "contorni colorati fuoco", "visual eff cont", "vedere cosa e a fuoco in manuale", "picco messa a fuoco", "aiuto fuoco manuale", "trovare aiuto fuoco manuale"],
      breve: "Colora di rosso, giallo o blu i bordi delle cose che sono esattamente a fuoco mentre giri l'anello sull'obiettivo.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta Vis. eff. contorno su Attiv.",
        "Scegli Col. eff. contorno (es. Rosso o Giallo, molto visibili) e Liv. eff. contorno su Medio."
      ],
      dove: "MENU → Messa a fuoco → Visual. eff. cont.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 5 (Visual. eff. cont.) → Voce 1 (Vis. eff. contorno)",
      trucco: "Fantastico per macro, stelle, o obiettivi vintage messi a fuoco a mano.",
      pagine: [228],
      vedi: ["fuoco-manuale", "ingrandimento-fuoco"]
    },
    {
      id: "ingrandimento-fuoco",
      cat: "Messa a fuoco",
      titolo: "Ingrandire l'immagine per mettere a fuoco con precisione",
      chiavi: ["ingrandire per mettere a fuoco", "ingrandisco per mettere a fuoco", "zoom messa a fuoco", "ingrandim mes fuo", "controllare fuoco da vicino", "lente ingrandimento fuoco", "fuoco preciso"],
      breve: "Ingrandisce un dettaglio sullo schermo o nel mirino mentre metti a fuoco a mano, poi torna normale quando scatti.",
      passi: [
        "Apri il percorso qui sotto (oppure tocca due volte sullo schermo durante la messa a fuoco manuale).",
        "Premi al centro del joystick per ingrandire e spostati con il joystick sul punto che vuoi nitido.",
        "Gira l'anello dell'obiettivo finché il dettaglio è perfetto, poi scatta."
      ],
      dove: "MENU → Messa a fuoco → Assis. mes. a fuo. → Ingrandim. mes. fuo.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 4 (Assis. mes. a fuo.) → Voce 2 (Ingrandim. mes. fuo.)",
      trucco: "Se attivi Ing. mes. fc. in MF, l'immagine si ingrandisce da sola appena tocchi l'anello del fuoco.",
      pagine: [222],
      vedi: ["fuoco-manuale", "focus-peaking"]
    },
    {
      id: "illuminatore-af",
      cat: "Messa a fuoco",
      titolo: "La lucina per mettere a fuoco al buio (Illuminatore AF)",
      chiavi: ["lucina davanti che si accende", "illuminatore af", "luce messa a fuoco al buio", "togliere luce rossa autofocus", "non mette a fuoco al buio"],
      breve: "Quando c'è poca luce, la fotocamera può accendere una lucina davanti per aiutare l'autofocus (puoi anche spegnerla).",
      immagini: [
        { src: "img/guida/a7v-anteriore.png", didascalia: "Il numero 6 davanti indica l'illuminatore AF / spia dell'autoscatto (Guida Sony, pag. 42)." }
      ],
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Automatico se vuoi aiuto al buio, oppure Disattiv. se dà fastidio alle persone (o a teatro/cerimonie)."
      ],
      dove: "MENU → Messa a fuoco → AF/MF → Illuminatore AF",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 1 (AF/MF) → Voce 6 (Illuminatore AF)",
      trucco: "Funziona solo in AF singolo (AF-S) o con soggetto fermo, non durante l'inseguimento in AF continuo.",
      pagine: [215],
      vedi: ["non-mette-a-fuoco", "silenzioso"]
    },
    {
      id: "occhio-dx-sx",
      cat: "Messa a fuoco",
      titolo: "Scegliere l'occhio destro o sinistro (Sel. occh. dx/sx)",
      chiavi: ["occhio destro o sinistro", "cambiare occhio a fuoco", "sel occh dx sx", "mette a fuoco l'occhio sbagliato", "scegliere quale occhio"],
      breve: "Puoi decidere se la fotocamera deve agganciare l'occhio destro, il sinistro o scegliere in automatico.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Automatico (di solito prende l'occhio più vicino a te), Occhio destro oppure Occhio sinistro."
      ],
      dove: "MENU → Messa a fuoco → Ricon. soggetto → Sel. occh. dx/sx",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 3 (Ricon. soggetto) → Voce 4 (Sel. occh. dx/sx)",
      trucco: "Nei ritratti di profilo, scegli l'occhio più vicino all'obiettivo.",
      pagine: [178],
      vedi: ["occhio", "ritratto"]
    },
    {
      id: "touch-tattile",
      cat: "Primi passi",
      titolo: "Toccare lo schermo per mettere a fuoco o scattare (Funzionamen. tattile)",
      chiavi: ["touch screen", "toccare lo schermo", "mettere a fuoco col dito", "scattare toccando lo schermo", "disattivare touch", "funzionamento tattile"],
      breve: "Puoi usare lo schermo come un telefono per scegliere dove mettere a fuoco, seguire un soggetto o scattare.",
      passi: [
        "Apri il percorso qui sotto per attivare o disattivare le funzioni touch.",
        "Sullo schermo di ripresa, l'icona in alto a destra ti fa scegliere tra Messa a fuoco tattile, Inseguim. tattile o Otturatore tattile."
      ],
      dove: "MENU → Impostazione → Funzion. tattile → Funzionamen. tattile",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 5 (Funzion. tattile) → Voce 1 (Funzionamen. tattile)",
      trucco: "Se tocchi lo schermo per sbaglio col naso mentre guardi nel mirino, puoi disattivare il touch qui.",
      pagine: [334],
      vedi: ["fuoco-area", "inseguimento"]
    },
    {
      id: "revis-autom",
      cat: "Primi passi",
      titolo: "Vedere subito la foto appena scattata sullo schermo (Revis.autom.)",
      chiavi: ["vedere subito la foto", "anteprima dopo scatto", "revisione automatica", "quanto resta la foto sullo schermo", "non vedo la foto appena fatta"],
      breve: "Puoi scegliere se vedere la foto appena scattata per 2, 5 o 10 secondi, oppure passare subito allo scatto successivo.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli 2 sec., 5 sec., 10 sec. oppure Disattiv."
      ],
      dove: "MENU → Impostazione → Opzione visualiz. → Revis.autom.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 8 (Opzione visualiz.) → Voce 7 (Revis.autom.)",
      trucco: "Mettere 2 sec. è comodo per controllare al volo; Disattiv. fa risparmiare batteria e ti lascia subito pronto a riscattare.",
      pagine: [393],
      vedi: ["rivedere-cancellare"]
    },
    {
      id: "suoni-bip",
      cat: "Primi passi",
      titolo: "Togliere il 'bip' quando mette a fuoco o si accende",
      chiavi: ["togliere il bip", "tolgo il bip", "bip quando mette a fuoco", "disattivare suoni", "suono messa a fuoco", "segnali audio", "bip fastidioso", "suono accensione"],
      breve: "Puoi spegnere i suoni elettronici di messa a fuoco, autoscatto e accensione senza dover cambiare tipo di otturatore.",
      passi: [
        "Per il bip di messa a fuoco e autoscatto: apri Segnali audio (ripr.) e scegli Disattiv.",
        "Per il suono quando accendi o spegni: apri Segnale audio (i./f.) e scegli Disattiv."
      ],
      dove: "MENU → Impostazione → Opzione suono → Segnali audio (ripr.)",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 10 (Opzione suono) → Voce 3 (Segnali audio (ripr.))",
      trucco: "In AF continuo (AF-C) il bip di messa a fuoco non suona mai. Con Modo silenzioso attivo tutti i bip si spengono da soli.",
      pagine: [576, 577],
      vedi: ["silenzioso"]
    },
    {
      id: "blocco-comandi",
      cat: "Problemi",
      titolo: "Bloccare ghiere e manopole per non spostarle per sbaglio",
      chiavi: ["bloccare ghiera", "bloccare manopole", "sposto le impostazioni per sbaglio", "blocco tasti", "blocco parti operaz", "tenere premuto fn"],
      breve: "Puoi bloccare manopole, rotellina e joystick tenendo premuto il tasto Fn.",
      passi: [
        "Apri il percorso qui sotto e scegli cosa vuoi bloccare (es. Man.la+ Rotella oppure Tutti).",
        "Durante l'uso, tieni premuto il tasto Fn finché sullo schermo appare 'Bloccata.'.",
        "Per sbloccare, tieni premuto di nuovo Fn."
      ],
      dove: "MENU → Impostazione → Personalizz. man. → Blocco parti operaz.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 4 (Personalizz. man.) → Voce 6 (Blocco parti operaz.)",
      trucco: "Per bloccare quasi tutto subito, tieni premuti insieme MENU e Fn per 5 secondi.",
      pagine: [454],
      vedi: ["tasti", "menu-fn"]
    },
    {
      id: "proteggi-foto",
      cat: "Primi passi",
      titolo: "Proteggere le foto preferite per non cancellarle (Proteggi)",
      chiavi: ["proteggere foto", "non cancellare per sbaglio", "lucchetto sulle foto", "bloccare foto", "togliere protezione foto"],
      breve: "Mette un lucchetto sulle foto scelte così non possono essere eliminate col tasto cestino.",
      passi: [
        "Apri il percorso qui sotto (oppure mentre guardi una foto premi il tasto C3, che di base fa questo).",
        "Scegli le foto da proteggere e conferma."
      ],
      dove: "MENU → Riproduzione → Selez./Promem. → Proteggi",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 3 (Selez./Promem.) → Voce 1 (Proteggi)",
      trucco: "Attenzione: la formattazione della scheda cancella comunque tutto, anche le foto protette!",
      pagine: [494],
      vedi: ["rivedere-cancellare", "formattare"]
    },
    {
      id: "ritaglio-indice",
      cat: "Primi passi",
      titolo: "Ritagliare una foto o vederne tante insieme (Ritaglio / Indice)",
      chiavi: ["ritagliare una foto", "tagliare foto in camera", "vedere tante foto insieme", "indice immagini", "griglia foto scattate", "sfogliare tante foto"],
      breve: "In riproduzione puoi vedere 9 o 30 foto alla volta per trovarle prima, e puoi ritagliare una foto JPEG salvandone una copia.",
      passi: [
        "Per vedere tante foto insieme: premi Play, poi usa Indice immagini (o pizzica verso l'interno sullo schermo).",
        "Per ritagliare un JPEG: apri MENU → Riproduzione → Modifica → Ritaglio, scegli la foto e inquadra il taglio."
      ],
      dove: "MENU → Riproduzione → Opzione ripr. → Indice immagini",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 7 (Opzione ripr.) → Voce 1 (Indice immagini)",
      trucco: "Il ritaglio salva una foto nuova e lascia intatto l'originale; non funziona sui file RAW.",
      pagine: [483, 501],
      vedi: ["rivedere-cancellare", "raw-jpeg"]
    },
    {
      id: "iso-alta-nr",
      cat: "Luce ed esposizione",
      titolo: "Ridurre il rumore ad alti ISO nella fotocamera (ISO alta NR)",
      chiavi: ["riduzione rumore iso", "iso alta nr", "ridurre rumore in camera", "ridurre grana menu", "ridurre disturbo alti iso"],
      breve: "Ammorbidisce la grana nelle foto JPEG scattate con ISO molto alti.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Normale (standard) o Basso (più dettagli, meno effetto 'plastica') oppure Disattiv."
      ],
      dove: "MENU → Ripresa → Qualità im./Reg. → ISO alta NR",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 1 (Qualità im./Reg.) → Voce 13 (ISO alta NR)",
      trucco: "Agisce sui file JPEG/HEIF; se scatti in RAW puoi pulire la grana molto meglio al computer.",
      pagine: [391],
      vedi: ["grana", "iso", "raw-jpeg"]
    },
    {
      id: "scatta-senza-ob",
      cat: "Problemi",
      titolo: "Scattare con obiettivi manuali senza contatti (Scatta senza ob.)",
      chiavi: ["scatta senza obiettivo", "obiettivo manuale vintage", "adattatore obiettivo vecchio", "non scatta con lente manuale", "telescopio", "scatta senza ob"],
      breve: "Di base la fotocamera blocca lo scatto se non riconosce un obiettivo elettronico: qui lo sblocchi.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Abilita."
      ],
      dove: "MENU → Ripresa → Scatto/Silenz. → Scatta senza ob.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 7 (Scatto/Silenz.) → Voce 5 (Scatta senza ob.)",
      trucco: "Con obiettivi completamente manuali dovrai regolare diaframma sull'obiettivo e messa a fuoco a mano.",
      pagine: [356],
      vedi: ["non-scatta", "focus-peaking"]
    },
    {
      id: "scatta-senza-scheda",
      cat: "Problemi",
      titolo: "Evitare di scattare senza scheda inserita (Scatta senza scheda)",
      chiavi: ["scatta senza scheda", "senza scheda sd", "evitare di scattare senza scheda", "ho scattato senza sd", "bloccare scatto senza memoria", "avviso nessuna scheda", "scatta a vuoto"],
      breve: "Impedisce alla fotocamera di scattare a vuoto quando ti sei dimenticato la scheda di memoria a casa.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Disabilita: così se manca la scheda non ti fa scattare e te ne accorgi subito."
      ],
      dove: "MENU → Ripresa → Scatto/Silenz. → Scatta senza scheda",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 7 (Scatto/Silenz.) → Voce 6 (Scatta senza scheda)",
      trucco: "Tienilo sempre su Disabilita per non rischiare di fare un'intera uscita convinto di salvare le foto.",
      pagine: [357],
      vedi: ["schede", "non-scatta"]
    },
    {
      id: "otturatore-prima-tendina",
      cat: "Scatto",
      titolo: "Cos'è 'Ottur. a tend. ant. el.' e quando disattivarlo?",
      chiavi: ["otturatore prima tendina", "tendina anteriore elettronica", "ottur a tend ant el", "cerchi sfocati tagliati", "bokeh tagliato", "luminosita disomogenea"],
      breve: "Riduce il ritardo quando premi il pulsante, ma con tempi velocissimi e diaframmi molto aperti può tagliare i cerchi dello sfocato.",
      passi: [
        "Lascialo su Attiv. nell'uso normale di tutti i giorni.",
        "Se usi tempi molto veloci (es. 1/4000) a F1.4 o F1.8 e vedi lo sfocato tagliato, imposta su Disattiv. oppure usa Ottur.re elettron."
      ],
      dove: "MENU → Ripresa → Scatto/Silenz. → Ottur. a tend. ant. el.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 7 (Scatto/Silenz.) → Voce 3 (Ottur. a tend. ant. el.)",
      trucco: "Disattivalo anche se monti obiettivi di altre marche con adattatore e vedi la foto esposta a metà.",
      pagine: [355],
      vedi: ["silenzioso", "sfondo-sfocato"]
    },
    /* ───────────── TECNICHE FOTOGRAFICHE ───────────── */
    {
      id: "panning",
      cat: "Come ottenere...",
      titolo: "Panning: soggetto nitido e sfondo mosso dalla velocità",
      chiavi: ["panning", "effetto velocita", "auto in corsa sfondo mosso", "ciclista sfondo mosso", "seguire soggetto con tempo lento", "sfondo scia soggetto fermo"],
      breve: "Segui il soggetto in movimento ruotando con la fotocamera mentre scatti con un tempo lento.",
      impostazioni: [
        ["Modo", "S"],
        ["Tempo", "1/30 o 1/60 per bici e persone; 1/60 – 1/125 per auto e moto"],
        ["ISO", "AUTO (o 100 se c'è molto sole)"],
        ["Fuoco", "AF continuo (AF-C) + Inseguimento"],
        ["Scatto", "raffica Mid o Hi, SteadyShot acceso"]
      ],
      trucco: "Inizia a seguire il soggetto già prima di premere il pulsante e continua il movimento anche dopo lo scatto, come nel tennis.",
      consiglio: true,
      vedi: ["modo-s", "inseguimento", "raffica"]
    },
    {
      id: "high-key",
      cat: "Come ottenere...",
      titolo: "Foto High Key: luminose, chiare e ariose",
      chiavi: ["high key", "foto high key", "foto molto luminosa", "sfondo bianco luminoso", "stile luminoso etereo", "ritratto sfondo bianco"],
      breve: "Tutta la foto è dominata da toni molto chiari e bianchi, senza ombre pesanti.",
      impostazioni: [
        ["Modo", "A (F2.8–F4 per ritratti) o M"],
        ["Esposizione", "compensazione da +1 a +2 (sposta l'istogramma a destra)"],
        ["Zebre", "attive su 100+ per controllare che il viso non si bruci"],
        ["Scena", "sfondo bianco o molto luminoso, soggetto illuminato frontalmente da una finestra"]
      ],
      trucco: "Lo sfondo può diventare bianco puro, ma il viso del soggetto deve mantenere i dettagli su occhi e labbra.",
      consiglio: true,
      vedi: ["compensazione", "zebre", "istogramma"]
    },
    {
      id: "low-key",
      cat: "Come ottenere...",
      titolo: "Foto Low Key: soggetto illuminato su sfondo scuro",
      chiavi: ["low key", "foto low key", "sfondo nero drammatico", "ritratto sfondo scuro", "luce laterale drammatica", "foto scura artistica"],
      breve: "Tutta la foto è scura e solo una parte del soggetto è colpita da una luce decisa.",
      impostazioni: [
        ["Modo", "M o A"],
        ["Esposizione", "compensazione da −1 a −2 (oppure Modo mis.esp. su Spot o Highlight sul viso)"],
        ["ISO", "100 – 400"],
        ["Scena", "stanza buia con una sola finestra o lampada laterale; tieni il soggetto lontano dallo sfondo"]
      ],
      trucco: "Più il soggetto è vicino alla luce e lontano dal muro dietro, più lo sfondo verrà nero naturalmente.",
      consiglio: true,
      vedi: ["misurazione", "compensazione", "controluce"]
    },
    {
      id: "ora-blu-oro",
      cat: "Come ottenere...",
      titolo: "Ora d'oro (Golden Hour) e Ora blu (Blue Hour)",
      chiavi: ["ora blu", "blue hour", "ora d'oro", "golden hour", "luce calda prima del tramonto", "cielo blu dopo il tramonto"],
      breve: "I due momenti magici del giorno: luce dorata e morbida prima del tramonto, cielo blu intenso subito dopo.",
      impostazioni: [
        ["Ora d'oro (ritratti)", "A F2–F4, ISO AUTO, soggetto con il sole di lato o dietro"],
        ["Ora blu (città/paesaggi)", "A F8, ISO 100 su treppiede, autoscatto 2 sec, SteadyShot spento"],
        ["Bilanc. bianco", "Luce giorno (così non annulla il caldo dell'ora d'oro né il blu dell'ora blu)"]
      ],
      trucco: "Nell'ora blu le luci dei lampioni e dei palazzi si accendono mentre il cielo ha ancora colore: è il momento migliore per le città.",
      consiglio: true,
      vedi: ["tramonto", "notte-citta", "bianco"]
    },
    {
      id: "nebbia-pioggia",
      cat: "Come ottenere...",
      titolo: "Fotografare con nebbia, foschia o pioggia",
      chiavi: ["nebbia", "foschia", "pioggia", "gocce di pioggia", "foto sotto la pioggia", "maltempo"],
      breve: "Con la nebbia schiarisci leggermente per non farla venire grigia; con la pioggia scegli se congelare le gocce o mostrarne le scie.",
      impostazioni: [
        ["Nebbia", "A F5.6–F8, compensazione +0,7 / +1, mettere a fuoco un albero o palo vicino"],
        ["Gocce ferme", "S 1/1000, ISO AUTO"],
        ["Scie di pioggia", "S 1/60, ISO AUTO, controluce su uno sfondo scuro"]
      ],
      trucco: "La A7 V resiste a polvere e umidità ma non è subacquea: usa una copertura antipioggia e asciugala appena rientri.",
      consiglio: true,
      vedi: ["neve-spiaggia", "non-mette-a-fuoco"]
    },
    {
      id: "mosso-creativo",
      cat: "Come ottenere...",
      titolo: "Mosso creativo: mostrare il movimento (folla, ballo, treni)",
      chiavi: ["mosso creativo", "effetto mosso voluto", "persone mosse sfondo fermo", "scia persone", "foto movimento artistico"],
      breve: "Tieni fermo lo sfondo col treppiede e lascia che chi cammina o balla diventi una scia morbida.",
      impostazioni: [
        ["Modo", "S"],
        ["Tempo", "da 1/8 a 1/2 secondo"],
        ["ISO", "100"],
        ["Extra", "treppiede + SteadyShot spento, autoscatto 2 sec"]
      ],
      trucco: "Funziona benissimo se c'è una persona ferma al centro (nitida) e la folla intorno che si muove.",
      consiglio: true,
      vedi: ["modo-s", "acqua-seta", "scie"]
    },
    {
      id: "street-photography",
      cat: "Come ottenere...",
      titolo: "Street photography: foto spontanee in strada",
      chiavi: ["street photography", "foto in strada", "fotografia di strada", "foto spontanee", "passanti"],
      breve: "Fotocamera pronta, scatto silenzioso e tempi abbastanza veloci per cogliere l'attimo al volo.",
      impostazioni: [
        ["Modo", "A (F5.6) oppure S (1/250 – 1/500)"],
        ["ISO", "AUTO (con ISO AUTO Min. VO su 1/250 se usi il modo A)"],
        ["Fuoco", "AF continuo, area Ampia, riconoscimento Umano"],
        ["Otturatore", "Ottur.re elettron. (silenzioso) per non dare nell'occhio"]
      ],
      trucco: "Usa lo schermo inclinato all'altezza della vita per inquadrare in modo discreto senza puntare la fotocamera in faccia.",
      consiglio: true,
      vedi: ["silenzioso", "iso-minimo-tempo", "viaggio"]
    },
    {
      id: "riflessi-acqua",
      cat: "Come ottenere...",
      titolo: "Fotografare riflessi su acqua, pozzanghere o vetri",
      chiavi: ["riflessi", "pozzanghera", "riflesso nell'acqua", "vetrine", "specchio d'acqua", "foto riflesso"],
      breve: "Avvicina l'obiettivo il più possibile alla superficie dell'acqua e metti a fuoco il soggetto riflesso.",
      impostazioni: [
        ["Modo", "A, F5.6 o F8"],
        ["ISO", "100 o AUTO"],
        ["Fuoco", "AF singolo o Spot sul soggetto dentro il riflesso (non sul bordo della pozzanghera)"],
        ["Schermo", "inclina il monitor verso l'alto per inquadrare rasoterra"]
      ],
      trucco: "Con le pozzanghere, capovolgi quasi la fotocamera tenendo l'obiettivo a due dita dall'acqua: il riflesso diventa enorme.",
      consiglio: true,
      vedi: ["paesaggio", "fuoco-area"]
    },
    {
      id: "iperfocale",
      cat: "Messa a fuoco",
      titolo: "Tutto nitido da vicino all'orizzonte (distanza iperfocale)",
      chiavi: ["iperfocale", "tutto nitido primo piano sfondo", "profondita di campo massima", "fuoco paesaggio vicino lontano", "mettere a fuoco a un terzo"],
      breve: "Non mettere a fuoco sull'orizzonte: metti a fuoco a circa un terzo della scena e chiudi a F8 o F11.",
      impostazioni: [
        ["Obiettivo", "grandangolo (es. 16–35 mm)"],
        ["Modo", "A, diaframma F8 o F11"],
        ["Fuoco", "AF singolo su un punto a circa un terzo dal basso della foto"]
      ],
      trucco: "Evita di chiudere oltre F16 perché la foto perde un po' di nitidezza (diffrazione). Puoi controllare col Focus Peaking.",
      consiglio: true,
      vedi: ["paesaggio", "diaframma-spiegato", "focus-peaking"]
    },
    {
      id: "lunga-esposizione-giorno",
      cat: "Come ottenere...",
      titolo: "Lunga esposizione di giorno (nuvole e acqua mossi con filtro ND)",
      chiavi: ["lunga esposizione di giorno", "filtro nd", "nuvole mosse", "mare effetto seta di giorno", "esposizione lunga con sole"],
      breve: "Di giorno c'è troppa luce per tempi lunghi: serve un filtro ND scuro davanti all'obiettivo.",
      impostazioni: [
        ["Accessorio", "filtro ND (es. ND64 o ND1000) avvitato sull'obiettivo + treppiede"],
        ["Modo", "M, F8 o F11, ISO 100"],
        ["Tempo", "da 2 a 30 secondi (o BULB se serve di più)"],
        ["Extra", "SteadyShot spento, autoscatto 2 sec"]
      ],
      trucco: "Metti a fuoco PRIMA di montare il filtro ND scuro, poi passa a fuoco manuale (MF) così non si sposta più mentre scatti.",
      consiglio: true,
      vedi: ["acqua-seta", "fuoco-manuale", "stabilizzatore"]
    },
    /* ───────────── NATURA, MONTAGNA E VIAGGI ───────────── */
    {
      id: "paesaggio-montagna-lago",
      cat: "Come ottenere...",
      titolo: "Paesaggio di montagna o con un lago",
      chiavi: ["paesaggio montano", "paesaggio di montagna", "montagna", "lago", "fotografare un lago", "montagna e lago", "vette e montagne", "riflesso sul lago"],
      breve: "Diaframma chiuso per avere nitide sia le rocce vicine che le cime lontane, tenendo d'occhio il cielo e i riflessi sull'acqua.",
      impostazioni: [
        ["Modo", "A, diaframma F8 o F11"],
        ["ISO", "100 (o AUTO se c'è vento e tieni la fotocamera in mano)"],
        ["Fuoco", "AF singolo su un punto a circa un terzo dal basso della foto"],
        ["Esposizione", "−0,3 / −0,7 se c'è neve sulle cime o cielo molto luminoso"],
        ["Luce difficile", "se le valli sono scure e le cime chiare, usa il bracketing (Esp. a forc. cont.)"],
        ["Formato", "RAW"]
      ],
      trucco: "Sul lago al mattino presto l'acqua è piatta come uno specchio; un filtro polarizzatore sull'obiettivo toglie i riflessi abbaglianti e fa risaltare il blu del cielo.",
      consiglio: true,
      vedi: ["iperfocale", "bracketing", "riflessi-acqua"]
    },
    {
      id: "bosco-autunno",
      cat: "Come ottenere...",
      titolo: "Fotografare un bosco, alberi o foliage in autunno",
      chiavi: ["bosco", "foresta", "alberi", "foliage", "foglie autunnali", "autunno nel bosco", "raggi di sole tra gli alberi"],
      breve: "Sotto gli alberi c'è meno luce: usa un bilanciamento del bianco caldo per non spegnere i colori delle foglie.",
      impostazioni: [
        ["Modo", "A, F5.6 – F8"],
        ["ISO", "AUTO (oppure 100 con treppiede e SteadyShot spento)"],
        ["Bilanc. bianco", "Ombra o Nuvoloso (rende più vivi gialli, rossi e arancioni)"],
        ["Esposizione", "−0,3 se filtrano raggi di sole tra i rami"]
      ],
      trucco: "Le giornate leggermente nuvolose o con un po' di foschia sono le migliori nel bosco: niente ombre dure e colori molto più pieni.",
      consiglio: true,
      vedi: ["bianco", "nebbia-pioggia", "paesaggio-montagna-lago"]
    },
    {
      id: "mare-onde",
      cat: "Come ottenere...",
      titolo: "Fotografare il mare: onde ferme o acqua morbida",
      chiavi: ["mare", "onde del mare", "fotografare il mare", "onde sugli scogli", "mare mosso", "schizzi sugli scogli"],
      breve: "Scegli tu: tempo velocissimo per congelare gli schizzi sugli scogli, oppure tempo lento per rendere l'acqua morbida.",
      impostazioni: [
        ["Onde e schizzi fermi", "Modo S, tempo 1/1000 – 1/2000, ISO AUTO, raffica"],
        ["Acqua morbida (scogli)", "Modo M o S su treppiede, F11, ISO 100, tempo 1/2 – 2 sec (filtro ND se c'è sole)"],
        ["Esposizione", "−0,3 / −0,7 se c'è tanta schiuma bianca al sole"]
      ],
      trucco: "Tieni sempre un panno morbido nello zaino e non cambiare mai obiettivo vicino al mare se c'è vento: la salsedine sporca subito il sensore.",
      consiglio: true,
      vedi: ["lunga-esposizione-giorno", "neve-spiaggia", "acqua-seta"]
    },
    {
      id: "fauna-montagna",
      cat: "Come ottenere...",
      titolo: "Animali selvatici lontani (camosci, cervi, aquile)",
      chiavi: ["animali selvatici", "camoscio", "cervo", "aquila", "fauna in montagna", "animali lontani", "fotografare fauna"],
      breve: "Teleobiettivo, tempo molto veloce per evitare il mosso e riconoscimento soggetto impostato su Animale o Volatile.",
      impostazioni: [
        ["Modo", "S"],
        ["Tempo", "almeno 1/1000 (1/2000 per uccelli in volo)"],
        ["ISO", "AUTO (fino a 6400–12800 se sei all'alba o al tramonto)"],
        ["Fuoco", "AF continuo (AF-C) + Inseguimento + Ricon. sogg. su Animale o Volatile"],
        ["Scatto", "raffica Hi e Pre-acquisizione attiva se aspetti che si muova"]
      ],
      trucco: "Usa l'otturatore elettronico silenzioso: in montagna il rumore dell'otturatore meccanico spaventa gli animali al primo scatto.",
      consiglio: true,
      vedi: ["animali", "silenzioso", "pre-acquisizione"]
    },
    {
      id: "raggi-sole-stella",
      cat: "Come ottenere...",
      titolo: "Effetto stella sul sole o sui lampioni (starburst)",
      chiavi: ["effetto stella sul sole", "raggi di sole a stella", "starburst", "lampioni a stella", "sole tra le montagne", "luce a stella"],
      breve: "Chiudi molto il diaframma e fai spuntare appena il sole dietro una cima, un albero o uno spigolo.",
      impostazioni: [
        ["Modo", "A (o M)"],
        ["Diaframma", "F11, F14 o F16"],
        ["ISO", "100"],
        ["Esposizione", "−0,7 / −1,3 per non bruciare attorno al sole"]
      ],
      trucco: "L'effetto stella viene molto più netto se il sole è semi-nascosto dal bordo di una montagna o da un ramo. Non guardare mai il sole diretto nel mirino ottico: usa lo schermo.",
      consiglio: true,
      vedi: ["tramonto", "controluce", "paesaggio-montagna-lago"]
    },
    {
      id: "chiese-musei",
      cat: "Come ottenere...",
      titolo: "Dentro chiese, castelli o musei (poca luce e silenzio)",
      chiavi: ["dentro una chiesa", "interno chiesa", "museo", "castello", "foto al chiuso senza flash", "luoghi silenziosi poca luce"],
      breve: "Niente flash e niente rumore: otturatore elettronico silenzioso, diaframma aperto e stabilizzatore acceso.",
      impostazioni: [
        ["Modo", "A (diaframma più aperto possibile, es. F1.8–F4) o S (1/60)"],
        ["ISO", "AUTO (fino a 6400–12800)"],
        ["Otturatore", "Ottur.re elettron. (silenzioso) e Illuminatore AF su Disattiv."],
        ["Stabilizzatore", "SteadyShot acceso; se c'è sfarfallio delle luci LED attiva Anti-flicker"]
      ],
      trucco: "Se ti appoggi con i gomiti al busto o a una colonna riesci a scattare nitido anche a 1/30 o 1/15 con gli ISO più bassi.",
      consiglio: true,
      vedi: ["silenzioso", "illuminatore-af", "buio-interni"]
    },
    /* ───────────── CONTROLLI RAPIDI E DUBBI DA NEOFITA ───────────── */
    {
      id: "controllo-prima-di-uscire",
      cat: "Primi passi",
      titolo: "Prima di uscire: controllo lampo in 30 secondi",
      chiavi: ["cosa controllo prima di uscire", "controllo prima di scattare", "checklist uscita", "preparare fotocamera prima di uscire", "errori da non fare prima di scattare", "impostazioni da controllare"],
      breve: "Cinque controlli veloci per non rovinare un'intera uscita per un'impostazione dimenticata dal giorno prima.",
      impostazioni: [
        ["1. Batteria e scheda", "controlla carica e che la scheda SD sia dentro lo Slot 1"],
        ["2. Manopola del modo", "su A (o su 1, se hai salvato le tue preferite)"],
        ["3. ISO", "rimetti su ISO AUTO (non lasciarli fissi a 6400 dalla sera prima)"],
        ["4. Compensazione (manopola R)", "rimetti su 0 (non lasciarla a −1.7 dal tramonto)"],
        ["5. Fuoco e scatto", "AF continuo (non MF) e scatto Singolo (non autoscatto 10s)"]
      ],
      trucco: "Se ti abitui a controllare questi 5 punti appena accendi la A7 V, non sbagli mai una gita.",
      consiglio: true,
      vedi: ["inizio", "memorie", "scatta-senza-scheda"]
    },
    {
      id: "rotellina-bloccata",
      cat: "Problemi",
      titolo: "La manopola destra dietro (R) è bloccata e non gira!",
      chiavi: ["rotellina bloccata", "manopola destra non gira", "manopola r bloccata", "non riesco a girare la ghiera compensazione", "sbloccare manopola posteriore"],
      breve: "È normale: quella manopola ha un tasto di blocco al centro per non spostarla per sbaglio.",
      passi: [
        "Premi una volta il tasto piccolo al centro della manopola posteriore R.",
        "Quando il tasto è sollevato e vedi la linea bianca, la manopola è sbloccata e gira.",
        "Quando hai finito, puoi ripremerlo per bloccarla di nuovo."
      ],
      trucco: "Se invece sono bloccate tutte le ghiere insieme, tieni premuto il tasto Fn (o MENU + Fn per 5 secondi) per sbloccare tutto.",
      pagine: [47, 454],
      vedi: ["tasti", "compensazione", "blocco-comandi"]
    },
    {
      id: "esposimetro-mm",
      cat: "Luce ed esposizione",
      titolo: "Cos'è la scala −2 .. 0 .. +2 in basso sullo schermo (M.M.)?",
      chiavi: ["scala -2 0 +2", "indicatore mm", "misurato manualmente", "cosa vuol dire m m", "esposimetro in manuale", "numerino che lampeggia in basso"],
      breve: "È l'esposimetro quando scatti in Modo M: ti dice se la foto sta venendo troppo scura (−), giusta (0) o troppo chiara (+).",
      immagini: [
        { src: "img/guida/schema-esposizione.svg", didascalia: "0 indica esposizione equilibrata; verso + è più chiara, verso − è più scura." }
      ],
      impostazioni: [
        ["Verso − (es. −1.7)", "foto scura: apri il diaframma, rallenta il tempo o alza gli ISO"],
        ["Su 0", "luce equilibrata secondo la fotocamera"],
        ["Verso + (es. +1.3)", "foto chiara o bruciata: chiudi il diaframma o velocizza il tempo"]
      ],
      trucco: "Se in Modo M hai impostato ISO AUTO, la scritta M.M. non compare perché ci pensa la fotocamera a portare la luce sullo zero.",
      pagine: [143],
      vedi: ["modo-m", "compensazione", "istogramma"]
    },
    {
      id: "schermo-diverso-telefono",
      cat: "Problemi",
      titolo: "Sul display della fotocamera è bella, sul telefono sembra diversa",
      chiavi: ["foto diversa sul telefono", "schermo troppo luminoso", "sul monitor della camera sembra piu chiara", "colori diversi sul pc", "luminosita display inganna"],
      breve: "Lo schermo della fotocamera può ingannare se è regolato troppo luminoso (es. su Tempo soleggiato) o se guardi l'anteprima di un file RAW.",
      passi: [
        "Al chiuso imposta Luminosità monitor su Manuale, non lasciarla su Tempo solegg.",
        "Per giudicare la luce vera, fidati dell'istogramma più che dei tuoi occhi sullo schermo.",
        "Ricorda che i file RAW sul PC o telefono appaiono più piatti finché non li regoli (i JPEG sono già pronti)."
      ],
      dove: "MENU → Impostazione → Mirino/Monitor → Luminosità monitor",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 7 (Mirino/Monitor) → Voce 2 (Luminosità monitor)",
      pagine: [307, 553],
      vedi: ["mirino-monitor", "istogramma", "raw-jpeg"]
    },
    {
      id: "backup-impostazioni",
      cat: "Primi passi",
      titolo: "Salvare tutte le impostazioni sulla scheda (Salv./Caric. impost.)",
      chiavi: ["salvare configurazione su scheda", "salvo impostazioni sulla scheda", "salvare impostazioni sulla scheda sd", "backup impostazioni", "salv caric impost", "non perdere i menu impostati", "caricare impostazioni salvate"],
      breve: "Quando hai sistemato menu, tasti e memorie come ti piacciono, puoi salvarli su un file nella scheda SD.",
      passi: [
        "Inserisci una scheda nello Slot 1 e apri il percorso qui sotto.",
        "Scegli Salvare per creare una copia di sicurezza sulla scheda.",
        "Se in futuro fai un reset o pasticci qualcosa, torna qui e scegli Caricare."
      ],
      dove: "MENU → Impostazione → Reim./Salva imp. → Salv./Caric. impost.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 2 (Reim./Salva imp.) → Voce 2 (Salv./Caric. impost.)",
      trucco: "Nota: se poi formatti quella scheda SD, il file di backup sparisce insieme alle foto. Conservalo su una scheda di scorta o copialo sul PC.",
      pagine: [592],
      vedi: ["reset", "memorie", "tasti-personalizzati"]
    },
    /* ───────────── ALTRE FUNZIONI UFFICIALI DEL MANUALE A7 V ───────────── */
    {
      id: "compensazione-obiettivo",
      cat: "Luce ed esposizione",
      titolo: "Correzione automatica dell'obiettivo (Compens. obiet.)",
      chiavi: ["compensazione obiettivo", "compens obiet", "vignettatura angoli scuri", "distorsione obiettivo", "aberrazione cromatica", "correggere bordi scuri"],
      breve: "Corregge automaticamente gli angoli scuri (ombreggiatura), i bordi colorati e la distorsione degli obiettivi Sony.",
      passi: [
        "Apri il percorso qui sotto.",
        "Lascia Ombreggiatura, Aberraz. crom. e Distorsione su Automatico."
      ],
      dove: "MENU → Ripresa → Qualità im./Reg. → Compens. obiet.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 1 (Qualità im./Reg.) → Voce 16 (Compens. obiet.)",
      trucco: "Agisce sui file JPEG/HEIF; per i file RAW la correzione è salvata come dato utile per i programmi sul PC.",
      pagine: [389],
      vedi: ["raw-jpeg", "quale-obiettivo"]
    },
    {
      id: "spazio-colore",
      cat: "File, video e telefono",
      titolo: "Spazio colore: scelgo sRGB o AdobeRGB?",
      chiavi: ["spazio colore", "srgb o adobergb", "adobergb", "srgb", "colori spenti sul telefono", "profilo colore foto"],
      breve: "Per telefono, web e stampe normali usa sempre sRGB; AdobeRGB serve solo a chi stampa in tipografia professionale.",
      passi: [
        "Apri il percorso qui sotto.",
        "Lascia sRGB (impostazione predefinita): i colori saranno giusti su tutti i telefoni e schermi."
      ],
      dove: "MENU → Ripresa → Qualità im./Reg. → Spazio colore",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 1 (Qualità im./Reg.) → Voce 15 (Spazio colore)",
      trucco: "Se metti AdobeRGB per sbaglio e guardi le foto sul telefono, i colori sembrano più spenti.",
      pagine: [316],
      vedi: ["raw-jpeg", "telefono"]
    },
    {
      id: "hdr-raw-composito",
      cat: "Scatto",
      titolo: "Ripresa per HDR multi-scatto (Imp. Ripr. per HDR)",
      chiavi: ["imp ripr per hdr", "ripr raw comp", "hdr raw composito", "4 8 16 scatti raw", "gamma dinamica estrema", "unire scatti hdr al pc"],
      breve: "Scatta in sequenza 4, 8 o 16 foto RAW a esposizioni diverse da unire poi al computer con Imaging Edge Desktop.",
      passi: [
        "Metti la fotocamera su un treppiede.",
        "Apri il percorso qui sotto e imposta Ripresa per HDR su Attiv.",
        "Scegli il numero di scatti (4, 8 o 16) e premi il pulsante di scatto."
      ],
      dove: "MENU → Ripresa → Ripr. RAW comp. → Imp. Ripr. per HDR",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 6 (Ripr. RAW comp.) → Voce 2 (Imp. Ripr. per HDR)",
      trucco: "La fotocamera non unisce i RAW da sola: per fonderli serve Imaging Edge Desktop sul PC. Se vuoi qualcosa di più rapido, usa il Bracketing.",
      pagine: [303],
      vedi: ["bracketing", "raw-jpeg"]
    },
    {
      id: "copyright-exif",
      cat: "File, video e telefono",
      titolo: "Mettere il tuo nome dentro ogni foto (Informaz. copyright)",
      chiavi: ["informaz copyright", "mettere mio nome nelle foto", "autore foto exif", "copyright fotocamera", "scrivere fotografo nei file"],
      breve: "Puoi scrivere automaticamente il tuo nome e l'avviso di copyright dentro i dati di ogni foto che scatti.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta Scrivi inf. copyright su Attiv. e inserisci il tuo nome in Nome fotografo."
      ],
      dove: "MENU → Ripresa → File → Informaz. copyright",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 3 (File) → Voce 5 (Informaz. copyright)",
      trucco: "Non si vede sull'immagine (nessuna scritta sopra la foto), ma resta salvato nei dettagli del file.",
      pagine: [530],
      vedi: ["backup-impostazioni"]
    },
    {
      id: "zoom-immagine-nitida",
      cat: "Primi passi",
      titolo: "Zoom digitale senza perdere troppa qualità (Intervallo Zoom)",
      chiavi: ["intervallo zoom", "zoom immagine nitida", "clear image zoom", "zoomare di piu", "zoom digitale", "avvicinare senza teleobiettivo"],
      breve: "Attivando Zoom imm. nitida puoi zoomare fino a 2x oltre l'obiettivo mantenendo una buona qualità in JPEG.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Zoom imm. nitida (invece di Solo zoom ottico) se vuoi arrivare un po' più vicino.",
        "Poi usa la voce Zoom subito sopra nel menu per ingrandire."
      ],
      dove: "MENU → Ripresa → Zoom → Intervallo Zoom",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 9 (Zoom) → Voce 2 (Intervallo Zoom)",
      trucco: "Funziona solo se scatti in JPEG o HEIF (non è disponibile quando scatti in RAW).",
      pagine: [366],
      vedi: ["quale-obiettivo", "apsc", "raw-jpeg"]
    },
    {
      id: "timer-bulb",
      cat: "Scatto",
      titolo: "Pose lunghe oltre 30 secondi senza tenere premuto (Impost. timer BULB)",
      chiavi: ["impost timer bulb", "posa bulb", "esposizione oltre 30 secondi", "scattare 60 secondi", "timer posa lunga", "bulb automatico"],
      breve: "Imposti i secondi esatti (da 2 a 900 secondi) e la fotocamera apre e chiude da sola senza dover tenere il dito sul pulsante.",
      passi: [
        "Metti la manopola su M e gira il tempo di scatto oltre 30 secondi fino a leggere BULB.",
        "Apri il percorso qui sotto, metti Timer BULB su Attiv. e scegli i secondi in Tempo di esposiz.",
        "Premi una volta il pulsante di scatto: parte il conto alla rovescia sullo schermo."
      ],
      dove: "MENU → Esposizione/Colore → Esposizione → Impost. timer BULB",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 3 (Esposizione) → Voce 1 (Impost. timer BULB)",
      trucco: "Usa sempre il treppiede, autoscatto 2 secondi e SteadyShot spento.",
      pagine: [147],
      vedi: ["scie", "lunga-esposizione-giorno", "fuochi"]
    },
    {
      id: "ael-otturatore",
      cat: "Luce ed esposizione",
      titolo: "Bloccare o no la luce quando premi a metà (AEL con otturat.)",
      chiavi: ["ael con otturat", "blocca esposizione a meta corsa", "cambia luce quando ricompongo", "esposizione cambia ricomponendo", "tasto scatto blocca luce"],
      breve: "Decide se premendo a metà il pulsante di scatto la fotocamera blocca anche l'esposizione oppure continua a misurare la luce.",
      passi: [
        "Apri il percorso qui sotto.",
        "Automatico: blocca la luce solo in AF-S; Attiv.: la blocca sempre quando premi a metà; Disattiv.: continua a misurarla."
      ],
      dove: "MENU → Esposizione/Colore → Misurazione esp. → AEL con otturat.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 5 (Misurazione esp.) → Voce 4 (AEL con otturat.)",
      trucco: "Se scatti con soggetti che entrano ed escono dall'ombra in AF continuo, Disattiv. o Automatico evitano foto troppo scure o bruciate.",
      pagine: [241],
      vedi: ["ael", "misurazione"]
    },
    {
      id: "priorita-awb",
      cat: "Luce ed esposizione",
      titolo: "Bilanciamento bianco automatico: caldo o neutro (Imp. prio. in AWB)",
      chiavi: ["imp prio in awb", "priorita bilanciamento bianco automatico", "mantenere luce calda lampadine", "bianchi piu bianchi in casa", "awb ambiente o bianco"],
      breve: "Sotto luci artificiali gialle puoi decidere se mantenere l'atmosfera calda (Ambiente) o rendere i bianchi più neutri (Bianco).",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Standard (equilibrato), Ambiente (tiene il tono caldo delle lampade) oppure Bianco (toglie il giallo)."
      ],
      dove: "MENU → Esposizione/Colore → Bilanc. bianco → Imp. prio. in AWB",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 7 (Bilanc. bianco) → Voce 2 (Imp. prio. in AWB)",
      trucco: "Per cene a lume di candela o interni accoglienti, Ambiente conserva l'atmosfera calda.",
      pagine: [254],
      vedi: ["bianco", "buio-interni"]
    },
    {
      id: "profilo-foto",
      cat: "Luce ed esposizione",
      titolo: "Cos'è 'Profilo foto' e perché in foto va lasciato spento?",
      chiavi: ["profilo foto", "picture profile", "slog", "s-log", "colori grigi spenti sbiaditi", "disattivare profilo foto"],
      breve: "Serve soprattutto ai videomaker professionisti (S-Log/HLG): se lo attivi per sbaglio nelle foto i colori vengono grigi e spenti.",
      passi: [
        "Apri il percorso qui sotto.",
        "Per le foto normali assicurati che sia su Disattiv."
      ],
      dove: "MENU → Esposizione/Colore → Colore/Tonalità → Profilo foto",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 8 (Colore/Tonalità) → Voce 3 (Profilo foto)",
      trucco: "Se vuoi cambiare stile e colori già pronti nelle tue foto, usa invece Asp. personale.",
      pagine: [267],
      vedi: ["aspetto-personale", "video"]
    },
    {
      id: "priorita-afc",
      cat: "Messa a fuoco",
      titolo: "Scattare solo se è a fuoco o subito (Imp. priorità in AF-C)",
      chiavi: ["imp priorita in af-c", "priorita af-c", "non scatta finche non e a fuoco", "scatta anche sfocato", "enfasi bilanc", "priorita scatto o fuoco"],
      breve: "Decidi se in AF continuo la fotocamera deve aspettare che il soggetto sia nitido (AF) o scattare subito quando premi (Scatto).",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli AF (meno foto sfocate), Scatto (non perdi l'attimo) oppure Enfasi bilanc. (una via di mezzo)."
      ],
      dove: "MENU → Messa a fuoco → AF/MF → Imp. priorità in AF-C",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 1 (AF/MF) → Voce 3 (Imp. priorità in AF-C)",
      trucco: "Per iniziare nello sport e con gli animali, Enfasi bilanc. o AF ti evitano raffiche intere fuori fuoco.",
      pagine: [214],
      vedi: ["fuoco-modo", "sport", "non-scatta"]
    },
    {
      id: "limita-aree-af",
      cat: "Messa a fuoco",
      titolo: "Nascondere le aree di messa a fuoco che non usi (Lim. area mes. fco)",
      chiavi: ["lim area mes fco", "limitare aree autofocus", "troppe aree di fuoco", "togliere aree af inutili", "scegliere aree fuoco preferite"],
      breve: "Puoi togliere la spunta alle aree AF che non usi mai, così quando premi C2 scorri in un attimo solo le 2 o 3 che ti servono.",
      passi: [
        "Apri il percorso qui sotto.",
        "Togli la spunta dalle aree che non usi (es. tieni solo Ampia, Spot M e Inseguimento)."
      ],
      dove: "MENU → Messa a fuoco → Area mes. a fuo. → Lim. area mes. fco",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 2 (Area mes. a fuo.) → Voce 2 (Lim. area mes. fco)",
      trucco: "Rende velocissimo cambiare area di fuoco mentre scatti senza staccare l'occhio dal mirino.",
      pagine: [194],
      vedi: ["fuoco-area", "inseguimento"]
    },
    {
      id: "circolazione-punto-af",
      cat: "Messa a fuoco",
      titolo: "Far passare il punto di fuoco da un bordo all'altro (Circ. pto ms. fco)",
      chiavi: ["circ pto ms fco", "circolazione punto fuoco", "riquadro af passa da destra a sinistra", "spostare punto fuoco velocemente", "bordo opposto autofocus"],
      breve: "Quando sposti il quadratino del fuoco fino al bordo destro e continui, salta subito sul bordo sinistro (e viceversa).",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Circolaz. se vuoi che il punto di fuoco giri da un lato all'altro senza fermarsi ai bordi."
      ],
      dove: "MENU → Messa a fuoco → Area mes. a fuo. → Circ. pto ms. fco",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 2 (Area mes. a fuo.) → Voce 11 (Circ. pto ms. fco)",
      trucco: "Comodo quando usi Spot e il soggetto passa rapidamente da un lato all'altro dell'inquadratura.",
      pagine: [195],
      vedi: ["fuoco-area"]
    },
    {
      id: "registra-area-af",
      cat: "Messa a fuoco",
      titolo: "Salvare un punto di fuoco preferito su un tasto (Registraz. area AF)",
      chiavi: ["registraz area af", "memorizzare punto di fuoco", "richiamare punto af con un tasto", "salvare posizione fuoco", "punto fuoco su tasto"],
      breve: "Salvi una posizione precisa del riquadro di fuoco e la richiami all'istante tenendo premuto un tasto personalizzato.",
      passi: [
        "Apri il percorso qui sotto e imposta su Attiv.",
        "Scegli la posizione che vuoi e salva seguendo le istruzioni a schermo.",
        "Assegna Area AF reg.+AF att. a un tasto personalizzato."
      ],
      dove: "MENU → Messa a fuoco → Area mes. a fuo. → Registraz. area AF",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 2 (Area mes. a fuo.) → Voce 5 (Registraz. area AF)",
      trucco: "Molto utile nello sport (es. sul canestro o sulla porta di calcio) per tornare al centro con un dito.",
      pagine: [191],
      vedi: ["tasti-personalizzati", "fuoco-area"]
    },
    {
      id: "registra-visi",
      cat: "Messa a fuoco",
      titolo: "Far riconoscere per primi i visi della tua famiglia (Registrazione visi)",
      chiavi: ["registrazione visi", "registrare volti", "priorita viso familiare", "riconoscere mia figlia prima degli altri", "memorizzare faccia"],
      breve: "Puoi fotografare i volti delle persone a cui tieni così, in mezzo a un gruppo, la A7 V mette a fuoco loro per primi.",
      passi: [
        "Apri il percorso qui sotto e scegli Nuova registrazione.",
        "Inquadra bene il viso della persona davanti e scatta per memorizzarlo.",
        "Attiva Prior. viso regist. subito sotto nel menu."
      ],
      dove: "MENU → Messa a fuoco → Ricon. soggetto → Registrazione visi",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 3 (Ricon. soggetto) → Voce 6 (Registrazione visi)",
      trucco: "Perfetto per feste, saggi o cerimonie con tante persone intorno al festeggiato.",
      pagine: [184],
      vedi: ["occhio", "ritratto"]
    },
    {
      id: "back-button-focus",
      cat: "Messa a fuoco",
      titolo: "Mettere a fuoco solo col tasto AF-ON dietro (AF con p.scatto)",
      chiavi: ["af con p scatto", "back button focus", "togliere autofocus dal pulsante di scatto", "fuoco solo con af-on", "separare fuoco dallo scatto"],
      breve: "Disattivando l'autofocus dal pulsante di scatto principale, metti a fuoco solo quando premi AF-ON dietro col pollice.",
      passi: [
        "Apri il percorso qui sotto e imposta su Disattiv.",
        "Da questo momento, il pulsante sopra serve solo a scattare; per mettere a fuoco premi AF-ON dietro."
      ],
      dove: "MENU → Messa a fuoco → AF/MF → AF con p.scatto",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 1 (AF/MF) → Voce 9 (AF con p.scatto)",
      trucco: "Amato da chi fotografa paesaggi o animali: metti a fuoco una volta con AF-ON e puoi riscattare senza che il fuoco riparta.",
      pagine: [210],
      vedi: ["tasti", "tasti-personalizzati"]
    },
    {
      id: "fuoco-manuale-diretto-continuo",
      cat: "Messa a fuoco",
      titolo: "Ritoccare il fuoco a mano anche in AF continuo (F.co man. dir. cont.)",
      chiavi: ["f co man dir cont", "ritoccare fuoco a mano in af-c", "anello fuoco funziona sempre", "full time dmf", "correggere fuoco dietro rami"],
      breve: "Ti permette di girare l'anello dell'obiettivo per correggere il fuoco a mano in qualsiasi momento, anche in AF-C.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv."
      ],
      dove: "MENU → Messa a fuoco → AF/MF → F.co man. dir. cont.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 1 (AF/MF) → Voce 10 (F.co man. dir. cont.)",
      trucco: "Utilissimo quando fotografi un uccello dietro ai rami e l'autofocus aggancia il ramo invece dell'uccello.",
      pagine: [209],
      vedi: ["fuoco-manuale", "fuoco-modo"]
    },
    {
      id: "raggruppa-raffiche",
      cat: "Primi passi",
      titolo: "Raggruppare le foto della raffica in riproduzione (Visual. come gruppo)",
      chiavi: ["visual come gruppo", "raggruppare raffiche", "troppe foto uguali quando rivedo", "vederne una per raffica", "cartella raffica"],
      breve: "Mostra una sola immagine riassuntiva per ogni raffica invece di farti scorrere 50 scatti quasi identici.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv. (poi in riproduzione premi al centro della rotellina su un gruppo per aprirlo)."
      ],
      dove: "MENU → Riproduzione → Opzione ripr. → Visual. come gruppo",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 7 (Opzione ripr.) → Voce 2 (Visual. come gruppo)",
      trucco: "Rende comodissimo rivedere le foto dopo una giornata di sport o animali.",
      pagine: [487],
      vedi: ["raffica", "rivedere-cancellare"]
    },
    {
      id: "salta-immagini",
      cat: "Primi passi",
      titolo: "Scorrere velocemente tra centinaia di foto (Impostaz. salto imm.)",
      chiavi: ["impostaz salto imm", "saltare 10 foto alla volta", "scorrere velocemente le foto", "saltare per data", "troppe foto da sfogliare"],
      breve: "Ti fa saltare di 10 o 100 foto alla volta (o da un giorno all'altro) girando la manopola anteriore mentre guardi le foto.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli la manopola e imposta 10 immagini, 100 immagini oppure Per data."
      ],
      dove: "MENU → Riproduzione → Opzione ripr. → Impostaz. salto imm.",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 7 (Opzione ripr.) → Voce 7 (Impostaz. salto imm.)",
      trucco: "Così quando hai 1.000 foto sulla scheda arrivi subito a quelle di ieri senza girare la rotellina all'infinito.",
      pagine: [492],
      vedi: ["rivedere-cancellare", "ritaglio-indice"]
    },
    {
      id: "copia-tra-schede",
      cat: "Primi passi",
      titolo: "Copiare foto da una scheda all'altra in camera (Copia)",
      chiavi: ["copiare foto tra schede", "copia slot 1 slot 2", "spostare foto sulla seconda sd", "duplicare foto su altra scheda", "copia su seconda scheda"],
      breve: "Puoi copiare le foto dalla scheda nello Slot 1 alla scheda nello Slot 2 direttamente dentro la fotocamera, senza PC.",
      passi: [
        "Inserisci entrambe le schede negli slot.",
        "Apri il percorso qui sotto, scegli le immagini o la data e conferma la copia."
      ],
      dove: "MENU → Riproduzione → Modifica → Copia",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 5 (Modifica) → Voce 3 (Copia)",
      trucco: "Utile per fare al volo una copia delle foto migliori per un amico su una sua scheda SD.",
      pagine: [506],
      vedi: ["schede", "slot-registrazione"]
    },
    {
      id: "modo-aeroplano",
      cat: "Primi passi",
      titolo: "Risparmiare batteria spegnendo Wi-Fi e Bluetooth (Modo Aeroplano)",
      chiavi: ["modo aeroplano", "spegnere wifi bluetooth", "consuma batteria in borsa", "modalita aereo fotocamera", "disattivare wifi bluetooth"],
      breve: "Spegne tutte le connessioni wireless (Wi-Fi e Bluetooth) quando non devi mandare foto al telefono.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv. (ricorda di rimetterlo su Disattiv. quando vuoi collegare lo smartphone)."
      ],
      dove: "MENU → Rete → Opzione rete → Modo Aeroplano",
      doveNum: "Scheda 7 · Rete (icona globo) → Gruppo 9 (Opzione rete) → Voce 1 (Modo Aeroplano)",
      trucco: "In viaggio o in montagna allunga parecchio la durata della batteria.",
      pagine: [545],
      vedi: ["batteria", "telefono"]
    },
    {
      id: "alimentazione-usb",
      cat: "Primi passi",
      titolo: "Usare la fotocamera collegata a una power bank (Alimentaz. con USB)",
      chiavi: ["alimentaz con usb", "usare power bank mentre scatto", "alimentare fotocamera da usb", "lunghe sessioni senza scaricare batteria", "alimentazione continua usb"],
      breve: "Permette di alimentare la fotocamera accesa tramite cavo USB-C collegato a una power bank o presa USB-PD.",
      passi: [
        "Assicurati che dentro ci sia comunque una batteria inserita.",
        "Apri il percorso qui sotto e verifica che sia su Attiv.",
        "Collega il cavo USB-C: la fotocamera usa la corrente esterna mentre scatti o filmi."
      ],
      dove: "MENU → Impostazione → USB → Alimentaz. con USB",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 11 (USB) → Voce 4 (Alimentaz. con USB)",
      trucco: "Ricorda: finché la fotocamera è accesa si alimenta ma non ricarica la batteria interna; per ricaricarla spegnila.",
      pagine: [566],
      vedi: ["batteria", "intervallometro"]
    },
    {
      id: "monitoraggio-luminoso",
      cat: "Luce ed esposizione",
      titolo: "Vedere al buio sullo schermo per inquadrare le stelle (Monitoraggio lumin.)",
      chiavi: ["monitoraggio lumin", "bright monitoring", "schermo nero al buio totale", "vedere stelle sullo schermo", "inquadrare di notte"],
      breve: "Aumenta al massimo la luminosità solo dell'anteprima sullo schermo (non della foto!) per permetterti di inquadrare nel buio totale.",
      passi: [
        "Assegna la funzione Monitoraggio lumin. a un tasto personalizzato (es. C1 o C4) dal percorso qui sotto.",
        "Di notte, premi quel tasto per vedere alberi, montagne e orizzonte sullo schermo mentre inquadri.",
        "Ripremi il tasto per tornare alla visione normale."
      ],
      dove: "MENU → Impostazione → Funz. personaliz. → Imp. T. pers./Man.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 3 (Funz. personaliz.) → Voce 2 (Imp. T. pers./Man.)",
      trucco: "Funziona solo quando il modo di messa a fuoco è su manuale (MF) o in alcune condizioni specifiche.",
      pagine: [401],
      vedi: ["stelle", "tasti-personalizzati"]
    },
    {
      id: "invertire-ghiere",
      cat: "Primi passi",
      titolo: "Invertire le manopole per diaframma e tempo (Ruota Av/Tv)",
      chiavi: ["ruota av tv", "invertire manopole", "scambiare ghiera anteriore e posteriore", "cambiare diaframma con manopola dietro", "invertire ghiere"],
      breve: "Puoi scambiare la funzione tra la manopola anteriore e quella posteriore L se sei abituato al contrario.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Normale oppure Invertita (o segui l'impostazione per ciascun modo)."
      ],
      dove: "MENU → Impostazione → Personalizz. man. → Ruota Av/Tv",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 4 (Personalizz. man.) → Voce 4 (Ruota Av/Tv)",
      trucco: "Utile se arrivi da un'altra marca (es. Canon o Nikon) e sei abituato a girare la ghiera dietro per il diaframma.",
      pagine: [452],
      vedi: ["tasti", "tasti-personalizzati"]
    },
    {
      id: "mia-manopola",
      cat: "Primi passi",
      titolo: "Dare una seconda funzione alle manopole (Imp. Mia manopola)",
      chiavi: ["imp mia manopola", "mia manopola", "cambiare funzione ghiera temporaneamente", "personalizzare rotelline", "funzione temporanea manopola"],
      breve: "Premendo un tasto personalizzato, le manopole cambiano funzione al volo (es. una regola subito gli ISO o il bilanciamento bianco).",
      passi: [
        "Apri il percorso qui sotto e imposta Mia manopola 1, 2 o 3.",
        "Assegna Richiama Mia manopola 1 a un tasto personalizzato."
      ],
      dove: "MENU → Impostazione → Personalizz. man. → Imp. Mia manopola",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 4 (Personalizz. man.) → Voce 3 (Imp. Mia manopola)",
      trucco: "Comodo per avere sempre a portata di dito una regolazione veloce senza aprire menu.",
      pagine: [435],
      vedi: ["tasti-personalizzati", "tasti"]
    },
    {
      id: "mappatura-pixel",
      cat: "Problemi",
      titolo: "Puntini bianchi o rossi sempre nello stesso posto (Mappatura pixel)",
      chiavi: ["mappatura pixel", "pixel bruciato", "puntino bianco fisso nelle foto", "puntino rosso sempre nello stesso punto", "hot pixel"],
      breve: "Se vedi sempre un minuscolo puntino bianco, rosso o blu nello stesso identico punto di ogni foto, la fotocamera lo corregge da sola.",
      passi: [
        "Apri il percorso qui sotto.",
        "Seleziona Mappatura pixel e conferma (con obiettivo montato o tappo chiuso)."
      ],
      dove: "MENU → Impostazione → Opzione imp. → Mappatura pixel",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 13 (Opzione imp.) → Voce 4 (Mappatura pixel)",
      trucco: "La fotocamera la fa anche in automatico ogni tanto quando la spegni (Mapp. pixel auto.).",
      pagine: [582],
      vedi: ["pulizia-sensore"]
    },
    {
      id: "versione-firmware",
      cat: "Primi passi",
      titolo: "Controllare la versione del software / firmware (Versione)",
      chiavi: ["versione firmware", "aggiornamento software a7 v", "che versione ho", "numero firmware corpo e obiettivo", "controllare firmware"],
      breve: "Ti mostra la versione software della fotocamera e dell'obiettivo montato, per sapere se è aggiornata.",
      passi: [
        "Apri il percorso qui sotto.",
        "Leggi il numero indicato accanto a Corpo (e Obiettivo, se montato)."
      ],
      dove: "MENU → Impostazione → Opzione imp. → Versione",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 13 (Opzione imp.) → Voce 5 (Versione)",
      trucco: "Prima di fare un aggiornamento firmware dal sito Sony, fai sempre un backup delle tue impostazioni sulla scheda SD.",
      pagine: [583],
      vedi: ["backup-impostazioni"]
    },
    {
      id: "modo-flash",
      cat: "File, video e telefono",
      titolo: "Scegliere come scatta il flash: Auto, Riempimento, Sinc. lenta (Modo flash)",
      chiavi: ["modo flash", "flash di riempimento", "sincronizzazione lenta", "flash seconda tendina", "flash disattivato", "impostazioni flash"],
      breve: "Quando monti un flash sulla slitta sopra, qui scegli se usarlo sempre (Riempim.), al buio (Sinc. lenta) o sulla scia finale (Post.).",
      passi: [
        "Monta un flash compatibile sulla slitta superiore.",
        "Apri il percorso qui sotto e scegli il modo desiderato (di base Riempim. o Auto)."
      ],
      dove: "MENU → Esposizione/Colore → Flash → Modo flash",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 6 (Flash) → Voce 1 (Modo flash)",
      trucco: "Flash di riempimento (Riempim.) è ottimo di giorno in controluce per schiarire il viso senza cambiare la luce del cielo.",
      pagine: [373],
      vedi: ["flash", "controluce"]
    },
    {
      id: "schermo-capovolto",
      cat: "Primi passi",
      titolo: "Capovolgere lo schermo per selfie o riprese dall'alto (Dir. monitor capov.)",
      chiavi: ["dir monitor capov", "schermo capovolto", "monitor sottosopra", "schermo per selfie", "specchiare monitor"],
      breve: "Decide se ruotare automaticamente l'immagine quando giri lo schermo snodabile verso di te.",
      passi: [
        "Apri il percorso qui sotto.",
        "Lascia su Automatico se vuoi che si giri da solo quando fai un autoritratto o vlog."
      ],
      dove: "MENU → Impostazione → Mirino/Monitor → Dir. monitor capov.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 7 (Mirino/Monitor) → Voce 7 (Dir. monitor capov.)",
      trucco: "Lo schermo snodabile della A7 V si apre di lato e ruota in avanti: ottimo anche per inquadrare rasoterra o sopra la folla.",
      pagine: [459],
      vedi: ["mirino-monitor", "riflessi-acqua"]
    },
    {
      id: "richiamare-impostazioni-al-volo",
      cat: "Primi passi",
      titolo: "Cambiare tutte le impostazioni tenendo premuto un tasto (Reg. imp. ripr. perso.)",
      chiavi: ["reg imp ripr perso", "richiamare impostazioni con un tasto", "impostazioni temporanee su tasto", "passare subito a sport con un dito", "tasto impostazioni emergenza"],
      breve: "Salvi un pacchetto di impostazioni (es. 1/2000, AF-C, raffica) e lo attivi all'istante solo finché tieni premuto un tasto personalizzato.",
      passi: [
        "Imposta modo, tempo, diaframma e fuoco come vuoi per le emergenze.",
        "Apri il percorso qui sotto e salva in 1, 2 o 3.",
        "Assegna Rich. imp. pers. a un tasto (es. AF-ON o C1)."
      ],
      dove: "MENU → Ripresa → Modo ripresa → Reg. imp. ripr. perso.",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 4 (Modo ripresa) → Voce 6 (Reg. imp. ripr. perso.)",
      trucco: "Appena lasci il tasto, la A7 V torna esattamente alle impostazioni di prima: perfetto se stai facendo un paesaggio e passa un'aquila.",
      pagine: [432],
      vedi: ["memorie", "tasti-personalizzati"]
    },
    /* ───────────── ULTERIORI FUNZIONI UFFICIALI A7 V ───────────── */
    {
      id: "passo-esposizione",
      cat: "Luce ed esposizione",
      titolo: "Regolare gli scatti di luce EV: 0.3 EV o 0.5 EV (Passo esposiz.)",
      chiavi: ["passo esposiz", "incremento stop 0.3 0.5", "passi diaframma tempo", "mezzi stop o terzi di stop", "regolazione fine stop"],
      breve: "Sceglie di quanto cambia la luce ogni volta che giri di uno scatto le manopole (0.3 EV è più preciso, 0.5 EV più veloce).",
      passi: [
        "Apri il percorso qui sotto.",
        "Lascia 0.3EV (impostazione standard più precisa) oppure scegli 0.5EV."
      ],
      dove: "MENU → Esposizione/Colore → Comp. esposiz. → Passo esposiz.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 4 (Comp. esposiz.) → Voce 2 (Passo esposiz.)",
      trucco: "Con 0.3EV tre scatti della manopola equivalgono a raddoppiare o dimezzare la luce (1 stop).",
      pagine: [233],
      vedi: ["compensazione", "modo-m"]
    },
    {
      id: "taratura-esposimetro",
      cat: "Luce ed esposizione",
      titolo: "Taratura fine dell'esposimetro (Rettifica std. esp.)",
      chiavi: ["rettifica std esp", "tarare esposimetro", "foto sempre leggermente scure", "calibrazione esposizione", "correzione permanente esposimetro"],
      breve: "Permette di spostare in modo fisso il punto zero dell'esposimetro se trovi che la camera tende sempre a schiarire o scurire.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli il modo di misurazione e regola da -1 EV a +1 EV (di base va lasciato a 0)."
      ],
      dove: "MENU → Esposizione/Colore → Comp. esposiz. → Rettifica std. esp.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 4 (Comp. esposiz.) → Voce 3 (Rettifica std. esp.)",
      trucco: "Per schiarire o scurire una singola scena usa sempre la manopola R (Comp. esposiz.), non questa voce fissa.",
      pagine: [234],
      vedi: ["compensazione", "misurazione"]
    },
    {
      id: "visi-misurazione-multipla",
      cat: "Luce ed esposizione",
      titolo: "Dare priorità al viso quando misura la luce (Visi mis. es. multi.)",
      chiavi: ["visi mis es multi", "luce sul viso in multipla", "esposizione sui volti", "viso scuro in gruppo", "priorita volto esposimetro"],
      breve: "Quando la misurazione è su Multipla, dà più importanza alla luminosità dei visi riconosciuti rispetto allo sfondo.",
      passi: [
        "Apri il percorso qui sotto.",
        "Tieni su Attiv. se fotografi spesso persone: evita che un cielo chiaro faccia venire scuro il volto."
      ],
      dove: "MENU → Esposizione/Colore → Misurazione esp. → Visi mis. es. multi.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 5 (Misurazione esp.) → Voce 2 (Visi mis. es. multi.)",
      trucco: "Funziona insieme al riconoscimento del soggetto in AF quando il modo di misurazione è Multipla.",
      pagine: [238],
      vedi: ["misurazione", "controluce", "ritratto"]
    },
    {
      id: "punto-spot-af",
      cat: "Luce ed esposizione",
      titolo: "Misurare la luce proprio sul punto di fuoco (Pto di espo. spot)",
      chiavi: ["pto di espo spot", "esposizione spot collegata al fuoco", "misura luce sul riquadro af", "spot al centro o punto fuoco", "collegamento punto fuoco esposimetro"],
      breve: "Quando usi la misurazione Spot, decide se misurare la luce sempre al centro oppure esattamente dove hai spostato il riquadro AF.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Colleg. pto m. fco (segue il quadratino del fuoco) invece di Centro."
      ],
      dove: "MENU → Esposizione/Colore → Misurazione esp. → Pto di espo. spot",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 5 (Misurazione esp.) → Voce 3 (Pto di espo. spot)",
      trucco: "Comodissimo se metti a fuoco un soggetto laterale su uno sfondo molto più chiaro o più scuro.",
      pagine: [239],
      vedi: ["misurazione", "fuoco-area"]
    },
    {
      id: "compensazione-flash",
      cat: "File, video e telefono",
      titolo: "Regolare la potenza del flash (Compens.flash)",
      chiavi: ["compens flash", "flash troppo forte", "abbassare potenza flash", "viso bruciato dal flash", "schiarire con flash"],
      breve: "Aumenta o diminuisce la forza del lampo del flash senza cambiare l'esposizione dello sfondo.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli un valore negativo (es. −0.7 o −1.0) per un flash più delicato, oppure positivo (+0.7) per più luce."
      ],
      dove: "MENU → Esposizione/Colore → Flash → Compens.flash",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 6 (Flash) → Voce 2 (Compens.flash)",
      trucco: "Per un leggero riempimento naturale nei ritratti di giorno, prova −1.0 EV sul flash.",
      pagine: [374],
      vedi: ["flash", "modo-flash"]
    },
    {
      id: "occhi-rossi-flash",
      cat: "File, video e telefono",
      titolo: "Evitare gli occhi rossi con il flash (Rid.occ.rossi.)",
      chiavi: ["rid occ rossi", "togliere occhi rossi flash", "pre lampo flash", "occhi rossi nelle foto", "riduzione occhi rossi"],
      breve: "Fa emettere un piccolo pre-lampo prima dello scatto per stringere le pupille ed evitare gli occhi rossi al buio.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv. quando usi il flash di sera in stanze buie."
      ],
      dove: "MENU → Esposizione/Colore → Flash → Rid.occ.rossi.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 6 (Flash) → Voce 5 (Rid.occ.rossi.)",
      trucco: "Se vedi che le persone chiudono gli occhi per il pre-lampo, disattivalo e fai rimbalzare il flash sul soffitto.",
      pagine: [377],
      vedi: ["flash", "modo-flash"]
    },
    {
      id: "blocco-awb-raffica",
      cat: "Luce ed esposizione",
      titolo: "Colori identici in tutta la raffica (Bloc. AWB ottur.)",
      chiavi: ["bloc awb ottur", "colori diversi nella raffica", "bilanciamento bianco raffica", "mantenere colori uguali scatto continuo", "bloccare awb tra uno scatto e altro"],
      breve: "Blocca il bilanciamento del bianco automatico mentre tieni premuto il pulsante di scatto, così le foto della raffica hanno tutte lo stesso colore.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Ott. prem. metà o Scatto cont. per bloccare i colori durante la raffica."
      ],
      dove: "MENU → Esposizione/Colore → Bilanc. bianco → Bloc. AWB ottur.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 7 (Bilanc. bianco) → Voce 3 (Bloc. AWB ottur.)",
      trucco: "Utilissimo quando scatti a raffica sotto luci miste o in campo aperto e non vuoi foto una più gialla e una più blu.",
      pagine: [255],
      vedi: ["bianco", "raffica"]
    },
    {
      id: "inseguimento-cambio-veloce",
      cat: "Messa a fuoco",
      titolo: "Non far saltare il fuoco se passa qualcosa davanti (Inseg. AF per cb. vel.)",
      chiavi: ["inseg af per cb vel", "sensibilita inseguimento af", "passa qualcuno davanti e perde il fuoco", "reattivita autofocus movimento", "bloccato o reattivo af"],
      breve: "Regola quanto velocemente l'autofocus in AF-C cambia bersaglio se un ostacolo passa tra te e il soggetto.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli 1 (Bloccato) se segui un atleta o animale e non vuoi che salti su chi passa davanti; 5 (Reattivo) se cambi spesso soggetto."
      ],
      dove: "MENU → Messa a fuoco → AF/MF → Inseg. AF per cb. vel.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 1 (AF/MF) → Voce 5 (Inseg. AF per cb. vel.)",
      trucco: "Per calcio, basket o corse con altri giocatori in mezzo, prova 2 o 1 (Bloccato).",
      pagine: [204],
      vedi: ["inseguimento", "sport"]
    },
    {
      id: "avanzamento-diaframma-af",
      cat: "Messa a fuoco",
      titolo: "Messa a fuoco più veloce o silenziosa con l'obiettivo (Avanz. diafr. in AF)",
      chiavi: ["avanz diafr in af", "velocita diaframma autofocus", "priorita messa a fuoco diaframma", "rumore lamelle obiettivo af", "avanzamento diaframma af"],
      breve: "Regola come l'obiettivo muove il diaframma durante l'autofocus: Standard, Prior. messa a fuoc. (più rapido) o Silenzioso.",
      passi: [
        "Apri il percorso qui sotto.",
        "Usa Prior. messa a fuoc. per sport/azione oppure Silenzioso se non vuoi sentire il ticchettio dell'obiettivo."
      ],
      dove: "MENU → Messa a fuoco → AF/MF → Avanz. diafr. in AF",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 1 (AF/MF) → Voce 7 (Avanz. diafr. in AF)",
      trucco: "In luoghi silenziosi con obiettivi a diaframma chiuso, Silenzioso riduce anche i piccoli rumori meccanici.",
      pagine: [216],
      vedi: ["silenzioso", "fuoco-modo"]
    },
    {
      id: "colore-riquadro-af",
      cat: "Messa a fuoco",
      titolo: "Cambiare il colore del quadratino di fuoco (Col. fotog. ms. fco)",
      chiavi: ["col fotog ms fco", "colore riquadro messa a fuoco", "quadratino bianco o rosso af", "non vedo il punto di fuoco sullo schermo", "cambiare colore fotogramma af"],
      breve: "Cambia il colore del riquadro dell'area di messa a fuoco tra Bianco e Rosso per vederlo meglio sulla scena.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Rosso se fotografi sulla neve, nuvole o vestiti bianchi dove il riquadro bianco si confonde."
      ],
      dove: "MENU → Messa a fuoco → Area mes. a fuo. → Col. fotog. ms. fco",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 2 (Area mes. a fuo.) → Voce 4 (Col. fotog. ms. fco)",
      trucco: "Piccolo trucco da neve e spiaggia: col riquadro Rosso trovi subito dove stai puntando.",
      pagine: [198],
      vedi: ["fuoco-area", "neve-spiaggia"]
    },
    {
      id: "visualizza-area-afc",
      cat: "Messa a fuoco",
      titolo: "Mostrare i quadratini che seguono il soggetto in AF-C (Visual. area AF-C)",
      chiavi: ["visual area af-c", "quadratini verdi mentre seguo", "vedere punti autofocus in movimento", "nascondere punti af-c", "visualizzazione area af continuo"],
      breve: "Mostra sullo schermo i piccoli riquadri che indicano quali punti stanno mettendo a fuoco in AF continuo.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv. per vedere dal vivo cosa sta agganciando l'autofocus."
      ],
      dove: "MENU → Messa a fuoco → Area mes. a fuo. → Visual. area AF-C",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 2 (Area mes. a fuo.) → Voce 9 (Visual. area AF-C)",
      trucco: "Se ti distraggono troppo mentre inquadri, puoi spegnerli scegliendo Disattiv.",
      pagine: [201],
      vedi: ["fuoco-modo", "inseguimento"]
    },
    {
      id: "riquadro-riconoscimento-soggetto",
      cat: "Messa a fuoco",
      titolo: "Mostrare il riquadro intorno a visi, occhi e animali (Vis. fot. ric. sogg.)",
      chiavi: ["vis fot ric sogg", "riquadro intorno al viso", "cornice riconoscimento occhio", "non vedo rettangolo su occhio", "visualizza fotogramma riconoscimento"],
      breve: "Attiva o nasconde la cornicetta che appare intorno al viso, all'occhio o all'animale riconosciuto.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv. per vedere sempre la conferma visiva che la A7 V ha agganciato il soggetto giusto."
      ],
      dove: "MENU → Messa a fuoco → Ricon. soggetto → Vis. fot. ric. sogg.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 3 (Ricon. soggetto) → Voce 5 (Vis. fot. ric. sogg.)",
      trucco: "Tienila sempre su Attiv.: ti dà subito la certezza che il fuoco è sull'occhio e non sullo sfondo.",
      pagine: [180],
      vedi: ["occhio", "registra-visi"]
    },
    {
      id: "priorita-visi-registrati",
      cat: "Messa a fuoco",
      titolo: "Attivare la precedenza ai visi salvati (Prior. viso regist.)",
      chiavi: ["prior viso regist", "precedenza volti registrati", "mettere a fuoco prima persona salvata", "disattivare priorita viso", "priorita volto registrato"],
      breve: "Decide se la fotocamera deve dare davvero precedenza ai volti che hai salvato in Registrazione visi rispetto agli altri.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv. quando sei a una festa o recita e vuoi puntare subito su tuo figlio o sul festeggiato."
      ],
      dove: "MENU → Messa a fuoco → Ricon. soggetto → Prior. viso regist.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 3 (Ricon. soggetto) → Voce 7 (Prior. viso regist.)",
      trucco: "Ricorda di spegnerla quando fotografi sconosciuti in giro, così riconosce tutti allo stesso modo.",
      pagine: [185],
      vedi: ["registra-visi", "occhio"]
    },
    {
      id: "tempo-ingrandimento-fuoco",
      cat: "Messa a fuoco",
      titolo: "Quanto resta ingrandito il dettaglio in fuoco manuale (Tem. ing. ms. fco)",
      chiavi: ["tem ing ms fco", "tempo ingrandimento messa a fuoco", "zoom fuoco manuale sparisce subito", "tenere ingrandito fuoco mf", "durata ingrandimento manuale"],
      breve: "Imposta per quanti secondi l'immagine resta ingrandita sullo schermo mentre regoli il fuoco a mano (2 sec, 5 sec o Nessun limite).",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Nessun limite se fai macro o stelle su treppiede e vuoi prenderti tutto il tempo per focheggiare."
      ],
      dove: "MENU → Messa a fuoco → Assis. mes. a fuo. → Tem. ing. ms. fco",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 4 (Assis. mes. a fuo.) → Voce 3 (Tem. ing. ms. fco)",
      trucco: "Anche con Nessun limite, appena premi a metà per scattare lo schermo torna normale.",
      pagine: [224],
      vedi: ["ingrandimento-fuoco", "fuoco-manuale"]
    },
    {
      id: "ingrandimento-iniziale-fuoco",
      cat: "Messa a fuoco",
      titolo: "Scegliere lo zoom iniziale per il fuoco manuale (Ing. mes. fuo. iniz.)",
      chiavi: ["ing mes fuo iniz", "ingrandimento iniziale fuoco", "quanto zooma quando metto a fuoco", "zoom x1 o x4.7 mf", "fattore ingrandimento iniziale mf"],
      breve: "Decide se quando attivi Ingrandim. mes. fuo. parte da x1.0 (normale, poi premi ancora per zoomare) o subito molto vicino (x4.7).",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli x4.7 per controllare subito un occhio o una stella, oppure x1.0 per scegliere prima il punto col joystick."
      ],
      dove: "MENU → Messa a fuoco → Assis. mes. a fuo. → Ing. mes. fuo. iniz.",
      doveNum: "Scheda 5 · Messa a fuoco (icona AF/MF) → Gruppo 4 (Assis. mes. a fuo.) → Voce 4 (Ing. mes. fuo. iniz.)",
      trucco: "Con x4.7 risparmi una pressione di tasto quando sei già sicuro del punto al centro.",
      pagine: [225],
      vedi: ["ingrandimento-fuoco", "tempo-ingrandimento-fuoco"]
    },
    {
      id: "nr-raw-composito",
      cat: "Scatto",
      titolo: "Ridurre il rumore al buio unendo più scatti RAW (Impostaz. ripr. NR)",
      chiavi: ["impostaz ripr nr", "riduzione rumore multi scatto raw", "foto notturna pulita senza grana", "unire raw al pc meno rumore", "ripresa raw composita riduzione rumore"],
      breve: "Scatta una raffica di 4, 8, 16 o 32 foto RAW da fondere poi al computer (Imaging Edge Desktop) per abbattere la grana al buio.",
      passi: [
        "Apri il percorso qui sotto e imposta Ripresa NR su Attiv.",
        "Scegli quanti scatti fare (es. 4 o 8 scatti) e scatta su soggetto fermo (meglio su treppiede)."
      ],
      dove: "MENU → Ripresa → Ripr. RAW comp. → Impostaz. ripr. NR",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 6 (Ripr. RAW comp.) → Voce 1 (Impostaz. ripr. NR)",
      trucco: "Come per l'HDR composito, i file RAW vanno poi uniti sul PC con Imaging Edge Desktop.",
      pagine: [301],
      vedi: ["hdr-raw-composito", "grana"]
    },
    {
      id: "otturatore-lento-auto",
      cat: "File, video e telefono",
      titolo: "Otturatore lento automatico nei video al buio (Otturat. lento aut.)",
      chiavi: ["otturat lento aut", "video al buio troppo scuri", "rallentare otturatore video buio", "luminosita video poca luce", "otturatore lento automatico filmati"],
      breve: "Nei video e in S&Q in automatico, permette alla camera di rallentare il tempo al buio per rendere il filmato più luminoso.",
      passi: [
        "Apri il percorso qui sotto.",
        "Attiv.: video più luminosi al buio (ma chi si muove viene leggermente più mosso); Disattiv.: movimento più fluido ma immagine più scura."
      ],
      dove: "MENU → Esposizione/Colore → Esposizione → Otturat. lento aut.",
      doveNum: "Scheda 4 · Esposizione/Colore (icona +/-) → Gruppo 3 (Esposizione) → Voce 2 (Otturat. lento aut., visibile in Filmato/S&Q)",
      trucco: "Se filmi in casa la sera in automatico, Attiv. aiuta molto a non avere video neri.",
      pagine: [242],
      vedi: ["video", "buio-interni"]
    },
    {
      id: "nome-file-foto",
      cat: "File, video e telefono",
      titolo: "Cambiare le prime 3 lettere dei nomi dei file (Imp. file/cartella)",
      chiavi: ["imp file cartella", "cambiare nome file dsc", "rinominare file foto in camera", "prefisso file foto personali", "personalizzare nome file foto"],
      breve: "Al posto del solito 'DSC', puoi mettere le tue iniziali (es. 'GAS') all'inizio del nome di tutte le foto che scatti.",
      passi: [
        "Apri il percorso qui sotto.",
        "Vai su Impostaz. nome file e scrivi 3 lettere o numeri a tua scelta."
      ],
      dove: "MENU → Ripresa → File → Imp. file/cartella",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 3 (File) → Voce 1 (Imp. file/cartella)",
      trucco: "Comodo se hai due fotocamere o vuoi riconoscere subito le tue foto sul computer.",
      pagine: [523],
      vedi: ["copyright-exif", "nuova-cartella"]
    },
    {
      id: "nuova-cartella",
      cat: "Primi passi",
      titolo: "Creare una nuova cartella sulla scheda SD (Nuova cartella)",
      chiavi: ["nuova cartella", "creare cartella sulla scheda", "separare foto per gita", "organizzare cartelle sd", "crea cartella nuova foto"],
      breve: "Crea una cartella vuota sulla scheda di memoria così tutte le foto successive finiscono separate dalle precedenti.",
      passi: [
        "Apri il percorso qui sotto.",
        "Conferma: da questo momento le nuove foto vengono salvate nella nuova cartella."
      ],
      dove: "MENU → Ripresa → File → Nuova cartella",
      doveNum: "Scheda 3 · Ripresa (icona fotocamera) → Gruppo 3 (File) → Voce 3 (Nuova cartella)",
      trucco: "Ottimo se fai due eventi diversi nello stesso giorno e vuoi ritrovarli già divisi sul computer.",
      pagine: [525],
      vedi: ["nome-file-foto", "schede"]
    },
    {
      id: "rotazione-riproduzione",
      cat: "Primi passi",
      titolo: "Ruotare automaticamente le foto verticali sullo schermo (Rotazione schermo)",
      chiavi: ["rotazione schermo", "foto verticali girate", "non ruota foto in verticale", "riproduzione verticale", "rotazione automatica riproduzione"],
      breve: "Decide se mostrare già raddrizzate le foto scattate in verticale quando le rivedi sullo schermo della fotocamera.",
      passi: [
        "Apri il percorso qui sotto.",
        "Manuale (consigliato per iniziare): ruota solo su PC/TV o con Ruota; Automatico: le gira subito sul display."
      ],
      dove: "MENU → Riproduzione → Opzione ripr. → Rotazione schermo",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 7 (Opzione ripr.) → Voce 3 (Rotazione schermo)",
      trucco: "Se lasci Manuale, le foto verticali riempiono tutto lo schermo orizzontale e le vedi più grandi girando la macchina.",
      pagine: [475],
      vedi: ["rivedere-cancellare", "visualizzazione-verticale"]
    },
    {
      id: "vedere-punto-fuoco-riproduzione",
      cat: "Primi passi",
      titolo: "Vedere dov'era il punto di fuoco sulle foto già scattate (Vis. fot. mes. fuo.)",
      chiavi: ["vis fot mes fuo", "vedere punto di fuoco in riproduzione", "dove ha messo a fuoco la foto", "controllare fuoco foto scattata", "mostrare riquadro fuoco in riproduzione"],
      breve: "Quando rivedi una foto sullo schermo, mostra un quadratino verde o grigio esattamente nel punto dove la A7 V aveva messo a fuoco.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv."
      ],
      dove: "MENU → Riproduzione → Opzione ripr. → Vis. fot. mes. fuo.",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 7 (Opzione ripr.) → Voce 4 (Vis. fot. mes. fuo.)",
      trucco: "Utilissimo per capire subito se una foto è venuta sfocata perché avevi puntato sullo sfondo invece che sugli occhi.",
      pagine: [489],
      vedi: ["non-mette-a-fuoco", "rivedere-cancellare"]
    },
    {
      id: "vedere-dati-scatto",
      cat: "Primi passi",
      titolo: "Vedere data, ora e impostazioni della foto in riproduzione (Vis. im. data/ora sp.)",
      chiavi: ["vis im data ora sp", "vedere iso tempo diaframma foto scattata", "mostrare data e ora in riproduzione", "info scatto riproduzione", "vedere dati esposizione foto"],
      breve: "Mostra o nasconde la data, l'ora e i dati di scatto mentre sfogli le foto; in riproduzione puoi anche premere DISP per vedere tutto.",
      passi: [
        "Apri il percorso qui sotto e scegli Attiv. o Disattiv.",
        "Mentre guardi una foto, premi in alto sulla rotellina (DISP) per vedere istogramma, tempo, F e ISO usati."
      ],
      dove: "MENU → Riproduzione → Opzione ripr. → Vis. im. data/ora sp.",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 7 (Opzione ripr.) → Voce 6 (Vis. im. data/ora sp.)",
      trucco: "Guardare tempo, F e ISO sulle foto venute bene o male è il modo più veloce per imparare.",
      pagine: [491],
      vedi: ["rivedere-cancellare", "istogramma"]
    },
    {
      id: "conferma-cancellazione",
      cat: "Primi passi",
      titolo: "Mettere 'Elimina' o 'Annulla' per primo quando cancelli (Canc.conferma)",
      chiavi: ["canc conferma", "cancellazione veloce o sicura", "conferma elimina foto", "non cancellare foto per sbaglio", "ordine elimina annulla"],
      breve: "Sceglie se nella finestra del cestino è già evidenziato 'Annulla' (più sicuro) oppure 'Elimina' (più veloce).",
      passi: [
        "Apri il percorso qui sotto.",
        "Tieni su Annulla prima per sicurezza, oppure su Elimina prima se cancelli spesso al volo."
      ],
      dove: "MENU → Riproduzione → Elimina → Canc.conferma",
      doveNum: "Scheda 6 · Riproduzione (icona Play) → Gruppo 4 (Elimina) → Voce 3 (Canc.conferma)",
      trucco: "Se vuoi cancellare velocemente con due tocchi del cestino, esiste anche la voce Canc. prem. 2x nello stesso gruppo.",
      pagine: [511],
      vedi: ["rivedere-cancellare", "proteggi-foto"]
    },
    {
      id: "luminosita-mirino",
      cat: "Primi passi",
      titolo: "Regolare la luminosità dentro il mirino (Luminosità mirino)",
      chiavi: ["luminosita mirino", "mirino troppo buio o troppo luminoso", "regolare luce dentro oculare", "mirino elettronico scuro", "luminosita mirino evf"],
      breve: "Regola quanto è luminoso lo schermo interno del mirino (Automatico oppure Manuale da −2 a +2).",
      passi: [
        "Apri il percorso qui sotto.",
        "Di solito Automatico si adatta bene tra sole e buio; se lo vuoi fisso scegli Manuale."
      ],
      dove: "MENU → Impostazione → Mirino/Monitor → Luminosità mirino",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 7 (Mirino/Monitor) → Voce 3 (Luminosità mirino)",
      trucco: "Nello stesso gruppo c'è anche Temp. colore mirino se trovi il mirino troppo freddo o troppo caldo.",
      pagine: [554],
      vedi: ["mirino-monitor", "diottria"]
    },
    {
      id: "fluidita-mirino",
      cat: "Primi passi",
      titolo: "Rendere più fluido il mirino per sport e uccelli (Mirino Fr. fotog.)",
      chiavi: ["mirino fr fotog", "fluidita mirino 120fps", "mirino a scatti in movimento", "frequenza fotogrammi mirino", "mirino 120 fps fluido"],
      breve: "Imposta il mirino su Standard (60 fps, risparmia batteria) oppure Alto (120 fps, immagine fluidissima mentre segui soggetti veloci).",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli Alto (120fps) per sport e uccelli in volo, oppure Standard per risparmiare batteria nei viaggi."
      ],
      dove: "MENU → Impostazione → Mirino/Monitor → Mirino Fr. fotog.",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 7 (Mirino/Monitor) → Voce 6 (Mirino Fr. fotog.)",
      trucco: "A 120 fps seguire un uccello o un'auto in corsa è molto più naturale e stanca meno l'occhio.",
      pagine: [556],
      vedi: ["sport", "animali"]
    },
    {
      id: "visualizzazione-verticale",
      cat: "Primi passi",
      titolo: "Ruotare le scritte quando giri la fotocamera in verticale (Visualizzaz. verticale)",
      chiavi: ["visualizzaz verticale", "scritte dritte in verticale", "numeri girati quando scatto in verticale", "orientamento info schermo", "ruotare info schermo verticale"],
      breve: "Fa ruotare i numeri (tempo, F, ISO) sul monitor quando tieni la fotocamera in verticale per ritratti.",
      passi: [
        "Apri il percorso qui sotto.",
        "Imposta su Attiv. (oppure Disattiv. se preferisci che non ruotino)."
      ],
      dove: "MENU → Impostazione → Mirino/Monitor → Visualizzaz. verticale",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 7 (Mirino/Monitor) → Voce 8 (Visualizzaz. verticale)",
      trucco: "Molto comodo quando scatti tanti ritratti in verticale guardando lo schermo.",
      pagine: [460],
      vedi: ["ritratto", "rotazione-riproduzione"]
    },
    {
      id: "volume-bip",
      cat: "Primi passi",
      titolo: "Abbassare o alzare il volume del 'bip' (Vol. segnale audio)",
      chiavi: ["vol segnale audio", "volume del bip", "abbassare suono messa a fuoco", "bip troppo forte", "regolare volume bip"],
      breve: "Regola il volume del segnale acustico di messa a fuoco e autoscatto invece di spegnerlo del tutto.",
      passi: [
        "Apri il percorso qui sotto.",
        "Regola il livello da 1 (molto basso) a 7."
      ],
      dove: "MENU → Impostazione → Opzione suono → Vol. segnale audio",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 10 (Opzione suono) → Voce 5 (Vol. segnale audio)",
      trucco: "Mettere su 1 o 2 ti fa sentire la conferma dell'autoscatto senza dare fastidio a chi ti sta vicino.",
      pagine: [578],
      vedi: ["suoni-bip", "autoscatto"]
    },
    {
      id: "numero-serie",
      cat: "Primi passi",
      titolo: "Leggere il numero di serie della fotocamera sullo schermo (Visualizza n. di serie)",
      chiavi: ["visualizza n di serie", "numero di serie fotocamera", "seriale sony a7 v", "dove trovo il seriale nel menu", "trovare seriale sony a7 v"],
      breve: "Mostra sullo schermo il numero di serie della tua A7 V senza dover togliere la piastra del treppiede sotto.",
      passi: [
        "Apri il percorso qui sotto.",
        "Leggi il codice sullo schermo (utile per registrazione Sony o assicurazione)."
      ],
      dove: "MENU → Impostazione → Opzione imp. → Visualizza n. di serie",
      doveNum: "Scheda 8 · Impostazione (icona valigetta) → Gruppo 13 (Opzione imp.) → Voce 6 (Visualizza n. di serie)",
      trucco: "Fai una foto allo schermo col telefono appena la compri, così hai sempre il seriale salvato.",
      pagine: [584],
      vedi: ["versione-firmware"]
    }
  ];

  root.SCHEDE = SCHEDE;
  if (typeof module !== "undefined") module.exports = SCHEDE;
})(typeof window !== "undefined" ? window : globalThis);
