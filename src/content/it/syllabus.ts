import type { Syllabus } from "../types";

// Versione italiana di src/content/syllabus.ts: il documento di programma nella formulazione
// dell’autore. Settimane, ore e punti restano quelli del testo russo (src/test/syllabus.test.ts li
// controlla).
export const itSyllabus: Syllabus = {
  eyebrow: "Syllabus",
  title: "Sviluppo di agenti IA",
  subtitle: "Da un problema professionale a un prototipo innovativo",
  note: "Il syllabus descrive il nucleo del corso: i moduli 1–4, 72 ore accademiche. Il percorso di ricerca, il percorso startup e il modulo di lancio (moduli 5–7) sono descritti con i loro criteri nelle pagine dei moduli; insieme a essi il programma arriva a 98 ore. Le lezioni di approfondimento di ogni modulo non rientrano nelle ore: sono elencate nella pagina del programma del corso e nella sezione «Per approfondire» di ogni modulo.",
  highlights: [
    { value: "16", label: "settimane" },
    { value: "72", label: "ore accademiche" },
    { value: "24 + 48 h", label: "in aula e di lavoro autonomo" },
    { value: "60 / 100", label: "punti per superare il corso" },
  ],
  general: {
    title: "1. Informazioni generali",
    head: ["Parametro", "Descrizione"],
    rows: [
      [
        "Titolo del programma",
        "Sviluppo di agenti IA: da un problema professionale a un prototipo innovativo",
      ],
      [
        "Formato",
        "Un corso di progetto orientato alla pratica: lezioni pratiche, laboratori, consulenze, una discussione finale",
      ],
      [
        "Impegno (consigliato)",
        "16 settimane, 72 ore accademiche: 24 h in aula (sessioni pratiche), 48 h di lavoro di progetto e autonomo",
      ],
      [
        "Destinatari",
        "Studenti di qualsiasi indirizzo (istruzione, economia e finanza, diritto, agricoltura, ingegneria e altri)",
      ],
      [
        "Requisiti di accesso",
        "Competenze digitali di base. Non serve esperienza di programmazione: il codice lo scrive l’agente IA, e lo studente è responsabile di impostare il compito, verificare il risultato e capire la soluzione",
      ],
      [
        "Strumento principale",
        "Codex (un agente IA per lo sviluppo software). Lo strumento è secondario: il risultato del programma è il prototipo dello studente",
      ],
      [
        "Principio del programma",
        "Uno studente — un problema professionale — un agente IA — un prototipo funzionante",
      ],
      [
        "Risultato finale",
        "Un prototipo funzionante con una novità motivata, un rapporto dei test, una dimostrazione pubblica e una voce nel portfolio",
      ],
    ],
  },
  goal: {
    title: "2. Scopo e obiettivi",
    goalLabel: "Scopo",
    goal: "insegnare agli studenti a creare soluzioni innovative nel loro ambito professionale con l’aiuto di un agente IA. Il programma è più di una formazione su Codex: lo strumento è un mezzo di sviluppo, e il risultato principale è il prototipo dello studente, che risolve un problema professionale reale e ha una novità.",
    tasksLabel: "Obiettivi",
    tasks: [
      "far capire che cosa gli agenti IA sanno e non sanno fare;",
      "insegnare a individuare e formulare problemi professionali che l’IA può aiutare a risolvere;",
      "padroneggiare l’intero ciclo di sviluppo con un agente: impostare il compito, dare il contesto, delegare, verificare, correggere;",
      "insegnare a creare applicazioni, algoritmi e strumenti funzionanti;",
      "costruire una cultura della verifica: controllo del codice, dei fatti, della logica, della sicurezza e della qualità;",
      "insegnare a motivare la novità, a confrontare il proprio lavoro con gli analoghi e a verificare un’ipotesi sui casi;",
      "insegnare a pubblicare un prototipo e a presentarlo in modo convincente.",
    ],
  },
  concept: {
    title: "3. Concezione del programma",
    stages: [
      {
        name: "Problema professionale",
        text: "Lo studente individua nel suo ambito un problema concreto che l’IA può aiutare a risolvere",
      },
      {
        name: "Padronanza dell’agente IA",
        text: "Impara a impostare compiti per Codex, a lavorare con il contesto del progetto, a delegare lo sviluppo, a controllare il codice e a correggere gli errori",
      },
      {
        name: "Una soluzione con una novità",
        text: "Crea non un sito o un chatbot standard, ma un prototipo con uno scenario, una logica o un modo nuovo di risolvere il compito",
      },
      {
        name: "Verifica e sperimentazione",
        text: "Testa il prototipo su casi reali o didattici, lo confronta con l’approccio esistente e ne conferma l’utilità",
      },
    ],
  },
  competencies: {
    title: "4. Competenze e risultati di apprendimento",
    head: ["Competenza", "Dopo il corso lo studente sa"],
    rows: [
      [
        "Problem Discovery",
        "individuare problemi professionali, intervistare chi li vive e analizzare le soluzioni esistenti",
      ],
      [
        "AI and AI Agent Literacy",
        "spiegare che cosa un agente IA fa bene e dove sbaglia; valutare i rischi (allucinazioni, vulnerabilità, fughe di dati)",
      ],
      [
        "Agentic Development",
        "formulare compiti per Codex, impostare il contesto del progetto, dividere il lavoro in fasi e delegarle all’agente",
      ],
      [
        "Prototype Engineering",
        "creare applicazioni, algoritmi e strumenti funzionanti con l’aiuto dell’agente",
      ],
      [
        "Verification & Testing",
        "controllare il codice, i fatti, la logica, la sicurezza e la qualità del risultato; scrivere test e registrare i difetti",
      ],
      [
        "Innovation & Validation",
        "motivare la novità, confrontare con gli analoghi, formulare e verificare un’ipotesi",
      ],
      [
        "Deployment & Presentation",
        "pubblicare il prototipo e mostrarne il funzionamento al pubblico di riferimento",
      ],
    ],
  },
  plan: {
    title: "5. Calendario del corso",
    note: "Ogni settimana si chiude con un prodotto obbligatorio, che viene registrato nel repository del progetto e nel registro del lavoro con l’agente.",
    head: ["Sett.", "Tema e contenuti", "Competenza", "Prodotto"],
    blocks: [
      {
        title: "Blocco 1. Problema professionale",
        weeks: [
          {
            week: 1,
            topic:
              "Introduzione. Trovare un problema: interviste con professionisti, analisi dei processi di lavoro, criteri di «adatto all’IA»",
            competency: "Problem Discovery",
            artifact:
              "Idee di problemi (3–5) e un passaporto del problema: chi ne soffre, qual è la perdita, come misurarla",
          },
          {
            week: 2,
            topic:
              "Analisi delle soluzioni esistenti. Una mappa degli analoghi, la ricerca di una «zona bianca». Formulazione di un’ipotesi",
            competency: "Problem Discovery",
            artifact:
              "Una rassegna di 5+ analoghi; una dichiarazione di novità e un registro di ricerca; un’ipotesi di soluzione; la scelta del problema",
          },
        ],
      },
      {
        title: "Blocco 2. Padronanza dell’agente IA",
        weeks: [
          {
            week: 3,
            topic:
              "IA e agenti IA: possibilità, limiti e rischi. La postazione di lavoro (Codex, GitHub, Vercel) e un primo prototipo per il tuo problema",
            competency: "AI and AI Agent Literacy",
            artifact: "Un prototipo pubblicato e un passaporto del progetto con una mappa dei rischi",
          },
          {
            week: 4,
            topic:
              "Conoscere Codex: l’ambiente, i permessi di accesso, il lavoro sicuro con file e dati",
            competency: "Agentic Development",
            artifact: "Un ambiente di lavoro configurato; il primo avvio dell’agente",
          },
          {
            week: 5,
            topic:
              "Impostare i compiti: la struttura di una consegna, i criteri di accettazione, il contesto del progetto (AGENTS.md, una descrizione dell’architettura)",
            competency: "Agentic Development",
            artifact:
              "Un file di contesto del progetto; 3 compiti per l’agente con criteri di accettazione",
          },
          {
            week: 6,
            topic:
              "Delegare le fasi: pianificazione, divisione del lavoro in compiti, iterazioni, ritorno indietro. Un registro del dialogo con l’agente",
            competency: "Agentic Development",
            artifact: "Un piano di sviluppo; un registro dei prompt e delle decisioni",
          },
        ],
      },
      {
        title: "Blocco 3. Una soluzione con una novità",
        weeks: [
          {
            week: 7,
            topic:
              "Progettare il meccanismo della soluzione: dove sta la novità, in un algoritmo, una combinazione di metodi, uno scenario, un adattamento",
            competency: "Innovation & Validation",
            artifact:
              "Il concept della soluzione: un meccanismo che realizza la dichiarazione di novità",
          },
          {
            week: 8,
            topic:
              "Architettura del prototipo. I dati: fonti, qualità, riservatezza. Scegliere lo stack insieme all’agente",
            competency: "Prototype Engineering",
            artifact: "Uno schema dell’architettura; un dataset o una base di conoscenza",
          },
          {
            week: 9,
            topic: "Sviluppo dell’MVP: la logica centrale della soluzione",
            competency: "Prototype Engineering",
            artifact: "Un MVP con lo scenario principale funzionante",
          },
          {
            week: 10,
            topic:
              "Controllare il codice dell’agente: lettura, revisione, test, debug. Lo studente spiega ogni modulo",
            competency: "Verification & Testing",
            artifact: "Una suite di test; un rapporto di revisione del codice",
          },
          {
            week: 11,
            topic:
              "Sviluppo del prototipo: interfaccia, gestione degli errori, spiegabilità del risultato. Discussione intermedia dell’MVP",
            competency: "Prototype Engineering",
            artifact: "Il prototipo v1; la discussione intermedia",
          },
        ],
      },
      {
        title: "Blocco 4. Verifica e sperimentazione",
        weeks: [
          {
            week: 12,
            topic:
              "Verificare fatti, logica e sicurezza: test su errori, casi limite, allucinazioni, vulnerabilità",
            competency: "Verification & Testing",
            artifact: "Un rapporto di verifica e un elenco dei difetti corretti",
          },
          {
            week: 13,
            topic:
              "Progettazione della sperimentazione: casi reali o didattici, metriche, un approccio di riferimento per il confronto",
            competency: "Innovation & Validation",
            artifact: "Un protocollo di sperimentazione",
          },
          {
            week: 14,
            topic:
              "Svolgimento della sperimentazione e analisi dei risultati. Confronto con l’approccio esistente",
            competency: "Innovation & Validation",
            artifact: "Risultati del confronto; l’ipotesi confermata o confutata",
          },
        ],
      },
      {
        title: "Conclusione",
        weeks: [
          {
            week: 15,
            topic:
              "Pubblicazione del prototipo, documentazione, preparazione della dimostrazione e del pitch",
            competency: "Deployment & Presentation",
            artifact:
              "Un prototipo pubblicato; una guida per l’utente; uno script della dimostrazione",
          },
          {
            week: 16,
            topic: "Discussione finale e dimostrazione. Riflessione, portfolio",
            competency: "Deployment & Presentation",
            artifact: "La discussione; il fascicolo finale dei materiali",
          },
        ],
      },
    ],
  },
  examples: {
    title: "6. Esempi di prototipi per ambito",
    note: "È importante che studenti di ambiti diversi non realizzino gli stessi progetti cambiando solo il nome. La novità è inserita nel meccanismo stesso della soluzione.",
    head: ["Ambito", "Prototipo", "Novità"],
    rows: [
      [
        "Istruzione",
        "Un agente IA che non si limita a generare esercizi, ma trova gli errori nel ragionamento di un alunno, individua la causa dell’incomprensione e sceglie il passo di apprendimento successivo",
        "L’adattamento al tipo di errore e alla dinamica del pensiero",
      ],
      [
        "Economia e finanza",
        "Un agente che analizza il modello finanziario di una piccola impresa, trova le cause dei buchi di cassa e verifica diversi scenari di sviluppo",
        "Spiegare le cause e confrontare decisioni alternative, non solo una previsione",
      ],
      [
        "Diritto",
        "Un agente che confronta una situazione con i testi normativi forniti, trova contraddizioni e indica quali fatti mancano per un’analisi giuridica",
        "Una catena di ragionamento verificabile, con riferimenti alle fonti",
      ],
      [
        "Agricoltura",
        "Un agente che, in base ai dati meteo, alle caratteristiche del suolo e alle condizioni dell’azienda agricola, confronta opzioni di irrigazione e spiega il compromesso tra consumo d’acqua e resa",
        "Scenari personalizzati con una scelta motivata",
      ],
      [
        "Ingegneria e ambiti tecnici",
        "Un agente che analizza le letture dei sensori di un’attrezzatura didattica, trova anomalie e propone una sequenza di controlli diagnostici",
        "Passare dal rilevamento di un’anomalia a una diagnosi spiegabile",
      ],
    ],
  },
  project: {
    title: "7. Requisiti del progetto finale",
    lead: "Il prototipo finale deve soddisfare cinque requisiti:",
    requirements: [
      { name: "Rilevanza professionale", text: "risolve un compito concreto dell’ambito." },
      {
        name: "Novità",
        text: "propone un meccanismo o un approccio diverso dalle soluzioni note.",
      },
      {
        name: "Funzionamento",
        text: "esiste un prototipo funzionante, non solo un’idea o una presentazione.",
      },
      { name: "Verificabilità", text: "sono stati svolti dei test e i risultati sono mostrati." },
      {
        name: "Contributo personale",
        text: "lo studente capisce l’architettura della soluzione, sa spiegarne la logica e sa controllare da solo il lavoro dell’IA.",
      },
    ],
    nuanceLabel: "Una sfumatura importante.",
    nuance:
      "Non tutti i prototipi degli studenti saranno invenzioni scientifiche. La novità può essere applicata: un nuovo algoritmo di lavoro, una combinazione di metodi, un adattamento a un compito professionale locale o uno scenario d’uso originale. Va confermata con un confronto con le soluzioni esistenti.",
    deliverablesTitle: "Contenuto del fascicolo finale",
    deliverables: [
      "Passaporto del problema e rassegna degli analoghi",
      "Un prototipo pubblicato funzionante e un repository del codice",
      "File di contesto del progetto e registro del lavoro con l’agente IA",
      "Rapporto di verifica e di test",
      "Protocollo della sperimentazione e risultati del confronto con l’approccio esistente",
      "Presentazione e dimostrazione (8–10 minuti) con risposte alle domande",
    ],
  },
  grading: {
    title: "8. Valutazione",
    head: ["Elemento", "Punti", "Quando"],
    rows: [
      {
        item: "Passaporto del problema, rassegna degli analoghi, ipotesi",
        points: 10,
        when: "Settimana 2",
      },
      {
        item: "Contesto del progetto e registro del lavoro con l’agente",
        points: 10,
        when: "Settimane 5–6, aggiornato fino alla fine del corso",
      },
      { item: "MVP e discussione intermedia", points: 15, when: "Settimana 11" },
      { item: "Rapporto di verifica e di test", points: 15, when: "Settimana 12" },
      {
        item: "Sperimentazione e conferma della novità",
        points: 15,
        when: "Settimana 14",
      },
      { item: "Prototipo finale (funzionamento, qualità)", points: 25, when: "Settimana 16" },
      {
        item: "Discussione e comprensione dell’architettura (domande orali)",
        points: 10,
        when: "Settimana 16",
      },
    ],
    totalLabel: "Totale",
    criteriaTitle: "Criteri del progetto finale",
    criteria: {
      head: ["Criterio", "Livello alto", "Livello insufficiente"],
      rows: [
        [
          "Rilevanza professionale",
          "Il problema è concreto, confermato da chi lo vive, e c’è un effetto misurabile",
          "Il problema è astratto o forzato",
        ],
        [
          "Novità",
          "La differenza dagli analoghi è formulata e confermata da un confronto",
          "Un chatbot o un sito standard senza un meccanismo proprio",
        ],
        [
          "Funzionamento",
          "Lo scenario principale funziona in modo affidabile e si può riprodurre",
          "Solo un modello o una presentazione",
        ],
        [
          "Verificabilità",
          "Ci sono test, metriche, risultati sui casi e un confronto con un riferimento",
          "Non sono stati svolti test, oppure non sono stati documentati",
        ],
        [
          "Contributo personale",
          "Lo studente spiega l’architettura, trova e corregge gli errori dell’agente",
          "Non sa spiegare il codice e la logica",
        ],
      ],
    },
    passRule:
      "Per superare il corso servono almeno 60 punti e il livello minimo in ciascuno dei cinque criteri del progetto finale. Una discussione senza un prototipo funzionante non viene accettata.",
  },
  policy: {
    title: "9. Politica d’uso dell’IA e sicurezza",
    items: [
      "L’uso dell’agente IA è consentito e richiesto, ma ogni passo viene registrato nel registro; un risultato che lo studente non sa spiegare non viene accettato.",
      "Lo studente è responsabile della verifica dei fatti, del codice e delle conclusioni dell’agente.",
      "Dati personali, riservati e commercialmente sensibili non vengono caricati nel progetto; la sperimentazione usa dati anonimizzati o didattici.",
      "Per i progetti in ambiti ad alto rischio (diritto, medicina, finanza, sicurezza industriale), il prototipo è presentato come didattico e non sostituisce una decisione professionale.",
      "Le fonti, i dati e le soluzioni presi dagli analoghi sono indicati esplicitamente.",
    ],
  },
  resources: {
    title: "10. Risorse e infrastruttura",
    items: [
      "Accesso a Codex e a un ambiente di sviluppo (locale o nel cloud)",
      "Un repository per ogni progetto (un sistema di controllo delle versioni)",
      "Una piattaforma per pubblicare il prototipo (hosting per applicazioni statiche e server)",
      "Modelli: passaporto del problema, file di contesto del progetto, registro dei prompt, rapporto di verifica, protocollo di sperimentazione",
      "Mentor professionali in ogni ambito per le consulenze e per valutare la rilevanza dei problemi",
    ],
  },
  organization: {
    title: "11. Raccomandazioni sull’organizzazione",
    paragraphs: [
      "Il programma è costruito sul principio «uno studente — un problema professionale — un agente IA — un prototipo funzionante». Così Codex resta un mezzo di sviluppo, e il risultato della formazione è una competenza professionale e un progetto innovativo che lo studente può aggiungere al proprio portfolio.",
      "L’impegno orario, il numero di settimane e i punti si possono adattare al formato della tua istituzione (corso intensivo, semestre, modulo).",
    ],
  },
};
