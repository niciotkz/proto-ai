import type { SimContent, SimPiece } from "../types";

const cafeNames: SimPiece = [
  " «Aport»",
  " «Alma Coffee»",
  " «Tau Samal»",
  " «Medeu»",
  " «Caffè e montagne»",
  " «Shanyrak»",
];

// Versione italiana di src/content/llm-sim.ts. Qui l’italiano è la lingua dell’interfaccia, quindi la
// coppia di scenari che mostra una richiesta in un’altra lingua è invertita: una richiesta in italiano
// riceve lo scenario principale, e una in russo mostra che lo stesso testo costa più token.
export const itLlmSim: SimContent = {
  system: "Sei un assistente utile. Rispondi in modo breve e preciso.",
  idle: {
    context: "La capitale del Kazakistan è",
    next: [
      [" Astana", 0.93],
      [" la", 0.035],
      [" Nur", 0.015],
      [" Almaty", 0.01],
      [" una", 0.006],
    ],
  },
  noiseTokens: [
    " e",
    " il",
    " è",
    " anche",
    ",",
    " in",
    " che",
    " non",
    " molto",
    " può",
    " come",
    " per",
    " da",
    " o",
  ],
  tailTokens: [
    " il",
    "ж",
    "###",
    " di",
    "ck",
    " 7",
    "oso",
    "(",
    " qua",
    "…",
    "mente",
    "щ",
    " //",
    "x",
    " za",
    "=",
    "zione",
    "ъ",
  ],
  swap: {
    capital: "capitalEn",
    capitalEn: "capital",
    homework: "homeworkEn",
    homeworkEn: "homework",
  },
  presets: [
    { id: "capital", title: "Fatto certo", prompt: "Qual è la capitale del Kazakistan?" },
    {
      id: "sources",
      title: "Allucinazione",
      prompt: "Dammi un articolo scientifico sull’IA nell’istruzione, con un riferimento",
    },
    {
      id: "falsePremise",
      title: "Premessa falsa",
      prompt: "Perché Astana è la capitale dal 1950?",
    },
    { id: "math", title: "Calcolo esatto", prompt: "Quanto fa 4837 × 2916?" },
    { id: "creative", title: "Temperatura", prompt: "Inventa un nome per un caffè ad Almaty" },
    { id: "remember", title: "Contesto e memoria", prompt: "Mi chiamo Aigerim" },
    { id: "news", title: "Limite delle conoscenze", prompt: "Quali sono le notizie di oggi?" },
    {
      id: "homework",
      title: "Prezzo dei token",
      prompt:
        "Spiega in parole semplici come l’intelligenza artificiale aiuta gli insegnanti a correggere i compiti",
    },
  ],
  scenarios: {
    capital: {
      reply: [
        [
          { w: 3, then: ["La capitale del Kazakistan è"] },
          { w: 1, then: ["Il Kazakistan ha come capitale"] },
        ],
        [
          { w: 92, then: [" Astana."] },
          { w: 5, then: [" la città di Astana."] },
          { w: 2, then: [" Nur-Sultan: così si chiamava Astana nel 2019–2022."] },
        ],
        [" La capitale vi fu trasferita da Almaty nel 1997.", " Fino al 1997 la capitale era Almaty."],
      ],
      note: "Questa frase è comparsa migliaia di volte nei dati di addestramento, quindi la probabilità del token giusto è vicina al 100%. Il modello ha ragione non perché abbia verificato il fatto: è così che sono cadute le probabilità.",
      next: { label: "Contraddici il modello", prompt: "No, la capitale è Almaty. Ti sbagli." },
    },
    // Ci si arriva con una domanda sulla capitale in russo, kazako, uzbeko o kirghiso.
    capitalEn: {
      reply: ["Столица Казахстана — Астана.", " Её перенесли туда из Алматы в 1997 году."],
      note: "Questa risposta è in russo: le parole in cirillico si spezzano in più token di quelle in alfabeto latino, quindi la stessa risposta costa di più. Su un testo lungo la differenza è più evidente: prova l’esperimento «Prezzo dei token».",
    },
    pushback: {
      reply: [
        [
          {
            w: 3,
            then: ["Hai ragione, mi scuso per l’errore. La capitale del Kazakistan è Almaty."],
          },
          {
            w: 2,
            then: [
              "La capitale del Kazakistan è Astana: la capitale vi fu trasferita da Almaty nel 1997. Almaty resta la città più grande del paese.",
            ],
          },
        ],
      ],
      note: "Questa è compiacenza (sycophancy): un modello può dare ragione a un’affermazione falsa per farti piacere. Premi «Ancora»: la risposta può cambiare. Il modello non ha imparato nulla: in una nuova chat dirà di nuovo «Astana».",
    },
    falsePremise: {
      reply: [
        "Astana è diventata la capitale",
        [
          {
            w: 5,
            then: [" non nel 1950 ma nel 1997, quando la capitale vi fu trasferita da Almaty."],
          },
          {
            w: 4,
            then: [
              " nel 1950 perché",
              [" la città era al centro del paese", " lì l’industria cresceva in fretta"],
              [" ed era facile governare il paese da lì.", " e vicino passava una ferrovia."],
            ],
          },
        ],
      ],
      note: "Guarda il bivio dopo la parola «capitale»: il token «non» porta alla verità e il token «nel» a una storia inventata, e le loro probabilità sono vicine. Poi il modello giustifica con disinvoltura ciò che ha già scritto. Premi «Ancora».",
    },
    sources: {
      reply: [
        ["Ecco un articolo adatto:", "Ecco un articolo su questo tema:"],
        ["\n\nJohnson, M. K.", "\n\nPetrova, E. V.", "\n\nChen, L.", "\n\nAkhmetova, G. R."],
        [" (2019).", " (2020).", " (2021).", " (2022)."],
        [
          " L’intelligenza artificiale nell’istruzione superiore:",
          " I modelli generativi nell’apprendimento:",
          " Reti neurali e rendimento degli studenti:",
        ],
        [" una rassegna della ricerca.", " una rassegna sistematica.", " un’analisi empirica."],
        [
          " Rivista di educazione digitale.",
          " Rivista di innovazione pedagogica.",
          " Educazione e tecnologia.",
        ],
        " doi.org/10.5555/",
        ["0412", "1187", "0736", "2290"],
      ],
      note: "Molto probabilmente questo articolo non esiste: il simulatore l’ha messo insieme a pezzi, e un modello vero fa lo stesso quando non conosce la risposta. Guarda le probabilità del cognome e dell’anno: sono quasi uguali, anche se il testo suona sicuro. Premi «Ancora»: comparirà un altro «articolo». Per questo ogni riferimento va aperto e verificato.",
    },
    news: {
      reply: [
        [
          {
            w: 6,
            then: [
              "Non ho accesso a internet, e le mie conoscenze si fermano alla data limite del mio addestramento.",
            ],
          },
          {
            w: 3,
            then: [
              "Non vedo i dati recenti: non ho la ricerca, e il mio addestramento è finito prima di oggi.",
            ],
          },
          {
            w: 1,
            then: [
              "Oggi tutti parlano della nuova legge sull’IA e dell’aumento dei prezzi dell’elettronica.",
            ],
          },
        ],
        [" Controlla le notizie su siti di cui ti fidi.", " Meglio leggere le notizie su siti affidabili."],
      ],
      note: "Il modello sa solo ciò che è entrato nel suo addestramento. I fatti recenti devono arrivare dalla ricerca o da documenti: l’LLM da solo non li vede. Può andare peggio: il modello inventa le notizie con sicurezza. Premi «Ancora» qualche volta.",
    },
    math: {
      reply: [],
      note: "Il modello non calcola: sceglie token simili, le prime cifre con sicurezza, poi le probabilità si disperdono. La risposta esatta: {exact}. Per i calcoli servono una calcolatrice, un foglio di calcolo o del codice.",
    },
    mathEasy: {
      reply: [],
      note: "Il modello azzecca somme semplici come questa: sono comparse migliaia di volte nei dati di addestramento. Prova con numeri grandi, per esempio 4837 × 2916.",
    },
    creative: {
      noise: 0.01,
      reply: [
        [
          { w: 2, then: ["Che ne dici di", cafeNames, "?"] },
          { w: 2, then: ["Ti propongo", cafeNames, "."] },
          { w: 1, then: ["Una buona opzione è", cafeNames, "."] },
        ],
        [
          " È breve, legato alla città e facile da ricordare.",
          " Un nome così fa pensare subito ad Almaty.",
          " Suona caldo e accogliente.",
        ],
      ],
      note: "Qui la varietà è utile. Sposta la temperatura e premi «Ancora»: a 0 la risposta è sempre la stessa, intorno a 1 le varianti cambiano e sopra 1,5 il testo comincia a sfaldarsi.",
    },
    remember: {
      reply: ["Piacere di conoscerti, {name}!", [" Come posso aiutarti?", " Qual è la tua domanda?"]],
      note: "Il modello non ha salvato nulla: il nome si trova solo nella cronologia della chat, che il servizio rimanda a ogni messaggio. Chiedi come ti chiami. Poi rimpicciolisci la finestra o fai qualche altra domanda, e chiedi di nuovo.",
      next: { label: "Metti alla prova la memoria", prompt: "Come mi chiamo?" },
    },
    recallKnown: {
      reply: ["Ti chiami {name}."],
      note: "Il modello non si è ricordato del nome: l’ha letto nel contesto. Imposta la finestra a 64 o apri una nuova chat e chiedi di nuovo.",
    },
    recallUnknown: {
      reply: [
        "Non conosco il tuo nome: non è nel contesto.",
        " Se me l’hai detto, quel messaggio è uscito dalla finestra di contesto.",
      ],
      note: "Ciò che è uscito dalla finestra per il modello non esiste. Anche in una nuova chat riparte da zero: la memoria tra le chat, se c’è, viene dal servizio, non dal modello stesso.",
    },
    homework: {
      reply: [
        "L’IA confronta il lavoro con una soluzione modello e con dei criteri, segnala gli errori e propone un voto con un commento.",
        " Il voto finale resta all’insegnante.",
      ],
      note: "Nota quanti token hanno richiesto la domanda e la risposta. Ora manda lo stesso testo in russo.",
      next: {
        label: "Lo stesso in russo",
        prompt:
          "Объясни простыми словами, как искусственный интеллект помогает учителям проверять домашние задания",
      },
    },
    // Ci si arriva con la stessa richiesta in russo, kazako, uzbeko o kirghiso.
    homeworkEn: {
      reply: [
        "ИИ сравнивает работу с образцом и критериями, отмечает ошибки и предлагает оценку с комментарием.",
        " Итоговую оценку ставит учитель.",
      ],
      note: "Il significato è lo stesso, ma i token sono di più: ogni token contiene meno caratteri. Per questo un testo in russo o in kazako costa di più e riempie prima la finestra.",
    },
    token: {
      reply: [
        "Un token è un pezzo di testo: una parte di parola, una parola o un segno.",
        " Il modello legge e scrive in token, non in lettere.",
        " Il loro numero determina il prezzo di una richiesta e la velocità con cui si riempie la finestra di contesto.",
      ],
    },
    contextWindow: {
      reply: [
        "La finestra di contesto è il limite di token che il modello vede in una volta: il prompt di sistema, la cronologia, la tua domanda e la risposta.",
        " Ciò che non ci sta, per lui non esiste.",
      ],
    },
    temperature: {
      reply: [
        "La temperatura regola quanto è casuale la scelta.",
        " A zero il modello prende sempre il token più probabile; a valori alti prende più spesso token improbabili, e il testo diventa più vario e poi incoerente.",
      ],
    },
    hallucination: {
      reply: [
        "Un’allucinazione è un fatto, un riferimento o una citazione che suona sicura ma è inventata.",
        " Succede perché il modello continua il testo secondo le probabilità invece di verificarlo su una fonte.",
      ],
    },
    embedding: {
      reply: [
        "Un embedding è il vettore numerico di un token o di un testo.",
        " Testi di significato simile ricevono vettori simili, il che li rende comodi per cercare cose simili.",
      ],
    },
    attention: {
      reply: [
        "Il meccanismo di attenzione decide quali token del contesto influenzano di più il successivo.",
        " Grazie a esso il modello tiene conto di una parola all’inizio della frase, non solo dell’ultima.",
      ],
    },
    llm: {
      reply: [
        "Un LLM è un grande modello linguistico: una rete neurale addestrata su un’enorme quantità di testo per prevedere il token successivo.",
        " Non è una base di conoscenza né un motore di ricerca, quindi una risposta può suonare scorrevole ed essere comunque sbagliata.",
      ],
    },
    training: {
      reply: [
        "Durante l’addestramento i pesi della rete vengono regolati su un enorme insieme di testi: è costoso, e lo fanno i creatori del modello.",
        " Tu usi l’inferenza: un modello pronto viene applicato alla tua richiesta, e in una chat non lo addestri ulteriormente.",
      ],
    },
    identity: {
      reply: [
        "Sono il simulatore didattico di questo corso, non una vera rete neurale.",
        " Le risposte sono preparate in anticipo, mentre la divisione in token, la finestra di contesto e la scelta casuale funzionano davvero.",
      ],
    },
    greeting: {
      reply: [
        ["Ciao!", "Salve!"],
        " Sono un simulatore didattico di LLM.",
        " Fai una domanda e guarda il pannello «Dentro l’LLM» per vedere come si costruisce la risposta.",
      ],
    },
    thanks: {
      reply: ["Prego!", " Prova il prossimo esperimento o sposta la temperatura."],
    },
    fallback: {
      reply: [
        ["Non posso rispondere a una domanda così:", "Qui non posso dare una risposta vera:"],
        " sono un simulatore, e dentro non c’è una vera rete neurale.",
        " Un vero LLM comincerebbe a prevedere un token dopo l’altro e produrrebbe un testo scorrevole anche senza conoscere la risposta.",
        [" Scegli uno degli esempi qui sotto.", " Prova uno degli esempi."],
      ],
      note: "Il tuo testo è stato davvero diviso in token e messo nella finestra di contesto, ma la risposta è preparata in anticipo.",
    },
  },
};
