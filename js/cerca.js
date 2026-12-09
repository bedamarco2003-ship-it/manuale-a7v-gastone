/* Motore di ricerca: dalla domanda scritta alle schede. Nessuna libreria, funziona offline.
 * Test: node test/test.js
 */
(function (root) {
  "use strict";

  const VUOTE = new Set(("a ad al allo alla ai agli alle anche ancora avere ho hai ha abbiamo hanno che chi ci con cosa " +
    "come da dal dalla dei degli delle del dell della di dove e ed era essere faccio fare fai fa fatto gli i il in io " +
    "la le lo l ma me mi mia mio miei mie ne nel nella nei nelle no non o per piu po poi puo posso puoi quando quale quali " +
    "quanto quello quella questo questa se si sia sono su sul sulla sui te ti tu tra fra un una uno uso usare usa uso " +
    "va vanno viene vengono vorrei voglio devo deve serve meglio bene sempre mai molto tanto troppo cioe gastone ciao " +
    "impostazioni impostazione impostare imposto settaggi settaggio consigli consiglio ottenere scattare scatto scatti " +
    "foto fotografia fotografare fotocamera macchina sony a7 a7v v mettere metto metti funziona perche sola solo vedo attivo " +
    "scusa dimmi spiegami capire capisco sapere aiuto aiutami favore trovo trova regolo " +
    "spiegazione semplice chiede bisogno esattamente rapida conviene configura italiano fammi dici tutto fara " +
    "parole povere pratica voce riguarda significano significa opzioni senso regola passo istruzioni chiarisci " +
    "cambia cambiare modifica modificare succede disattivo disattivare attivare evitare errori sistemare puoi riassunto " +
    "ideale parametri cercare funzione sezione partendo zero significato guida facile poche spiegato dettagliata").split(" "));

  // parola scritta dall'utente -> parola usata nelle schede
  const SINONIMI = {
    scura: "scuro", buie: "buio", bimbo: "bambino", bimba: "bambino", bimbi: "bambino", bambina: "bambino",
    nipotino: "nipote", nipotina: "nipote", cagnolino: "cane", gattino: "gatto", micio: "gatto",
    volatile: "uccello", volatili: "uccello", rondine: "uccello", pila: "batteria", carica: "caricare",
    ricaricare: "caricare", ricarico: "caricare", carico: "caricare", lente: "obiettivo", ottica: "obiettivo",
    cellulare: "telefono", iphone: "telefono", android: "telefono", filmare: "video", filmino: "video",
    sfocare: "sfocato", sfuocato: "sfocato", sfuocata: "sfocato", sgranate: "sgranata", cancello: "cancellare", elimino: "eliminare", formatto: "formattare", formatta: "formattare",
    comp: "compensazione", esposiz: "esposizione", espos: "esposizione", ottimizz: "ottimizzatore",
    gm: "gamma", din: "dinamica", bilanc: "bilanciamento", pers: "personalizzato", personaliz: "personalizzare",
    man: "manuale", ricon: "riconoscimento", avanzam: "avanzamento", sil: "silenzioso", silenz: "silenzioso",
    mes: "messa", fuo: "fuoco", supp: "supporti", registr: "registrazione", ripr: "riproduzione",
    mem: "memoria", vis: "visualizzazione", visual: "visualizzazione", visualizz: "visualizzazione",
    impost: "impostazione", impostaz: "impostazione", imp: "impostazione", ottur: "otturatore",
    tend: "tendina", ant: "anteriore", el: "elettronico", elettron: "elettronico", cont: "continuo",
    eff: "effetto", morb: "morbida", rapp: "rapporto", ingrandim: "ingrandimento", ing: "ingrandimento",
    riprist: "ripristino", funz: "funzione", funzionamen: "funzionamento", operaz: "operative",
    selez: "selezione", sel: "selezione", promem: "promemoria", simult: "simultanea",
    acq: "acquisizione", acquisiz: "acquisizione", interv: "intervallata", forc: "forcella",
    autom: "automatico", revis: "revisione", lumin: "luminoso", solegg: "soleggiato", conn: "connessione"
  };

  function normalizza(testo) {
    return String(testo || "")
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/α/g, "a")
      .replace(/\b(a7|alpha ?7) ?(v|5|mark ?5)\b/g, "a7v")
      .replace(/\bp\s+a\s+s\s+m\b/g, "pasm")
      .replace(/\bmis\.?\s*esp\b/g, "misurazione esposizione")
      .replace(/\baf[ -]([sca])\b/g, "af$1")
      .replace(/\baps[ -]c\b/g, "apsc")
      .replace(/\bs ?& ?q\b/g, "seq")
      .replace(/\bl ?& ?r\b/g, "ler")
      .replace(/\bhi ?\+/g, "hipiu")
      .replace(/\b(modo|modalita|in|su|posizione) ([apsm])\b/g, "$1 modo$2")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  // radice approssimata: toglie le vocali finali (mosso/mosse/mossa -> moss)
  function radice(parola) {
    if (parola.length < 4 || /\d/.test(parola) || /^modo[apsm]$/.test(parola)) return parola;
    const r = parola.replace(/[aeiou]+$/, "").replace(/h$/, "");
    return r.length >= 3 ? r : parola;
  }

  function parole(testo) {
    return normalizza(testo).split(" ")
      .filter(p => p && !VUOTE.has(p) && (p.length > 1 || /\d/.test(p)))
      .map(p => radice(SINONIMI[p] || p));
  }

  // distanza <= 1 (un errore di battitura, su parole >= 6 caratteri per evitare falsi positivi)
  function quasiUguali(a, b) {
    if (a.length < 6 || b.length < 6 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, errori = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++errori > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else if (a[i] === b[j + 1] && a[i + 1] === b[j]) { i += 2; j += 2; }
      else { i++; j++; }
    }
    return errori + (a.length - i) + (b.length - j) <= 1;
  }

  function creaIndice(schede) {
    const voci = schede.map(s => ({
      scheda: s,
      chiavi: s.chiavi.map(parole).filter(c => c.length),
      titolo: new Set(parole(s.titolo)),
      corpo: new Set(parole([s.breve, s.trucco, (s.passi || []).join(" "),
        (s.impostazioni || []).map(r => r.join(" ")).join(" ")].join(" ")))
    }));
    // quante schede contengono la parola in titolo o chiavi: le parole rare pesano di più
    const freq = new Map();
    for (const v of voci) {
      for (const p of new Set([...v.titolo, ...v.chiavi.flat()])) freq.set(p, (freq.get(p) || 0) + 1);
    }
    return { voci, freq, vocabolario: [...freq.keys()] };
  }

  function cerca(indice, domanda) {
    let q = parole(domanda);
    // correzione errori di battitura sulle parole sconosciute
    q = q.map(p => indice.freq.has(p) ? p : (indice.vocabolario.find(v => quasiUguali(p, v)) || p));
    const insieme = new Set(q);
    // domande fatte solo di parole "vuote" (es. "come si usa?"): confronto con la frase intera
    const frase = " " + normalizza(domanda) + " ";
    const peso = p => 1 + Math.log(indice.voci.length / (indice.freq.get(p) || indice.voci.length));

    const risultati = indice.voci.map(v => {
      let punti = 0, forte = 0, chiaveMigliore = 0;
      for (const chiave of v.chiavi) {
        if (chiave.every(p => insieme.has(p))) {
          const val = chiave.reduce((t, p) => t + peso(p), 0) * (chiave.length > 1 ? 2 : 1.5);
          chiaveMigliore = Math.max(chiaveMigliore, val);
        }
      }
      const parziali = new Set(v.chiavi.flat());
      for (const p of insieme) {
        if (v.titolo.has(p)) { punti += peso(p) * 1.0; forte++; }
        else if (parziali.has(p)) { punti += peso(p) * 0.7; forte++; }
        else if (v.corpo.has(p)) punti += 0.3;
      }
      if (chiaveMigliore) forte++;
      if (v.scheda.chiavi.some(c => { const n = normalizza(c); return n.includes(" ") && frase.includes(" " + n + " "); })) {
        chiaveMigliore += 3; forte++;
      }
      return { scheda: v.scheda, punti: forte ? punti + chiaveMigliore : 0 };
    }).filter(r => r.punti > 0).sort((a, b) => b.punti - a.punti);

    // Sicuro solo se una buona parte delle parole importanti è conosciuta
    const note = [...insieme].filter(p => indice.freq.has(p)).length;
    const copertura = insieme.size ? note / insieme.size : 1;
    const trovato = risultati.length > 0 && risultati[0].punti >= 3 && copertura >= 0.45;

    return { trovato, risultati: risultati.slice(0, 4) };
  }

  const API = { normalizza, parole, creaIndice, cerca };
  root.Cerca = API;
  if (typeof module !== "undefined") module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
