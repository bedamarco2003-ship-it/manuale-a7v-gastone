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

  function formattaPerVoce(testo) {
    return String(testo || "")
      .replace(/💡/g, "")
      .replace(/→/g, ", poi ")
      .replace(/\s·\s/g, ", ")
      .replace(/\bF(\d+(?:[.,]\d+)?)\b/g, "effe $1")
      .replace(/\bmm\b/gi, "millimetri")
      .replace(/\bAF-C\b/g, "A F continuo")
      .replace(/\bAF-S\b/g, "A F singolo")
      .replace(/\bAF-A\b/g, "A F automatico")
      .replace(/\bMF\b/g, "fuoco manuale")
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
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      onErrore?.();
      return;
    }
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const frase = new SpeechSynthesisUtterance(formattaPerVoce(testo));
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
    return costruttoreAscolto() !== null;
  }

  function ascolta(callbacks) {
    const Ctor = costruttoreAscolto();
    if (!Ctor) {
      callbacks.onErrore?.("Tocca la casella di testo e usa il microfono della tastiera per dettare.");
      return null;
    }
    try {
      const rec = new Ctor();
      rec.lang = "it-IT";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = ev => {
        const testo = ev.results?.[0]?.[0]?.transcript?.trim();
        if (testo) callbacks.onTesto?.(testo);
      };
      rec.onerror = () => {
        callbacks.onErrore?.("Non sono riuscito a sentire la voce. Controlla il permesso del microfono e riprova.");
      };
      rec.onend = () => callbacks.onFine?.();
      rec.start();
      return () => {
        try { rec.stop(); } catch { /* ignora */ }
      };
    } catch {
      callbacks.onErrore?.("Impossibile avviare il microfono su questo dispositivo.");
      return null;
    }
  }

  root.Voce = { parla, ferma, ascolta, ascoltoSupportato, letturaSupportata: () => typeof window !== "undefined" && "speechSynthesis" in window };
})(typeof window !== "undefined" ? window : globalThis);
