import type { DeckSlide } from "../types";

const MARKET = "Lezione 16";
const ECONOMY = "Lezione 17";
const LAUNCH = "Lezione 18";

export const m5Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Inizio",
    eyebrow: "M5 · Riepilogo del modulo",
    title: "Da un prototipo collaudato a un’impresa per cui si paga",
    lead: "Il percorso startup: chi è l’acquirente, quanto si può guadagnare, se esiste una domanda reale, a chi appartengono i diritti e che cosa fare in 90 giorni. Tre lezioni e lo stesso caso: un abbonamento per le scuole private.",
    route: [
      {
        label: MARKET,
        title: "Cliente e mercato",
        text: "Chi pagherà, e quanti clienti così ci sono?",
      },
      { label: ECONOMY, title: "Economia e pitch", text: "Guadagniamo su ogni cliente?" },
      {
        label: LAUNCH,
        title: "Commercializzazione e piano",
        text: "Come si arriva sul mercato secondo le regole del Kazakistan?",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m5-l1",
    nav: MARKET,
    eyebrow: "Lezione 16 · Teoria",
    title: "Chi paga non è chi usa",
    hook: {
      value: "35%",
      text: "delle startup fallite ha indicato come motivo che il mercato non aveva bisogno del loro prodotto",
      source: "CB Insights, 111 startup, 2021",
    },
    ideas: [
      {
        term: "Utente ≠ acquirente",
        text: "Lo usa l’insegnante, paga il dirigente. Intervista entrambi.",
      },
      {
        term: "Il valore in denaro",
        text: "65.000 ₸ di beneficio al mese contro un prezzo di 25.000 ₸: il cliente ci guadagna.",
      },
      {
        term: "Un mercato stimato dal basso",
        text: "Clienti × prezzo × frequenza, con le fonti, non «l’1% di miliardi».",
      },
    ],
    next: "Nella pratica compilerai un Lean Canvas e stimerai il mercato del tuo progetto.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l1",
    nav: MARKET,
    eyebrow: "Lezione 16 · Pratica ed esempio",
    title: "Componi un Lean Canvas e stima il mercato",
    result: "Un Lean Canvas con i segni, TAM/SAM/SOM con le fonti e le domande per l’acquirente",
    steps: [
      {
        title: "Ruoli e segmento",
        text: "Utente, acquirente, influenzatore; il primo segmento secondo tre segni.",
      },
      { title: "Canvas", text: "9 blocchi; segna che cosa confermano i dati dei moduli M1 e M3." },
      {
        title: "Mercato e interviste",
        text: "Una stima dal basso e 3 interviste con acquirenti.",
      },
    ],
    example: {
      text: "Nel caso il SOM è di 75 scuole, cioè 22,5 mln ₸ all’anno. È una piccola impresa, non un’azienda da venture capital, e questa conclusione onesta dice quali soldi cercare.",
      wrong: "«Quanto paghereste per un servizio così?»",
      right: "«Quale strumento simile avete comprato per ultimo, e con quale budget?»",
    },
    next: "Lezione 17: calcola l’economia di un cliente e costruisci un pitch.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m5-l2",
    nav: ECONOMY,
    eyebrow: "Lezione 17 · Teoria",
    title: "Ogni richiesta al modello costa denaro",
    hook: {
      value: "20 $",
      text: "persi in media per utente da un assistente di programmazione IA venduto a 10 $ al mese",
      source: "The Wall Street Journal su GitHub Copilot, 2023",
    },
    ideas: [
      {
        term: "Unit economics",
        text: "COGS 3.000 ₸, margine 88%, LTV / CAC = 4,4, ma verifica il tuo cliente più attivo.",
      },
      {
        term: "La scala della domanda",
        text: "Interviste → lista d’attesa → LOI → pilota → pagamento ripetuto. Contano i fatti.",
      },
      {
        term: "Un pitch da 3 minuti",
        text: "10–12 slide dai materiali del corso, con la richiesta alla fine.",
      },
    ],
    next: "Nella pratica calcolerai l’economia del tuo prodotto e proverai il pitch.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l2",
    nav: ECONOMY,
    eyebrow: "Lezione 17 · Pratica ed esempio",
    title: "Calcola l’economia e presenta in 3 minuti",
    result: "Una tabella di unit economics, un gradino di domanda e un pitch deck di 10–12 slide",
    steps: [
      {
        title: "COGS e margine",
        text: "Un prezzo di richiesta con la data; il margine per un cliente tipico e per il più attivo.",
      },
      {
        title: "Domanda e protezione",
        text: "Il tuo gradino sulla scala e che cosa è difficile da copiare.",
      },
      { title: "Pitch", text: "10–12 slide, 3 minuti, la richiesta alla fine." },
    ],
    example: {
      text: "Nel caso un cliente con 500 serie al mese lascia un margine del 16% invece dell’88%. Per questo l’abbonamento ha un limite di serie.",
      wrong: "«La nostra protezione è il prompt migliore»",
      right: "«La nostra protezione è una libreria di mappe degli errori e un insegnante nel team»",
    },
    next: "Lezione 18: diritti, programmi di supporto e piano a 90 giorni.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m5-l3",
    nav: LAUNCH,
    eyebrow: "Lezione 18 · Teoria",
    title: "La strada verso il mercato si verifica con dei criteri",
    hook: {
      value: "TRL 6",
      text: "è il livello di maturità minimo per un finanziamento statale per la commercializzazione nel bando 2026–2028",
      source: "Fondo per la scienza, Kazakistan",
    },
    ideas: [
      {
        term: "Metodo di commercializzazione",
        text: "Una licenza, una cessione, una startup o la produzione propria (legge n. 103-VIII).",
      },
      {
        term: "8 criteri di valutazione",
        text: "I punteggi da 1 a 9 mostrano i punti deboli del progetto.",
      },
      {
        term: "Un piano con una regola di stop",
        text: "90 giorni; ogni periodo ha una metrica, un budget e un criterio di stop.",
      },
    ],
    next: "Nella pratica comporrai il passaporto di lancio del tuo progetto.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l3",
    nav: LAUNCH,
    eyebrow: "Lezione 18 · Pratica ed esempio",
    title: "Componi un passaporto di lancio",
    result:
      "Un’autovalutazione secondo i criteri, un registro dei diritti, un passaporto della candidatura e un piano a 90 giorni",
    steps: [
      {
        title: "Via e TRL",
        text: "Un metodo di commercializzazione e un livello confermato onestamente.",
      },
      { title: "Criteri e diritti", text: "8 punteggi con conferma e un registro dei diritti." },
      {
        title: "Programma e piano",
        text: "Requisiti con i link, e 90 giorni con criteri di stop.",
      },
    ],
    example: {
      text: "Nel caso i punti più deboli sono il cofinanziamento e il piano finanziario. Quindi i primi 30 giorni vanno a un partner, alle lettere d’intenti e a un budget, non a una candidatura per un grande finanziamento.",
      wrong: "«Chiediamo subito un finanziamento statale fino a 250 mln ₸»",
      right: "«Cominciamo dall’ufficio di trasferimento tecnologico e da un pilota a pagamento»",
    },
    next: "Il corso è concluso: davanti ci sono un pilota, i primi clienti e il TRL successivo.",
    robot: "trophy",
  },
];
