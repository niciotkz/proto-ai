import type { Module } from "../types";
import { m4Deck } from "./m4-deck";
import { lesson1 } from "./m4-l1";

// Modulo 4 in italiano: lezioni, pagina del modulo e presentazione.
export const m4: Module = {
  id: "m4",
  code: "M4",
  title: "Ricerca e pubblicazione",
  subtitle: "Percorso di ricerca: un articolo sui risultati",
  hours: 2,
  result:
    "La struttura del manoscritto, un protocollo di ricerca bibliografica, un piano di invio",
  deck: m4Deck,
  intro: [
    "Un prototipo funzionante non è ancora scienza. In questa lezione progetti un articolo: quale contributo porta, a quale domanda risponde, con quali metodi è stato ottenuto il risultato e dove pubblicarlo. Non dovrai scrivere da zero: il Passaporto del problema, il protocollo e il rapporto di sperimentazione sono già bozze delle sue sezioni.",
    "Il caso è lo stesso: l’agente che analizza le soluzioni. I suoi numeri sono illustrativi, e le fonti negli esempi sono inventate e indicate con lettere: la letteratura vera la troverai e la aprirai tu stesso.",
  ],
  lessons: [lesson1],
};
