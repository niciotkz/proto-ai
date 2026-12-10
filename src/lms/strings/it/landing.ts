import type { LandingStrings } from "../landing";

export const landing: LandingStrings = {
  eyebrow: "Proto AI · apprendimento per progetti con l’IA",
  heroStruck: "dalla teoria alla pratica",
  heroTitle: ["Da un problema professionale a un ", "prototipo", " innovativo"],
  notebook: {
    examples: "Esempi di soluzioni commentate",
    work: "Lavoro in classe",
    agent: "Agente IA dell’insegnante",
    reading: "Lettura del ragionamento…",
    done: "Analisi pronta",
    error: "Errore",
    cause: "Causa",
    next: "Passo successivo",
    draft: "Una bozza per l’insegnante: la decisione la prende una persona.",
    caption:
      "È il caso guida del corso, mostrato qui come illustrazione. Nelle lezioni costruisci un agente del genere passo dopo passo, e poi il tuo, per la tua professione.",
    cases: [
      {
        grade: "7ª classe",
        topic: "equazione",
        task: "Risolvi l’equazione:",
        error: "Passaggio 2: −7 è stato portato a destra senza cambiare segno. Doveva essere 9 + 7.",
        cause:
          "L’alunno ha spostato 5x cambiando il segno, ma non il numero. Per lui spostare un termine è un trucco, non la stessa operazione fatta su entrambi i membri dell’equazione.",
        next: "Risolvi 2x − 5 = 7 scrivendo l’operazione su entrambi i membri: +5 a sinistra e a destra. Poi risolvi la stessa equazione spostando i termini.",
      },
      {
        grade: "8ª classe",
        topic: "radici",
        task: "Risolvi l’equazione:",
        error: "Passaggio 1: è stata presa solo la radice positiva. Si è perso x − 1 = −3, e con esso x = −2.",
        cause:
          "L’alunno confonde √9 = 3 con la domanda «quali numeri al quadrato danno 9». Per questo si aspetta una sola risposta dove ce ne sono due.",
        next: "Sostituisci x = −2 nell’equazione di partenza e verifica che sia vera. Poi risolvi (x + 2)² = 25 e controlla entrambe le radici.",
      },
      {
        grade: "9ª classe",
        topic: "progressione",
        task: "Trova il quinto termine:",
        error: "Passaggio 2: sono stati fatti 5 passi invece di 4. Doveva essere 2 + 4 · 3 = 14.",
        cause:
          "Il numero del termine è stato scambiato per il numero di passi. Dal primo al quinto termine ci sono solo 4 passi: il primo è già al suo posto.",
        next: "Scrivi di seguito i primi cinque termini e conta i passi tra loro. Poi trova il decimo termine senza scriverli e verificalo con la formula.",
      },
    ],
  },
  proof: {
    given: "Dati:",
    givenText: "Un problema reale della tua professione",
    find: "Trovare:",
    findText: "Un tuo prototipo che lo risolve e presenta una novità",
    solution: "Soluzione:",
    answer: "Risposta:",
    answerText: "Il prototipo è la base di un prodotto",
    hours: (n) => `${n} h`,
  },
  ctaHand: "Tocca a te",
  skip: "Vai al contenuto",
  motion: { pause: "Metti in pausa la demo", play: "Riprendi la demo" },
  primary: "Inizia a studiare",
  primaryAuthed: "Vai alla mia area",
  secondary: "Vedi il programma",
  demo: "Prova la demo",
  stats: {
    modules: "moduli",
    lessons: "lezioni",
    hours: "ore accademiche",
    terms: "termini nel glossario",
  },
  methodEyebrow: "Il metodo inverso",
  methodTitle: "Non dalla teoria alla pratica, ma da un problema reale a un prototipo",
  methodText: "Ogni modulo si chiude con un risultato che diventa parte del tuo prodotto.",
  heroLead:
    "Proto AI insegna agli studenti a trovare un problema reale nella propria professione e a risolverlo con l’aiuto dell’IA: in un solo corso arrivano fino a un prototipo testato con persone reali. Nel corso successivo, Proto AI Engineering, imparano l’ingegneria dell’IA e portano quel prototipo fino alla produzione.",
  heroNext: "e poi fino alla produzione in Proto AI Engineering",
  methodTag: "Fase I · il corso Proto AI",
  programs: {
    nav: "Corsi",
    eyebrow: "Due corsi",
    title: "Prima un prototipo, poi la produzione",
    lead: "Tutti iniziano allo stesso modo: un problema reale della propria professione e un prototipo che lo risolve. Nel secondo corso lo stesso prototipo diventa un prodotto: lo studente impara l’ingegneria dell’IA e la applica al suo prototipo.",
    items: [
      {
        tag: "Fase I · qualsiasi ambito",
        name: "Il corso Proto AI",
        duration: "5 moduli · 36 ore",
        title: "Da un problema professionale a un prototipo innovativo",
        text: "Lo studente trova un problema nella sua professione, costruisce un prototipo con un agente IA senza saper programmare, lo prova con persone reali e lo prepara per una discussione, un articolo o una startup.",
        points: [
          "Il codice lo scrive l’agente; lo studente assegna i compiti e verifica il risultato",
          "Sperimentazione con persone reali e verifica della novità",
          "Alla fine: una discussione, un articolo o una startup",
        ],
        result: "Un prototipo dalla novità dimostrata",
        cta: "Programma del corso",
      },
      {
        tag: "Fase II · dopo il corso Proto AI",
        name: "Proto AI Engineering",
        duration: "30 settimane · 10 crediti",
        title: "Ingegneria dell’IA: dal prototipo alla produzione",
        text: "Lo studente diventa ingegnere dell’IA partendo da zero: Python, matematica, dati, machine learning, reti neurali e LLM, applicazioni con LLM, valutazione della qualità e produzione. Ogni lezione si chiude con un passo per il suo prototipo, finché non diventa un prodotto.",
        points: [
          "Ogni lezione è un passo per il tuo prototipo",
          "Il codice Python si esegue direttamente nel browser",
          "L’esame è la discussione di una Production Readiness Review",
        ],
        result: "Un prodotto pronto per la produzione",
        cta: "Corso di ingegneria dell’IA",
      },
    ],
  },
  path: {
    nav: "Percorso",
    eyebrow: "Proto AI → Proto AI Engineering",
    title: "Un solo prodotto: dal prototipo alla produzione",
    lead: "Nel corso Proto AI lo studente trova un problema nella sua professione e costruisce un prototipo testato con persone reali. In Proto AI Engineering impara l’ingegneria dell’IA da zero — da Python e dalla matematica fino agli LLM e alla produzione — e ogni lezione aggiunge un nuovo strato al prototipo. Alla fine del corso è un prodotto pronto per la produzione.",
    principles: [
      "Un solo prodotto invece di esercizi sparsi",
      "Ogni lezione si chiude con un passo per il tuo prodotto",
      "L’esame è la discussione di una Production Readiness Review",
    ],
    stages: [
      {
        mark: "Fase I",
        span: "Proto AI · 36 ore",
        title: "Da un problema professionale a un prototipo innovativo",
        text: "Lo studente trova un problema nella sua professione, costruisce un prototipo con un agente IA e lo prova con persone reali.",
        result: "Un prototipo testato con persone reali",
        link: "Il corso Proto AI",
      },
      {
        mark: "Fase II",
        span: "Proto AI Engineering · 30 settimane",
        title: "Ingegneria dell’IA: dal prototipo alla produzione",
        text: "Due semestri e nove moduli: Python, matematica, dati, machine learning, reti neurali e LLM, applicazioni con LLM, valutazione della qualità e produzione. Ogni lezione si chiude con un passo per il tuo prodotto, e le voci di questi passi formano la checklist della Production Readiness Review. Ogni semestre ha due prove intermedie e un esame.",
        result: "Un prodotto pronto per la produzione e la discussione della PRR",
        link: "Il corso Proto AI Engineering",
      },
    ],
    layers: "Strati",
    artifact: "Nel prodotto",
    steps: [
      {
        mark: "Proto AI",
        level: "Prototipo",
        layers: [
          "Problema e novità",
          "Agente IA e prototipo",
          "Sperimentazione",
          "Articolo",
          "Startup",
        ],
        artifact: "Un passaporto del problema e un prototipo testato con persone reali",
      },
      {
        mark: "M1–2",
        level: "Codice",
        layers: ["Python da zero", "Test e classi", "Progetto e Git"],
        artifact: "Il prototipo diventa un progetto: un pacchetto, test, dipendenze e Git",
      },
      {
        mark: "M3–4",
        level: "Dati",
        layers: ["Matematica per l’IA", "SQL e database", "Analisi dei dati"],
        artifact: "I dati del prodotto in un database, la metrica della sperimentazione e le statistiche",
      },
      {
        mark: "M5–6",
        level: "Modelli",
        layers: ["Machine learning", "Reti neurali", "LLM"],
        artifact: "Un modello verificato onestamente e il prezzo delle chiamate all’LLM",
      },
      {
        mark: "M7–8",
        level: "Qualità",
        layers: ["API e prompt", "RAG e agenti", "Valutazioni e giudici"],
        artifact: "Un client affidabile per il modello, RAG e un agente, un set di riferimento e un giudice",
      },
      {
        mark: "M9",
        level: "Produzione",
        layers: ["Servizio e deploy", "Dati e sicurezza", "Lancio"],
        artifact: "Un servizio con SLO e monitoraggio, una mappa dei dati, una revisione di prontezza",
      },
    ],
    note: "Non hai un tuo prototipo? In Proto AI Engineering puoi prendere il caso guida del corso, l’agente IA dell’insegnante di matematica. Il codice Python delle lezioni si esegue direttamente nel browser.",
  },
  featuresEyebrow: "Piattaforma",
  featuresTitle: "Tutto ciò che serve al corso, in un unico posto",
  features: {
    tracks: [
      "Quattro percorsi",
      "Ricerca, startup, docenti e corso completo: ognuno con il suo itinerario e il suo certificato.",
    ],
    assignments: [
      "Compiti valutati",
      "Consegna dei lavori, checklist della lezione, punti secondo la tabella del corso e cronologia delle revisioni.",
    ],
    qr: [
      "Presenze con QR",
      "Il codice sullo schermo cambia ogni 20 secondi: ci si registra solo dall’aula.",
    ],
    progress: [
      "Progressi e motivazione",
      "Esperienza, livelli, serie di giorni, traguardi e classifica del gruppo.",
    ],
    simulator: [
      "Simulatore di LLM",
      "Una chat e il modello «sotto il cofano»: token, finestra, probabilità e temperatura.",
    ],
    faculty: [
      "Area docente",
      "L’orario, il registro dei voti, l’analisi del gruppo e gli studenti a rischio.",
    ],
  },
  qrEyebrow: "Presenze",
  qrTitle: "Presenza in 3 secondi, senza registri cartacei",
  qrSteps: [
    [
      "Il docente apre la lezione",
      "Sul proiettore compare un codice QR che si rinnova ogni 20 secondi.",
    ],
    [
      "Lo studente inquadra con la fotocamera del telefono",
      "Il link si apre da solo, e un tocco registra la presenza.",
    ],
    [
      "Il registro si compila da solo",
      "Ritardi, assenze e tentativi di registrarsi dal telefono di un altro si vedono subito.",
    ],
  ],
  qrDemoChecked: "Presente",
  tracksEyebrow: "Percorsi",
  tracksTitle: "Scegli il tuo itinerario",
  rolesEyebrow: "Per chi è",
  rolesTitle: "Una piattaforma, tre ruoli",
  roles: {
    student: [
      "Studenti",
      "Un percorso chiaro di lezione in lezione, compiti, feedback, la classifica e un certificato.",
    ],
    faculty: [
      "Docenti",
      "Seguire il corso come studenti e guidare i propri gruppi: lezioni, valutazione, analisi.",
    ],
    admin: [
      "Amministratori",
      "Utenti, ruoli, codici di registrazione, statistiche e registro attività.",
    ],
  },
  ctaTitle: "Inizia da un problema che pesa nella tua professione",
  ctaText:
    "La prima lezione dura due ore accademiche. Il risultato è un Passaporto del problema su cui costruire.",
  footer: "Il corso «Progetto con un agente IA» · 5 moduli · 36 ore · 7 lingue",
};
