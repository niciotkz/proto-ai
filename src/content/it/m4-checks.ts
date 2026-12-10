import type { QuizItem } from "../types";

// Versione italiana di src/content/m4-checks.ts: una domanda rapida per ogni passo della lezione.
export const m4Checks: Record<string, QuizItem[]> = {
  "m4-l1": [
    {
      q: "Togli dalla frase il nome del prototipo, e il senso sparisce. Che cosa significa?",
      options: [
        "È un contributo scientifico: più breve e più preciso",
        "È la descrizione di un prodotto, non un contributo",
        "Bisogna aggiungere un altro nome",
      ],
      correct: 1,
      why: "Un contributo è una conoscenza utile anche senza il tuo prototipo. Se senza il nome non resta niente, hai descritto un prodotto.",
    },
    {
      q: "Nella tabella di sintesi nessuno studio ha misurato l’effetto della mappa degli errori sulle sviste. Che cosa significa per l’articolo?",
      options: [
        "Un motivo per escludere quegli studi",
        "Un segno che il tema non interessa a nessuno",
        "La lacuna che giustifica la tua RQ",
      ],
      correct: 2,
      why: "Una colonna vuota nella sintesi è ciò che la letteratura non sa. È la lacuna.",
    },
    {
      q: "Senza la mappa degli errori il Recall è sceso dal 90% al 67%; senza l’anonimizzazione è cambiato appena. Qual è la conclusione?",
      options: [
        "La mappa degli errori dà il contributo principale, e l’anonimizzazione influisce appena sulla qualità",
        "L’anonimizzazione va tolta",
        "L’ablazione non ha mostrato niente",
      ],
      correct: 0,
      why: "Un’ablazione mostra il contributo di ogni blocco: un calo senza la mappa, e quasi nessuna differenza senza l’anonimizzazione.",
    },
    {
      q: "Da quale sezione conviene cominciare a scrivere l’articolo?",
      options: ["Abstract", "Introduzione", "Metodi"],
      correct: 2,
      why: "I Metodi sono quasi pronti nel protocollo di sperimentazione. L’introduzione e l’abstract si scrivono per ultimi, quando i risultati sono chiari.",
    },
    {
      q: "La rivista è nell’elenco, ma hai trovato il suo sito con un motore di ricerca. Perché è rischioso?",
      options: [
        "Non lo è, se il sito sembra serio",
        "Può essere una rivista clonata: passa dal link di Scopus o di WoS",
        "Solo perché la ricerca è lenta",
      ],
      correct: 1,
      why: "Le riviste clonate copiano l’aspetto di quelle vere. La strada affidabile è il link dell’elenco di indicizzazione stesso.",
    },
  ],
};
