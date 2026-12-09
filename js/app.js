/* Interfaccia: domanda -> risposta. I testi stanno in data/schede.js. */
(function () {
  "use strict";

  const SCHEDE = window.SCHEDE;
  const indice = window.Cerca.creaIndice(SCHEDE);
  const perId = new Map(SCHEDE.map(s => [s.id, s]));
  const SUGGERITE = ["controllo-prima-di-uscire", "inizio", "iso-auto", "modi", "alte-luci", "ritratto"];
  const CHIAVE_SENZA = "a7v-domande-senza-risposta";
  const CHIAVE_FAV = "a7v-preferiti";

  const $ = id => document.getElementById(id);
  const chat = $("chat"), scorri = $("scorri"), campo = $("domanda"), finestra = $("indice"), voceBtn = $("voce-btn");
  const filtraIndice = $("filtra-indice"), visore = $("visore"), visoreImg = $("visore-img"), visoreDidascalia = $("visore-didascalia");
  let bottoneVoceAttivo = null, fermaAscolto = null;

  function caricaPreferiti() {
    try { return new Set(JSON.parse(localStorage.getItem(CHIAVE_FAV)) || []); } catch { return new Set(); }
  }
  const preferiti = caricaPreferiti();
  function salvaPreferiti() {
    try { localStorage.setItem(CHIAVE_FAV, JSON.stringify([...preferiti])); } catch { /* memoria non disponibile */ }
  }
  function bottonePreferito(id) {
    const attivo = preferiti.has(id);
    const b = el("button", "btn-fav" + (attivo ? " attivo" : ""), attivo ? "⭐" : "☆");
    b.type = "button";
    b.dataset.favId = id;
    b.setAttribute("aria-label", attivo ? "Togli dai preferiti" : "Salva nei preferiti");
    b.addEventListener("click", () => {
      if (preferiti.has(id)) preferiti.delete(id);
      else preferiti.add(id);
      salvaPreferiti();
      const ora = preferiti.has(id);
      document.querySelectorAll(`[data-fav-id="${id}"]`).forEach(x => {
        x.textContent = ora ? "⭐" : "☆";
        x.classList.toggle("attivo", ora);
        x.setAttribute("aria-label", ora ? "Togli dai preferiti" : "Salva nei preferiti");
      });
      if (finestra.open) riempiIndice(filtraIndice.value);
    });
    return b;
  }

  function fermaLettura() {
    window.Voce?.ferma();
    if (bottoneVoceAttivo) {
      bottoneVoceAttivo.textContent = "🔊 Ascolta";
      bottoneVoceAttivo.classList.remove("attivo");
      bottoneVoceAttivo = null;
    }
  }

  function testoDaLeggere(s) {
    const parti = [s.titolo, s.breve];
    if (s.impostazioni) parti.push(s.impostazioni.map(([k, v]) => `${k}: ${v}`).join(". "));
    if (s.passi) parti.push(s.passi.join(" "));
    if (s.doveNum) parti.push("Dove si trova: " + s.doveNum);
    else if (s.dove) parti.push("Dove si trova: " + s.dove);
    if (s.trucco) parti.push("Consiglio: " + s.trucco);
    return parti.join(". ");
  }

  function avviaLettura(btn, testo) {
    if (bottoneVoceAttivo === btn) { fermaLettura(); return; }
    fermaLettura();
    bottoneVoceAttivo = btn;
    btn.textContent = "⏹ Stop";
    btn.classList.add("attivo");
    window.Voce.parla(testo, () => {
      if (bottoneVoceAttivo === btn) fermaLettura();
    }, () => {
      if (bottoneVoceAttivo === btn) fermaLettura();
    });
  }

  // crea un elemento; il testo passa sempre da textContent
  function el(tag, classe, testo) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (testo) e.textContent = testo;
    return e;
  }

  function bottoneScheda(scheda, classe) {
    const b = el("button", classe || "chip", scheda.titolo);
    b.type = "button";
    b.addEventListener("click", () => {
      if (finestra.open) finestra.close();
      mostra(scheda.titolo, rispostaScheda(scheda));
    });
    return b;
  }

  function chips(schede) {
    const box = el("div", "chips");
    schede.forEach(s => box.append(bottoneScheda(s)));
    return box;
  }

  function rispostaScheda(s, altre, autoLeggi) {
    const r = el("article", "msg risposta");
    const testa = el("div", "testa-risposta");
    testa.append(el("h3", "", s.titolo));
    const azioni = el("div", "azioni-risposta");
    azioni.append(bottonePreferito(s.id));
    if (window.Voce?.letturaSupportata()) {
      const btn = el("button", "btn-ascolta", "🔊 Ascolta");
      btn.type = "button";
      btn.addEventListener("click", () => avviaLettura(btn, testoDaLeggere(s)));
      azioni.append(btn);
      if (autoLeggi) setTimeout(() => avviaLettura(btn, testoDaLeggere(s)), 80);
    }
    testa.append(azioni);
    r.append(testa, el("p", "breve", s.breve));

    if (s.immagini && s.immagini.length) {
      s.immagini.forEach(item => {
        const fig = el("figure", "figura");
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.didascalia || s.titolo;
        img.loading = "lazy";
        img.addEventListener("click", () => {
          visoreImg.src = item.src;
          visoreImg.alt = img.alt;
          visoreDidascalia.textContent = item.didascalia || s.titolo;
          visore.showModal();
        });
        fig.append(img);
        if (item.didascalia) fig.append(el("figcaption", "", item.didascalia));
        r.append(fig);
      });
    }

    if (s.impostazioni) {
      r.append(el("h4", "", "Le impostazioni"));
      const dl = el("dl");
      s.impostazioni.forEach(([nome, valore]) => {
        const riga = el("div");
        riga.append(el("dt", "", nome), el("dd", "", valore));
        dl.append(riga);
      });
      r.append(dl);
    }
    if (s.passi) {
      r.append(el("h4", "", "Fai così"));
      const ol = el("ol");
      s.passi.forEach(p => ol.append(el("li", "", p)));
      r.append(ol);
    }
    if (s.dove) r.append(el("h4", "", "Dove si trova"), el("p", "dove", s.dove));
    if (s.doveNum) r.append(el("p", "dove-num", "📍 " + s.doveNum));
    if (s.trucco) r.append(el("p", "trucco", "💡 " + s.trucco));

    const fonti = [];
    if (s.pagine) fonti.push("Guida Sony, pag. " + s.pagine.join(", "));
    if (s.consiglio) fonti.push("con consigli pratici: sono valori di partenza, poi prova");
    if (fonti.length) r.append(el("p", "fonte", fonti.join(" · ")));

    const collegate = (s.vedi || []).map(id => perId.get(id));
    const vicine = (altre || []).filter(a => !collegate.includes(a)).slice(0, 2);
    const tutte = [...vicine, ...collegate];
    if (tutte.length) r.append(el("h4", "", "Forse ti serve anche"), chips(tutte));
    return r;
  }

  function rispostaNonSo(vicine) {
    const r = el("article", "msg risposta");
    r.append(el("p", "breve", "Questa non la so ancora, Gastone."));
    if (vicine.length) {
      r.append(el("h4", "", "Intendevi una di queste?"), chips(vicine));
    } else {
      r.append(el("h4", "", "Prova con parole più semplici, oppure parti da qui"), chips(SUGGERITE.map(id => perId.get(id))));
    }
    r.append(el("p", "fonte", "Ho segnato la domanda: la trovi in fondo ad Argomenti."));
    return r;
  }

  function mostra(domanda, risposta) {
    document.body.classList.add("in-chat");
    const q = el("div", "msg utente", domanda);
    chat.append(q, risposta);
    scorri.scrollTo({ top: q.offsetTop - scorri.offsetTop - 4, behavior: "smooth" });
  }

  function senzaRisposta() {
    try { return JSON.parse(localStorage.getItem(CHIAVE_SENZA)) || []; } catch { return []; }
  }

  function segna(domanda) {
    const lista = senzaRisposta().filter(d => d !== domanda);
    lista.push(domanda);
    try { localStorage.setItem(CHIAVE_SENZA, JSON.stringify(lista.slice(-30))); } catch { /* memoria non disponibile */ }
  }

  function chiedi(domanda, autoLeggi) {
    fermaLettura();
    const { trovato, risultati } = window.Cerca.cerca(indice, domanda);
    const schede = risultati.map(r => r.scheda);
    if (trovato) {
      // propone le alternative solo se quasi altrettanto pertinenti
      const altre = risultati.slice(1).filter(r => r.punti >= risultati[0].punti * 0.6).map(r => r.scheda);
      mostra(domanda, rispostaScheda(schede[0], altre, autoLeggi));
    } else {
      segna(domanda);
      const r = rispostaNonSo(schede.slice(0, 3));
      mostra(domanda, r);
      if (autoLeggi && window.Voce?.letturaSupportata()) window.Voce.parla("Questa non la so ancora, Gastone.");
    }
  }

  function rigaIndice(s) {
    const riga = el("div", "riga-voce");
    riga.append(bottoneScheda(s, "voce"), bottonePreferito(s.id));
    return riga;
  }

  function riempiIndice(filtro) {
    const elenco = $("elenco");
    elenco.textContent = "";
    const q = String(filtro || "").trim().toLowerCase();
    const corrisponde = s => !q || s.titolo.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q) || s.chiavi.some(c => c.toLowerCase().includes(q));

    const fav = SCHEDE.filter(s => preferiti.has(s.id) && corrisponde(s));
    if (fav.length) {
      elenco.append(el("h3", "", "⭐ I tuoi preferiti"));
      fav.forEach(s => elenco.append(rigaIndice(s)));
    }

    let trovate = fav.length;
    for (const cat of new Set(SCHEDE.map(s => s.cat))) {
      const voci = SCHEDE.filter(s => s.cat === cat && corrisponde(s));
      if (!voci.length) continue;
      trovate += voci.length;
      elenco.append(el("h3", "", cat));
      voci.forEach(s => elenco.append(rigaIndice(s)));
    }
    if (!trovate) elenco.append(el("p", "nota", "Nessun argomento trovato per questa ricerca."));

    const lista = q ? [] : senzaRisposta();
    if (lista.length) {
      elenco.append(el("h3", "", "Domande senza risposta"));
      elenco.append(el("p", "nota", "Copiale e mandale a chi cura il manuale."));
      lista.forEach(d => elenco.append(el("p", "", "• " + d)));
      const copia = el("button", "chip", "Copia l'elenco");
      copia.type = "button";
      copia.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(lista.join("\n")); copia.textContent = "Copiato!"; }
        catch { copia.textContent = "Non riesco a copiare: selezionale a mano"; }
      });
      elenco.append(copia);
    }
  }

  $("modulo").addEventListener("submit", e => {
    e.preventDefault();
    const domanda = campo.value.trim();
    if (!domanda) return;
    campo.value = "";
    campo.blur(); // chiude la tastiera del telefono
    chiedi(domanda);
  });

  function tornaHome() {
    fermaLettura();
    chat.textContent = "";
    document.body.classList.remove("in-chat");
    scorri.scrollTop = 0;
  }

  $("apri-indice").addEventListener("click", () => {
    filtraIndice.value = "";
    riempiIndice("");
    finestra.showModal();
    finestra.scrollTop = 0;
  });
  filtraIndice.addEventListener("input", () => riempiIndice(filtraIndice.value));
  $("chiudi-indice").addEventListener("click", () => finestra.close());
  $("chiudi-visore").addEventListener("click", () => visore.close());
  visore.addEventListener("click", e => { if (e.target === visore) visore.close(); });
  $("home").addEventListener("click", tornaHome);
  $("torna-home").addEventListener("click", tornaHome);

  window._chiudiLivello = () => {
    if (visore.open) { visore.close(); return true; }
    if (finestra.open) { finestra.close(); return true; }
    if (document.body.classList.contains("in-chat")) { tornaHome(); return true; }
    return false;
  };

  if (voceBtn && window.Voce) {
    const statoVoce = $("stato-voce");
    let timerStato = null;
    const mostraStato = (testo, errore) => {
      clearTimeout(timerStato);
      if (!testo) { statoVoce.hidden = true; statoVoce.textContent = ""; statoVoce.classList.remove("errore"); return; }
      statoVoce.textContent = testo;
      statoVoce.classList.toggle("errore", !!errore);
      statoVoce.hidden = false;
      if (errore) timerStato = setTimeout(() => mostraStato(""), 5000);
    };
    const resetAscolto = () => {
      fermaAscolto = null;
      voceBtn.classList.remove("in-ascolto");
      voceBtn.setAttribute("aria-label", "Chiedi a voce");
      campo.placeholder = "Es. quando uso ISO AUTO?";
    };
    voceBtn.addEventListener("click", () => {
      if (fermaAscolto) { fermaAscolto(); resetAscolto(); mostraStato(""); return; }
      fermaLettura();
      voceBtn.classList.add("in-ascolto");
      voceBtn.setAttribute("aria-label", "Ferma ascolto");
      mostraStato("Sto ascoltando, parla pure…");
      fermaAscolto = window.Voce.ascolta({
        onAvvio: () => mostraStato("Sto ascoltando, parla pure…"),
        onParziale: testo => { campo.value = testo; },
        onTesto: testo => {
          resetAscolto();
          mostraStato("");
          campo.value = "";
          chiedi(testo, true);
        },
        onFine: () => {
          resetAscolto();
          if (!statoVoce.classList.contains("errore")) mostraStato("");
        },
        onErrore: (msg, apriTastiera) => {
          resetAscolto();
          mostraStato(msg, true);
          if (apriTastiera) campo.focus();
        }
      });
    });
  }

  SUGGERITE.forEach(id => $("suggerimenti").append(bottoneScheda(perId.get(id))));

  // uso senza internet: serve che l'app sia pubblicata in https (o su localhost)
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
