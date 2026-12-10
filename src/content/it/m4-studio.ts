import type { StudioStep } from "../types";

// Versione italiana di src/content/m4-studio.ts. Gli id dei campi sono quelli della versione russa:
// le risposte di uno studente restano legate agli stessi campi in qualunque lingua.
export const m4Studio: Record<string, StudioStep[]> = {
  "m4-l1": [
    {
      example: [
        [
          "Contributo",
          "Correggere con una mappa esplicita degli errori tipici riduce la quota di cause mancate rispetto a una richiesta generica a un modello",
        ],
        [
          "RQ",
          "Di quanto una mappa esplicita degli errori cambia la quota di cause mancate nella correzione di soluzioni di matematica in russo, rispetto a una richiesta generica a un modello?",
        ],
        ["Tipo di articolo", "Uno studio pilota: 12 insegnanti, elaborati sintetici"],
      ],
      fields: [
        {
          id: "contribution",
          label: "Contributo (non più di tre)",
          hint: "Che cosa si sa ora; verificalo senza il nome del prototipo",
        },
        {
          id: "rq",
          label: "Domanda di ricerca",
          hint: "Come cambia [intervento] la [metrica] per [chi] in [condizioni] rispetto a [termine di confronto]?",
        },
        {
          id: "paper-type",
          label: "Tipo di articolo",
          hint: "Studio pilota, studio di caso, metodologico o rassegna, e perché",
        },
      ],
    },
    {
      example: [
        [
          "Protocollo",
          "Google Scholar e CyberLeninka: 120 trovati → 34 dal titolo → 12 dall’abstract → 10 letti",
        ],
        [
          "Sintesi",
          "A ha misurato il tempo, B la qualità senza persone, C la sfiducia senza misurazioni",
        ],
        [
          "Lacuna",
          "Come una mappa esplicita degli errori influisca sulle sviste nel lavoro di un insegnante non è stato studiato",
        ],
      ],
      fields: [
        {
          id: "search",
          label: "Protocollo di ricerca",
          hint: "Banche dati, query, date, quante fonti trovate e selezionate",
        },
        {
          id: "synthesis",
          label: "Tabella di sintesi: le prime 5 fonti",
          hint: "Fonte | metodo | risultato | limite | legame con la RQ",
        },
        {
          id: "gap",
          label: "La lacuna in una frase",
          hint: "Che cosa non hanno esaminato gli studi della tua tabella",
        },
      ],
    },
    {
      example: [
        [
          "Riproducibilità",
          "Modello e versione, data di esecuzione, prompt completo, un set sintetico di 20 elaborati",
        ],
        [
          "Ablazione",
          "Senza la mappa degli errori: Recall 90% → 67%; senza l’anonimizzazione: 93%",
        ],
        [
          "Minacce",
          "Effetto apprendimento, 12 insegnanti, tempo ≠ qualità, un piccolo campione",
        ],
      ],
      fields: [
        {
          id: "reproduce",
          label: "Che cosa annoterai per la riproducibilità",
          hint: "Modello, versione, data, prompt, dati, termine di confronto",
        },
        {
          id: "ablation",
          label: "Piano di ablazione",
          hint: "Quale componente disattiverai, su quale set, che cosa confronterai",
        },
        {
          id: "validity",
          label: "Minacce alla validità",
          hint: "Interna, esterna, di costrutto, statistica, e che cosa è stato fatto",
        },
      ],
    },
    {
      example: [
        [
          "Metodi",
          "Disegno prima/dopo con ordine bilanciato, 12 insegnanti, 2 serie, il prototipo e il modello con la sua versione",
        ],
        [
          "Risultati",
          "43 → 28 minuti (n = 12), sviste 13% → 10%, temi delle interviste",
        ],
        [
          "Discussione",
          "Un effetto parziale; la sfiducia spiega lo scarto; il campione è piccolo",
        ],
      ],
      fields: [
        {
          id: "imrad",
          label: "Scheletro IMRaD",
          hint: "3–5 punti ciascuno per Introduzione, Metodi, Risultati, Discussione",
        },
        {
          id: "ai-statement",
          label: "Dichiarazione sull’uso dell’IA",
          hint: "Strumento, versione, scopo, responsabilità dell’autore",
        },
      ],
    },
    {
      example: [
        [
          "Rivista 1",
          "Una rivista dell’elenco delle pubblicazioni del Kazakistan, trovata tramite l’ISSN, con il sito aperto dal link dell’elenco",
        ],
        ["Rivista 2", "Un convegno studentesco dell’università: i primi feedback"],
        [
          "Protezione",
          "Nessun brevetto previsto: l’agente è un programma; deciso con l’ufficio di trasferimento tecnologico",
        ],
      ],
      fields: [
        {
          id: "venues",
          label: "2 riviste e come le hai verificate",
          hint: "Scopus, WoS, elenco del Kazakistan, DOAJ, segni di pratiche predatorie",
        },
        {
          id: "protection",
          label: "La protezione prima della pubblicazione",
          hint: "Se serve e che cosa hai deciso con l’ufficio di trasferimento tecnologico",
        },
      ],
    },
  ],
};
