/* Interfaccia: domanda -> risposta. I testi stanno in data/schede.js. */
(function () {
  "use strict";

  const SCHEDE = window.SCHEDE;
  const indice = window.Cerca.creaIndice(SCHEDE);
  const perId = new Map(SCHEDE.map(s => [s.id, s]));
  const SUGGERITE = ["inizio", "iso-auto", "modi", "alte-luci", "ritratto", "mosso"];
  const CHIAVE_SENZA = "a7v-domande-senza-risposta";

  const $ = id => document.getElementById(id);
  const chat = $("chat"), scorri = $("scorri"), campo = $("domanda"), finestra = $("indice");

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

  function rispostaScheda(s, altre) {
    const r = el("article", "msg risposta");
    r.append(el("h3", "", s.titolo), el("p", "breve", s.breve));

    if (s.immagini && s.immagini.length) {
      s.immagini.forEach(item => {
        const fig = el("figure", "figura");
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.didascalia || s.titolo;
        img.loading = "lazy";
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

  function chiedi(domanda) {
    const { trovato, risultati } = window.Cerca.cerca(indice, domanda);
    const schede = risultati.map(r => r.scheda);
    if (trovato) {
      // propone le alternative solo se quasi altrettanto pertinenti
      const altre = risultati.slice(1).filter(r => r.punti >= risultati[0].punti * 0.6).map(r => r.scheda);
      mostra(domanda, rispostaScheda(schede[0], altre));
    } else {
      segna(domanda);
      mostra(domanda, rispostaNonSo(schede.slice(0, 3)));
    }
  }

  function riempiIndice() {
    const elenco = $("elenco");
    elenco.textContent = "";
    for (const cat of new Set(SCHEDE.map(s => s.cat))) {
      elenco.append(el("h3", "", cat));
      SCHEDE.filter(s => s.cat === cat).forEach(s => elenco.append(bottoneScheda(s, "voce")));
    }
    const lista = senzaRisposta();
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

  $("apri-indice").addEventListener("click", () => { riempiIndice(); finestra.showModal(); finestra.scrollTop = 0; });
  $("chiudi-indice").addEventListener("click", () => finestra.close());
  $("home").addEventListener("click", () => {
    chat.textContent = "";
    document.body.classList.remove("in-chat");
    scorri.scrollTop = 0;
  });

  SUGGERITE.forEach(id => $("suggerimenti").append(bottoneScheda(perId.get(id))));

  // uso senza internet: serve che l'app sia pubblicata in https (o su localhost)
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
