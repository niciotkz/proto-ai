// Le parti comuni del corso in italiano: percorsi, regole di sicurezza e tabella dei voti.
import type { GradingRow, Track } from "../types";

export const itTracks: readonly Track[] = [
  {
    id: "full",
    title: "Corso completo",
    short: "Tutti e 5 i moduli",
    audience: "Per chi vuole arrivare fino in fondo: da un problema a un articolo e a una startup",
    description:
      "Tutte le 18 lezioni: il problema, un prototipo con un agente IA, la sperimentazione, un articolo scientifico e la commercializzazione.",
    moduleIds: ["m1", "m2", "m3", "m4", "m5"],
    focus: {},
  },
  {
    id: "science",
    title: "Percorso di ricerca",
    short: "Prototipo → sperimentazione → articolo",
    audience:
      "Per studenti di laurea magistrale e di dottorato e per chi prepara una pubblicazione",
    description:
      "Moduli 1–4: un prototipo con un agente IA, una sperimentazione onesta e il manoscritto di un articolo scientifico basato sui suoi risultati.",
    moduleIds: ["m1", "m2", "m3", "m4"],
    focus: {},
  },
  {
    id: "startup",
    title: "Percorso startup",
    short: "Prototipo → mercato → pitch",
    audience: "Per chi vuole trasformare un prototipo in un prodotto",
    description:
      "Moduli 1–3 e 5: un prototipo, la sperimentazione, un modello di business, l’unit economics, un pitch e un piano di lancio.",
    moduleIds: ["m1", "m2", "m3", "m5"],
    focus: {},
  },
  {
    id: "faculty",
    title: "Percorso docenti",
    short: "Per i docenti",
    audience: "Per docenti e personale dell’università",
    description:
      "Moduli 1–4 attraverso i compiti della didattica: un problema del processo di insegnamento, un prototipo per il tuo corso, una sperimentazione con gli studenti e una pubblicazione.",
    moduleIds: ["m1", "m2", "m3", "m4"],
    focus: {
      m1: "Cerca un problema nella tua didattica: correzione dei lavori, feedback agli studenti, preparazione dei materiali.",
      m2: "Costruisci il prototipo per il tuo corso o dipartimento. I dati degli studenti possono essere solo anonimizzati.",
      m3: "Conduci la sperimentazione con i tuoi studenti o colleghi, con il loro consenso, e confronta il risultato con la situazione precedente.",
      m4: "Pubblica il risultato come studio pedagogico: procedura, campione, etica.",
    },
  },
];

export const itSafetyRules = [
  "Solo dati anonimizzati o sintetici — sia nell’app sia nella chat con l’agente.",
  "Chiavi, password e stringhe di connessione stanno solo nelle variabili d’ambiente.",
  "L’agente ha accesso solo al repository che gli serve (privilegio minimo).",
  "Un risultato dell’IA resta «non verificato» finché non l’hai controllato.",
  "Azioni irreversibili solo con la conferma di una persona.",
  "Tieni un registro del lavoro con l’agente e dichiara onestamente l’uso dell’IA.",
];

export const itGrading: readonly GradingRow[] = [
  ["Passaporto del problema, analoghi, ipotesi", 10, "Lezione 3"],
  ["Contesto del progetto e registro di lavoro con l’agente", 10, "Lezione 8"],
  ["MVP e discussione intermedia", 15, "Lezione 9"],
  ["Relazione di verifica e test", 15, "Lezione 10"],
  ["Prototipo finale", 25, "Lezione 11"],
  ["Discussione e comprensione dell’architettura", 10, "Lezione 12"],
  ["Sperimentazione e prova di novità", 15, "Lezione 14"],
];
