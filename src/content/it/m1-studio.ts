import type { StudioStep } from "../types";

// Versione italiana di src/content/m1-studio.ts. Gli id dei campi sono quelli della versione russa:
// le risposte di uno studente restano legate agli stessi campi in qualunque lingua.
export const m1Studio: Record<string, StudioStep[]> = {
  "m1-l1": [
    {
      example: [
        [
          "Problema 1",
          "Un insegnante di matematica corregge a mano le soluzioni scritte degli alunni: 40 minuti per una serie di 10 elaborati, 12 serie a settimana.",
        ],
        [
          "Problema 2",
          "L’insegnante compila la relazione di fine quadrimestre sui progressi: diverse ore una volta a quadrimestre.",
        ],
        [
          "Problema 3",
          "L’insegnante cerca di prevedere il voto finale di un alunno: nessun numero, una stima secondo l’intervistato.",
        ],
      ],
      fields: [
        {
          id: "problem-1",
          label: "Problema 1",
          hint: "Chi → in quale situazione → che cosa perde → quanto → con quale frequenza",
        },
        {
          id: "problem-2",
          label: "Problema 2",
          hint: "Stessa formula. Nessun numero esatto: metti una stima e segnalala",
        },
        {
          id: "problem-3",
          label: "Problema 3",
          hint: "Una terza opzione ti dà un termine di confronto",
        },
      ],
    },
    {
      example: [
        [
          "Correzione delle soluzioni",
          "Frequenza 2, costo 2, struttura 2, dati 1, verificabilità 2, sicurezza 1. Totale 10 su 12: lo prendiamo.",
        ],
        ["Relazione di fine quadrimestre", "Totale 7 su 12: troppo basso, la soglia è 9."],
        ["Previsione del voto", "Totale 3 su 12 e zeri nei dati e nella sicurezza: scartato."],
      ],
      fields: [
        {
          id: "scores",
          label: "Punteggi dei tre problemi",
          hint: "Per ciascuno: 6 punteggi da 0 a 2 e il totale",
        },
        {
          id: "leader",
          label: "Quale problema prendi e perché",
          hint: "9 punti o più e nessuno zero nei dati e nella sicurezza",
        },
      ],
    },
    {
      example: [
        [
          "Domanda su un caso",
          "«Mi racconti l’ultima volta che ha corretto dei lavori. Com’è iniziata? Dove ha incontrato difficoltà?»",
        ],
        [
          "Domanda sul costo",
          "«Quanto è durata l’ultima correzione? Che cosa succede se Le sfugge un errore?»",
        ],
        ["Domanda sui tentativi", "«Che cosa ha già provato? Perché ha smesso?»"],
        [
          "Chi è stato invitato",
          "5 insegnanti di matematica delle classi 7ª–9ª che correggono i lavori di persona.",
        ],
      ],
      fields: [
        {
          id: "questions",
          label: "Le tue 7 domande",
          hint: "Sul passato, niente condizionale, né «IA» né «agente»",
        },
        {
          id: "invited",
          label: "Chi hai invitato alle interviste",
          hint: "Almeno 5 persone che fanno questo lavoro di persona. Niente nomi: ruolo ed esperienza",
        },
      ],
    },
    {
      example: [
        ["Intervistato", "Insegnante di matematica, 12 anni di esperienza, classi 7ª–9ª."],
        [
          "Ultimo caso",
          "Giovedì ha corretto una verifica della 8ª B: 10 elaborati, circa 40 minuti (secondo l’intervistato).",
        ],
        [
          "Citazione",
          "«Il controllo automatico mette una croce, e io comunque rileggo la soluzione con i miei occhi.»",
        ],
        [
          "La mia conclusione",
          "Il tempo se ne va nel cercare il passaggio in cui il ragionamento si è interrotto.",
        ],
      ],
      fields: [
        {
          id: "interview-1",
          label: "Appunti dell’intervista 1",
          hint: "Ruolo, ultimo caso, tempo, costo di un errore, che cosa è stato provato, 2 citazioni, la tua conclusione",
        },
        {
          id: "interview-2",
          label: "Appunti dell’intervista 2",
          hint: "Stesso modello. Citazioni parola per parola",
        },
        {
          id: "interview-3",
          label: "Appunti dell’intervista 3",
          hint: "Segna i numeri: «secondo l’intervistato» o «misurato»",
        },
      ],
    },
    {
      example: [
        [
          "5 perché",
          "La correzione è lenta → si legge a mano → il controllo automatico vede la risposta, non il ragionamento → la mappa degli errori tipici non è scritta da nessuna parte → nessuno ne è responsabile.",
        ],
        [
          "JTBD",
          "«Quando ricevo soluzioni scritte, voglio vedere subito dove e perché il ragionamento si è interrotto, per dare all’alunno il passo successivo il giorno stesso.»",
        ],
        [
          "Decisione",
          "Andare avanti: tutti e tre hanno descritto la perdita da soli, hanno dato numeri e le loro soluzioni di ripiego.",
        ],
      ],
      fields: [
        {
          id: "why",
          label: "La tua catena di perché",
          hint: "Dalla lamentela a una causa nel processo. Per ogni anello: come lo sai",
        },
        {
          id: "jtbd",
          label: "Il tuo JTBD",
          hint: "Quando [situazione], voglio [azione], per [risultato]",
        },
        {
          id: "decision",
          label: "La tua decisione",
          hint: "Andare avanti, riformulare o scartare. Sostienila con citazioni",
        },
      ],
    },
  ],
  "m1-l2": [
    {
      example: [
        [
          "Chi e situazione",
          "Un insegnante di matematica delle classi 7ª–9ª cerca il passaggio in cui il ragionamento di un alunno si è interrotto.",
        ],
        ["Perdite", "40 minuti × 12 serie = 8 ore a settimana (secondo gli intervistati, 3 interviste)."],
        [
          "Causa di fondo",
          "La mappa degli errori tipici non è scritta; il controllo automatico vede la risposta, non il ragionamento.",
        ],
      ],
      fields: [
        {
          id: "card",
          label: "La tua scheda del problema",
          hint: "Chi soffre, situazione, come si fa oggi, perdite con le fonti, causa, prove, successo",
        },
      ],
    },
    {
      example: [
        [
          "Problem Statement",
          "Quando corregge soluzioni scritte, un insegnante di matematica cerca a mano dove si è interrotto il ragionamento, impiega circa 40 minuti per una serie di 10 elaborati e in 1 caso su 10 si lascia sfuggire la causa di un errore.",
        ],
        [
          "HMW",
          "Come potremmo ridurre il tempo di correzione senza aumentare il numero di cause d’errore sfuggite?",
        ],
      ],
      fields: [
        {
          id: "statement",
          label: "Il tuo Problem Statement",
          hint: "Chi → quando → che cosa ostacola → conseguenza. Senza parole che indicano una soluzione, con un numero",
        },
        {
          id: "hmw",
          label: "Il tuo HMW",
          hint: "Scrivi 3 varianti «Come potremmo…» e segna quella che hai scelto",
        },
      ],
    },
    {
      example: [
        ["Diretto", "Un tutor IA di matematica straniero."],
        ["Indiretto", "Controllo automatico dei test con la griglia delle risposte, una chat IA generica."],
        ["Manuale", "Una tabella degli errori tipici in Excel, un collega metodologo."],
        ["Non fare nulla", "Guardare solo la risposta, senza leggere lo svolgimento."],
      ],
      fields: [
        {
          id: "analogs",
          label: "I tuoi analoghi",
          hint: "Almeno 5 analoghi di 3 tipi. Per ciascuno: tipo e dove l’hai trovato",
        },
        {
          id: "protocol",
          label: "Registro di ricerca",
          hint: "Data | Fonte | Query | Trovati | Pertinenti | Conclusione",
        },
      ],
    },
    {
      example: [
        [
          "Criteri",
          "Velocità, causa dell’errore, russo e kazako, mappa degli errori, privacy: sono emersi tutti nelle interviste.",
        ],
        [
          "Che cosa mostra",
          "Il controllo automatico è veloce ma non vede la causa. Il metodologo vede la causa ma è lento.",
        ],
      ],
      fields: [
        {
          id: "matrix",
          label: "La tua matrice degli analoghi",
          hint: "Righe: gli analoghi; colonne: i criteri dalle interviste. Punteggi: +, ±, −, ? e la fonte di ciascuno",
        },
      ],
    },
    {
      example: [
        [
          "Spazio bianco",
          "Un’analisi rapida delle cause degli errori con la mappa degli errori, senza mandare all’esterno i nomi degli alunni.",
        ],
        [
          "Citazioni",
          "«Non si può incollare un elaborato in una chat, ci sono il nome e la classe del bambino»; «Il libro di testo è uno solo, ma ogni classe fa i suoi errori.»",
        ],
      ],
      fields: [
        {
          id: "gap",
          label: "Il tuo spazio bianco",
          hint: "Debole per tutti, importante per le persone, alla tua portata. Sostienilo con 2 citazioni",
        },
        {
          id: "gap-risk",
          label: "Perché questo spazio è ancora vuoto",
          hint: "Annota la risposta come rischio: la sperimentazione la verificherà",
        },
      ],
    },
  ],
  "m1-l3": [
    {
      example: [
        ["Tipo di novità", "Una nuova combinazione e un nuovo vincolo."],
        [
          "Dichiarazione",
          "A differenza della correzione manuale e delle chat IA generiche, la soluzione individua la causa di un errore tramite la mappa degli errori tipici e invia al modello solo testo anonimizzato.",
        ],
      ],
      fields: [
        {
          id: "novelty",
          label: "La tua dichiarazione di novità",
          hint: "A differenza di [analoghi], la nostra soluzione [differenza], il che permette di [effetto], come confermato da [che cosa]",
        },
      ],
    },
    {
      example: [
        [
          "A chi appartengono i diritti",
          "I diritti appartengono all’autore; non è un’opera del dipendente.",
        ],
        [
          "Componenti di terzi",
          "Librerie con licenza MIT e Apache-2.0, un modello tramite API, condizioni verificate.",
        ],
        ["Dati", "Elaborati sintetici, senza dati degli alunni."],
      ],
      fields: [
        {
          id: "rights",
          label: "Le tue 3 righe sui diritti",
          hint: "A chi appartiene il risultato; quali componenti di terzi e a quali condizioni; quali dati e se puoi usarli",
        },
      ],
    },
    {
      example: [
        [
          "Come è stato misurato",
          "2 insegnanti × 3 serie = 6 misurazioni su elaborati sintetici con errori inseriti apposta.",
        ],
        [
          "Risultato",
          "38, 42, 47, 35, 44, 51 minuti. Media 43, intervallo 35–51. La causa è sfuggita in 4 casi su 30 (13%).",
        ],
      ],
      fields: [
        {
          id: "baseline-plan",
          label: "Piano di misurazione",
          hint: "3 compiti identici, una griglia di correzione, almeno 2 partecipanti, che cosa misuri e con che cosa",
        },
        {
          id: "baseline",
          label: "Risultato della misurazione",
          hint: "Tutti i valori, la media, l’intervallo e il numero di partecipanti",
        },
      ],
    },
    {
      example: [
        [
          "Ipotesi",
          "L’agente ridurrà la correzione di una serie da 43 a 26 minuti con sviste non oltre il 13%, perché segnala in anticipo il passaggio, la causa dell’errore e l’esercizio successivo.",
        ],
        [
          "Criterio di fallimento",
          "L’ipotesi è sbagliata se il tempo supera i 34 minuti o le sviste superano il 13%.",
        ],
        [
          "Metriche",
          "Principale: il tempo per serie. Di salvaguardia: le sviste; nomi e classi nelle richieste al modello.",
        ],
      ],
      fields: [
        {
          id: "hypothesis",
          label: "La tua ipotesi",
          hint: "Riteniamo che [soluzione] per [chi] porterà [metrica] da [valore di partenza] a [obiettivo], perché [meccanismo]. Sbagliata se [soglia]",
        },
        {
          id: "metrics",
          label: "Le tue metriche",
          hint: "Una principale e 1–2 di salvaguardia: valore di partenza, obiettivo, come misurare",
        },
      ],
    },
    {
      example: [
        [
          "Il Passaporto del caso",
          "Problema, 3 interviste, 6 analoghi e uno spazio bianco, novità e diritti, l’ipotesi 43 → 26 minuti e le metriche: tutto in 1–2 pagine.",
        ],
      ],
      fields: [
        {
          id: "passport",
          label: "Che cosa manca prima della consegna",
          hint: "Ripassa la checklist e annota che cosa manca al tuo Passaporto",
        },
      ],
    },
  ],
};
