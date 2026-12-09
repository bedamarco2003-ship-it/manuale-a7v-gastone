/* Motore vocale (dettatura + lettura ad alta voce), sullo schema di MB Meteo Experience.
 * Solo Web Speech API nativa del telefono, zero librerie esterne.
 */
(function (root) {
  "use strict";

  const VOCI_PREFERITE = [
    /google\s*italiano/i,
    /natural/i,
    /neural/i,
    /wavenet/i,
    /online/i,
    /isabella/i,
    /diego/i,
    /federica/i,
    /alice/i,
    /luca/i,
    /siri/i,
    /enhanced/i,
    /premium/i,
    /elsa/i
  ];

  function punteggioVoce(voce) {
    const hay = `${voce.name || ""} ${voce.voiceURI || ""}`;
    let punti = 0;
    if (voce.localService === false) punti += 25;
    if (/enhanced|premium/i.test(hay)) punti += 40;
    VOCI_PREFERITE.forEach((pattern, idx) => {
      if (pattern.test(hay)) punti += 35 - idx * 2;
    });
    if (/espeak|compact/i.test(hay)) punti -= 50;
    return punti;
  }

  const ABBREVIAZIONI_COMPOSTE = [
    [/Ottur\. a tend\. ant\. el\./gi, "Otturatore a tendina anteriore elettronica"],
    [/Ottur\.re elettron\./gi, "Otturatore elettronico"],
    [/F\.co man\. dir\. cont\./gi, "Fuoco manuale diretto continuo"],
    [/ISO AUTO Min\. VO/gi, "ISO automatico minimo velocità otturatore"],
    [/Imp\. T\. pers\.\/Man\./gi, "Impostazione tasto personalizzato e manopola"],
    [/Imp\. vis\. Live View/gi, "Impostazione visualizzazione Live View"],
    [/Imp\. supp\. registr\./gi, "Impostazione supporti registrazione"],
    [/Impost\. pre-acquisiz\./gi, "Impostazione pre-acquisizione"],
    [/Tempo reg\. pre-acq\./gi, "Tempo registrazione pre-acquisizione"],
    [/Inizio att\. pre-acquis\./gi, "Inizio attivazione pre-acquisizione"],
    [/Ott\. prem\. metà/gi, "Otturatore premuto a metà"],
    [/Tasto ass\. AF/gi, "Tasto assegnato autofocus"],
    [/Modo mis\.esp\./gi, "Modo misurazione esposizione"],
    [/mis\.esp\./gi, "misurazione esposizione"],
    [/Ottimizz\. gm\. din\./gi, "Ottimizzatore gamma dinamica"],
    [/Effetto pelle morb\./gi, "Effetto pelle morbida"],
    [/Vis(?:ual)?\. eff\. cont\./gi, "Visualizzazione effetto contorno"],
    [/Vis\. eff\. contorno/gi, "Visualizzazione effetto contorno"],
    [/Liv\. eff\. contorno/gi, "Livello effetto contorno"],
    [/Col\. eff\. contorno/gi, "Colore effetto contorno"],
    [/Ingrandim\. mes\. fuo\./gi, "Ingrandimento messa a fuoco"],
    [/Ing\. mes\. fc\. in MF/gi, "Ingrandimento messa a fuoco in fuoco manuale"],
    [/Ricon\. sogg\./gi, "Riconoscimento soggetto"],
    [/Sel\. occh\. dx\/sx/gi, "Selezione occhio destro o sinistro"],
    [/Revis\.autom\./gi, "Revisione automatica"],
    [/Segnali audio \(ripr\.\)/gi, "Segnali audio riproduzione"],
    [/Segnale audio \(i\.\/f\.\)/gi, "Segnale audio inizio e fine"],
    [/Blocco parti operaz\./gi, "Blocco parti operative"],
    [/Funz\. anti-polvere/gi, "Funzione antipolvere"],
    [/Funz\. ripr\. interv\./gi, "Funzione ripresa intervallata"],
    [/Esp\. a forc\. cont\./gi, "Esposizione a forcella continua"],
    [/Ordin\.to registr\./gi, "Ordinamento registrazione"],
    [/Registr\. simult\./gi, "Registrazione simultanea"],
    [/Temp\. ali\. DIS\. auto\./gi, "Tempo alimentazione disattivata automatica"],
    [/DISP \(Vis\. sch\.\)/gi, "DISP visualizzazione schermo"],
    [/Mem\. imp\. ripr\./gi, "Memoria impostazioni ripresa"],
    [/Selez\.\/Promem\./gi, "Selezione e promemoria"],
    [/Opzione imp\. al\./gi, "Opzione impostazione alimentazione"],
    [/Opzione imp\./gi, "Opzione impostazione"],
    [/Opzione ripr\./gi, "Opzione riproduzione"],
    [/Opzione visualiz\./gi, "Opzione visualizzazione"],
    [/Visualizz\. ripresa/gi, "Visualizzazione ripresa"],
    [/Vis\. linea griglia/gi, "Visualizzazione linea griglia"],
    [/Sel\. mirino\/monitor/gi, "Selezione mirino o monitor"],
    [/Funzion(?:amen)?\. tattile/gi, "Funzionamento tattile"],
    [/Personalizz\. man\./gi, "Personalizzazione manopole"],
    [/Qualità im\.\/Reg\./gi, "Qualità immagine e registrazione"],
    [/Rapp\.aspetto/gi, "Rapporto aspetto"],
    [/Modo avanzam\./gi, "Modo avanzamento"],
    [/Scatto\/Silenz\./gi, "Scatto e silenzioso"],
    [/Colore\/Tonalità/gi, "Colore e tonalità"],
    [/Bilanc\. bianco/gi, "Bilanciamento bianco"],
    [/Assis\. mes\. a fuo\./gi, "Assistente messa a fuoco"],
    [/Monitoraggio lumin\./gi, "Monitoraggio luminoso"],
    [/Espos\. lunga NR/gi, "Esposizione lunga riduzione rumore"],
    [/ISO alta NR/gi, "ISO alta riduzione rumore"],
    [/Scatta senza ob\./gi, "Scatta senza obiettivo"],
    [/Aum\. vel\. sc\. mu\./gi, "Aumento velocità scatto multiplo"],
    [/Tempo solegg\./gi, "Tempo soleggiato"],
    [/Istogramma & Liv\./gi, "Istogramma e livella"],
    [/Modo mes\. a fuo\./gi, "Modo messa a fuoco"],
    [/Area mes\. a fuo\./gi, "Area messa a fuoco"],
    [/M\.M\./g, "misurato manualmente"]
  ];

  const ABBREVIAZIONI_PAROLE = {
    es: "ad esempio",
    pag: "pagina",
    sec: "secondi",
    min: "minuti",
    ecc: "eccetera",
    attiv: "attivato",
    disattiv: "disattivato",
    autom: "automatico",
    auto: "automatica",
    impostaz: "impostazione",
    impost: "impostazione",
    imp: "impostazione",
    registr: "registrazione",
    reg: "registrazione",
    ripr: "riproduzione",
    riprist: "ripristino",
    ricon: "riconoscimento",
    funz: "funzione",
    funzionamen: "funzionamento",
    funzion: "funzionamento",
    personalizz: "personalizzazione",
    personaliz: "personalizzazione",
    pers: "personalizzato",
    man: "manuale",
    mes: "messa",
    fuo: "fuoco",
    fc: "fuoco",
    avanzam: "avanzamento",
    ingrandim: "ingrandimento",
    ing: "ingrandimento",
    inseguim: "inseguimento",
    visualizz: "visualizzazione",
    visualiz: "visualizzazione",
    visual: "visualizzazione",
    vis: "visualizzazione",
    esposiz: "esposizione",
    espos: "esposizione",
    esp: "esposizione",
    imm: "immagine",
    im: "immagine",
    qual: "qualità",
    rapp: "rapporto",
    supp: "supporti",
    selez: "selezione",
    sel: "selezione",
    silenz: "silenzioso",
    sil: "silenzioso",
    simult: "simultanea",
    ottur: "otturatore",
    ott: "otturatore",
    tend: "tendina",
    ant: "anteriore",
    elettron: "elettronico",
    el: "elettronico",
    cont: "continuo",
    eff: "effetto",
    liv: "livello",
    col: "colore",
    morb: "morbida",
    mot: "motivo",
    gm: "gamma",
    din: "dinamica",
    ottimizz: "ottimizzatore",
    bilanc: "bilanciamento",
    comp: "compensazione",
    conn: "connessione",
    canc: "cancellazione",
    promem: "promemoria",
    operaz: "operative",
    lumin: "luminoso",
    solegg: "soleggiato",
    temp: "tempo",
    ali: "alimentazione",
    dis: "disattivata",
    ob: "obiettivo",
    occh: "occhio",
    sogg: "soggetto",
    sch: "schermo",
    reim: "reimpostazione",
    rem: "remota",
    interv: "intervallata",
    forc: "forcella",
    acquisiz: "acquisizione",
    acquis: "acquisizione",
    acq: "acquisizione",
    ass: "assegnato",
    att: "attivazione",
    prem: "premuto",
    assis: "assistente",
    mem: "memoria",
    sinc: "sincronizzazione",
    stabilizz: "stabilizzazione",
    dir: "diretto",
    int: "intervallo"
  };

  function formattaPerVoce(testo) {
    let out = String(testo || "")
      .replace(/💡/g, "")
      .replace(/→/g, ", poi ")
      .replace(/\s*\.\.+\s*/g, ", ")
      .replace(/\s·\s/g, ", ");

    for (const [re, espanso] of ABBREVIAZIONI_COMPOSTE) {
      out = out.replace(re, espanso);
    }

    // Espande qualsiasi parola abbreviata che termina con il punto (es. "Attiv.", "pag.", "es.")
    out = out.replace(/\b([A-Za-zÀ-ÿ]+)\./g, (match, parola) => {
      const trovata = ABBREVIAZIONI_PAROLE[parola.toLowerCase()];
      return trovata ? trovata : match;
    });

    return out
      .replace(/\bF(\d+(?:[.,]\d+)?)\b/g, "effe $1")
      .replace(/\bmm\b/gi, "millimetri")
      .replace(/\bAF-C\b/g, "A F continuo")
      .replace(/\bAF-S\b/g, "A F singolo")
      .replace(/\bAF-A\b/g, "A F automatico")
      .replace(/\bMF\b/g, "fuoco manuale")
      .replace(/\bdx\b/gi, "destro")
      .replace(/\bsx\b/gi, "sinistro")
      .replace(/(\d+)\s*\/\s*(\d+)/g, "$1 su $2")
      .replace(/[–—]/g, " a ")
      .replace(/["«»]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function miglioreVoceItaliana() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve(null);
    const synth = window.speechSynthesis;
    const scegli = lista => {
      const it = lista.filter(v => (v.lang || "").toLowerCase().startsWith("it"));
      if (!it.length) return null;
      it.sort((a, b) => punteggioVoce(b) - punteggioVoce(a));
      return it[0];
    };
    const subito = synth.getVoices();
    if (subito.length) return Promise.resolve(scegli(subito));
    return new Promise(resolve => {
      const timer = setTimeout(() => resolve(scegli(synth.getVoices())), 400);
      const onChange = () => {
        clearTimeout(timer);
        synth.removeEventListener?.("voiceschanged", onChange);
        resolve(scegli(synth.getVoices()));
      };
      synth.addEventListener?.("voiceschanged", onChange);
    });
  }

  async function parla(testo, onFine, onErrore) {
    const pulito = formattaPerVoce(testo);
    if (typeof window !== "undefined" && typeof window.AndroidVoice?.speak === "function") {
      window._onAndroidTtsDone = () => {
        delete window._onAndroidTtsDone;
        delete window._onAndroidTtsError;
        onFine?.();
      };
      window._onAndroidTtsError = () => {
        delete window._onAndroidTtsDone;
        delete window._onAndroidTtsError;
        onErrore?.();
      };
      window.AndroidVoice.speak(pulito);
      return;
    }
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      onErrore?.();
      return;
    }
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const frase = new SpeechSynthesisUtterance(pulito);
      frase.lang = "it-IT";
      frase.rate = 0.98;
      frase.pitch = 1.02;
      const migliore = await miglioreVoceItaliana();
      if (migliore) frase.voice = migliore;
      frase.onend = () => onFine?.();
      frase.onerror = () => onErrore?.();
      synth.speak(frase);
    } catch {
      onErrore?.();
    }
  }

  function ferma() {
    try {
      if (typeof window !== "undefined" && typeof window.AndroidVoice?.stopSpeaking === "function") {
        delete window._onAndroidTtsDone;
        delete window._onAndroidTtsError;
        window.AndroidVoice.stopSpeaking();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignora
    }
  }

  function costruttoreAscolto() {
    if (typeof window === "undefined") return null;
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function ascoltoSupportato() {
    return (typeof window !== "undefined" && typeof window.AndroidVoice?.startSpeechToText === "function") || costruttoreAscolto() !== null;
  }

  function sbloccaAudio() {
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance("");
        u.volume = 0;
        window.speechSynthesis.speak(u);
      }
    } catch {
      // ignora
    }
  }

  function ascolta(callbacks) {
    if (typeof window !== "undefined" && typeof window.AndroidVoice?.startSpeechToText === "function") {
      let annullato = false;
      window._onAndroidVoiceResult = testo => {
        delete window._onAndroidVoiceResult;
        delete window._onAndroidVoiceError;
        if (annullato) return;
        const pulito = String(testo || "").trim();
        if (pulito) callbacks.onTesto?.(pulito);
        else callbacks.onFine?.();
      };
      window._onAndroidVoiceError = msg => {
        delete window._onAndroidVoiceResult;
        delete window._onAndroidVoiceError;
        if (annullato) return;
        if (msg) callbacks.onErrore?.(msg, false);
        else callbacks.onFine?.();
      };
      window.AndroidVoice.startSpeechToText();
      return () => { annullato = true; };
    }

    const Ctor = costruttoreAscolto();
    if (!Ctor) {
      callbacks.onErrore?.("Su questo browser usa il microfono della tastiera per dettare.", true);
      return null;
    }
    try {
      const rec = new Ctor();
      rec.lang = "it-IT";
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      let inviato = false;
      let ultimoTesto = "";

      rec.onstart = () => callbacks.onAvvio?.();
      rec.onresult = ev => {
        let finale = "";
        let parziale = "";
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const r = ev.results[i];
          const txt = r[0]?.transcript || "";
          if (r.isFinal) finale += txt;
          else parziale += txt;
        }
        const visibile = (finale || parziale).trim();
        if (visibile) {
          ultimoTesto = visibile;
          callbacks.onParziale?.(visibile);
        }
        if (finale.trim() && !inviato) {
          inviato = true;
          callbacks.onTesto?.(finale.trim());
        }
      };
      rec.onerror = ev => {
        const codice = ev?.error || "sconosciuto";
        if (codice === "aborted") { callbacks.onFine?.(); return; }
        let msg = `Microfono non riuscito (${codice}). Riprova.`;
        if (codice === "not-allowed" || codice === "service-not-allowed") {
          msg = `Microfono bloccato (${codice}): consenti il microfono nelle impostazioni del browser.`;
        } else if (codice === "network") {
          msg = "Per parlare serve internet attivo (oppure usa il microfono della tastiera).";
        } else if (codice === "no-speech") {
          msg = "Non ho sentito nulla: tocca il microfono e parla subito.";
        } else if (codice === "audio-capture") {
          msg = "Microfono non trovato o occupato da un'altra app.";
        }
        callbacks.onErrore?.(msg, false);
      };
      rec.onend = () => {
        if (!inviato && ultimoTesto) {
          inviato = true;
          callbacks.onTesto?.(ultimoTesto);
        } else {
          callbacks.onFine?.();
        }
      };
      rec.start();
      return () => {
        try { rec.stop(); } catch { /* ignora */ }
      };
    } catch {
      callbacks.onErrore?.("Microfono non disponibile qui: usa il microfono della tastiera.", true);
      return null;
    }
  }

  const API = {
    parla,
    ferma,
    sbloccaAudio,
    ascolta,
    ascoltoSupportato,
    formattaPerVoce,
    letturaSupportata: () => (typeof window !== "undefined" && (typeof window.AndroidVoice?.speak === "function" || "speechSynthesis" in window))
  };
  root.Voce = API;
  if (typeof module !== "undefined") module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
