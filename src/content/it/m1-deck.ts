import type { DeckSlide } from "../types";

export const m1Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Inizio",
    eyebrow: "M1 · Riepilogo del modulo",
    title: "Da un problema reale a un’ipotesi verificabile",
    lead: "I progetti muoiono più spesso non per colpa del codice, ma perché risolvono un problema che non esiste. Il modulo ti porta da un problema reale a un’ipotesi con i numeri: tre lezioni, ciascuna con teoria, pratica e un esempio dal caso dell’insegnante di matematica.",
    route: [
      { label: "Lezione 1", title: "Problema e CustDev", text: "Il problema esiste davvero?" },
      {
        label: "Lezione 2",
        title: "Formulazione e analoghi",
        text: "Come descriverlo e come si risolve oggi?",
      },
      {
        label: "Lezione 3",
        title: "Novità, diritti e ipotesi",
        text: "In che cosa sei diverso e come verificarlo?",
      },
      { label: "Risultato", title: "Passaporto del problema", text: "10 punti, scadenza settimana 2" },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m1-l1",
    nav: "Lezione 1",
    eyebrow: "Lezione 1 · Teoria",
    title: "Perché i progetti mancano il bersaglio e che cosa fare",
    hook: {
      value: "42%",
      text: "delle startup fallite ha indicato come motivo l’assenza di un bisogno di mercato: il prodotto è stato costruito, ma alle persone non serviva",
      source: "CB Insights, 101 analisi post mortem",
    },
    ideas: [
      {
        term: "CustDev",
        text: "Verificare un problema con persone reali prima di costruire qualunque cosa. L’approccio l’ha descritto Steve Blank: prima esci dall’ufficio e parla con chi fa questo lavoro di persona.",
      },
      {
        term: "Un problema, non un’idea",
        text: "«Un agente per gli insegnanti» è un’idea. Un problema si scrive in modo misurabile: chi → in quale situazione → che cosa perde → quanto → con quale frequenza.",
      },
      {
        term: "The Mom Test",
        text: "Le persone sono gentili: di un’idea diranno «fantastica». Quindi chiedi di casi concreti del passato, non di opinioni o del futuro.",
      },
      {
        term: "5 perché",
        text: "Una lamentela è un sintomo. Continua a chiedere «perché?» finché non arrivi a una causa su cui puoi intervenire.",
      },
    ],
    next: "In pratica troverai 3 problemi, ne sceglierai uno e lo confermerai con 3 interviste.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l1",
    nav: "Lezione 1",
    eyebrow: "Lezione 1 · Pratica ed esempio",
    title: "Trova un problema e confermalo con le interviste",
    result: "Appunti di 3 interviste, una catena di 5 perché, un JTBD e la decisione se andare avanti",
    steps: [
      {
        title: "Scrivi 3 problemi con i numeri",
        text: "Con una sola opzione non c’è niente da confrontare. Se manca un numero esatto, dai una stima e segnalala.",
      },
      {
        title: "Valutali e scegline uno",
        text: "6 criteri, 0–2 punti ciascuno. Un problema passa da 9 su 12, senza zeri nei dati e nella sicurezza.",
      },
      {
        title: "Fai 3 interviste di 20 minuti",
        text: "Con persone che fanno questo lavoro di persona. Scrivi le citazioni parola per parola e compila subito gli appunti.",
      },
      {
        title: "Trova la causa e decidi",
        text: "5 perché, JTBD e una conclusione: andare avanti, riformulare o scartare.",
      },
    ],
    example: {
      text: "Un insegnante di matematica ha scritto 3 problemi. La correzione delle soluzioni scritte ha ottenuto 10 su 12: una serie di 10 elaborati richiede 40 minuti, e le serie sono 12 a settimana.",
      wrong: "«Userebbe un agente IA per correggere le soluzioni?»",
      right: "«Mi racconti come ha corretto i lavori l’ultima volta»",
    },
    next: "Lezione 2: descrivi il problema in una frase e scopri con che cosa competi.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m1-l2",
    nav: "Lezione 2",
    eyebrow: "Lezione 2 · Teoria",
    title: "Descrivi il problema con precisione e scopri con che cosa competi",
    hook: {
      value: "≈120 mln $",
      text: "raccolti da Juicero per uno spremiagrumi da 400 $. Le sue buste si potevano spremere a mano, e l’azienda ha chiuso",
      source: "Bloomberg, 2017",
    },
    ideas: [
      {
        term: "Problem Statement",
        text: "Il problema in una frase: chi → quando → che cosa ostacola → conseguenza. Nessuna soluzione: niente parole come «IA», «agente» o «app».",
      },
      {
        term: "HMW",
        text: "Una domanda «Come potremmo…» trasforma il problema in un compito con più risposte e ti protegge dalla prima idea che viene in mente.",
      },
      {
        term: "Analogo",
        text: "Qualunque modo in cui il problema viene affrontato oggi: un prodotto pronto, uno strumento adattato, il lavoro manuale e perfino il non fare nulla. Il concorrente principale è l’abitudine.",
      },
      {
        term: "Spazio bianco",
        text: "Ciò che gli analoghi non fanno o fanno male. Conta se è debole per tutti, importante per le persone e alla tua portata.",
      },
    ],
    next: "In pratica costruirai la scheda del problema, troverai gli analoghi e li confronterai in una matrice.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l2",
    nav: "Lezione 2",
    eyebrow: "Lezione 2 · Pratica ed esempio",
    title: "Costruisci la scheda, confronta gli analoghi, trova lo spazio bianco",
    result: "Scheda del problema, Problem Statement, HMW, matrice degli analoghi e 1–2 spazi bianchi",
    steps: [
      {
        title: "Costruisci la scheda del problema",
        text: "Tutti i risultati delle interviste in una pagina. Ogni numero ha una fonte.",
      },
      {
        title: "Scrivi il Problem Statement e l’HMW",
        text: "Verifica: nessuna parola che indichi una soluzione, c’è un numero, l’intervistato riconosce la sua situazione.",
      },
      {
        title: "Trova almeno 5 analoghi di 3 tipi",
        text: "Cerca in fonti diverse e tieni il registro di ricerca mentre cerchi. Senza di esso «nessun analogo» non viene accettato.",
      },
      {
        title: "Confrontali in una matrice",
        text: "Prendi i criteri dalle interviste. Scegli 1–2 spazi bianchi e sostienili con citazioni.",
      },
    ],
    example: {
      text: "Il caso ha 6 analoghi di 4 tipi: da una tabella degli errori in Excel a un tutor IA. Le opzioni rapide non vedono la causa di un errore, quelle precise sono lente. Lo spazio bianco: trovare in fretta la causa e tenere all’interno i nomi degli alunni.",
      wrong: "«Serve un agente IA per controllare i lavori»",
      right:
        "«L’insegnante impiega circa 40 minuti per serie e in 1 caso su 10 si lascia sfuggire la causa di un errore»",
    },
    next: "Lezione 3: trasforma lo spazio bianco in una novità e in un’ipotesi con i numeri.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m1-l3",
    nav: "Lezione 3",
    eyebrow: "Lezione 3 · Teoria",
    title: "Come dimostrare che la tua soluzione funzionerà",
    hook: {
      value: "36%",
      text: "delle repliche ha dato un risultato significativo, mentre gli originali lo avevano nel 97%. Un risultato sorprendente non è ancora una prova",
      source: "Science, 2015: 100 studi di psicologia",
    },
    ideas: [
      {
        term: "Novità",
        text: "Una differenza motivata e verificabile rispetto agli analoghi trovati. «Il primo al mondo» e «usiamo una rete neurale» non contano come novità.",
      },
      {
        term: "Diritti",
        text: "Stabilisci in anticipo a chi appartiene il risultato e a quali condizioni prendi codice, modelli e dati di altri.",
      },
      {
        term: "Valore di partenza",
        text: "Il valore della metrica prima della tua soluzione, ottenuto con una misurazione. I numeri delle interviste sono solo una stima secondo le persone stesse.",
      },
      {
        term: "Ipotesi",
        text: "Un’affermazione confutabile: soluzione, metrica, valore di partenza e obiettivo, meccanismo, e un criterio di fallimento scritto prima dell’esperimento.",
      },
    ],
    next: "In pratica formulerai la novità, misurerai il valore di partenza e metterai insieme il Passaporto del problema.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l3",
    nav: "Lezione 3",
    eyebrow: "Lezione 3 · Pratica ed esempio",
    title: "Formula la novità, misura il valore di partenza, componi il Passaporto",
    result:
      "Dichiarazione di novità, ipotesi, tabella delle metriche e un Passaporto del problema completo",
    steps: [
      {
        title: "Scrivi la dichiarazione di novità",
        text: "Usa il modello: «A differenza di [analoghi], la nostra soluzione [differenza], il che permette di [effetto]».",
      },
      {
        title: "Scrivi 3 righe sui diritti",
        text: "A chi appartiene il risultato, quali componenti di terzi e quali dati usi.",
      },
      {
        title: "Misura il valore di partenza",
        text: "3 compiti identici, almeno 2 partecipanti. Annota ogni valore, la media e l’intervallo.",
      },
      {
        title: "Scrivi l’ipotesi e componi il Passaporto",
        text: "Una metrica principale e 1–2 di salvaguardia. Il criterio di fallimento è scritto come numero e datato.",
      },
    ],
    example: {
      text: "La misurazione nel caso: 2 insegnanti, 6 misurazioni, 43 minuti per serie in media. Trovare l’errore e la sua causa richiede 28 minuti. Se l’agente elimina circa il 60% di questa parte, restano 26 minuti.",
      wrong: "«L’agente farà risparmiare tempo»",
      right:
        "«Ridurrà la correzione da 43 a 26 minuti con sviste non oltre il 13%. L’ipotesi è sbagliata se si superano i 34 minuti»",
    },
    next: "Risultato del modulo: il Passaporto del problema, che vale 10 punti.",
    robot: "tablet",
  },
  {
    kind: "final",
    nav: "Risultato",
    eyebrow: "Risultato del modulo",
    title: "Passaporto del problema: 10 punti",
    lead: "Un documento di 1–2 pagine riunisce tutto il lavoro delle tre lezioni: un problema dimostrato, gli analoghi, la novità e un’ipotesi con i numeri. Scadenza: settimana 2.",
    parts: [
      {
        title: "Problema e prove",
        points: 3,
        text: "Problem Statement, scheda, almeno 3 interviste",
      },
      { title: "Analoghi", points: 3, text: "Matrice, registro di ricerca, spazio bianco" },
      { title: "Novità e diritti", points: 2, text: "Dichiarazione di novità, 3 righe sui diritti" },
      {
        title: "Ipotesi e metriche",
        points: 2,
        text: "Valore di partenza, obiettivo, criterio di fallimento",
      },
    ],
    next: "Nel modulo M2 costruisci un agente per questo problema, e nel modulo M3 verifichi l’ipotesi con le persone.",
    robot: "trophy",
  },
];
