import type { StudioStep } from "../types";

// Versione italiana di src/content/m5-studio.ts. Gli id dei campi sono quelli della versione russa:
// le risposte di uno studente restano legate agli stessi campi in qualunque lingua.
export const m5Studio: Record<string, StudioStep[]> = {
  "m5-l1": [
    {
      example: [
        [
          "Utente",
          "Un insegnante di matematica: fa risparmiare tempo, ci si può fidare della tabella",
        ],
        ["Acquirente", "Il dirigente di una scuola privata: l’abbonamento si ripagherà"],
        ["Influenzatore", "Il vicepreside: i dati degli alunni rischiano di uscire"],
      ],
      fields: [
        {
          id: "roles",
          label: "Utente, acquirente, influenzatore",
          hint: "Chi sono nel tuo progetto e che cosa conta per ciascuno",
        },
      ],
    },
    {
      example: [
        ["Scelta", "Scuole private e centri di formazione con 1–3 insegnanti di matematica"],
        [
          "Perché",
          "Il bisogno è acuto, c’è un budget, l’accesso passa da insegnanti che conosciamo",
        ],
        ["Più avanti", "Le reti di scuole: acquisti lunghi e reparti IT propri"],
      ],
      fields: [
        {
          id: "segment",
          label: "Il primo segmento e perché",
          hint: "Bisogno, budget, accesso: tutti e tre sono un sì?",
        },
      ],
    },
    {
      example: [
        ["Valore", "15 minuti × 52 serie = 13 ore × 5.000 ₸ = 65.000 ₸ di beneficio al mese"],
        ["Modello", "Un abbonamento di 25.000 ₸ al mese con un limite di serie"],
        [
          "Canvas",
          "Problema e soluzione confermati dai moduli M1 e M3; canali e ricavi sono ipotesi",
        ],
      ],
      fields: [
        {
          id: "value",
          label: "Proposta di valore",
          hint: "Per [segmento] che ha [problema], il prodotto dà [beneficio in numeri], a differenza di [alternativa]",
        },
        {
          id: "pricing",
          label: "Modello di pagamento",
          hint: "Abbonamento, pagamento a consumo, licenza; come proteggi il margine",
        },
        { id: "canvas", label: "Lean Canvas", hint: "9 blocchi; segna che cosa confermano i dati" },
      ],
    },
    {
      example: [
        ["TAM", "8.000 scuole × 25.000 ₸ × 12 = 2,4 mld ₸"],
        ["SAM", "1.500 scuole private ad Almaty e Astana = 450 mln ₸"],
        [
          "SOM",
          "75 scuole in 1–3 anni = 22,5 mln ₸: una piccola impresa, non un’azienda da venture capital",
        ],
      ],
      fields: [
        {
          id: "market",
          label: "TAM / SAM / SOM dal basso",
          hint: "Clienti × prezzo × frequenza, con una fonte per ogni numero",
        },
      ],
    },
    {
      example: [
        [
          "Domanda 1",
          "Come correggete oggi i lavori degli alunni, e quanto costa alla scuola?",
        ],
        [
          "Domanda 2",
          "Quale servizio per gli insegnanti avete comprato per ultimo, e con quale budget?",
        ],
        ["Domanda 3", "Chi ha deciso, e chi avrebbe potuto bloccare l’acquisto?"],
      ],
      fields: [
        {
          id: "buyer-questions",
          label: "Domande per l’acquirente",
          hint: "Sugli acquisti passati, sul budget e sul processo, non sul futuro",
        },
      ],
    },
  ],
  "m5-l2": [
    {
      example: [
        ["Richieste", "52 serie × 0,08 $ × 500 ₸ = 2.080 ₸"],
        ["Altro", "Hosting e assistenza 920 ₸"],
        ["COGS", "3.000 ₸ al mese per cliente"],
      ],
      fields: [
        {
          id: "cogs",
          label: "COGS di un compito e di un cliente",
          hint: "Il prezzo di una richiesta con fonte e data, l’hosting, l’assistenza",
        },
      ],
    },
    {
      example: [
        ["Margine", "(25.000 − 3.000) / 25.000 = 88%"],
        ["LTV / CAC", "264.000 / 60.000 = 4,4"],
        ["Cliente attivo", "500 serie: un margine del 16%, serve un limite"],
      ],
      fields: [
        {
          id: "unit-economics",
          label: "Margine, CAC, LTV",
          hint: "Formule e ipotesi: da dove vengono la durata e il CAC",
        },
        {
          id: "heavy-user",
          label: "Il cliente più attivo",
          hint: "Qual è il suo margine e quale limite introduci",
        },
      ],
    },
    {
      example: [
        ["Adesso", "Pilota: 1 scuola, a pagamento"],
        ["Gradino successivo", "Un rinnovo dell’abbonamento dopo un mese"],
        ["Protezione", "Una libreria di mappe degli errori e un insegnante nel team"],
      ],
      fields: [
        {
          id: "traction",
          label: "Gradino di domanda e passo successivo",
          hint: "Ciò che le persone hanno già fatto, non detto",
        },
        {
          id: "moat",
          label: "Protezione dalla copia",
          hint: "Dati, regole di dominio, integrazioni, team; non un prompt",
        },
      ],
    },
    {
      example: [
        [
          "Problema",
          "Un insegnante impiega 43 minuti per una serie e si lascia sfuggire il 13% delle cause",
        ],
        ["Traction", "Sperimentazione: 43 → 28 minuti; 3 lettere d’intenti"],
        [
          "La richiesta",
          "600.000 ₸ per 90 giorni: piloti e conquista delle prime scuole",
        ],
      ],
      fields: [
        {
          id: "pitch",
          label: "Pitch deck, slide per slide",
          hint: "10–12 slide: problema, soluzione, differenza, mercato, modello, traction, concorrenti, team, piano, la richiesta",
        },
        {
          id: "team",
          label: "Accordi nel team",
          hint: "Quote, ruoli, vesting, che cosa succede se un socio se ne va",
        },
      ],
    },
    {
      example: [
        ["Prova 1", "4 minuti e 10 secondi; la richiesta è stata dimenticata"],
        ["Domanda di chi ascolta", "«E se la scuola non rinnova?»"],
        ["Prova 2", "2 minuti e 55 secondi; la richiesta nell’ultima slide"],
      ],
      fields: [
        {
          id: "rehearsal",
          label: "Prova e feedback",
          hint: "Tempo, che cosa hanno ricordato gli ascoltatori, domande scomode e risposte",
        },
      ],
    },
  ],
  "m5-l3": [
    {
      example: [
        ["Registrazione", "Un’impresa individuale (IP), appena una scuola paga un pilota"],
        ["Status", "Non serve ancora: il reddito non viene ancora da un prodotto IT"],
        ["Programma", "Un acceleratore: ci servono mentor e accesso alle scuole"],
      ],
      fields: [
        {
          id: "decisions",
          label: "Quali delle tre decisioni servono adesso",
          hint: "Registrazione, status, programma, e il fattore che fa scattare ciascuna",
        },
      ],
    },
    {
      example: [
        ["Metodo", "Una startup con un abbonamento per le scuole private"],
        ["TRL", "6: il prototipo ha superato la sperimentazione con gli insegnanti"],
        ["Conferma", "Il rapporto della sperimentazione e l’articolo del modulo M4"],
      ],
      fields: [
        {
          id: "path",
          label: "Metodo di commercializzazione",
          hint: "Licenza, cessione, startup o produzione propria, e perché",
        },
        {
          id: "trl",
          label: "Il TRL e che cosa lo conferma",
          hint: "Solo un livello i cui criteri sono soddisfatti per intero",
        },
      ],
    },
    {
      example: [
        ["Il più forte", "Rilevanza e potenziale: 6 su 9"],
        ["Il più debole", "Cofinanziamento 1, piano finanziario 3"],
        ["Conclusione", "I primi 30 giorni: un partner, lettere d’intenti e un budget"],
      ],
      fields: [
        {
          id: "criteria",
          label: "Autovalutazione secondo gli 8 criteri",
          hint: "Un punteggio da 1 a 9 e che cosa conferma ciascuno",
        },
      ],
    },
    {
      example: [
        ["Codice", "L’autore; la cronologia Git e il registro dell’agente"],
        ["Librerie", "Licenze MIT; la tabella delle licenze"],
        [
          "La mappa degli errori della scuola",
          "Il cliente; in base al contratto del pilota, solo per lui",
        ],
      ],
      fields: [
        {
          id: "rights",
          label: "Registro dei diritti",
          hint: "Materiale | titolare | base | limitazioni | prova",
        },
        {
          id: "office",
          label: "Le risposte dell’ufficio di trasferimento tecnologico",
          hint: "Chi detiene i diritti, se serve una protezione, quale TRL confermerebbe",
        },
      ],
    },
    {
      example: [
        [
          "Programma",
          "L’acceleratore di Astana Hub: requisiti annotati con un link e una data",
        ],
        [
          "Passaporto della candidatura",
          "Il tempo di correzione è ovunque 43 → 28 minuti; una sola fonte, il rapporto del modulo M3",
        ],
        ["Piano", "1–30: 3 lettere; 31–60: un pilota a pagamento; 61–90: 3 abbonamenti"],
      ],
      fields: [
        {
          id: "program",
          label: "Il programma e i suoi requisiti",
          hint: "Ogni requisito → pagina ufficiale → data → documento",
        },
        {
          id: "plan-90",
          label: "Piano a 90 giorni",
          hint: "Un obiettivo, una metrica, un budget e un criterio di stop per ogni periodo",
        },
      ],
    },
  ],
};
