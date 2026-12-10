import type { Module } from "../types";
import { m2Deck } from "./m2-deck";
import { lesson1 } from "./m2-l1";
import { lesson2 } from "./m2-l2";
import { lesson3 } from "./m2-l3";
import { lesson4 } from "./m2-l4";
import { lesson5 } from "./m2-l5";
import { lesson6 } from "./m2-l6";
import { lesson7 } from "./m2-l7";
import { lesson8 } from "./m2-l8";
import { lesson9 } from "./m2-l9";

// Modulo 2 in italiano: lezioni, pagina del modulo e presentazione.
export const m2: Module = {
  id: "m2",
  deck: m2Deck,
  code: "M2",
  title: "Alfabetizzazione su IA e agenti IA, rilascio e presentazione",
  subtitle: "9 fasi: dagli LLM a un prototipo verificato, pubblicato e discusso",
  hours: 18,
  result:
    "PASSPORT.md, AGENTS.md e il registro, un MVP funzionante, un rapporto di verifica, un prototipo pubblicato e il pacchetto finale",
  intro: [
    "Qui il problema del modulo M1 diventa un prototipo funzionante. Non serve saper programmare: il codice lo scrive un agente di programmazione, mentre tu assegni i compiti, verifichi il risultato e ne rispondi. Da qui l’ordine: come funziona l’IA, quali sono i suoi rischi, come lavorare con un agente, e poi come costruire, verificare e mostrare un prototipo. Il modulo vale 75 dei 100 punti del corso: il registro del lavoro con l’agente, l’MVP, il rapporto di verifica, il prototipo finale e la discussione.",
    "Il caso guida è lo stesso: un agente IA analizza le soluzioni degli alunni, e ora lo costruiamo. I numeri e i prezzi del caso sono indicativi. A ogni fase fai lo stesso per il tuo progetto.",
  ],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7, lesson8, lesson9],
};
