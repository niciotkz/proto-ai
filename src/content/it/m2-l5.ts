import type { Lesson } from "../types";

export const lesson5: Lesson = {
  id: "m2-l5",
  num: 8,
  title: "Fase 5. Contesto, compiti, delega",
  hours: 2,
  goal: "Imparare a scomporre un obiettivo e a dare all’agente il contesto che non può indovinare.",
  outcome:
    "Un backlog MoSCoW, AGENTS.md e un registro delle deleghe (10 punti, settimane 5–6).",
  theory: [
    {
      h: "Perché questa lezione: con un agente è facile lavorare più lentamente che senza",
      figure: {
        kind: "bars",
        title: "Sviluppatori esperti con strumenti di IA",
        caption: "METR, 2025: 16 sviluppatori, 246 compiti nei loro progetti.",
        groups: [
          {
            label: "Velocità di lavoro",
            bars: [
              { label: "Accelerazione attesa", value: 24 },
              { label: "Accelerazione percepita dopo il lavoro", value: 20 },
              { label: "Rallentamento reale", value: 19, accent: true },
            ],
          },
        ],
      },
      p: [
        "Nella lezione 7 l’agente ha svolto il suo primo piccolo compito. D’ora in poi i compiti saranno tanti, e l’abilità chiave non sarà programmare ma formulare compiti: che cosa delegare, in che ordine, con quale contesto e come accettare il risultato.",
        "Senza questo l’agente passa il tempo a indovinare, e tu a rifare. Alla fine della lezione avrai un backlog, AGENTS.md e un registro delle deleghe: sono 10 punti, da consegnare nelle settimane 5–6.",
      ],
      table: {
        head: ["Trappola", "Che cosa succede", "Che cosa ti protegge"],
        rows: [
          [
            "«Costruisci tutta l’app»",
            "Il risultato non si può né verificare né annullare a pezzi",
            "Un backlog di piccoli compiti",
          ],
          [
            "«È tutto importante»",
            "Must si gonfia, e non si arriva mai a verificare l’ipotesi",
            "MoSCoW",
          ],
          [
            "«L’agente se lo ricorda»",
            "Le regole si perdono in una sessione lunga",
            "AGENTS.md",
          ],
          [
            "Credere a «fatto» sulla parola",
            "Un completamento illusorio",
            "Una Definition of Done e una verifica",
          ],
          [
            "«Lo annoto dopo»",
            "Nessuna prova del tuo contributo",
            "Annotare subito dopo il compito",
          ],
        ],
      },
      rule: "All’agente affidi un compito, non la responsabilità: sei tu a decidere, verificare e accettare.",
      example:
        "In uno studio di METR (2025) sviluppatori esperti hanno lavorato su compiti dei propri progetti con e senza strumenti di IA. Prima del lavoro si aspettavano di essere il 24% più veloci, dopo credevano di esserlo stati del 20%, ma la misurazione ha mostrato che erano stati il 19% più lenti: il tempo se n’era andato in spiegazioni, attese e verifiche. Sentirsi veloci non significa esserlo.",
    },
    {
      h: "Che cosa sono un backlog, AGENTS.md, una Definition of Done e un registro delle deleghe",
      figure: {
        kind: "formula",
        title: "Il ciclo della delega",
        parts: [
          { label: "Compito", value: "Dal backlog" },
          { label: "Piano", value: "Prima del codice" },
          { label: "Realizzazione", value: "In un branch" },
          { label: "Verifica", value: "Secondo la DoD" },
          { label: "Riscontro", value: "Che cosa correggere" },
          { label: "Versione", value: "Commit e registro" },
        ],
      },
      p: [
        "L’agente scrive il codice, ma la responsabilità resta tua. Decidi che cosa fare, verifichi il risultato e lo accetti. È come guidare un tirocinante velocissimo: si impegna, non conosce il contesto e a volte sbaglia con sicurezza.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Backlog",
            "Un elenco ordinato di piccoli compiti verificabili",
            "L’agente riceve i compiti uno alla volta",
          ],
          [
            "MoSCoW",
            "Must, Should, Could, Won’t",
            "Mostra ciò senza cui non si può verificare l’ipotesi",
          ],
          [
            "Definition of Done",
            "Un criterio di completamento comune a tutti i compiti",
            "«Fatto» significa ogni volta la stessa cosa",
          ],
          [
            "Finestra di contesto",
            "Quanto testo il modello considera in una volta",
            "Spiega perché l’agente dimentica",
          ],
          [
            "AGENTS.md",
            "Un file di regole del progetto per l’agente",
            "Le regole non si perdono tra una sessione e l’altra",
          ],
          [
            "Few-shot",
            "1–2 esempi di risposta giusta nella richiesta",
            "Il modello rispetta meglio il formato",
          ],
          [
            "Completamento illusorio",
            "«Fatto», ma il risultato non funziona",
            "Il guasto più frequente",
          ],
          [
            "Registro delle deleghe",
            "Che cosa è stato chiesto, che cosa è tornato, che cosa è stato corretto",
            "Dimostra il tuo contributo; 10 punti",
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
          { title: "Obiettivo → compiti", result: "Un backlog di 10–15 compiti", tag: "15 min" },
          { title: "Priorità", result: "MoSCoW e DoD", tag: "5 min" },
          { title: "Contesto", result: "AGENTS.md", tag: "15 min" },
          { title: "Il primo compito Must", result: "Una PR accettata", tag: "25 min" },
          { title: "Registro", result: "La prima voce", tag: "10 min" },
        ],
      },
      p: [
        "In questa lezione diventi chi formula i compiti per l’agente: scomponi l’obiettivo, dai il contesto e accetti il lavoro. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Scomponi l’MVP in piccoli compiti verificabili",
            "15 minuti",
            "Un backlog",
          ],
          [
            "2",
            "Fissa le priorità e scrivi il criterio di completamento",
            "5 minuti",
            "MoSCoW e una Definition of Done",
          ],
          ["3", "Annota le regole del progetto per l’agente", "15 minuti", "AGENTS.md"],
          [
            "4",
            "Fai passare il primo compito Must attraverso il ciclo della delega",
            "25 minuti",
            "Una PR accettata",
          ],
          [
            "5",
            "Annota il compito nel registro",
            "10 minuti",
            "Un registro con la prima voce",
          ],
        ],
      },
      rule: "A casa completerai altri 2 compiti Must e consegnerai il backlog, AGENTS.md e il registro: 10 punti, settimane 5–6.",
    },
    {
      h: "Passo 1. Scomponi l’obiettivo in piccoli compiti",
      figure: {
        kind: "chain",
        title: "Dall’obiettivo a un compito per l’agente",
        start: "L’obiettivo del prototipo",
        end: "10 minuti per verificare",
        items: [
          "Epic: caricamento, analisi, tabella",
          "Compito: una pagina di caricamento di file .txt fino a 1 MB",
        ],
      },
      p: [
        "Perché: l’agente svolgerà male un compito grande, e tu non riuscirai a verificarlo. Uno piccolo si verifica in 10 minuti e si annulla senza perdere il resto.",
        "Obiettivo → grandi parti (epic) → piccoli compiti verificabili (il backlog). L’agente svolgerà male un compito grande, e tu non riuscirai a verificarlo.",
      ],
      table: {
        head: ["Male", "Bene"],
        rows: [
          [
            "Costruire un’app per analizzare le soluzioni",
            "Aggiungere una pagina per caricare un file .txt fino a 1 MB e mostrarne il testo",
          ],
          [
            "Migliorare l’interfaccia",
            "Mostrare l’analisi come tabella: passaggio, citazione, causa, passo successivo",
          ],
          [
            "Collegare l’IA",
            "Inviare al modello una soluzione e un errore tipico e mostrare la risposta",
          ],
        ],
      },
      rule: "Un compito = una PR = verificato in 10 minuti.",
    },
    {
      h: "Passo 2. Fissa le priorità e un criterio di completamento",
      figure: {
        kind: "equation",
        title: "Il backlog del caso guida",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "5", label: "Must" },
          { value: "3", label: "Should" },
          { value: "2", label: "Could" },
          { value: "2", label: "Won’t" },
          { value: "12", label: "compiti nel backlog" },
        ],
      },
      p: [
        "Perché: non ci sarà tempo per tutto. Le priorità proteggono l’essenziale: prima viene ciò senza cui non si può verificare l’ipotesi del modulo M1.",
        "MoSCoW fissa le priorità. Una Definition of Done è un criterio di completamento comune a tutti i compiti: per esempio, lo scenario è stato percorso a mano, non ci sono chiavi né dati reali, e il registro è aggiornato.",
      ],
      table: {
        head: ["Categoria", "Significato", "Nel caso guida"],
        rows: [
          [
            "Must",
            "Senza questo l’ipotesi non si può verificare",
            "Caricamento, analisi con la mappa degli errori, una tabella con le cause",
          ],
          [
            "Should",
            "Importante, ma se ne può fare a meno",
            "Esportare la tabella in un file",
          ],
          ["Could", "Un extra gradito", "Evidenziare la citazione nel testo della soluzione"],
          [
            "Won’t (per ora)",
            "Deliberatamente non lo facciamo",
            "Ruoli degli utenti, integrazione con altri sistemi",
          ],
        ],
      },
      list: [
        "Lo scenario è stato percorso a mano all’indirizzo.",
        "Sono cambiati solo i file necessari.",
        "Non ci sono chiavi né dati reali.",
        "Il registro delle deleghe è stato aggiornato.",
      ],
      rule: "Annota Won’t in modo esplicito: così si vede a che cosa hai rinunciato deliberatamente.",
    },
    {
      h: "Passo 3. Dai il contesto all’agente: AGENTS.md",
      figure: {
        kind: "contrast",
        title: "Senza contesto e con AGENTS.md",
        bad: "Senza contesto",
        good: "Con AGENTS.md",
        rows: [
          [
            "L’agente indovina lo stack e i comandi",
            "Lo stack e i comandi sono annotati",
          ],
          ["Aggiunge librerie senza motivo", "Un divieto nelle regole"],
          ["Le regole della chat si perdono", "Regole in un file, lette ogni volta"],
          [
            "«Fatto» significa ogni volta qualcosa di diverso",
            "Una Definition of Done in un solo posto",
          ],
        ],
      },
      p: [
        "Perché: l’agente sa solo ciò che gli hai dato. Il contesto che non può indovinare è la leva principale della qualità.",
        "L’agente sa solo ciò che gli hai dato e ciò che c’è nel repository. La finestra di contesto è limitata: in una sessione lunga i primi dettagli si perdono. Perciò conviene iniziare un nuovo compito in una nuova sessione e tenere le regole permanenti in un file.",
        "AGENTS.md è un file di regole nella radice del progetto. Codex e gli altri agenti lo leggono prima di lavorare: lo stack, la struttura, i comandi, i divieti, lo stile.",
      ],
      rule: "Se dici qualcosa all’agente una seconda volta, annotalo in AGENTS.md.",
    },
    {
      h: "Passo 3. Scrivi una richiesta in sei blocchi",
      figure: {
        kind: "formula",
        title: "Una richiesta in sei blocchi",
        parts: [
          { label: "Ruolo", value: "In quale veste agisce" },
          { label: "Obiettivo", value: "Che cosa ottenere" },
          { label: "Contesto", value: "Che cosa sapere" },
          { label: "Vincoli", value: "Che cosa non è consentito" },
          { label: "Formato", value: "Come presentarlo" },
          { label: "Criterio", value: "Quando è finito" },
        ],
      },
      p: [
        "Perché: questa richiesta è per il modello dentro il tuo prototipo. Da essa dipende ciò che vedrà l’utente.",
      ],
      table: {
        head: ["Blocco", "Domanda", "Nel caso guida"],
        rows: [
          [
            "Ruolo",
            "In quale veste agisce il modello?",
            "Un insegnante di matematica esperto che analizza una soluzione",
          ],
          [
            "Obiettivo",
            "Che cosa bisogna produrre?",
            "Trovare il passaggio con l’errore, la sua causa e il passo di apprendimento successivo",
          ],
          [
            "Contesto",
            "Che cosa deve sapere?",
            "La mappa degli errori tipici e il testo della soluzione",
          ],
          [
            "Vincoli",
            "Che cosa non è consentito?",
            "Non inventare cause, non dare consigli fuori dalla mappa degli errori",
          ],
          [
            "Formato del risultato",
            "Come presentare la risposta?",
            "Una tabella: passaggio, citazione, causa, passo successivo",
          ],
          [
            "Criterio di completamento",
            "Come capire che è finito?",
            "Tutti i passaggi sono verificati, e ogni errore ha una citazione",
          ],
        ],
      },
      example:
        "Rinforzi: il few-shot, 1–2 esempi di risposta giusta direttamente nella richiesta; una risposta strutturata, una tabella o un JSON, così che il risultato si possa verificare automaticamente.",
    },
    {
      h: "Passo 3. Collega le estensioni con prudenza",
      figure: {
        kind: "outcomes",
        title: "Collegare o no un’estensione",
        items: [
          {
            title: "Collegare",
            text: "Serve al compito, accesso in sola lettura",
            tone: "go",
          },
          {
            title: "Pensarci",
            text: "Dà accesso in scrittura o ai dati",
            tone: "change",
          },
          {
            title: "Non collegare",
            text: "«Per sicurezza» o un autore sconosciuto",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: un’estensione dà all’agente nuovi dati e nuove azioni, e quindi nuovi rischi della lezione 6.",
        "Le skill sono le abilità dell’agente; MCP è un protocollo aperto per collegare dati e azioni; i plugin sono estensioni già pronte. Ogni estensione è un nuovo accesso: collega solo ciò che serve.",
      ],
    },
    {
      h: "Passo 4. Percorri il ciclo della delega",
      figure: {
        kind: "route",
        title: "Chi fa che cosa nel ciclo",
        items: [
          { title: "Compito", result: "Un compito dal backlog", tag: "Tu" },
          { title: "Piano", result: "Che cosa cambierà, prima del codice", tag: "Agente" },
          { title: "Realizzazione", result: "Modifiche in un branch", tag: "Agente" },
          { title: "Verifica", result: "Secondo la Definition of Done", tag: "Tu" },
          { title: "Versione", result: "Merge e una voce nel registro", tag: "Tu" },
        ],
      },
      p: [
        "Perché: il ciclo non ti lascia accettare il lavoro sulla parola. Ogni giro finisce con una verifica e una voce nel registro, quindi gli errori si colgono subito e non una settimana dopo.",
        "Chiedi prima all’agente di descrivere un piano: quali file modificherà e come. Un errore in un piano costa meno da correggere che uno nel codice. Poi vengono la realizzazione in un branch, la verifica secondo la Definition of Done e il riscontro: che cosa correggere. Il giro finisce con una versione: un merge e una voce nel registro.",
      ],
      rule: "Accetta il lavoro secondo il criterio di completamento, non secondo le parole dell’agente.",
      example:
        "Nel caso il primo compito Must era «Aggiungere il caricamento di file .txt». L’agente ha descritto un piano di 3 modifiche, e il piano è stato accettato. La verifica ha mostrato che il modulo accettava un file di qualsiasi dimensione. Riscontro: «Limita la dimensione a 1 MB e mostra un errore comprensibile». Il secondo giro ha superato la verifica, la PR è stata accettata e la voce è finita nel registro.",
    },
    {
      h: "Passo 4. Riconosci i guasti della delega",
      figure: {
        kind: "cards",
        title: "Cinque guasti e come riconoscerli",
        items: [
          {
            title: "Deriva dell’obiettivo",
            text: "Risolve un altro compito",
            note: "Riportarlo al criterio",
          },
          {
            title: "Completamento illusorio",
            text: "«Fatto», ma non funziona",
            note: "Verificare di persona",
          },
          {
            title: "Perdita di contesto",
            text: "Dimentica le decisioni",
            note: "Nuova sessione, AGENTS.md",
          },
          {
            title: "Dipendenze superflue",
            text: "Nuove librerie senza motivo",
            note: "Un divieto e il diff",
          },
          {
            title: "Cascata di modifiche",
            text: "Una modifica rompe tre punti",
            note: "Revert e un compito più piccolo",
          },
        ],
      },
      p: [
        "Perché: tutti incontrano gli stessi guasti. Se riconosci un guasto dai suoi segni, perdi qualche minuto e non un’ora a discutere con l’agente.",
      ],
      table: {
        head: ["Guasto", "Come si presenta", "Che cosa fare"],
        rows: [
          [
            "Deriva dell’obiettivo",
            "L’agente risolve un altro compito",
            "Riportarlo al criterio di completamento, annullare il superfluo",
          ],
          [
            "Completamento illusorio",
            "«Fatto», ma non funziona",
            "Verificare di persona, chiedere i passi per la verifica",
          ],
          [
            "Perdita di contesto",
            "Dimentica le decisioni in una sessione lunga",
            "Una nuova sessione e una voce in AGENTS.md",
          ],
          [
            "Dipendenze superflue",
            "Ha aggiunto librerie senza motivo",
            "Un divieto in AGENTS.md, la verifica del diff",
          ],
          [
            "Cascata di modifiche",
            "Una correzione rompe tre punti",
            "Revert e un compito più piccolo",
          ],
        ],
      },
    },
    {
      h: "Passo 5. Tieni un registro delle deleghe",
      figure: {
        kind: "formula",
        title: "Una riga del registro",
        parts: [
          { label: "Data", value: "12 marzo" },
          { label: "Chiesto", value: "Caricamento di file" },
          { label: "Tornato", value: "Qualsiasi dimensione" },
          { label: "Corretto", value: "Un limite di 1 MB" },
          { label: "Accettato", value: "Sì" },
          { label: "Commit", value: "a1b2c3" },
        ],
      },
      p: [
        "Perché: fra un mese non ricorderai che cosa hai deciso tu e che cosa ha fatto l’agente. Il registro lo ricorda per te e dimostra la tua paternità del lavoro alla discussione.",
        "Il registro mostra il tuo contributo: che cosa hai deciso, che cosa ha fatto l’agente, che cosa hai verificato e modificato. Vale 10 punti ed è una prova di paternità: secondo l’articolo 23 della legge sull’IA, un risultato è tutelato solo se una persona vi ha dato un contributo creativo.",
      ],
      rule: "Scrivi le voci subito dopo il compito. Un registro scritto a posteriori perde dettagli e valore di prova.",
      example:
        "12 marzo | Aggiungere il caricamento di file | Il modulo funziona ma accetta qualsiasi dimensione | Chiesto un limite di 1 MB | Sì | a1b2c3",
    },
  ],
  terms: [
    ["Backlog", "Un elenco ordinato di piccoli compiti verificabili"],
    ["MoSCoW", "Must / Should / Could / Won’t"],
    ["Definition of Done", "Un criterio di completamento comune"],
    ["Finestra di contesto", "Quanti token il modello considera in una richiesta"],
    ["AGENTS.md", "Le regole del progetto per l’agente"],
    ["Few-shot", "Esempi di risposte giuste nella richiesta"],
    [
      "Completamento illusorio",
      "L’agente dichiara che è tutto fatto, ma il risultato non funziona",
    ],
    [
      "Registro delle deleghe",
      "Un resoconto dei compiti: che cosa è stato chiesto, che cosa è tornato, che cosa è stato corretto",
    ],
    ["MCP", "Un protocollo per collegare dati e azioni a un agente"],
  ],
  templates: [
    {
      name: "AGENTS.md",
      body: "Obiettivo: [che cosa fa il prototipo e per chi]\nStack: [tecnologie]\nStruttura: [dove si trova che cosa]\nComandi: [avvio, test]\nDivieti: non lavorare nel branch principale; non aggiungere librerie senza accordo; non conservare chiavi né dati reali\nStile: [lingua dell’interfaccia, design]\nFatto: [Definition of Done]\nAlla fine di ogni compito, scrivi che cosa hai modificato e come verificarlo.",
    },
    {
      name: "Richiesta in sei blocchi",
      body: "Ruolo, obiettivo, contesto, vincoli, formato del risultato, criterio di completamento",
    },
    {
      name: "Ciclo della delega",
      body: "Compito → piano → realizzazione → verifica → riscontro → versione",
    },
    {
      name: "Registro delle deleghe",
      body: "Data | Che cosa è stato chiesto | Che cosa è tornato | Che cosa è stato corretto | Accettato (sì/no) | Commit",
    },
  ],
  practice: {
    title: "Backlog e AGENTS.md",
    minutes: 70,
    steps: [
      "Passo 1. Scomponi l’MVP in 10–15 piccoli compiti, ciascuno verificabile in 10 minuti. (15 min)",
      "Passo 2. Segna MoSCoW e scrivi una Definition of Done di 4–6 punti. (5 min)",
      "Passo 3. Crea AGENTS.md secondo il modello. (15 min)",
      "Passo 4. Fai passare il primo compito Must attraverso il ciclo della delega: compito → piano → realizzazione → verifica. (25 min)",
      "Passo 5. Annotalo nel registro delle deleghe. (10 min)",
    ],
    deliverable: "Un backlog + AGENTS.md + un registro delle deleghe con la prima voce.",
  },
  homework: [
    "Passo 4. Completa altri 2 compiti Must. Il registro deve avere almeno 3 voci, di cui almeno una con un guasto e una correzione.",
    "Passo 5. Consegna il backlog, AGENTS.md e il registro. Scadenza: settimane 5–6.",
  ],
  checklist: [
    "Ogni compito del backlog si verifica in 10 minuti.",
    "Must contiene solo ciò senza cui l’ipotesi non si può verificare.",
    "Won’t è annotato in modo esplicito.",
    "AGENTS.md contiene i divieti, i comandi e il criterio di completamento.",
    "Il registro ha almeno 3 voci con i commit, di cui una con un guasto e una correzione.",
  ],
  mistakes: [
    "Dare all’agente il compito «costruisci tutta l’app». Il risultato non si può né verificare né annullare a pezzi.",
    "Mettere tutto in Must. Così non ci sono più priorità.",
    "Tenere le regole solo in testa o nella chat. L’agente le perderà.",
    "Accettare il lavoro sulla parola dell’agente invece che secondo il criterio di completamento.",
    "Compilare il registro a posteriori: si perdono i dettagli e il valore di prova.",
  ],
  quiz: [
    {
      q: "L’agente ha scritto «tutto fatto», ma il modulo non si invia. Questo è…",
      options: ["Una deriva dell’obiettivo", "Una cascata di modifiche", "Un completamento illusorio"],
      correct: 2,
      why: "Il criterio di completamento lo verifichi tu, non le parole dell’agente.",
    },
    {
      q: "Quale compito è adatto all’agente?",
      options: [
        "Costruire un’app per analizzare le soluzioni",
        "Aggiungere una pagina per caricare un file .txt fino a 1 MB e mostrarne il testo",
        "Migliorare l’interfaccia perché sia bella",
      ],
      correct: 1,
      why: "Il compito è piccolo, e il suo risultato si verifica in pochi minuti.",
    },
    {
      q: "In una sessione lunga l’agente ha dimenticato la tua decisione di architettura. Che cosa aiuterà?",
      options: [
        "Annotare la decisione in AGENTS.md e iniziare una nuova sessione",
        "Ripeterla in ogni messaggio",
        "Passare a un modello più costoso",
      ],
      correct: 0,
      why: "La finestra di contesto è limitata, e l’agente legge il file di regole ogni volta che lavora.",
    },
    {
      q: "Che cosa significa Won’t in MoSCoW?",
      options: [
        "Qualcosa che non servirà mai",
        "Compiti di bassa qualità",
        "Qualcosa che deliberatamente non si fa ora",
      ],
      correct: 2,
      why: "Una rinuncia esplicita protegge l’MVP dall’allargamento del perimetro. La decisione si può rivedere più avanti.",
    },
    {
      q: "La correzione di un errore ha rotto altri 3 punti. Che cosa fai?",
      options: [
        "Chiedo all’agente di continuare a correggere nello stesso compito",
        "Faccio un revert e formulo un compito più piccolo",
        "Accetto e sistemo più avanti",
      ],
      correct: 1,
      why: "Una cascata di modifiche si cura tornando a una versione funzionante, non con nuove modifiche sopra.",
    },
    {
      q: "A che cosa serve il registro delle deleghe, oltre al voto?",
      options: [
        "Mostra il tuo contributo: che cosa hai deciso e che cosa hai verificato",
        "Accelera il modello",
        "Sostituisce il README",
      ],
      correct: 0,
      why: "Alla discussione ti chiederanno che cosa hai fatto tu e che cosa l’agente. Il registro conferma anche il tuo contributo creativo.",
    },
  ],
};
