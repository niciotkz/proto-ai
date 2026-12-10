import type { Module } from "../types";
import { m1Deck } from "./m1-deck";
import { lesson1 } from "./m1-l1";
import { lesson2 } from "./m1-l2";
import { lesson3 } from "./m1-l3";

// Il modulo 1 in italiano: lezioni, pagina del modulo e presentazione.
export const m1: Module = {
  id: "m1",
  deck: m1Deck,
  code: "M1",
  title: "Scoperta del problema e innovazione",
  subtitle: "Problema → analoghi → novità → ipotesi",
  hours: 6,
  result:
    "Passaporto del problema, matrice degli analoghi, dichiarazione di novità, ipotesi con metriche",
  intro: [
    "Il modulo risponde a una sola domanda: vale la pena costruire il tuo progetto? In tre lezioni raccogli prove — dalle conversazioni con persone reali fino a un’ipotesi con i numeri. Il risultato è un Passaporto del problema di 1–2 pagine: 10 punti, da consegnare nella settimana 2. Tutto il resto poggia su di esso: nel modulo M2 costruisci un agente per questo problema e nel modulo M3 verifichi questa ipotesi con le persone.",
    "Un unico caso guida attraversa tutte le lezioni: un agente IA per un insegnante di matematica che non si limita a generare esercizi, ma trova gli errori nel ragionamento di un alunno, nomina la causa dell’incomprensione e sceglie il passo di apprendimento successivo. I numeri e i punteggi del caso sono illustrativi. Il caso mostra come appare un risultato finito, mentre tu lavori al tuo progetto.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
