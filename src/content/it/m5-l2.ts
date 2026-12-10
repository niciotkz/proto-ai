import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m5-l2",
  num: 17,
  title: "Unit economics, domanda, pitch",
  hours: 2,
  goal: "Calcolare l’economia di un prodotto di IA, dimostrare la domanda e costruire un pitch deck.",
  outcome: "Una tabella di unit economics, una scala delle prove e un pitch deck di 10–12 slide.",
  theory: [
    {
      h: "Perché questa lezione: la crescita può aumentare le perdite",
      figure: {
        kind: "contrast",
        title: "Software normale e prodotto di IA",
        bad: "Che cosa ci si aspetta",
        good: "Come va davvero per un prodotto di IA",
        rows: [
          [
            "Un nuovo cliente non costa quasi niente",
            "Ogni richiesta al modello costa denaro",
          ],
          ["Più clienti significano più profitto", "Un cliente attivo può mangiarsi il margine"],
          ["Il prezzo del modello non conta", "Calcola al prezzo attuale del modello"],
        ],
      },
      p: [
        "Se perdi denaro su un cliente, ogni nuovo cliente aumenta la perdita. Per un prodotto di IA è particolarmente pericoloso: i costi crescono con quanto lavora il cliente.",
        "Questa lezione spiega come calcolare l’economia di un cliente, dimostrare la domanda con i fatti invece che con le parole e presentare il progetto in 3 minuti.",
      ],
      rule: "Prima la unit economics, poi la crescita. Far scalare un modello in perdita significa perdere denaro più in fretta.",
      example:
        "Secondo The Wall Street Journal (2023), l’assistente di programmazione GitHub Copilot, a 10 $ al mese, perdeva in media più di 20 $ per utente, e gli utenti più attivi costavano fino a 80 $. Un abbonamento illimitato a un prodotto di IA è un rischio perfino per Microsoft.",
    },
    {
      h: "Che cosa sono un’unità, il COGS, il margine, il CAC, il LTV e la traction",
      figure: {
        kind: "formula",
        title: "L’economia di un cliente",
        parts: [
          { label: "ARPU", value: "25.000 ₸ al mese" },
          { label: "COGS", value: "3.000 ₸" },
          { label: "Margine", value: "88%" },
          { label: "CAC", value: "60.000 ₸" },
          { label: "LTV / CAC", value: "4,4" },
        ],
      },
      p: [
        "Le parole nuove della lezione rispondono a una sola domanda: guadagni su ogni cliente, ed esiste una domanda reale? Cambio indicativo: 500 ₸ per 1 $.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Unità",
            "L’unità su cui guadagni: un cliente al mese",
            "Per calcolare l’economia passo dopo passo",
          ],
          ["COGS", "I costi diretti per cliente", "Richieste al modello, hosting, assistenza"],
          [
            "Margine lordo",
            "La quota dei ricavi che resta dopo i costi diretti",
            "Quanto resta per la crescita",
          ],
          [
            "CAC / LTV",
            "Costo di acquisizione di un cliente / valore del cliente nel tempo",
            "Se l’acquisizione si ripaga",
          ],
          ["Traction", "Segni di domanda confermati", "Dimostrare la domanda con i fatti"],
          [
            "Moat (fossato difensivo)",
            "La protezione dalla copia",
            "Perché non ti possono copiare in un fine settimana",
          ],
        ],
      },
    },
    {
      h: "Da dove partire: i 5 passi di questa lezione",
      figure: {
        kind: "route",
        title: "Il percorso della lezione",
        items: [
          { title: "Costi", result: "Il COGS di un cliente", tag: "10 min" },
          { title: "Margine e LTV", result: "Compreso un cliente attivo", tag: "15 min" },
          { title: "Domanda", result: "Un gradino e il passo successivo", tag: "5 min" },
          { title: "Pitch deck", result: "10–12 slide", tag: "20 min" },
          { title: "Presentazione", result: "3 minuti e feedback", tag: "10 min" },
        ],
      },
      p: [
        "In questa lezione calcoli l’economia, verifichi la domanda e costruisci un pitch. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Calcola il COGS di un compito e di un cliente",
            "10 minuti",
            "I costi per cliente",
          ],
          [
            "2",
            "Fissa un prezzo; calcola margine, CAC e LTV",
            "15 minuti",
            "Una tabella di unit economics",
          ],
          [
            "3",
            "Trova il tuo gradino di domanda e la tua protezione dalla copia",
            "5 minuti",
            "Un piano per il gradino successivo",
          ],
          ["4", "Costruisci un pitch deck", "20 minuti", "10–12 slide"],
          ["5", "Presenta in 3 minuti", "10 minuti", "Feedback e modifiche"],
        ],
      },
      rule: "Il prezzo del modello cambia. Annota la fonte e la data per ogni costo di richiesta.",
    },
    {
      h: "Passo 1. Calcola i costi per cliente",
      figure: {
        kind: "equation",
        title: "Il COGS di un cliente nel caso",
        items: [
          { value: "52", label: "serie al mese" },
          { value: "40 ₸", label: "richieste al modello per serie (0,08 $)" },
          { value: "920 ₸", label: "hosting e assistenza" },
          { value: "3.000 ₸", label: "COGS al mese" },
        ],
        ops: ["×", "+", "="],
      },
      p: [
        "Perché: l’unità è ciò su cui guadagni, qui un cliente al mese. Se perdi su un’unità, la crescita non fa che aumentare la perdita. Cambio indicativo: 500 ₸ per 1 $.",
      ],
      table: {
        head: ["Indicatore", "Come calcolarlo", "Nel caso del corso"],
        rows: [
          ["Ricavi (ARPU)", "Quanto paga un cliente al mese", "25.000 ₸"],
          [
            "COGS",
            "I costi diretti per cliente al mese",
            "52 serie × 0,08 $ × 500 ₸ = 2.080 ₸, più hosting e assistenza 920 ₸ = 3.000 ₸",
          ],
        ],
      },
      rule: "Prendi il costo di una richiesta dal listino attuale del fornitore e annota la data. Tra sei mesi potrebbe essere diverso.",
    },
    {
      h: "Passo 2. Calcola margine, CAC e LTV",
      figure: {
        kind: "equation",
        title: "LTV / CAC nel caso (riferimento: almeno 3)",
        items: [
          { value: "264.000 ₸", label: "LTV: 25.000 × 0,88 × 12" },
          { value: "60.000 ₸", label: "CAC" },
          { value: "4,4", label: "si ripaga con margine" },
        ],
        ops: ["÷", "="],
      },
      p: [
        "Perché: il margine mostra quanto resta da ogni cliente, e il rapporto LTV / CAC mostra se acquisire un cliente si ripaga.",
      ],
      table: {
        head: ["Indicatore", "Come calcolarlo", "Nel caso del corso"],
        rows: [
          ["Margine lordo", "(ricavi − COGS) / ricavi", "(25.000 − 3.000) / 25.000 = 88%"],
          [
            "CAC",
            "Il costo per acquisire un cliente",
            "60.000 ₸: incontri, demo, pubblicità",
          ],
          ["LTV", "ARPU × margine × durata in mesi", "25.000 × 0,88 × 12 = 264.000 ₸"],
          ["LTV / CAC", "Riferimento: almeno 3", "264.000 / 60.000 = 4,4"],
          ["Rientro del CAC", "CAC / (ARPU × margine)", "60.000 / 22.000 ≈ 2,7 mesi"],
        ],
      },
      rule: "Dichiara le tue ipotesi: da dove vengono la durata di 12 mesi e il CAC di 60.000 ₸. Finché non ci sono vendite, sono stime, non fatti.",
    },
    {
      h: "Passo 2. Verifica il tuo cliente più attivo",
      figure: {
        kind: "bars",
        title: "Margine a un prezzo di 25.000 ₸, %",
        groups: [
          {
            label: "Serie al mese",
            bars: [
              { label: "Tipico: 52", value: 88 },
              { label: "Attivo: 200", value: 64, accent: true },
              { label: "Caso estremo: 500", value: 16, accent: true },
            ],
          },
        ],
      },
      p: [
        "Perché: in un software normale un nuovo cliente non costa quasi niente. Qui ogni chiamata al modello è un costo variabile, quindi con un abbonamento il margine dipende da quanto lavora il cliente.",
      ],
      table: {
        head: ["Cliente a un prezzo di 25.000 ₸", "Serie al mese", "COGS", "Margine"],
        rows: [
          ["Tipico", "52", "3.000 ₸", "88%"],
          ["Attivo", "200", "8.920 ₸", "64%"],
          ["Caso estremo", "500", "20.920 ₸", "16%"],
        ],
      },
      rule: "Metti dei limiti nel piano e monitora i costi per cliente. Calcola al prezzo attuale del modello, non a uno futuro.",
    },
    {
      h: "Passo 3. Trova il tuo gradino di domanda",
      figure: {
        kind: "stages",
        title: "La scala delle prove di domanda nel caso",
        here: "Il caso oggi",
        current: 3,
        items: [
          { title: "Interviste", text: "Hanno parlato del problema" },
          { title: "Lista d’attesa", text: "Hanno lasciato i recapiti" },
          { title: "LOI", text: "Pronti per iscritto a provarlo" },
          { title: "Pilota", text: "Lo usano; uno a pagamento vale di più" },
          { title: "Pagamento ripetuto", text: "Hanno pagato e sono tornati" },
        ],
      },
      p: [
        "Perché: la traction è l’insieme dei segni di domanda confermati. Ogni gradino successivo costa di più al cliente, quindi dice di più sulla domanda.",
      ],
      table: {
        head: ["Gradino", "Che cos’è", "Forza del segnale", "Nel caso del corso"],
        rows: [
          ["Interviste", "Hanno parlato del problema", "Debole", "12 insegnanti e 3 acquirenti"],
          ["Lista d’attesa", "Hanno lasciato i recapiti", "Debole", "30 iscrizioni"],
          [
            "Lettera d’intenti (LOI)",
            "Pronti per iscritto a provarlo, di solito senza obbligo di acquisto",
            "Media",
            "3 scuole",
          ],
          [
            "Pilota",
            "Lo usano sui propri compiti; un pilota a pagamento vale più di uno gratuito",
            "Forte",
            "1 pilota a pagamento",
          ],
          [
            "Pagamento anticipato e acquisto ripetuto",
            "Hanno pagato e sono tornati",
            "La più forte",
            "Un rinnovo dopo un mese",
          ],
        ],
      },
      rule: "Conta ciò che le persone hanno fatto, non ciò che hanno detto.",
    },
    {
      h: "Passo 3. Indica la tua protezione dalla copia",
      figure: {
        kind: "cards",
        title: "Che cosa è difficile da copiare nel caso",
        items: [
          {
            title: "Dati su licenza",
            text: "Esempi anonimizzati forniti dai partner",
            note: "Gli altri non li hanno",
          },
          {
            title: "Regole di dominio",
            text: "Una libreria di mappe degli errori",
            note: "Richiede conoscenza e tempo",
          },
          {
            title: "Integrazioni",
            text: "Il registro elettronico",
            note: "Difficile andarsene",
          },
          { title: "Team", text: "Un insegnante nel team", note: "La fiducia dei clienti" },
        ],
      },
      p: [
        "Perché: un moat è ciò che impedisce che ti copino in un fine settimana. «Abbiamo il prompt migliore» non è una protezione: si replica facilmente, e un nuovo modello può renderlo inutile.",
      ],
      table: {
        head: ["Protezione", "Perché funziona", "Nel caso del corso"],
        rows: [
          [
            "Dati su licenza",
            "Gli altri non li hanno e non possono semplicemente raccoglierli",
            "Esempi anonimizzati forniti dai partner",
          ],
          [
            "Regole di dominio",
            "Richiedono conoscenza e tempo",
            "Una libreria di mappe degli errori per argomento",
          ],
          [
            "Integrazioni",
            "È difficile andarsene quando tutto è collegato",
            "Un collegamento al registro elettronico",
          ],
          [
            "Esperienza del team",
            "Fiducia e comprensione del cliente",
            "Un insegnante nel team",
          ],
        ],
      },
    },
    {
      h: "Passo 4. Costruisci un pitch deck da 3 minuti",
      figure: {
        kind: "timeline",
        title: "Un pitch di 180 secondi",
        unit: "s",
        items: [
          { from: 0, to: 25, label: "Problema" },
          { from: 25, to: 50, label: "Soluzione e differenza" },
          { from: 50, to: 75, label: "Mercato e modello" },
          { from: 75, to: 110, label: "Traction" },
          { from: 110, to: 135, label: "Concorrenti e team" },
          { from: 135, to: 165, label: "Piano" },
          { from: 165, to: 180, label: "La richiesta" },
        ],
      },
      p: [
        "Perché: una discussione dimostra che capisci il progetto. Un pitch spiega perché vale la pena investirci. Quasi tutto è già nei tuoi materiali.",
      ],
      table: {
        head: ["Slide", "La domanda di chi ascolta", "Che cosa prendere dal corso"],
        rows: [
          ["Problema", "Chi perde quanto?", "Il Passaporto del problema"],
          ["Soluzione", "Che cosa fate?", "Il prototipo, la demo"],
          ["Differenza", "Perché non gli analoghi?", "La dichiarazione di novità"],
          ["Mercato", "Quanto è grande?", "TAM/SAM/SOM"],
          ["Modello", "Come guadagnate?", "Canvas, unit economics"],
          ["Traction", "C’è una domanda reale?", "La scala delle prove, il pilota"],
          ["Concorrenti", "Con che cosa vi confrontano?", "La matrice degli analoghi"],
          ["Team", "Perché voi?", "Ruoli ed esperienza"],
          ["Piano", "E poi?", "Il piano a 90 giorni"],
          ["La richiesta", "Quanto vi serve, e per che cosa?", "Il budget"],
        ],
      },
      rule: "Stai nei 3 minuti. Se non riesci a spiegare il progetto in questo tempo, non hai ancora deciso che cosa conta di più.",
    },
    {
      h: "Passo 4. Accordatevi nel team e trovate supporto",
      figure: {
        kind: "outcomes",
        title: "Che cosa paghi per un supporto",
        items: [
          {
            title: "Finanziamento a fondo perduto",
            text: "Denaro senza cedere quote, ma rendicontazione rigida",
            tone: "go",
          },
          {
            title: "Acceleratore, incubatore",
            text: "Mentor e clienti, a volte quote",
            tone: "change",
          },
          {
            title: "Investitore",
            text: "Denaro e contatti in cambio di quote e influenza",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: le liti sulle quote distruggono più team dei concorrenti. Accordatevi per iscritto prima che arrivino i primi soldi: quote, ruoli e che cosa succede se qualcuno se ne va.",
        "Il vesting significa che un fondatore riceve la sua quota gradualmente, spesso in 4 anni con un primo anno in cui non matura nulla. Protegge il progetto da un socio che se ne va con una quota grande.",
      ],
      table: {
        head: ["Supporto", "Che cosa dà", "Che cosa chiede", "Dove cercare in Kazakistan"],
        rows: [
          [
            "Incubatore",
            "Mentor nella fase iniziale",
            "Tempo, a volte quote",
            "Gli incubatori universitari",
          ],
          [
            "Acceleratore",
            "Un programma intensivo, l’accesso ai clienti",
            "Spesso quote",
            "I programmi di Astana Hub",
          ],
          [
            "Parco tecnologico",
            "Infrastruttura, status, agevolazioni fiscali",
            "Rispettare i criteri, rendicontare",
            "Astana Hub",
          ],
          [
            "Finanziamento a fondo perduto",
            "Denaro senza cedere quote",
            "Requisiti rigidi, rendicontazione",
            "QazInnovations, il Fondo per la scienza (lezione 18)",
          ],
          [
            "Investitore",
            "Denaro e contatti",
            "Quote e influenza",
            "Business angel, fondi di venture capital",
          ],
        ],
      },
    },
    {
      h: "Passo 5. Presenta in 3 minuti e raccogli feedback",
      figure: {
        kind: "chain",
        title: "La prova del pitch",
        start: "Prima prova",
        end: "Il pitch è pronto",
        items: [
          "Un timer di 3 minuti",
          "Le domande di chi ascolta",
          "Il punto debole va rivisto",
          "Seconda prova",
        ],
      },
      p: [
        "Perché: un pitch si collauda solo ad alta voce. Alla prima prova quasi tutti sforano il tempo e dimenticano la richiesta.",
      ],
      list: [
        "Avvia un timer e non superare i 3 minuti.",
        "Chiedi a chi ascolta di annotare che cosa ha ricordato. Se non ha ricordato il punto principale, sposta l’accento.",
        "Annota tutte le domande: ognuna è una candidata per una slide o per una risposta di riserva.",
        "Fai passare il pitch dal prompt «investitore scettico» e lavora sulle 3 domande più scomode.",
      ],
      rule: "L’ultima slide è la richiesta: quanto ti serve, e per che cosa. Senza di essa il pitch non porta a niente.",
    },
  ],
  terms: [
    ["Unità", "L’unità su cui si calcola l’economia: un cliente o un compito"],
    ["ARPU", "Il ricavo medio per cliente in un periodo"],
    ["COGS", "I costi diretti per unità"],
    ["Margine lordo", "La quota dei ricavi che resta dopo i costi diretti"],
    ["CAC / LTV", "Costo di acquisizione di un cliente / valore del cliente nel tempo"],
    ["Traction", "Segni di domanda confermati"],
    ["LOI", "Lettera d’intenti (letter of intent)"],
    ["Moat", "La protezione dalla copia (fossato difensivo)"],
    ["Vesting", "La maturazione graduale di una quota"],
  ],
  templates: [
    {
      name: "Tabella di unit economics",
      body: "Prezzo al mese: [ARPU]\nCompiti per cliente al mese: [N]\nCosto di un compito: [importo, fonte del prezzo e data]\nAltri costi diretti: [importo]\nCOGS: [importo]\nMargine: (ARPU − COGS) / ARPU = [%]\nCAC: [importo e di che cosa si compone]\nDurata di un cliente: [mesi, da dove viene la stima]\nLTV: ARPU × margine × durata = [importo]\nLTV / CAC: [numero]\nMargine per il cliente più attivo: [%]",
    },
    {
      name: "Scala della domanda",
      body: "Interviste → lista d’attesa → LOI → pilota → pagamento anticipato e acquisto ripetuto",
    },
    {
      name: "Lettera d’intenti (LOI)",
      body: "[Nome dell’organizzazione] è interessata a usare [prodotto] per [compito]. Siamo pronti a svolgere un pilota dal [data] alle seguenti condizioni: [condizioni]. Prezzo indicativo: [importo]. Questa lettera non è un contratto e non crea obblighi di pagamento.\n[Ruolo, firma, data]",
    },
    {
      name: "Pitch deck (10–12 slide)",
      body: "Problema, soluzione, differenza, mercato, modello, traction, concorrenti, team, piano, la richiesta",
    },
    {
      name: "Prompt: un investitore scettico",
      body: "Sei un investitore scettico. Ecco il pitch: [punti chiave] e la unit economics: [tabella].\nRicalcola le cifre. Fai 10 domande scomode sul mercato, sul margine, sulla domanda e sulla protezione dalla copia. Indica quali affermazioni non sono supportate da fatti. Fai una domanda alla volta e aspetta la mia risposta.",
    },
  ],
  practice: {
    title: "Economia e pitch",
    minutes: 60,
    steps: [
      "Passo 1. Calcola il COGS di un compito e di un cliente al mese. (10 min)",
      "Passo 2. Fissa un prezzo, calcola il margine, stima CAC e LTV. Verifica il tuo cliente più attivo. (15 min)",
      "Passo 3. Indica su quale gradino della scala della domanda sei ora e pianifica il successivo. (5 min)",
      "Passo 4. Costruisci un pitch deck di 10–12 slide. (20 min)",
      "Passo 5. Presenta in 3 minuti e raccogli feedback. (10 min)",
    ],
    deliverable:
      "Una tabella di unit economics + un pitch deck + un piano per il gradino di domanda successivo.",
  },
  homework: [
    "Passo 3. Ottieni almeno 1 LOI o un’iscrizione alla lista d’attesa. È la tua prova di domanda.",
    "Passo 4. Metti per iscritto gli accordi nel team: quote, ruoli, che cosa succede se un socio se ne va.",
  ],
  checklist: [
    "Il costo di una richiesta ha la fonte del prezzo e la data.",
    "Margine, CAC e LTV sono calcolati, e le ipotesi sono dichiarate.",
    "Il margine per il cliente più attivo è stato verificato.",
    "Il gradino di domanda attuale è indicato, con una conferma e un passo successivo.",
    "Il pitch deck ha 10–12 slide, e l’intervento sta nei 3 minuti.",
    "La richiesta dice quanto serve, e per che cosa.",
  ],
  mistakes: [
    "Calcolare solo per il cliente medio. Quello più attivo può essere in perdita.",
    "Chiamare prova di domanda le interviste e gli elogi.",
    "Considerare «il prompt migliore» una protezione dai concorrenti.",
    "Non contare il costo di acquisizione di un cliente.",
    "Rimandare gli accordi sulle quote finché non arrivano i soldi.",
  ],
  quiz: [
    {
      q: "I ricavi sono 10 $ e il COGS 2 $. Qual è il margine lordo?",
      options: ["20%", "8%", "80%"],
      correct: 2,
      why: "(10 − 2) / 10 = 80%.",
    },
    {
      q: "L’ARPU è 25.000 ₸, il margine l’80%, la durata 10 mesi. Qual è il LTV?",
      options: ["200.000 ₸", "250.000 ₸", "20.000 ₸"],
      correct: 0,
      why: "25.000 × 0,8 × 10 = 200.000 ₸.",
    },
    {
      q: "Un abbonamento ha in media un margine dell’88%, ma un cliente fa 10 volte più richieste. Che cosa fai?",
      options: [
        "Niente: conta solo la media",
        "Introduco limiti e monitoro i costi per cliente",
        "Scollego subito quel cliente",
      ],
      correct: 1,
      why: "Ogni richiesta costa denaro, quindi un cliente attivo può mangiarsi tutto il margine.",
    },
    {
      q: "Quale prova di domanda è la più forte?",
      options: [
        "10 recensioni entusiaste nelle interviste",
        "30 iscrizioni alla lista d’attesa",
        "Un cliente ha pagato e rinnovato l’abbonamento",
      ],
      correct: 2,
      why: "Conta ciò che le persone hanno fatto e pagato.",
    },
    {
      q: "Quale di queste è una vera protezione dai concorrenti?",
      options: [
        "Una libreria di regole e dati su licenza difficili da raccogliere",
        "Il prompt migliore sul mercato",
        "Il modello più recente di un grande fornitore",
      ],
      correct: 0,
      why: "Un prompt si replica facilmente, e il modello è disponibile per tutti. I dati e la conoscenza del dominio sono difficili da copiare.",
    },
    {
      q: "A che cosa serve il vesting?",
      options: [
        "A ridurre le tasse",
        "A far sì che un socio che se ne va dopo un mese non porti via una quota grande",
        "A ottenere un investimento più in fretta",
      ],
      correct: 1,
      why: "La quota matura gradualmente, quindi protegge il progetto e i fondatori che restano.",
    },
  ],
};
