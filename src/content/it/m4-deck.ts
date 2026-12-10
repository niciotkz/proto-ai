import type { DeckSlide } from "../types";

const IDEA = "Contributo e metodi";
const PAPER = "Articolo e invio";

export const m4Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Inizio",
    eyebrow: "M4 · Riepilogo del modulo",
    title: "Dal prototipo all’articolo di ricerca",
    lead: "La sperimentazione ha mostrato che il prototipo aiuta le persone. Un articolo trasforma questo in conoscenza per chi non vedrà mai il prototipo. Una lezione e lo stesso caso: un manoscritto composto dal passaporto, dal protocollo e dal rapporto.",
    route: [
      {
        label: IDEA,
        title: "Contributo, letteratura, metodi",
        text: "Che cosa c’è di nuovo, e perché ci si può fidare?",
      },
      {
        label: PAPER,
        title: "IMRaD e la rivista",
        text: "Come scriverlo e dove inviarlo?",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m4-l1",
    nav: IDEA,
    eyebrow: "Lezione 15 · Teoria",
    title: "Un contributo è conoscenza, non un prodotto",
    hook: {
      value: "36%",
      text: "dei 100 esperimenti di psicologia ripetuti ha dato di nuovo un risultato significativo",
      source: "Open Science Collaboration, Science, 2015",
    },
    ideas: [
      {
        term: "Lacuna → RQ → contributo",
        text: "Che cosa non sa la letteratura, quale domanda con un confronto colma il vuoto, e che cosa aggiunge l’articolo.",
      },
      {
        term: "Una sintesi, non un riassunto",
        text: "Una tabella organizzata per idee: che cosa hanno misurato gli studi e quale colonna è vuota. Ogni fonte aperta personalmente.",
      },
      {
        term: "Riproducibilità e ablazione",
        text: "Modello, versione, data e prompt sono annotati. I componenti si disattivano uno alla volta sullo stesso set.",
      },
    ],
    next: "Nella pratica comporrai lo scheletro del tuo articolo e sceglierai dove inviarlo.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m4-l1",
    nav: PAPER,
    eyebrow: "Lezione 15 · Pratica ed esempio",
    title: "Componi lo scheletro dell’articolo e verifica la rivista",
    result:
      "RQ, protocollo di ricerca, tabella di sintesi, piano di ablazione, scheletro IMRaD e 2 riviste verificate",
    steps: [
      {
        title: "Contributo e letteratura",
        text: "Una RQ secondo il modello, 5 fonti secondo il protocollo, una tabella di sintesi.",
      },
      {
        title: "Metodi e scheletro",
        text: "Un piano di ablazione, le minacce alla validità, 3–5 punti per ogni sezione IMRaD.",
      },
      {
        title: "Rivista e protezione",
        text: "Verifiche in Scopus, WoS e nell’elenco del Kazakistan; protezione prima della pubblicazione.",
      },
    ],
    example: {
      text: "Nel caso l’ablazione ha mostrato che senza la mappa degli errori il Recall scende dal 90% al 67%. È questo il contributo principale dell’articolo, non «abbiamo costruito un assistente».",
      wrong: "«Abbiamo costruito un’app comoda per gli insegnanti»",
      right:
        "«Una mappa esplicita degli errori riduce la quota di cause mancate rispetto a una richiesta generica»",
    },
    next: "Nel modulo M5 il risultato diventa un prodotto e una domanda di finanziamento.",
    robot: "tablet",
  },
];
