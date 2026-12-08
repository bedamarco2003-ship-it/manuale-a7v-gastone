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
      chiavi: ["personalizzare tasti", "tasto c1", "tasto c2", "tasti c", "assegnare funzione a un tasto"],
      breve: "Puoi dare a quasi ogni tasto la funzione che vuoi.",
      passi: [
        "Apri il percorso qui sotto.",
        "Scegli il tasto e premi al centro della rotellina.",
        "Scegli la nuova funzione."
      ],
      dove: "MENU → Impostazione → Funz. personaliz. → Imp. T. pers./Man.",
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
      passi: [
        "Imposta tutto come lo vuoi (modo, ISO, fuoco, scatto).",
        "Apri il percorso qui sotto e scegli il numero 1, 2 o 3.",
        "Quando serve, gira la manopola del modo su quel numero."
      ],
      dove: "MENU → Ripresa → Modo ripresa → Mem. imp. ripr.",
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
      passi: [
        "Per le foto va benissimo una buona SD UHS-II.",
        "Per i video 4K serve almeno una SDXC V60 (per i formati più pesanti V90 o CFexpress).",
        "Con due schede puoi registrare la stessa foto su entrambe, come copia di sicurezza."
      ],
      dove: "MENU → Ripresa → Supporti → Imp. supp. registr.",
      pagine: [99, 104, 105],
      vedi: ["formattare"]
    },
    {
      id: "formattare",
      cat: "Primi passi",
      titolo: "Come formatto la scheda?",
      chiavi: ["formattare", "formattazione", "cancellare tutta la scheda", "svuotare la scheda"],
      breve: "Formattare cancella TUTTO per sempre: prima salva le foto sul computer.",
      passi: ["Salva le foto altrove.", "Apri il percorso qui sotto.", "Scegli lo slot e conferma."],
      dove: "MENU → Ripresa → Supporti → Formatta",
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
      chiavi: ["modi di scatto", "modo di scatto", "quale modo", "p a s m", "manopola del modo", "differenza tra a s m", "modalita"],
      breve: "Scegli in base a cosa ti interessa controllare.",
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
      chiavi: ["modo p", "programma", "program auto"],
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
      chiavi: ["modo s", "priorita tempi", "tempo di scatto", "tempi di scatto", "velocita otturatore", "che tempo uso"],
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
      chiavi: ["modo m", "manuale", "esposizione manuale"],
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
      trucco: "Se le foto in A vengono mosse, alza la velocità con 'ISO AUTO Min. VO'.",
      consiglio: true,
      pagine: [244, 246, 247, 687],
      vedi: ["iso-minimo-tempo", "iso", "grana"]
    },
    {
      id: "iso-minimo-tempo",
      cat: "Luce ed esposizione",
      titolo: "ISO AUTO Min. VO: evitare foto mosse in A e P",
      chiavi: ["iso auto min vo", "tempo minimo", "tempo troppo lento in a", "iso auto tempo minimo"],
      breve: "Dice alla fotocamera sotto quale tempo deve alzare gli ISO invece di rallentare.",
      passi: [
        "Vale solo in P e A con ISO AUTO.",
        "Persone ferme: scegli Veloce. Bambini: scegli un tempo fisso, per esempio 1/500."
      ],
      dove: "MENU → Esposizione/Colore → Esposizione → ISO AUTO Min. VO",
      trucco: "Se la luce è pochissima e gli ISO arrivano al massimo, il tempo rallenta comunque.",
      pagine: [247],
      vedi: ["iso-auto", "mosso"]
    },
    {
      id: "alte-luci",
      cat: "Luce ed esposizione",
      titolo: "Come faccio a non bruciare le alte luci?",
      chiavi: ["bruciare le alte luci", "alte luci", "foto bruciata", "sovraesposta", "troppo chiara", "cielo bianco", "bianco senza dettagli", "highlight"],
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
      pagine: [243],
      vedi: ["alte-luci", "istogramma"]
    },
    {
      id: "istogramma",
      cat: "Luce ed esposizione",
      titolo: "Come leggo l'istogramma?",
      chiavi: ["istogramma", "grafico", "leggere esposizione"],
      breve: "È un grafico della luce: a sinistra gli scuri, a destra i chiari.",
      passi: [
        "Picco schiacciato a destra = stai bruciando: scurisci.",
        "Picco schiacciato a sinistra = ombre nere: schiarisci.",
        "Per vederlo premi DISP finché compare."
      ],
      dove: "Se non compare: MENU → Impostazione → Funz. personaliz. → DISP (Vis. sch.) e metti la spunta su Istogramma.",
      pagine: [80, 231],
      vedi: ["alte-luci"]
    },
    {
      id: "compensazione",
      cat: "Luce ed esposizione",
      titolo: "La foto è troppo chiara o troppo scura: come correggo?",
      chiavi: ["troppo scura", "troppo chiara", "schiarire", "scurire", "compensazione esposizione", "esposizione", "sottoesposta", "piu luminosa"],
      breve: "Usa la compensazione dell'esposizione: + schiarisce, − scurisce.",
      passi: [
        "Premi il tasto al centro della manopola posteriore R per sbloccarla.",
        "Girala verso + o − e guarda lo schermo.",
        "Alla fine riportala a 0."
      ],
      dove: "MENU → Esposizione/Colore → Comp. esposiz.",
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
      pagine: [236],
      vedi: ["alte-luci", "concerto"]
    },
    {
      id: "ael",
      cat: "Luce ed esposizione",
      titolo: "Blocco dell'esposizione (tasto AEL)",
      chiavi: ["ael", "blocco esposizione", "bloccare esposizione"],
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
      trucco: "Se non vuoi pensarci: AF continuo.",
      consiglio: true,
      pagine: [159],
      vedi: ["fuoco-area", "occhio", "inseguimento", "non-mette-a-fuoco"]
    },
    {
      id: "fuoco-area",
      cat: "Messa a fuoco",
      titolo: "Area di messa a fuoco: Ampia, Zona, Spot?",
      chiavi: ["area di messa a fuoco", "area fuoco", "punto di fuoco", "ampia", "zona", "spot di fuoco", "mette a fuoco la cosa sbagliata", "mette a fuoco lo sfondo", "spostare il punto di fuoco"],
      breve: "Decidi dove la fotocamera deve cercare il fuoco.",
      impostazioni: [
        ["Ampia", "sceglie lei in tutto lo schermo"],
        ["Zona", "scegli tu una parte dello schermo"],
        ["Al centro", "solo al centro"],
        ["Spot (da XS a XL)", "un punto preciso che sposti col joystick"],
        ["Inseguimento", "aggancia il soggetto e lo segue (solo con AF continuo)"]
      ],
      dove: "Tasto C2, oppure MENU → Messa a fuoco → Area mes. a fuo.",
      trucco: "Se mette a fuoco lo sfondo o un ramo davanti: passa a Spot e mettilo sul soggetto.",
      pagine: [161, 162],
      vedi: ["inseguimento", "fuoco-modo"]
    },
    {
      id: "occhio",
      cat: "Messa a fuoco",
      titolo: "Come metto a fuoco l'occhio (persone, animali, uccelli)?",
      chiavi: ["occhio", "occhi", "eye af", "riconoscimento soggetto", "riconosce il viso", "volto", "faccia", "soggetto da riconoscere"],
      breve: "La A7 V riconosce da sola il soggetto: basta attivarlo e dirle cosa cercare.",
      passi: [
        "Metti Ricon. sogg. in AF su Attiv.",
        "In 'Soggetto da ricon.' scegli: Umano, Animale, Volatile, Insetto, Auto/Treno, Aereo, oppure Automatico.",
        "Premi a metà il pulsante: vedrai il riquadro sull'occhio."
      ],
      dove: "MENU → Messa a fuoco → Ricon. soggetto",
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
      chiavi: ["fuoco manuale", "mf", "anello di messa a fuoco", "focus manuale", "dmf"],
      breve: "Scegli Mes. fuo. man. e gira l'anello dell'obiettivo.",
      passi: [
        "Modo messa a fuoco: Mes. fuo. man. (se l'obiettivo ha l'interruttore AF/MF, usa quello).",
        "Gira l'anello.",
        "Ingrandisci l'immagine per controllare il dettaglio."
      ],
      dove: "MENU → Messa a fuoco → AF/MF → Modo mes. a fuo.",
      pagine: [159, 168],
      vedi: ["fuochi", "stelle", "macro"]
    },

    /* ───────────── SCATTO ───────────── */
    {
      id: "avanzamento",
      cat: "Scatto",
      titolo: "Singolo, raffica, autoscatto, bracketing: quando?",
      chiavi: ["modo di avanzamento", "avanzamento", "modi di scatto raffica singolo", "scatto singolo", "bracketing"],
      breve: "È il 'quante foto fa quando premi'.",
      impostazioni: [
        ["Scatto singolo", "una pressione, una foto"],
        ["Scatto multiplo", "raffica finché tieni premuto"],
        ["Autoscatto", "per entrare nella foto o non muovere la fotocamera"],
        ["Esposizione a forcella", "più foto con luminosità diverse"],
        ["Forcella di messa a fuoco", "più foto con fuoco diverso, per macro"]
      ],
      dove: "Lato sinistro della rotellina, oppure MENU → Ripresa → Modo avanzam.",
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
      titolo: "Pre-acquisizione: non perdere l'attimo",
      chiavi: ["pre acquisizione", "pre capture", "perdo l'attimo", "scatto in ritardo", "arrivo tardi"],
      breve: "Salva anche le foto di un attimo PRIMA di premere fino in fondo (fino a 1 secondo).",
      passi: [
        "Metti Tipo di scatto su elettronico e modo avanzamento su Scatto multiplo.",
        "Attiva la Pre-acquisizione.",
        "Tieni premuto a metà e aspetta; al momento giusto premi fino in fondo."
      ],
      dove: "MENU → Ripresa → Modo avanzam. → Impost. pre-acquisiz.",
      trucco: "Perfetta per uccelli che decollano, tuffi, candeline. Spegnila dopo.",
      pagine: [281],
      vedi: ["raffica", "animali"]
    },
    {
      id: "autoscatto",
      cat: "Scatto",
      titolo: "Come metto l'autoscatto?",
      chiavi: ["autoscatto", "timer", "foto di gruppo con me", "entrare nella foto"],
      breve: "10 o 5 secondi per entrare nella foto, 2 secondi per non muovere la fotocamera.",
      passi: ["Premi il lato sinistro della rotellina.", "Scegli Autoscatto e i secondi.", "Alla fine torna su Scatto singolo."],
      pagine: [284],
      vedi: ["gruppo", "paesaggio"]
    },
    {
      id: "silenzioso",
      cat: "Scatto",
      titolo: "Otturatore meccanico o elettronico? Scattare in silenzio",
      chiavi: ["silenzioso", "senza rumore", "otturatore elettronico", "otturatore meccanico", "tipo di scatto", "chiesa", "teatro"],
      breve: "Meccanico per l'uso normale e col flash; elettronico per il silenzio e la raffica veloce.",
      passi: ["Per il silenzio, attiva il Modo silenzioso."],
      dove: "MENU → Ripresa → Scatto/Silenz. → Impost. modo sil.",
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
      pagine: [358],
      vedi: ["silenzioso"]
    },
    {
      id: "stabilizzatore",
      cat: "Scatto",
      titolo: "Lo stabilizzatore (SteadyShot): quando acceso?",
      chiavi: ["stabilizzatore", "stabilizzazione", "steadyshot", "treppiede"],
      breve: "Acceso a mano libera, spento sul treppiede.",
      dove: "MENU → Ripresa → Stabilizz. imm. → SteadyShot (se l'obiettivo ha un interruttore, si usa quello)",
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
      chiavi: ["sfondo sfocato", "sfocare lo sfondo", "bokeh", "effetto sfocato dietro"],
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
      chiavi: ["paesaggio", "paesaggi", "montagna", "mare", "panorama", "tutto nitido"],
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
      titolo: "Impostazioni per un tramonto",
      chiavi: ["tramonto", "alba", "cielo rosso", "sole che scende"],
      breve: "Scurisci un po' per tenere i colori intensi.",
      impostazioni: [
        ["Modo", "A, F8"],
        ["ISO", "100 o AUTO"],
        ["Esposizione", "da −0,7 a −1,3"],
        ["Bilanc. bianco", "Luce giorno o Ombra (più caldo): non Automatico"],
        ["Formato", "RAW"]
      ],
      trucco: "Resta anche 20 minuti dopo che il sole è sparito: spesso arrivano i colori migliori. Non guardare il sole nel mirino.",
      consiglio: true,
      vedi: ["alte-luci", "bianco", "controluce"]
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
      chiavi: ["sport", "bambini che corrono", "bambino", "figlio", "nipote", "calcio", "movimento", "bloccare il movimento", "partita", "corsa"],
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
      titolo: "Cielo stellato",
      chiavi: ["stelle", "cielo stellato", "via lattea", "astrofotografia"],
      breve: "Treppiede, tutto manuale, lontano dalle luci della città.",
      impostazioni: [
        ["Modo", "M"],
        ["Diaframma", "il più piccolo (F1.8–F2.8)"],
        ["Tempo", "15 secondi con un 20 mm (più zoomi, più deve essere breve)"],
        ["ISO", "3200 – 6400"],
        ["Fuoco", "manuale su una stella, ingrandendo"],
        ["Extra", "autoscatto 2 sec, stabilizzatore spento, RAW"]
      ],
      trucco: "Se non vedi nulla sullo schermo, c'è la funzione 'Monitoraggio lumin.' da assegnare a un tasto.",
      consiglio: true,
      pagine: [401],
      vedi: ["fuoco-manuale", "tasti-personalizzati"]
    },
    {
      id: "fuochi",
      cat: "Come ottenere...",
      titolo: "Fuochi d'artificio",
      chiavi: ["fuochi d'artificio", "fuochi artificiali", "botti", "capodanno"],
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
      chiavi: ["macro", "fiori", "fiore", "insetti", "oggetti piccoli", "da vicino", "close up", "cibo"],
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
      chiavi: ["non scatta", "non fa la foto", "bloccata", "pulsante non funziona", "errore scheda"],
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
      chiavi: ["reset", "ripristinare", "impostazioni di fabbrica", "ho pasticciato", "azzerare", "tornare come prima"],
      breve: "Puoi ripristinare: le foto sulla scheda NON si cancellano.",
      passi: ["Apri il percorso qui sotto.", "Scegli 'Riprist. impost. fotocamera' (azzera le impostazioni di ripresa).", "'Inizializzazione' azzera proprio tutto."],
      dove: "MENU → Impostazione → Reim./Salva imp. → Ripristino impostaz.",
      pagine: [594],
      vedi: ["inizio"]
    },

    /* ───────────── FILE, VIDEO, TELEFONO ───────────── */
    {
      id: "raw-jpeg",
      cat: "File, video e telefono",
      titolo: "RAW, JPEG o HEIF: cosa scelgo?",
      chiavi: ["raw", "jpeg", "jpg", "heif", "formato file", "formato foto", "qualita immagine"],
      breve: "JPEG è la foto pronta. RAW è il 'negativo' da sistemare sul computer.",
      impostazioni: [
        ["Non ritocchi le foto", "JPEG"],
        ["Vuoi poter recuperare", "RAW & JPEG"],
        ["Tipo di RAW", "Compresso(HQ) è un buon compromesso"]
      ],
      dove: "MENU → Ripresa → Qualità im./Reg. → Impostaz. qual. imm.",
      trucco: "Per aprire i RAW serve un programma adatto (Sony offre Imaging Edge Desktop).",
      pagine: [307, 309],
      vedi: ["alte-luci"]
    },
    {
      id: "telefono",
      cat: "File, video e telefono",
      titolo: "Come passo le foto al telefono?",
      chiavi: ["telefono", "smartphone", "passare le foto", "trasferire foto", "bluetooth", "wifi", "creators app", "telecomando"],
      breve: "Con l'app Sony Creators' App.",
      passi: [
        "Installa Creators' App sul telefono.",
        "Sulla fotocamera apri il percorso qui sotto e attiva il Bluetooth.",
        "Apri l'app e segui le istruzioni per l'abbinamento."
      ],
      dove: "MENU → Rete → Coll/Ripr. rem. → Conn. smartphone",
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
      trucco: "In Italia usa PAL (25/50p) per evitare sfarfallii con le luci di casa.",
      consiglio: true,
      pagine: [115, 317, 331],
      vedi: ["rallentatore", "schede"]
    },
    {
      id: "rallentatore",
      cat: "File, video e telefono",
      titolo: "Rallentatore e time-lapse (S&Q)",
      chiavi: ["rallentatore", "slow motion", "s&q", "time lapse", "timelapse", "accelerato", "intervallo"],
      breve: "Metti la leva su S&Q e scegli se rallentare o accelerare.",
      passi: [
        "Leva su S&Q.",
        "Scegli Movimento L&R (rallentato o accelerato) oppure Time-lapse.",
        "Premi MOVIE."
      ],
      dove: "MENU → Ripresa → Qualità im./Reg. → Impostazioni L&R",
      trucco: "Il rallentatore non registra l'audio.",
      pagine: [151, 322],
      vedi: ["video"]
    },
    {
      id: "flash",
      cat: "File, video e telefono",
      titolo: "Il flash: serve? Come si usa?",
      chiavi: ["flash", "lampo", "occhi rossi"],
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
      pagine: [573, 574],
      vedi: []
    },
    {
      id: "si-spegne",
      cat: "Problemi",
      titolo: "La fotocamera si spegne da sola",
      chiavi: ["si spegne da sola", "si spegne", "spegnimento automatico", "schermo nero"],
      breve: "Di solito è il risparmio energia, oppure la batteria è scarica.",
      passi: [
        "Premi a metà il pulsante di scatto per risvegliarla.",
        "Controlla la batteria.",
        "Puoi allungare il tempo prima dello spegnimento dal menu qui sotto."
      ],
      dove: "MENU → Impostazione → Opzione imp. al. → Temp. ali. DIS. auto.",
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
      chiavi: ["luna", "luna piena"],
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
      chiavi: ["viaggio", "vacanza", "vacanze", "passeggiata", "tuttofare", "impostazione per tutto", "foto in strada"],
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
    }
  ];

  root.SCHEDE = SCHEDE;
  if (typeof module !== "undefined") module.exports = SCHEDE;
})(typeof window !== "undefined" ? window : globalThis);
