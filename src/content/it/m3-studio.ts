import type { StudioStep } from "../types";

// Versione italiana di src/content/m3-studio.ts. Gli id dei campi sono quelli della versione russa:
// le risposte di uno studente restano legate agli stessi campi in qualunque lingua.
export const m3Studio: Record<string, StudioStep[]> = {
  "m3-l1": [
    {
      example: [
        [
          "Ipotesi",
          "Con l’assistente un insegnante corregge una serie di 10 elaborati in 26 minuti invece di 43, con sviste non oltre il 13%",
        ],
        ["Criterio di fallimento", "Tempo oltre 34 minuti, oppure sviste oltre il 13%"],
        [
          "Disegno",
          "Prima/dopo con ordine bilanciato: 12 persone, ognuna confrontata con se stessa",
        ],
      ],
      fields: [
        {
          id: "trial-hypothesis",
          label: "Ipotesi e criterio di fallimento",
          hint: "Parola per parola dal Passaporto del problema",
        },
        {
          id: "trial-design",
          label: "Disegno della sperimentazione",
          hint: "Quale, e perché è adatto al tuo numero di partecipanti",
        },
      ],
    },
    {
      example: [
        [
          "Criteri",
          "Insegnanti di matematica delle classi 5–9 con almeno 1 anno di esperienza, che non hanno partecipato allo sviluppo",
        ],
        [
          "Dove abbiamo cercato",
          "Tre scuole, tramite i vicepresidi, non un gruppo di conoscenti",
        ],
        [
          "Reclutamento",
          "15 invitati, 13 hanno accettato, 12 sono venuti e hanno finito. Rifiuti annotati con i motivi",
        ],
      ],
      fields: [
        {
          id: "trial-criteria",
          label: "Criteri di selezione",
          hint: "Chi va bene e chi no, scritto prima degli inviti",
        },
        {
          id: "trial-recruit",
          label: "Dove cercare e quante persone invitare",
          hint: "Il canale e una riserva di circa il 20%",
        },
        {
          id: "trial-school",
          label: "Se la sperimentazione è in una scuola: gli accordi",
          hint: "Università, dirigente, insegnanti, genitori: chi, e con quale documento",
        },
      ],
    },
    {
      example: [
        [
          "Compiti",
          "2 serie di 10 soluzioni sintetiche, ognuna con 5 errori inseriti degli stessi tipi",
        ],
        ["Istruzione", "Una sola, scritta. Il ricercatore non aiuta durante il compito"],
        [
          "Misure",
          "Tempo con il cronometro, sviste secondo la griglia, voto da 1 a 5, intervista di 5 minuti",
        ],
      ],
      fields: [
        {
          id: "trial-tasks",
          label: "I compiti e in che cosa sono equivalenti",
          hint: "Lunghezza, difficoltà, numero di errori; nessun dato reale",
        },
        {
          id: "trial-metrics",
          label: "Che cosa misuri, con che cosa e quando",
          hint: "La metrica principale e quelle di salvaguardia del Passaporto del problema",
        },
        {
          id: "trial-classes",
          label: "Se i partecipanti sono alunni: le classi",
          hint: "Anno, quale classe è di controllo, test iniziale, periodo",
        },
      ],
    },
    {
      example: [
        ["Scopo", "Verifichiamo il prototipo, non te"],
        [
          "Dati",
          "Annotiamo tempo e risposte con i codici P1–P12; le soluzioni sono inventate",
        ],
        ["Volontarietà", "Puoi andare via in qualsiasi momento senza spiegazioni"],
      ],
      fields: [
        {
          id: "trial-consent",
          label: "Modulo di consenso",
          hint: "Scopo, compito e tempo, volontarietà, dati, contatto",
        },
        {
          id: "trial-codes",
          label: "Codici al posto di nomi e cognomi",
          hint: "Come distribuisci i codici e dove si conserva l’elenco «codice — nome»",
        },
      ],
    },
    {
      example: [
        [
          "Prova pilota",
          "Un insegnante non sapeva se scrivere la causa dell’errore e ha dimenticato di fermare il cronometro",
        ],
        [
          "Correzioni",
          "All’istruzione è stato aggiunto un esempio; il tempo lo annota una seconda persona",
        ],
        [
          "Blocco",
          "Il protocollo è stato salvato nel repository con un commit prima del primo partecipante",
        ],
      ],
      fields: [
        {
          id: "trial-pilot",
          label: "Che cosa ha mostrato la prova pilota",
          hint: "Che cosa non era chiaro o era scomodo, e come l’hai corretto",
        },
        {
          id: "trial-exclusion",
          label: "Regole di esclusione",
          hint: "Quando i dati di un partecipante non contano",
        },
        {
          id: "trial-fixed",
          label: "Data e modo del blocco",
          hint: "Per esempio, un commit in Git prima del primo partecipante",
        },
      ],
    },
  ],
  "m3-l2": [
    {
      example: [
        [
          "Tabella",
          "12 righe con i codici P1–P12: ordine, tempo senza e con l’assistente, sviste, voto",
        ],
        [
          "Caso scomodo",
          "P5 è stato più lento con l’assistente: 35 → 38 minuti. È rimasto nella tabella",
        ],
        ["Esclusi", "Nessuno: la regola di esclusione non si è mai applicata"],
      ],
      fields: [
        {
          id: "data-table",
          label: "La tua tabella dei dati",
          hint: "Quanti partecipanti, quali colonne, un link al file",
        },
        {
          id: "data-excluded",
          label: "Partecipanti esclusi e motivi",
          hint: "Solo secondo una regola del protocollo; se non ce ne sono, dillo",
        },
      ],
    },
    {
      example: [
        ["Media", "Senza l’assistente 43 minuti (35–53), con l’assistente 28 (24–38)"],
        ["Variazione", "(43 − 28) / 43 = 35%"],
        ["Sono migliorati", "11 partecipanti su 12"],
      ],
      fields: [
        {
          id: "data-means",
          label: "Media e intervallo",
          hint: "Prima e dopo, con il minimo e il massimo",
        },
        {
          id: "data-change",
          label: "Variazione e quanti sono migliorati",
          hint: "La percentuale, e quanti partecipanti su quanti",
        },
      ],
    },
    {
      example: [
        [
          "Metrica principale",
          "28 minuti: obiettivo di 26 minuti non raggiunto, soglia di 34 minuti non superata",
        ],
        ["Salvaguardie", "Sviste al 10% con una soglia del 13%; 0 nomi nelle richieste"],
        ["Verdetto", "Effetto parziale"],
      ],
      fields: [
        {
          id: "data-verdict",
          label: "Verdetto secondo il criterio di fallimento",
          hint: "Ipotesi confermata, effetto parziale o ipotesi respinta, e perché",
        },
        {
          id: "data-guards",
          label: "Metriche di salvaguardia",
          hint: "Se è peggiorato qualcosa che doveva restare nei limiti",
        },
      ],
    },
    {
      example: [
        [
          "Temi",
          "Le citazioni velocizzano la verifica: 9 su 12; falsi allarmi: 5; nessuna fiducia nella tabella: 3",
        ],
        ["Fallimento", "P5: «Non mi sono fidato della tabella e ho ricontrollato tutto»"],
        [
          "Spiegazione",
          "Lo scarto dall’obiettivo viene dalla sfiducia: gli insegnanti rileggono comunque le soluzioni",
        ],
      ],
      fields: [
        {
          id: "data-themes",
          label: "Temi delle interviste",
          hint: "Il tema, quante persone lo citano, una citazione",
        },
        {
          id: "data-failures",
          label: "Casi di fallimento",
          hint: "Chi, che cosa è successo, che cosa spiega",
        },
      ],
    },
    {
      example: [
        [
          "Novità",
          "La causa dalla mappa degli errori e l’anonimizzazione sono confermate; l’accelerazione solo in parte",
        ],
        [
          "Conclusione",
          "È stata osservata una tendenza alla riduzione del tempo, da 43 a 28 minuti (n = 12)",
        ],
        [
          "Passo successivo",
          "Mostrare quali passaggi della soluzione sono stati verificati e perché, poi misurare di nuovo",
        ],
      ],
      fields: [
        {
          id: "data-novelty",
          label: "La dichiarazione di novità parte per parte",
          hint: "Per ogni parte: come è stata verificata e che cosa ne è uscito",
        },
        {
          id: "data-conclusion",
          label: "Conclusione prudente",
          hint: "Che non vada oltre i dati, con la dimensione del campione",
        },
        {
          id: "data-limits",
          label: "Limiti e passo successivo",
          hint: "Campione, selezione, brevità, dati; che cosa cambierai",
        },
      ],
    },
  ],
};
