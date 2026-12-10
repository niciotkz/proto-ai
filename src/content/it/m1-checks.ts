import type { QuizItem } from "../types";

// Versione italiana di src/content/m1-checks.ts: una domanda rapida per ogni passo di una lezione.
export const m1Checks: Record<string, QuizItem[]> = {
  "m1-l1": [
    {
      q: "Quale di queste è scritta come un problema e non come un’idea?",
      options: [
        "Un chatbot per le scuole",
        "Un coordinatore di classe passa 3 ore a settimana a raccogliere le risposte dei genitori da tre chat di gruppo",
        "Un assistente intelligente per gli insegnanti",
      ],
      correct: 1,
      why: "C’è chi, la situazione, la perdita e un numero. Le altre sono idee: non è chiaro che cosa risolvano.",
    },
    {
      q: "Un problema ha ottenuto 11 su 12, ma ha 0 in «Dati». Che cosa fai?",
      options: [
        "Lo prendi: il totale supera la soglia",
        "Lo porti a 1 e vai avanti",
        "Lo scarti: uno zero nei dati lo esclude, qualunque sia il totale",
      ],
      correct: 2,
      why: "Senza esempi il progetto non si può verificare, quindi uno zero nei dati è un criterio di stop.",
    },
    {
      q: "Quale domanda ottiene un fatto e non una cortesia?",
      options: [
        "Quanto è durata l’ultima correzione?",
        "Un servizio del genere Le sarebbe comodo?",
        "È un grosso problema per Lei?",
      ],
      correct: 0,
      why: "Una domanda su un caso passato preciso ottiene un fatto. Le opinioni e il condizionale ottengono risposte di cortesia.",
    },
    {
      q: "L’intervistato ha detto: «Di solito ci vuole circa un’ora.» Come lo annoti?",
      options: [
        "Come misurazione: 60 minuti",
        "Come numero «secondo l’intervistato», e chiedi dell’ultimo caso",
        "Non lo annoti: è impreciso",
      ],
      correct: 1,
      why: "Le persone valutano male il proprio tempo. Il numero si segna «secondo l’intervistato» e si verifica con una misurazione nella lezione 3.",
    },
    {
      q: "Due intervistati su tre hanno descritto la perdita da soli, hanno dato numeri e le loro soluzioni di ripiego. Che cosa decidi?",
      options: [
        "Scartarlo: non tutti erano d’accordo",
        "Fare un sondaggio invece di decidere",
        "Andare avanti",
      ],
      correct: 2,
      why: "Basta che almeno 2 su 3 abbiano descritto il problema da soli, ricordato un caso, dato numeri e una soluzione di ripiego.",
    },
  ],
  "m1-l2": [
    {
      q: "La scheda dice: «l’insegnante perde 8 ore a settimana». Che cosa manca?",
      options: [
        "La fonte del numero: intervista, misurazione o stima",
        "Il nome del futuro prodotto",
        "L’elenco delle funzioni dell’agente",
      ],
      correct: 0,
      why: "Ogni numero della scheda ha una fonte. Se è una tua stima, dillo.",
    },
    {
      q: "Che cosa non va in «Agli insegnanti serve un agente IA per controllare i lavori»?",
      options: [
        "Ha troppe poche parole",
        "È una soluzione: non contiene né perdite né numeri",
        "Non è indicata la lingua dell’interfaccia",
      ],
      correct: 1,
      why: "Un Problem Statement descrive il problema: chi, quando, che cosa ostacola e la conseguenza. Non nomina alcuna soluzione.",
    },
    {
      q: "Gli intervistati tengono una tabella degli errori in Excel. È un analogo?",
      options: [
        "No: non è un prodotto",
        "Solo se la tabella è a pagamento",
        "Sì: è un modo manuale di risolvere il problema oggi",
      ],
      correct: 2,
      why: "Un analogo è qualunque modo in cui il problema viene risolto oggi. Ti confronteranno prima di tutto con il solito Excel.",
    },
    {
      q: "Da dove vengono i criteri della matrice degli analoghi?",
      options: [
        "Dalla tua idea: che cosa sa fare il tuo agente",
        "Dalle interviste: ciò che le persone hanno definito importante",
        "Dalla pubblicità degli analoghi",
      ],
      correct: 1,
      why: "Criteri scelti su misura per la tua idea ti mostreranno sempre come il migliore. Prendi ciò che hanno nominato gli intervistati.",
    },
    {
      q: "Hai trovato una lacuna che conta per le persone. Che cosa ti chiedi prima di festeggiare?",
      options: [
        "Perché questo spazio è ancora vuoto?",
        "Come chiamiamo il prodotto?",
        "Quanto costa la pubblicità?",
      ],
      correct: 0,
      why: "Forse il mercato è piccolo o il compito è più difficile di quanto sembri. La risposta si annota come rischio e si verifica nella sperimentazione.",
    },
  ],
  "m1-l3": [
    {
      q: "Perché «il primo al mondo» non è una novità valida?",
      options: [
        "Suona poco modesto",
        "Non si può dimostrare: conosci solo ciò che hai trovato",
        "Lo scrivono già tutti",
      ],
      correct: 1,
      why: "Scrivi «tra gli analoghi trovati»: si può verificare con il registro di ricerca e la matrice.",
    },
    {
      q: "Stai costruendo il progetto su incarico del tuo datore di lavoro. Che cosa controlli per primo?",
      options: [
        "Il contratto di lavoro: a chi appartengono i diritti",
        "Il colore del logo",
        "Il numero di stelle su GitHub delle librerie",
      ],
      correct: 0,
      why: "Di regola i diritti patrimoniali su un’opera del dipendente spettano al datore di lavoro, salvo diversa previsione del contratto.",
    },
    {
      q: "Perché misurare un valore di partenza se le interviste hanno già detto «circa 40 minuti»?",
      options: [
        "Non serve: tre interviste bastano",
        "Per rendere il rapporto più lungo",
        "Un numero secondo gli intervistati è una stima; una misurazione lo affina e mostra l’intervallo",
      ],
      correct: 2,
      why: "Nel caso la misurazione ha dato 43 minuti con un intervallo di 35–51. Senza un punto di partenza l’effetto non si può dimostrare.",
    },
    {
      q: "L’ipotesi ha come obiettivo «da 43 a 26 minuti». Che cos’altro manca?",
      options: [
        "Il nome del modello",
        "Un criterio di fallimento: la soglia oltre la quale l’ipotesi è sbagliata",
        "L’elenco di tutte le funzioni",
      ],
      correct: 1,
      why: "Senza una soglia scritta in anticipo, qualunque risultato si può spiegare come un successo.",
    },
    {
      q: "Che cosa si allega al Passaporto a parte, e non dentro le sue 1–2 pagine?",
      options: [
        "Il Problem Statement",
        "L’ipotesi",
        "Gli appunti delle interviste e il registro di ricerca",
      ],
      correct: 2,
      why: "Il Passaporto è di 1–2 pagine; gli appunti e il registro vanno in allegato.",
    },
  ],
};
