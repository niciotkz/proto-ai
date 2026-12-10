import type { Module } from "../types";
import { m3Deck } from "./m3-deck";
import { lesson1 } from "./m3-l1";
import { lesson2 } from "./m3-l2";

// Modulo 3 in italiano: lezioni, pagina del modulo e presentazione.
export const m3: Module = {
  id: "m3",
  code: "M3",
  title: "Validazione (sperimentazione)",
  subtitle: "L’utilità su persone reali e la verifica della novità",
  hours: 4,
  result: "Un rapporto di sperimentazione con la verifica della dichiarazione di novità",
  deck: m3Deck,
  intro: [
    "I test della lezione 10 hanno mostrato che il sistema funziona. Ora la domanda principale del corso: aiuta persone reali in condizioni reali? Verifichi l’ipotesi del modulo M1 su 10–20 partecipanti e riferisci onestamente il risultato, qualunque esso sia. Il risultato è un rapporto di sperimentazione: 15 punti, settimana 14.",
    "Il caso guida è lo stesso: l’agente che analizza le soluzioni e l’ipotesi «da 43 a 26 minuti». Tutti i numeri del caso sono illustrativi. Il caso mostra sia i successi sia i fallimenti, perché i dati reali conterranno entrambi.",
  ],
  lessons: [lesson1, lesson2],
};
