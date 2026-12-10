import type { DeckSlide } from "../types";

const PLAN = "Lezione 13";
const ANALYSIS = "Lezione 14";

export const m3Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Inizio",
    eyebrow: "M3 · Riepilogo del modulo",
    title: "Il prototipo aiuta persone reali?",
    lead: "I test hanno mostrato che il sistema funziona. La sperimentazione risponde alla domanda principale del corso: è utile alle persone? Due lezioni, 15 punti e lo stesso caso: 12 insegnanti e l’ipotesi «da 43 a 26 minuti».",
    route: [
      {
        label: PLAN,
        title: "Disegno della sperimentazione",
        text: "Come impostare un esperimento di cui ci si possa fidare?",
      },
      { label: ANALYSIS, title: "Analisi onesta", text: "Che cosa hanno mostrato davvero i dati?" },
      {
        label: "Risultato",
        title: "15 punti",
        text: "Il rapporto di sperimentazione e la verifica della novità",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m3-l1",
    nav: PLAN,
    eyebrow: "Lezione 13 · Teoria",
    title: "Il protocollo si scrive prima dei dati, non dopo",
    hook: {
      value: "1924",
      text: "iniziarono gli esperimenti nello stabilimento Hawthorne: la produttività saliva dopo quasi ogni cambiamento, perché gli operai sapevano di essere osservati",
      source: "Western Electric, Stati Uniti, 1924–1932",
    },
    ideas: [
      {
        term: "Sperimentazione ≠ test",
        text: "I test verificano che il sistema funzioni. La sperimentazione verifica che aiuti le persone.",
      },
      {
        term: "Disegno e controbilanciamento",
        text: "Per 10–20 persone: prima/dopo, con metà che comincia con il prototipo. Così l’effetto apprendimento non favorisce un solo modo.",
      },
      {
        term: "Protocollo e prova pilota",
        text: "Ipotesi, partecipanti, compiti, metriche e consenso si bloccano con una data prima del primo partecipante, dopo una prova con una persona.",
      },
    ],
    next: "Nella pratica scriverai il tuo protocollo di sperimentazione e lo collauderai con una prova pilota.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m3-l1",
    nav: PLAN,
    eyebrow: "Lezione 13 · Pratica ed esempio",
    title: "Scrivi il protocollo e provalo su una persona",
    result: "Un protocollo di sperimentazione, un modulo di consenso e le note della prova pilota",
    steps: [
      {
        title: "Riprendi l’ipotesi",
        text: "Parola per parola dal Passaporto del problema, poi scegli un disegno.",
      },
      {
        title: "Prepara partecipanti e compiti",
        text: "Criteri di selezione, serie equivalenti, che cosa misurare e con che cosa.",
      },
      {
        title: "Consenso e prova pilota",
        text: "Un modulo in 5 punti, una prova con 1 persona, il blocco con una data.",
      },
    ],
    example: {
      text: "Nel caso la prova pilota ha mostrato che l’insegnante non sapeva se scrivere la causa dell’errore e ha dimenticato di fermare il cronometro. All’istruzione è stato aggiunto un esempio, e ora il tempo lo annota una seconda persona.",
      wrong: "«Ti è piaciuto l’assistente?»",
      right: "«Dove non ti sei fidato della tabella, e che cosa hai ricontrollato?»",
    },
    next: "Lezione 14: svolgi la sperimentazione e leggi i dati onestamente.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m3-l2",
    nav: ANALYSIS,
    eyebrow: "Lezione 14 · Teoria",
    title: "Il verdetto viene da una regola, non dalla speranza",
    hook: {
      value: "2018",
      text: "il professor Brian Wansink lasciò la Cornell: il suo laboratorio provava un’analisi dopo l’altra finché non otteneva un risultato «interessante», e i suoi articoli furono ritrattati uno dopo l’altro",
      source: "Cornell University, Stati Uniti",
    },
    ideas: [
      {
        term: "La media con l’intervallo",
        text: "43 → 28 minuti, intervallo 24–38, 11 su 12 più veloci. Una media da sola nasconde i fallimenti.",
      },
      {
        term: "Il verdetto secondo il criterio",
        text: "Obiettivo 26, soglia 34, risultato 28: effetto parziale. Le metriche di salvaguardia si verificano alla pari di quella principale.",
      },
      {
        term: "Una conclusione all’altezza dei dati",
        text: "«È stata osservata una tendenza (n = 12)», non «dimostrato». I limiti si dichiarano onestamente.",
      },
    ],
    next: "Nella pratica trasformerai i tuoi dati in un rapporto di sperimentazione.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m3-l2",
    nav: ANALYSIS,
    eyebrow: "Lezione 14 · Pratica ed esempio",
    title: "Trasforma i dati in un rapporto onesto",
    result: "Una tabella con i calcoli, un verdetto, i temi delle interviste e un rapporto di 2–4 pagine",
    steps: [
      {
        title: "Tabella e calcoli",
        text: "Tutti i partecipanti con codice, media, intervallo, variazione in %.",
      },
      {
        title: "Verdetto e interviste",
        text: "Confronto con il criterio di fallimento, temi e casi di fallimento.",
      },
      {
        title: "Novità e rapporto",
        text: "La dichiarazione parte per parte, una conclusione prudente, i limiti.",
      },
    ],
    example: {
      text: "Nel caso P5 ha lavorato più lentamente con l’assistente e non si è fidato della tabella. È stato tenuto nei dati: è proprio il suo caso a spiegare perché i 26 minuti non sono stati raggiunti.",
      wrong: "«È dimostrato che l’assistente velocizza il lavoro del 35%»",
      right: "«È stata osservata una tendenza a una riduzione del tempo del 35% (n = 12)»",
    },
    next: "Riporta i numeri chiave nella slide «Prove» per la discussione.",
    robot: "tablet",
  },
  {
    kind: "final",
    nav: "Risultato",
    eyebrow: "Risultato del modulo",
    title: "L’utilità verificata sulle persone: il corso arriva a 100 punti",
    lead: "Il rapporto di sperimentazione vale gli ultimi 15 punti. Si basa sul protocollo della lezione 13 e sull’analisi della lezione 14, e i suoi numeri finiscono nella slide «Prove» e nell’articolo del modulo M4.",
    parts: [
      {
        title: "Problema e ipotesi",
        points: 10,
        text: "M1: Passaporto del problema, analoghi, ipotesi",
      },
      {
        title: "Prototipo e discussione",
        points: 75,
        text: "M2: registro, MVP, verifica, prototipo, discussione",
      },
      {
        title: "Sperimentazione e novità",
        points: 15,
        text: "M3: protocollo, analisi onesta, rapporto",
      },
    ],
    next: "Nel modulo M4 trasformerai i risultati in una pubblicazione scientifica.",
    robot: "trophy",
  },
];
