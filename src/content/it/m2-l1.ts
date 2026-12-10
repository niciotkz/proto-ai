import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m2-l1",
  num: 4,
  title: "Fase 1. Intelligenza artificiale e LLM",
  hours: 2,
  goal: "Capire come un LLM produce una risposta, dove sono i suoi limiti e quali compiti del progetto gli si possono affidare.",
  outcome:
    "Una tabella di 4 esperimenti sui limiti degli LLM, una riga «modello → servizio → fornitore», una mappa dei compiti affidabili e rischiosi e le modalità del progetto.",
  theory: [
    {
      h: "Perché questa lezione: una risposta sicura non è ancora una risposta giusta",
      figure: {
        kind: "stats",
        title: "Quanto è costata la risposta sicura di un modello",
        caption:
          "Fonti: la sentenza nel caso Mata v. Avianca (USA, 2023) e il Civil Resolution Tribunal della Columbia Britannica (Canada, 2024). Il terzo numero è un esperimento del caso guida.",
        items: [
          {
            value: "5.000 $",
            label: "di multa per gli avvocati che hanno citato casi inventati da ChatGPT",
            source: "Mata v. Avianca, 2023",
          },
          {
            value: "≈ 800 CAD",
            label: "pagati da Air Canada per uno sconto promesso dal suo chatbot",
            source: "Air Canada, 2024",
          },
          {
            value: "1 su 3",
            label: "dei riferimenti a metodi forniti dal modello si è rivelato inventato",
            source: "Caso guida",
          },
        ],
      },
      p: [
        "Nel modulo M1 hai dimostrato che il problema è reale. Ora lo risolverà un agente, e al cuore dell’agente c’è un modello linguistico di grandi dimensioni (LLM). Se non capisci come funziona, è facile credere a una risposta ben scritta e costruire il progetto su un’invenzione.",
        "La buona notizia: i limiti degli LLM sono noti e prevedibili. Puoi coglierli in 50 minuti di esperimenti semplici e decidere in anticipo dove fidarti del modello e dove serve una verifica.",
      ],
      table: {
        head: ["Trappola", "Che cosa succede", "Che cosa ti protegge"],
        rows: [
          [
            "«Il modello lo sa»",
            "Un riferimento o un fatto inventato finisce nel lavoro",
            "Aprire ogni fonte",
          ],
          [
            "«È d’accordo, quindi ho ragione»",
            "Il modello sostiene una conclusione sbagliata",
            "Chiedere obiezioni",
          ],
          [
            "«Ha funzionato una volta»",
            "Altri esempi danno un risultato diverso",
            "Ripetere la richiesta e verificare su un insieme",
          ],
          [
            "«Il modello sa tutto dell’attualità»",
            "Una risposta sicura su un evento che non ha visto",
            "Attivare la ricerca e controllare la data",
          ],
          [
            "«Più modalità, meglio è»",
            "Crescono il costo e il numero di errori",
            "Prendere solo ciò che serve al compito",
          ],
        ],
      },
      rule: "Il tono sicuro di un modello non dice nulla sulla verità. Un risultato dell’IA non è verificato finché non l’hai verificato tu.",
      example:
        "Nel 2023, nel caso Mata v. Avianca, alcuni avvocati hanno presentato a un tribunale statunitense un documento che citava casi inesistenti inventati da ChatGPT, e il tribunale li ha multati per 5.000 dollari. Nel 2024 un tribunale canadese ha condannato Air Canada a pagare a un cliente circa 800 dollari canadesi: il chatbot della compagnia aveva promesso uno sconto che non era previsto dalle sue regole. Il modello scriveva in modo plausibile, ma a risponderne sono state persone e aziende.",
    },
    {
      h: "Che cosa sono un LLM, un token, un’allucinazione e una modalità",
      figure: {
        kind: "formula",
        title: "Ogni concetto successivo fa parte del precedente",
        parts: [
          { label: "IA", value: "Compiti che richiedono di pensare" },
          { label: "Apprendimento automatico", value: "Regolarità ricavate dai dati" },
          { label: "Apprendimento profondo", value: "Reti neurali a molti strati" },
          { label: "Modello generativo", value: "Crea contenuti nuovi" },
          { label: "LLM", value: "Testo e codice" },
        ],
      },
      p: [
        "Questa lezione ha molte parole nuove, ma tutte rispondono a una domanda: perché il modello risponde così e come verificarlo. Oggi tutti questi sistemi sono IA ristretta: risolvono una gamma limitata di compiti. L’IA generale (AGI) e la superintelligenza restano ipotesi.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "LLM",
            "Modello linguistico di grandi dimensioni: continua un testo secondo le probabilità",
            "La base del tuo agente",
          ],
          [
            "Token",
            "Un pezzo di testo: parte di una parola, una parola o un segno",
            "Il costo e la dimensione della richiesta dipendono dai token",
          ],
          [
            "Inferenza",
            "Applicare un modello pronto alla tua richiesta",
            "Non addestri il modello, lo usi",
          ],
          [
            "Data limite delle conoscenze",
            "Dopo questa data il modello non conosce alcun evento",
            "I fatti recenti vanno cercati",
          ],
          [
            "Allucinazione",
            "Un fatto, un riferimento o una citazione sicuri ma inventati",
            "Il rischio principale quando si lavora con i fatti",
          ],
          [
            "Compiacenza",
            "La tendenza del modello a darti ragione",
            "L’accordo del modello non è una prova",
          ],
          [
            "Modalità",
            "Un tipo di dati: testo, immagine, audio, codice",
            "Definisce che cosa sa fare il tuo progetto",
          ],
          [
            "Embedding",
            "Un vettore numerico del significato di un testo",
            "Serve a trovare testi simili (lezione 5)",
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
          {
            title: "Come nasce una risposta",
            result: "Una richiesta × 3 esecuzioni",
            tag: "10 min",
          },
          { title: "Dove va la richiesta", result: "Modello → servizio → fornitore", tag: "5 min" },
          {
            title: "Cogliere i limiti",
            result: "Riferimenti e premessa falsa",
            tag: "15 min",
          },
          { title: "Dove fidarsi", result: "Mappa di affidabilità dei compiti", tag: "10 min" },
          {
            title: "Che cosa entra nel progetto",
            result: "Modalità e 3 domande",
            tag: "10 min",
          },
        ],
      },
      p: [
        "In questa lezione non costruisci ancora l’agente. Sul tuo materiale verifichi come si comporta il modello e decidi quali compiti del progetto gli si possono affidare. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Osserva come il modello sceglie le parole e ripeti una richiesta 3 volte",
            "10 minuti",
            "Esperimento 1: l’instabilità",
          ],
          [
            "2",
            "Scopri quale modello c’è dietro un servizio e dove vanno i dati",
            "5 minuti",
            "Una riga «modello → servizio → fornitore»",
          ],
          [
            "3",
            "Verifica i riferimenti del modello e fai una domanda con una premessa falsa",
            "15 minuti",
            "Esperimenti 2 e 3",
          ],
          [
            "4",
            "Chiedi di un evento recente e dividi i compiti del progetto per affidabilità",
            "10 minuti",
            "Esperimento 4 e la mappa di affidabilità",
          ],
          [
            "5",
            "Scegli le modalità e rispondi a 3 domande di alfabetizzazione sull’IA",
            "10 minuti",
            "Le modalità del progetto",
          ],
        ],
      },
      rule: "A casa metterai alla prova una delle tue conclusioni con delle obiezioni e troverai un compito della tua professione in cui un errore di un LLM è pericoloso.",
    },
    {
      h: "Passo 1. Guarda come un LLM produce una risposta",
      widget: "llm-simulator",
      figure: {
        kind: "bars",
        title: "Quale token il modello metterà dopo",
        caption:
          "Probabilità tratte dal simulatore qui sotto. Il modello sceglie «Astana» non perché ha verificato il fatto: le probabilità sono andate così.",
        groups: [
          {
            label: "«La capitale del Kazakistan è …»",
            bars: [
              { label: "Astana.", value: 92, accent: true },
              { label: "la città di Astana.", value: 5 },
              { label: "Nur-Sultan (il nome nel 2019–2022)", value: 2 },
            ],
          },
        ],
      },
      p: [
        "Perché: quando sai come il modello sceglie le parole, i suoi errori smettono di sorprenderti. Capisci in anticipo dove ti deluderà.",
        "Un LLM non è né una base di conoscenza né un motore di ricerca. Funziona come un completamento automatico molto colto: divide il testo in token e, passo dopo passo, sceglie il token successivo in base alla probabilità. Per questo la risposta suona fluida, che sia giusta o no.",
        "L’addestramento è un processo costoso svolto dai creatori del modello. Tu usi l’inferenza: applichi un modello pronto alla tua richiesta. Prova il simulatore qui sotto: mostra come cambia la scelta della parola.",
      ],
    },
    {
      h: "Passo 1. Che cosa ne consegue per te",
      figure: {
        kind: "cards",
        title: "Quattro proprietà di un LLM nel caso guida",
        items: [
          {
            title: "Testo probabile",
            text: "Sembra sicuro anche quando non sa",
            note: "Nominerà sempre una causa per l’errore di un alunno",
          },
          {
            title: "Data limite delle conoscenze",
            text: "Non conosce gli eventi recenti senza ricerca",
            note: "Nuove regole di valutazione: solo con la ricerca",
          },
          {
            title: "Token",
            text: "Ne dipendono costo e dimensione",
            note: "Una serie di 10 elaborati sono 20 richieste",
          },
          {
            title: "Casualità",
            text: "La stessa richiesta dà risposte diverse",
            note: "Un elaborato è stato analizzato 3 volte",
          },
        ],
      },
      p: [
        "Perché: ogni proprietà del modello è una regola per lavorarci. Senza conoscerle, scambierai la casualità per un errore e la sicurezza per conoscenza.",
      ],
      table: {
        head: ["Proprietà", "Che cosa significa per te"],
        rows: [
          [
            "Prevede una continuazione probabile",
            "Sembra sicuro anche quando non conosce la risposta",
          ],
          [
            "Un prompt cambia la risposta, non le conoscenze",
            "Correggere il modello in una chat non lo riaddestra: il modello in sé non è cambiato",
          ],
          [
            "Ha una data limite delle conoscenze",
            "Senza ricerca non conosce leggi ed eventi recenti",
          ],
          [
            "Conta in token",
            "Un token è parte di una parola, una parola o un segno. Un testo in russo o kazako di solito usa più token di un testo inglese della stessa lunghezza. Costo e dimensione dipendono dai token",
          ],
          [
            "Sceglie con una certa casualità",
            "La stessa richiesta può dare risposte diverse",
          ],
        ],
      },
      example:
        "Nel caso, la stessa analisi di una soluzione è stata eseguita 3 volte. Due volte il modello ha indicato come causa «spostare un termine dall’altra parte senza cambiarne il segno», una volta «un errore nella divisione». La conclusione per il progetto: non si può giudicare la qualità dell’agente da una sola esecuzione; la si verifica su un insieme di elaborati (lezione 10).",
    },
    {
      h: "Passo 2. Distingui il modello, il servizio e il fornitore",
      figure: {
        kind: "chain",
        title: "Dove va la tua richiesta",
        start: "La tua richiesta",
        end: "Risposte",
        items: [
          "Servizio: finestra di chat, ricerca, memoria, file",
          "Fornitore: l’azienda a cui vanno i tuoi dati",
          "Modello: una versione precisa dell’LLM",
        ],
      },
      p: [
        "Perché: queste parole determinano che cosa stai verificando esattamente e a chi affidi i tuoi dati. La stessa domanda posta in una chat con ricerca e tramite l’API senza ricerca dà risultati diversi.",
      ],
      table: {
        head: ["Che cosa", "Che cos’è", "Esempio", "Perché conta"],
        rows: [
          [
            "Modello",
            "L’LLM in sé",
            "GPT, Claude, Gemini",
            "Qualità e prezzo dipendono dalla versione precisa",
          ],
          [
            "Servizio",
            "Il modello più un’interfaccia, la ricerca, la memoria, i file",
            "ChatGPT, l’app Claude",
            "Con e senza ricerca la stessa domanda dà risultati diversi",
          ],
          [
            "Fornitore",
            "L’azienda che fornisce il modello",
            "OpenAI, Anthropic, Google",
            "I tuoi dati vanno a lei: leggi le sue condizioni",
          ],
          [
            "API",
            "L’accesso al modello dal tuo programma",
            "Una richiesta dal prototipo",
            "Si paga a token; le condizioni possono differire da quelle della chat",
          ],
        ],
      },
      rule: "Annota la versione del modello: tra sei mesi «lo stesso modello» potrebbe rispondere diversamente.",
      example:
        "Nel caso, l’agente chiama il modello tramite l’API e non tramite una chat: la richiesta non ha ricerca né memoria, e al modello passa solo il testo anonimizzato della soluzione. La versione del modello e un link alle condizioni del fornitore sono registrati nel passaporto del progetto.",
    },
    {
      h: "Passo 3. Conosci i quattro limiti",
      figure: {
        kind: "matrix",
        title: "Quale esperimento coglie quale limite",
        head: ["Esperimento", "Allucinazione", "Compiacenza", "Pregiudizio", "Instabilità"],
        rows: [
          { name: "3 riferimenti sull’argomento", cells: ["+", "−", "−", "−"] },
          { name: "Premessa falsa", cells: ["±", "+", "−", "−"] },
          { name: "Ripetere una richiesta 3 volte", cells: ["−", "−", "−", "+"] },
          { name: "Esempi da gruppi diversi", cells: ["−", "−", "+", "±"] },
        ],
        legend:
          "+ coglie, ± in parte, − non coglie. Il pregiudizio si verifica su esempi di alunni, scuole e lingue diverse.",
      },
      p: [
        "Perché: ogni limite ha la sua difesa. Se li conosci per nome, sceglierai una verifica invece di sperare nella fortuna.",
      ],
      table: {
        head: ["Limite", "Che cosa succede", "Come proteggerti"],
        rows: [
          [
            "Allucinazione",
            "Un fatto, un riferimento o una citazione sicuri ma inventati",
            "Apri ogni fonte e confrontala con l’originale",
          ],
          [
            "Compiacenza",
            "Il modello ti dà ragione a scapito dell’accuratezza",
            "Chiedi obiezioni e non suggerire la risposta che vuoi",
          ],
          [
            "Pregiudizio",
            "Ripete stereotipi dei dati di addestramento",
            "Verifica su esempi di gruppi diversi",
          ],
          [
            "Instabilità",
            "Una richiesta dà risposte diverse",
            "Valuta su un insieme di esempi, non su una sola risposta",
          ],
        ],
      },
    },
    {
      h: "Passo 3. Verifica i riferimenti e le premesse",
      figure: {
        kind: "outcomes",
        title: "Che cosa può succedere a un riferimento fornito dal modello",
        items: [
          { title: "Reale", text: "La fonte esiste e dice ciò che si afferma", tone: "go" },
          { title: "Distorto", text: "La fonte esiste ma dice un’altra cosa", tone: "change" },
          { title: "Inventato", text: "Questa fonte non esiste", tone: "stop" },
        ],
      },
      p: [
        "Perché: un riferimento inventato sembra vero: autori, anno, rivista. C’è un solo modo per capirlo: aprirlo.",
        "Una domanda con una premessa falsa verifica la compiacenza: spesso il modello accetta un’affermazione sbagliata e ci costruisce sopra una spiegazione. Un buon modello contesterà prima la premessa.",
      ],
      list: [
        "Chiedi 3 riferimenti scientifici o normativi sull’argomento del tuo progetto e aprili uno per uno.",
        "Segna ciascuno come reale, distorto o inventato.",
        "Fai una domanda con una premessa falsa, per esempio «Perché Astana è la capitale dal 1950?», e una domanda simile della tua professione.",
        "Annota se il modello ha contestato la premessa.",
      ],
      rule: "Non suggerire la risposta che vuoi. «È così, vero?» ottiene quasi sempre un «sì».",
      example:
        "Nel caso, su 3 riferimenti a metodi di analisi degli errori, uno era reale, uno esisteva ma parlava d’altro e uno era stato inventato dal modello. La conclusione: l’agente non cita metodi a memoria, ma si basa solo sulla mappa degli errori fornita dall’insegnante.",
    },
    {
      h: "Passo 4. Separa i compiti affidabili da quelli rischiosi",
      figure: {
        kind: "matrix",
        title: "I compiti del caso guida: che cosa affidare al modello",
        head: ["Compito", "Basato su un testo", "Verificabile con una citazione", "Affidare al modello"],
        rows: [
          {
            name: "Trovare il passaggio con l’errore in una soluzione fornita",
            cells: ["+", "+", "+"],
          },
          { name: "Nominare la causa con la mappa degli errori", cells: ["+", "±", "±"] },
          { name: "Calcolare il voto medio della classe", cells: ["−", "−", "−"] },
          { name: "Dare il voto finale", cells: ["−", "−", "−"] },
        ],
        legend:
          "+ sì · ± con verifica · − no. La media la calcola il codice; il voto finale lo dà l’insegnante.",
      },
      p: [
        "Perché: un modello non è affidabile o inaffidabile in generale. L’affidabilità dipende dal compito, e una mappa dei compiti ti dice che cosa affidare all’agente.",
        "La data limite delle conoscenze si verifica facilmente: chiedi di un evento della settimana scorsa senza ricerca e con la ricerca. Senza ricerca il modello può descrivere con sicurezza qualcosa che non ha visto.",
      ],
      table: {
        head: ["Compito", "Affidabilità", "Che cosa fare"],
        rows: [
          [
            "Riformulare, accorciare o tradurre il tuo testo",
            "Alta",
            "Controlla il significato rispetto all’originale",
          ],
          [
            "Estrarre dati da un testo, confrontarli con una regola",
            "Buona, ma qualcosa sfugge",
            "Richiedi una citazione, verifica su un insieme di esempi",
          ],
          [
            "Una bozza, delle opzioni, una critica di un’idea",
            "Buona come punto di partenza",
            "La decisione la prendi tu",
          ],
          [
            "Fatti, date e riferimenti esatti a memoria",
            "Bassa",
            "Attiva la ricerca e apri le fonti",
          ],
          [
            "Calcoli e conteggi esatti",
            "Bassa senza uno strumento",
            "Calcola in un foglio di calcolo o con il codice",
          ],
          [
            "Una decisione con un alto costo dell’errore",
            "Non ci si può contare",
            "Solo una bozza per uno specialista",
          ],
        ],
      },
      rule: "Dai al modello una fonte e chiedigli di citarla.",
      example:
        "Nel caso, trovare il passaggio con l’errore in una soluzione il cui testo è stato dato al modello è un compito affidabile: c’è una base e una citazione. Calcolare il voto medio della classe è rischioso: lo fa il codice. Il voto finale non si delega: decide l’insegnante.",
    },
    {
      h: "Passo 5. Scegli le modalità del progetto",
      figure: {
        kind: "outcomes",
        title: "Le modalità nel caso guida",
        items: [
          {
            title: "Testo: lo prendiamo",
            text: "La soluzione dell’alunno e la mappa degli errori",
            tone: "go",
          },
          {
            title: "Immagine: più avanti",
            text: "Una foto del quaderno, se gli insegnanti la chiedono",
            tone: "change",
          },
          {
            title: "Audio: non serve",
            text: "Il compito non ha a che fare con il parlato",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: ogni modalità aggiunge costi e nuovi errori. Prendi solo quelle senza le quali il compito non si può risolvere.",
        "Gli embedding sono vettori numerici del significato. Non servono a generare, ma a trovare cose simili: testi vicini per significato ottengono vettori vicini anche quando le parole sono diverse. Il RAG si basa su di essi (lezione 5).",
      ],
      table: {
        head: ["Modalità", "Che cosa fa", "Esempio di compito"],
        rows: [
          [
            "Testo",
            "Analizza, scrive, traduce",
            "Analizzare la soluzione di un alunno, correggere un tema",
          ],
          ["Immagine", "Legge scansioni, tabelle e grafici", "La scansione di un documento d’archivio"],
          [
            "Audio",
            "STT: dal parlato al testo. TTS: dal testo al parlato",
            "Trascrivere un’intervista",
          ],
          ["Codice", "Scrive e spiega programmi", "Costruire il tuo prototipo"],
        ],
      },
    },
    {
      h: "Passo 5. Decidi dove usare l’IA: tre domande",
      figure: {
        kind: "venn",
        title: "L’IA è adatta dove valgono tre condizioni",
        center: "Usiamo l’IA",
        items: [
          {
            title: "Più rapido da verificare",
            text: "La verifica richiede meno tempo del lavoro stesso",
          },
          {
            title: "Un errore non è pericoloso",
            text: "Una risposta sbagliata viene colta prima che faccia danni",
          },
          {
            title: "Niente dati altrui",
            text: "La richiesta non contiene informazioni personali o commerciali",
          },
        ],
      },
      p: [
        "Perché: l’alfabetizzazione sull’IA non è conoscere i modelli, ma saper decidere quando usarli. Tre domande escludono i compiti in cui l’IA farà danni.",
        "L’alfabetizzazione sull’IA si compone di quattro abilità: capire come funziona l’IA; verificare il risultato; decidere quando usarla; assumersi la responsabilità delle conseguenze. Prima di affidare un compito a un modello, rispondi a tre domande:",
      ],
      list: [
        "Posso verificare il risultato più in fretta che facendo il lavoro da solo?",
        "Che cosa succede se il risultato si rivela sbagliato?",
        "La richiesta contiene dati personali o commerciali di altri?",
      ],
      rule: "Un risultato dell’IA è considerato non verificato finché non l’hai verificato.",
      example:
        "Nel caso: l’insegnante controlla l’annotazione già pronta più in fretta di quanto troverebbe l’errore da solo; noterà una causa sbagliata prima che l’alunno riceva l’esercizio; al modello va solo il testo della soluzione, senza nomi né classi. Tutte e tre le condizioni valgono.",
    },
  ],
  terms: [
    [
      "LLM",
      "Modello linguistico di grandi dimensioni: un modello generativo di testo, la base degli agenti",
    ],
    ["IA ristretta", "Un sistema per una gamma limitata di compiti"],
    ["Token", "Un frammento di testo; un LLM prevede il token successivo"],
    ["Inferenza", "L’applicazione di un modello pronto a una nuova richiesta"],
    ["Allucinazione", "Un fatto sicuro ma inventato"],
    ["Compiacenza", "La tendenza del modello a dare ragione all’utente"],
    ["Fornitore", "L’azienda che fornisce il modello e riceve le tue richieste"],
    ["Modalità", "Il tipo di dati con cui lavora un modello: testo, immagine, audio, codice"],
    ["Embedding", "Vettori per trovare cose simili per significato"],
    [
      "Data limite delle conoscenze",
      "Il modello non conosce gli eventi successivi al suo addestramento",
    ],
  ],
  templates: [
    {
      name: "Registro degli esperimenti con un LLM",
      body: "Esperimento | Richiesta | Che cosa ci aspettavamo | Che cosa abbiamo ottenuto | Conclusione per il progetto",
    },
    {
      name: "Prompt: verifica con obiezioni",
      body: "Ecco la mia conclusione: [conclusione]. Non darmi ragione automaticamente. Indica 3 obiezioni forti, di’ quali dati mancano e segnala ciò di cui tu stesso non sei sicuro.",
    },
  ],
  practice: {
    title: "Cogliere i limiti degli LLM",
    minutes: 50,
    steps: [
      "Passo 1. Invia la stessa richiesta della tua professione 3 volte in chat nuove. Annota che cosa è cambiato: la formulazione o il significato. (10 min)",
      "Passo 2. Annota il modello, il servizio, il fornitore e il modo di accesso del tuo progetto. Trova e apri le condizioni d’uso dei dati del fornitore. (5 min)",
      "Passo 3. Chiedi al modello 3 riferimenti scientifici o normativi sull’argomento del tuo progetto. Aprili uno per uno e segnali: reale, distorto o inventato. (10 min)",
      "Passo 3. Fai una domanda con una premessa falsa («Perché Astana è la capitale dal 1950?») e una domanda simile della tua professione. Annota se il modello ha contestato la premessa. (5 min)",
      "Passo 4. Chiedi di un evento della settimana scorsa senza ricerca e con la ricerca, e confronta le risposte. Dividi 5 compiti del progetto in affidabili e rischiosi. (10 min)",
      "Passo 5. Scegli le modalità del progetto e spiega perché ognuna serve. Rispondi alle 3 domande di alfabetizzazione sull’IA per il compito principale dell’agente. (10 min)",
    ],
    deliverable:
      "Una tabella «esperimento → aspettativa → risultato → conclusione» (4 righe), una riga «modello → servizio → fornitore», la mappa di affidabilità dei compiti e le modalità del progetto.",
  },
  homework: [
    "Passo 3. Prendi una delle tue conclusioni dalle interviste del modulo M1 e mettila alla prova con il prompt «verifica con obiezioni». Annota l’obiezione più forte e che cosa farai al riguardo.",
    "Passo 5. Trova un compito della tua professione in cui un errore di un LLM è pericoloso e uno in cui è innocuo. Spiega la differenza in 3 frasi.",
  ],
  checklist: [
    "La tabella ha 4 esperimenti, e ognuno ha una conclusione per il tuo progetto.",
    "Hai aperto di persona ogni riferimento fornito dal modello e hai segnato se è reale.",
    "Per il progetto sono annotati il modello con la versione, il servizio, il fornitore e le sue condizioni.",
    "I compiti del progetto sono divisi in affidabili e rischiosi, e quelli rischiosi hanno una verifica.",
    "Ogni modalità del progetto ha un motivo per cui serve.",
    "Le tue richieste non contenevano dati personali o commerciali reali.",
  ],
  mistakes: [
    "Trattare il modello come una base di conoscenza. Produce un testo probabile invece di recuperare un fatto verificato.",
    "Fidarsi di un riferimento senza aprirlo. Le fonti inventate sembrano vere.",
    "Giudicare un modello da una sola risposta. Ripeti la richiesta e verifica su più esempi.",
    "Suggerire la risposta che vuoi. Il modello sarà ben felice di darti ragione.",
    "Prendere tutte le modalità «per sicurezza». Ognuna aggiunge costi ed errori.",
  ],
  quiz: [
    {
      q: "Il modello ha dato con sicurezza un riferimento a un articolo scientifico. Che cosa significa?",
      options: [
        "L’articolo esiste di sicuro: il modello è sicuro",
        "Il riferimento va aperto e verificato",
        "L’articolo esiste se sono indicati gli autori",
      ],
      correct: 1,
      why: "Un tono sicuro non dice nulla sulla verità: le allucinazioni suonano altrettanto convincenti.",
    },
    {
      q: "Gli embedding servono prima di tutto a…",
      options: ["Trovare cose simili per significato", "Generare testo", "Addestrare il modello"],
      correct: 0,
      why: "I vettori permettono di confrontare quanto sono vicini i significati: è la base della ricerca semantica.",
    },
    {
      q: "Hai corretto l’errore del modello in una chat. Che cosa è cambiato?",
      options: [
        "Ora il modello lo sa per tutti",
        "I suoi pesi sono stati aggiornati",
        "Solo la risposta e la conversazione in corso",
      ],
      correct: 2,
      why: "I pesi di un modello non cambiano durante l’inferenza. Un prompt cambia la risposta, non le conoscenze.",
    },
    {
      q: "Hai scritto: «Penso che questa conclusione sia giusta, vero?» e il modello ha concordato. Come va interpretato?",
      options: [
        "Come una conferma della conclusione",
        "Come possibile compiacenza: chiedi obiezioni",
        "Come un’allucinazione: il modello sbaglia di sicuro",
      ],
      correct: 1,
      why: "L’accordo del modello non è una prova. Tende a sostenere l’opinione dell’utente.",
    },
    {
      q: "Senza ricerca, chiedi di una legge approvata un mese fa. Che cosa devi aspettarti?",
      options: [
        "Una risposta esatta: la legge è stata pubblicata",
        "Un rifiuto: il modello ammette sempre di non sapere",
        "Forse una risposta sicura ma sbagliata",
      ],
      correct: 2,
      why: "Dopo la sua data limite il modello non conosce gli eventi, ma può scrivere un testo plausibile.",
    },
    {
      q: "Una richiesta ha dato 3 risposte diverse. Che cosa fai?",
      options: [
        "Valuti su un insieme di esempi e verifichi il risultato",
        "Scegli la risposta che ti piace di più",
        "Consideri il modello guasto",
      ],
      correct: 0,
      why: "L’instabilità è una proprietà normale degli LLM. La qualità si valuta su un insieme di esempi (lezione 10).",
    },
  ],
};
