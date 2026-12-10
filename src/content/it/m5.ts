import type { Module } from "../types";
import { m5Deck } from "./m5-deck";
import { lesson1 } from "./m5-l1";
import { lesson2 } from "./m5-l2";
import { lesson3 } from "./m5-l3";

// Modulo 5 in italiano: lezioni, pagina del modulo e presentazione.
export const m5: Module = {
  id: "m5",
  code: "M5",
  title: "Creazione d’impresa, lancio e accelerazione",
  subtitle:
    "Percorso startup: mercato, modello, economia, pitch, commercializzazione, lancio e piano a 90 giorni",
  hours: 6,
  result:
    "Lean Canvas, unit economics, pitch deck, valutazione secondo i criteri di commercializzazione, passaporto di lancio e piano a 90 giorni",
  deck: m5Deck,
  intro: [
    "Questo è il percorso startup: come trasformare un prototipo verificato in un’attività per cui le persone pagano. Capirai chi è l’acquirente, quanto si può guadagnare, se esiste una domanda reale, di chi sono i diritti e come mettere tutto in regola secondo le norme del Kazakistan.",
    "Il caso è lo stesso: l’agente che analizza le soluzioni. I suoi numeri e prezzi sono illustrativi, mentre i tuoi devono basarsi su interviste e statistiche ufficiali. Non ogni progetto deve diventare un’azienda, e anche una conclusione onesta «non c’è mercato» ha valore.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
