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

  root.Voce = {
    parla,
    ferma,
    sbloccaAudio,
    ascolta,
    ascoltoSupportato,
    letturaSupportata: () => (typeof window !== "undefined" && (typeof window.AndroidVoice?.speak === "function" || "speechSynthesis" in window))
  };
})(typeof window !== "undefined" ? window : globalThis);
