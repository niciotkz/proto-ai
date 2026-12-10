import type { Lesson } from "../types";

export const lesson4: Lesson = {
  id: "m2-l4",
  num: 7,
  title: "Fase 4. Il posto di lavoro: Codex e Git",
  hours: 2,
  goal: "Predisporre un agente di programmazione e Git come rete di sicurezza, imparare a leggere un diff, annullare gli errori e pubblicare il prototipo a un indirizzo.",
  outcome:
    "Un repository su GitHub, la prima PR dell’agente, un deploy a un indirizzo e PASSPORT.md.",
  theory: [
    {
      h: "Perché questa lezione: non si affida il codice a un agente senza rete di sicurezza",
      figure: {
        kind: "stats",
        title: "Quando la rete di sicurezza non era mai stata provata",
        caption:
          "Fonti: rapporto pubblico di GitLab sull’incidente (gennaio 2017), rapporto della SEC su Knight Capital (2013).",
        items: [
          {
            value: "≈ 6 ore",
            label:
              "di dati degli utenti perse da GitLab dopo aver cancellato per errore il database di produzione",
            source: "GitLab, 2017",
          },
          {
            value: "0 su 5",
            label: "metodi di backup di GitLab hanno funzionato come previsto",
            source: "GitLab, 2017",
          },
          {
            value: "≈ 440 mln $",
            label: "persi in 45 minuti dopo un rilascio che non era arrivato a tutti i server",
            source: "Knight Capital, 2012",
          },
        ],
      },
      p: [
        "Da questa lezione il codice del tuo prototipo lo scrive un agente di programmazione. Lavora in fretta e a volte sbaglia: modifica file che non doveva toccare, cancella qualcosa di necessario, annuncia sicuro «tutto pronto». Non devi saper programmare, ma ti serve una rete di sicurezza che ti permetta di vedere ogni modifica e di annullarne qualsiasi.",
        "Questa rete di sicurezza è Git. Alla fine della lezione avrai un repository, la prima PR dell’agente, un errore annullato e un prototipo a un indirizzo pubblico.",
      ],
      table: {
        head: ["Trappola", "Che cosa succede", "Che cosa ti protegge"],
        rows: [
          [
            "«L’agente ne sa di più»",
            "Le modifiche entrano nel progetto senza che tu le abbia guardate",
            "Un branch e una pull request",
          ],
          [
            "Un compito di una riga",
            "L’agente fa un’altra cosa o più del necessario",
            "Un compito in 5 blocchi",
          ],
          [
            "Credere sulla parola a «tutto pronto»",
            "Sono gli utenti ad accorgersi dello scenario rotto",
            "Leggere il diff e verificare a mano",
          ],
          [
            "Nessuna via di ritorno",
            "Un errore si corregge con nuovi errori",
            "Il revert",
          ],
          [
            "Funziona solo sul mio computer",
            "Il prototipo non si può mostrare",
            "Un deploy a un indirizzo",
          ],
        ],
      },
      rule: "L’agente lavora sempre in un branch, e tu guardi sempre il diff prima del merge.",
      example:
        "Nel gennaio 2017 un ingegnere di GitLab ha cancellato per errore il database di produzione del servizio. Nessuno dei cinque metodi di backup ha funzionato come previsto, e l’azienda ha perso circa 6 ore di dati degli utenti. Nel 2012 Knight Capital ha installato un aggiornamento solo su una parte dei suoi server, e in 45 minuti ordini errati hanno causato una perdita di circa 440 milioni di dollari. Una rete di sicurezza mai provata non protegge.",
    },
    {
      h: "Che cosa sono un agente di programmazione, un branch, una pull request e un deploy",
      figure: {
        kind: "formula",
        title: "Il percorso di una modifica, dal compito all’indirizzo",
        parts: [
          { label: "Compito", value: "5 blocchi" },
          { label: "Branch", value: "Una copia, l’originale è al sicuro" },
          { label: "Commit", value: "Istantanee con un messaggio" },
          { label: "Pull request", value: "Una proposta" },
          { label: "Diff e merge", value: "Hai verificato e accettato" },
          { label: "Deploy", value: "Un sito a un indirizzo" },
        ],
      },
      p: [
        "Git si capisce più facilmente pensando al lavoro su un documento: versioni, bozze, la modalità revisione e il pulsante «Accetta modifiche».",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Agente di programmazione",
            "Un programma che legge il progetto, scrive codice ed esegue comandi",
            "Scrive il codice al posto tuo",
          ],
          ["Repository", "La cartella del progetto con tutta la sua cronologia", "Non si perde niente"],
          ["Branch", "Una linea di lavoro separata", "L’agente non tocca la versione funzionante"],
          [
            "Pull request",
            "Una proposta di accettare le modifiche di un branch",
            "Il posto in cui verifichi il lavoro dell’agente",
          ],
          ["Diff", "Che cosa è stato aggiunto e che cosa è stato cancellato", "Mostra esattamente che cosa è cambiato"],
          [
            "Revert",
            "Annullare una modifica accettata con un nuovo commit",
            "Una via di ritorno in un minuto",
          ],
          [
            "Deploy",
            "Pubblicare il prototipo a un indirizzo",
            "Il prototipo si può mostrare alle persone",
          ],
          [
            "PASSPORT.md",
            "Il passaporto del progetto nel repository",
            "Descrive come è fatto il progetto",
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
          { title: "Agente e repository", result: "Un repository su GitHub", tag: "15 min" },
          { title: "Branch → PR → merge", result: "La prima PR", tag: "15 min" },
          {
            title: "Un compito secondo il modello",
            result: "Un modulo di inserimento fatto dall’agente",
            tag: "15 min",
          },
          { title: "Diff e revert", result: "Un commento e un ritorno indietro", tag: "15 min" },
          {
            title: "Indirizzo e passaporto",
            result: "Deploy e PASSPORT.md",
            tag: "15 min",
          },
        ],
      },
      p: [
        "La lezione funziona come «ripeto → faccio da solo»: prima percorri la strada con il docente, poi per conto tuo. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Crea un repository e collega l’agente di programmazione",
            "15 minuti",
            "Un repository su GitHub",
          ],
          [
            "2",
            "Ripeti dopo il docente: branch, PR, merge",
            "15 minuti",
            "Una pagina «Ciao, progetto»",
          ],
          [
            "3",
            "Dai all’agente un compito in 5 blocchi",
            "15 minuti",
            "Un modulo di inserimento in un branch",
          ],
          [
            "4",
            "Leggi il diff, lascia un commento, rompi qualcosa e torna indietro",
            "15 minuti",
            "Una PR accettata e un revert",
          ],
          [
            "5",
            "Collega il deploy e compila PASSPORT.md",
            "15 minuti",
            "Un indirizzo e il passaporto del progetto",
          ],
        ],
      },
      rule: "A casa ripercorrerai l’intera strada su un nuovo piccolo compito.",
    },
    {
      h: "Passo 1. Collega l’agente di programmazione",
      figure: {
        kind: "stages",
        title: "Tre modalità di lavoro: dalla più sicura alla più rischiosa",
        here: "Comincia qui",
        current: 0,
        items: [
          { title: "Domande", text: "Legge il progetto, non modifica nulla" },
          { title: "Modifiche in un branch", text: "Scrive il codice, tu verifichi" },
          { title: "Comandi", text: "Esegue la build e i test" },
        ],
      },
      p: [
        "Perché: l’agente di programmazione sono le tue mani nel progetto. Più capisci come funziona, più i tuoi compiti sono precisi e meno c’è da rifare.",
        "È un programma che legge da solo i file del progetto, scrive codice, esegue comandi e mostra il risultato. Non devi saper programmare, ma devi saper formulare un compito e verificare il risultato. Opzioni: Codex (l’app, il terminale o il cloud su chatgpt.com/codex), Claude Code, Cursor. Accessi e piani cambiano: controllali prima della lezione.",
        "Di solito ci sono due modi di lavorare: domande sul progetto senza modifiche, e modifiche. Se non sei sicuro, comincia con le domande.",
      ],
      rule: "Non sei sicuro che l’agente abbia capito il progetto? Comincia con le domande. Non modificano nulla.",
      example:
        "Nel caso, all’agente è stato chiesto prima: «Descrivi la struttura del progetto e dove andrà il modulo per inserire la soluzione». La risposta ha mostrato che l’agente vedeva il repository e capiva il compito, e solo dopo gli sono state affidate delle modifiche.",
    },
    {
      h: "Passo 2. Impara a usare Git come rete di sicurezza",
      figure: {
        kind: "chain",
        title: "Come una modifica entra nel progetto",
        start: "Un compito per l’agente",
        end: "Nel branch principale",
        items: [
          "Branch: una copia, l’originale intatto",
          "Commit: istantanee con un messaggio",
          "Pull request: una proposta di modifiche",
          "Merge: hai verificato e accettato",
        ],
      },
      p: [
        "Perché: Git ti permette di vedere ogni modifica dell’agente e di tornare a qualsiasi versione. Senza di esso, un solo errore dell’agente può costarti l’intero progetto.",
        "Git conserva tutta la cronologia del progetto e permette di tornare a qualsiasi versione. Si capisce più facilmente pensando al lavoro su un documento.",
      ],
      table: {
        head: ["Termine", "Che cos’è", "Come per un documento"],
        rows: [
          [
            "Repository",
            "La cartella del progetto con tutta la sua cronologia",
            "Una cartella con un documento e tutte le sue versioni",
          ],
          [
            "Commit",
            "Un’istantanea salvata delle modifiche, con un messaggio",
            "Una versione con una nota su che cosa è cambiato",
          ],
          [
            "Branch",
            "Una linea di lavoro separata",
            "Una copia della bozza: l’originale resta intatto",
          ],
          [
            "Pull request (PR)",
            "Una proposta di accettare le modifiche di un branch",
            "Correzioni inviate in revisione",
          ],
          [
            "Diff",
            "Che cosa è stato aggiunto e che cosa è stato cancellato",
            "Il rilevamento delle modifiche in Word",
          ],
          ["Merge", "Accettare le modifiche", "Accetta tutte le modifiche"],
          [
            "Revert",
            "Annullare una modifica accettata con un nuovo commit",
            "Ripristinare il testo precedente mantenendo la cronologia",
          ],
        ],
      },
      rule: "L’agente lavora sempre in un branch; tu guardi sempre il diff prima del merge.",
    },
    {
      h: "Passo 3. Formula il compito secondo il modello",
      figure: {
        kind: "formula",
        title: "Un compito in cinque blocchi per l’agente",
        parts: [
          { label: "Obiettivo", value: "Che cosa deve comparire" },
          { label: "Contesto", value: "Dove e perché" },
          { label: "Vincoli", value: "Che cosa non toccare" },
          { label: "Immagine del risultato", value: "Come si presenta" },
          { label: "Accettazione", value: "Come verificherò" },
        ],
      },
      p: [
        "Perché: l’agente fa esattamente ciò che ha capito. Un compito vago dà un risultato vago e modifiche superflue in una decina di file.",
        "Un compito in cinque blocchi risponde alle domande a cui altrimenti l’agente risponderebbe tirando a indovinare: che cosa fare, dove, che cosa non toccare, come deve apparire e come verificherai. Più dettagli sui compiti nella lezione 8.",
      ],
      rule: "Un compito, una modifica. Dividi un compito grande in alcuni piccoli.",
      example:
        "Nel caso: «Obiettivo: un modulo in cui l’insegnante incolla il testo di una soluzione. Contesto: la pagina principale del prototipo; questo testo andrà poi all’analisi. Vincoli: non modificare le altre pagine né gli stili. Immagine del risultato: un campo di 10 righe e un pulsante “Analizza”. Accettazione: incollo il testo, premo il pulsante e lo vedo sotto. Alla fine, scrivi che cosa hai modificato e come verificarlo».",
    },
    {
      h: "Passo 4. Leggi il diff, anche se non sei un programmatore",
      figure: {
        kind: "outcomes",
        title: "Che cosa fare con una pull request",
        items: [
          {
            title: "Accettare",
            text: "Sono cambiati solo i file necessari, lo scenario funziona",
            tone: "go",
          },
          {
            title: "Commentare",
            text: "File in più o modifiche poco chiare",
            tone: "change",
          },
          {
            title: "Rifiutare",
            text: "Chiavi, dati reali, grandi cancellazioni",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: il diff è l’unico posto in cui si vede che cosa ha fatto davvero l’agente, e non che cosa ne ha scritto.",
      ],
      list: [
        "Controlla l’elenco dei file: è stato modificato solo ciò che hai chiesto?",
        "Il rosso è cancellato, il verde è aggiunto. Grandi cancellazioni sono un segnale d’allarme.",
        "Cerca chiavi, password e dati reali.",
        "Chiedi all’agente: «Spiega questo diff in parole semplici. Che cosa potrebbe essersi rotto?»",
        "Apri il risultato e percorri lo scenario a mano. Le parole dell’agente non sono una verifica.",
      ],
      rule: "Le parole dell’agente non sono una verifica. Apri il risultato e percorri lo scenario a mano.",
    },
    {
      h: "Passo 4. Rompi e torna indietro: il revert",
      figure: {
        kind: "chain",
        title: "Annullare un errore",
        start: "Un merge ha rotto il modulo",
        end: "Funziona",
        items: [
          "Trovare il commit nella cronologia",
          "Revert: un nuovo commit annulla le modifiche",
          "Percorrere di nuovo lo scenario",
        ],
      },
      p: [
        "Perché: una rete di sicurezza si prova prima dell’incidente. Se hai annullato un errore anche una sola volta su un esempio di esercitazione, in una situazione reale ti servirà un minuto e non una serata di panico.",
        "Un revert non cancella la cronologia: aggiunge un nuovo commit che annulla quello scelto. Così si vedono sia l’errore sia la sua correzione.",
      ],
      rule: "I commit piccoli si annullano con precisione. Un commit enorme si può annullare solo per intero.",
      example:
        "Nel caso, oltre al modulo, l’agente ha cambiato lo stile del pulsante, e il modulo non si inviava più. Il commit è stato trovato nella cronologia e annullato con un revert, lo scenario ha ripreso a funzionare, e il compito è stato riscritto con il vincolo «non modificare gli stili».",
    },
    {
      h: "Passo 5. Pubblica il prototipo a un indirizzo",
      figure: {
        kind: "formula",
        title: "Come funziona il deploy automatico",
        parts: [
          { label: "Merge", value: "La modifica è accettata" },
          { label: "Build", value: "Il servizio compila il progetto" },
          { label: "Segreti", value: "Dalle impostazioni del servizio" },
          { label: "Indirizzo", value: "Il sito è aggiornato" },
        ],
      },
      p: [
        "Perché: un prototipo che funziona solo sul tuo computer non si può mostrare né agli utenti né alla discussione.",
        "Il deploy è la pubblicazione di un sito a un indirizzo. Vercel e servizi simili lo fanno automaticamente dopo ogni merge. I segreti si impostano nelle impostazioni del servizio come variabili d’ambiente, non nel codice.",
      ],
      example:
        "Verifica che il deploy sia configurato: cambia un testo nella pagina, fai un git push e apri l’indirizzo. Il sito si aggiornerà da solo. Vercel e i database cloud come Neon funzionano all’estero: va bene per dati di esercitazione sintetici, ma i dati personali reali devono stare solo su un server in Kazakistan (lezione 11).",
    },
    {
      h: "Passo 5. Compila PASSPORT.md",
      figure: {
        kind: "cards",
        title: "Le sei sezioni di PASSPORT.md nel caso guida",
        items: [
          {
            title: "IA",
            text: "Modello, fornitore, a che cosa serve",
            note: "LLM tramite API",
          },
          {
            title: "Lavoro dell’agente",
            text: "Che cosa affidiamo all’agente di programmazione",
            note: "Il codice del prototipo",
          },
          {
            title: "Verifica",
            text: "Come verifichiamo il risultato",
            note: "Diff e scenario a mano",
          },
          { title: "Rischi", text: "I 3 principali e le misure", note: "Dalla mappa dei rischi" },
          { title: "Dati", text: "Quali dati e da dove", note: "Solo sintetici" },
          {
            title: "Registro",
            text: "Dove si annota il lavoro con l’agente",
            note: "Un link al registro",
          },
        ],
      },
      p: [
        "Perché: PASSPORT.md risponde alle domande che ti faranno alla discussione e nella lezione 12: quale IA c’è dentro, chi ha fatto che cosa e come è stato verificato.",
        "È il passaporto del progetto nel repository: quale IA si usa, che cosa fa l’agente, come si verifica il risultato, quali sono i rischi, dov’è il registro. Non confonderlo con il Passaporto del problema del modulo M1: quello dimostra perché il progetto serve, mentre questo descrive come è fatto.",
      ],
    },
  ],
  terms: [
    ["Commit", "Un’istantanea salvata delle modifiche, con un messaggio"],
    ["Repository", "La cartella del progetto con tutta la cronologia delle modifiche"],
    [
      "Agente di programmazione",
      "Un programma che legge il progetto, scrive codice ed esegue comandi a partire dai tuoi compiti",
    ],
    ["Branch", "Una linea di modifiche separata"],
    ["Pull request", "Una proposta di accettare le modifiche di un branch"],
    ["Diff", "Che cosa è stato aggiunto e cancellato"],
    ["Merge / Revert", "Accettare / annullare una modifica"],
    ["Deploy", "Pubblicare il prototipo a un indirizzo"],
    [
      "PASSPORT.md",
      "Il passaporto del progetto: IA, lavoro dell’agente, verifica, rischi, registro",
    ],
  ],
  templates: [
    {
      name: "Compito per l’agente",
      body: "Obiettivo: [che cosa deve comparire]\nContesto: [dove si trova nel progetto e perché]\nVincoli: [che cosa non toccare]\nImmagine del risultato: [come deve apparire]\nAccettazione: [come verificherò]\nAlla fine, scrivi che cosa hai modificato e come posso verificarlo.",
    },
    {
      name: "PASSPORT.md",
      body: "IA: [modello, fornitore, a che cosa serve]\nLavoro dell’agente: [quale agente di programmazione, che cosa gli affidiamo]\nVerifica: [come verifichiamo il risultato]\nRischi: [i 3 rischi principali e le misure]\nDati: [quali dati e da dove]\nRegistro: [un link al registro delle deleghe]",
    },
    {
      name: "Prompt: spiega il diff",
      body: "Spiega questo diff in parole semplici a chi non programma: che cosa è cambiato, perché, e che cosa potrebbe essersi rotto. Elenca a parte tutto ciò che non riguarda il compito: [compito].",
    },
    {
      name: "Prompt: preparare il deploy",
      body: "Prepara il progetto per il deploy su Vercel tramite GitHub. Non modificare la logica dell’app.\n- Verifica che il progetto si compili con npm run build.\n- Prendi tutti i segreti (la chiave API del modello, la stringa di connessione al database) da variabili d’ambiente. Crea .env.example senza valori reali e aggiungi .env a .gitignore.\n- Per il database di esercitazione usa un PostgreSQL in cloud, collegato tramite la variabile DATABASE_URL.\n- Scrivi nel README come caricare il progetto su GitHub, importare il repository in Vercel, aggiungere le variabili d’ambiente e ottenere un indirizzo.\nAlla fine, elenca che cosa hai modificato e perché.",
    },
  ],
  practice: {
    title: "Ripeto → faccio da solo → passaporto",
    minutes: 75,
    steps: [
      "Passo 1. Crea un repository su GitHub e collega l’agente di programmazione. Fagli una prima domanda sul progetto. (15 min)",
      "Passo 2. Ripeti dopo il docente: l’agente crea una pagina «Ciao, progetto» in un branch → PR → merge. (15 min)",
      "Passo 3. Da solo: dai all’agente un compito secondo il modello (5 blocchi): aggiungere un modulo di inserimento. (15 min)",
      "Passo 4. Leggi il diff secondo i 5 punti, lascia 1 commento, accetta. (10 min)",
      "Passo 4. Rompi qualcosa apposta e fai un revert. (5 min)",
      "Passo 5. Collega il deploy e ottieni un indirizzo pubblico. (10 min)",
      "Passo 5. Compila PASSPORT.md. (5 min)",
    ],
    deliverable:
      "Un link al repository (≥ 3 commit atomici, 1 PR, 1 revert) + un link al deploy + PASSPORT.md.",
  },
  homework: [
    "Passo 4. Dai all’agente un altro piccolo compito secondo il modello e percorri tutta la strada: branch → PR → diff → merge → verifica all’indirizzo.",
  ],
  checklist: [
    "Il branch principale cambia solo tramite PR.",
    "La cronologia ha almeno 3 commit, ciascuno con un messaggio chiaro.",
    "C’è almeno un revert.",
    "Il sito si apre a un indirizzo pubblico in modalità in incognito.",
    "Il repository non contiene chiavi né dati reali.",
    "PASSPORT.md è compilato in ogni sezione.",
  ],
  mistakes: [
    "Lasciare che l’agente modifichi direttamente il branch principale. Poi non c’è niente su cui ripiegare.",
    "Accettare una PR senza leggere il diff.",
    "Mettere tutto in un unico commit enorme: non si può né verificare né annullare a pezzi.",
    "Credere a un messaggio «tutto pronto» senza aprire il risultato.",
    "Incollare una chiave nel codice o nella chat con l’agente.",
  ],
  quiz: [
    {
      q: "L’agente ha proposto delle modifiche. Che cosa fai per prima cosa?",
      options: ["Faccio subito il merge", "Cancello il branch", "Leggo il diff"],
      correct: 2,
      why: "Il diff è l’unico modo per capire che cosa è cambiato davvero.",
    },
    {
      q: "Dopo un merge il prototipo si è rotto. Che cosa fai?",
      options: [
        "Un revert: annullo la modifica accettata",
        "Cancello il repository e ricomincio da capo",
        "Chiedo all’agente di riscrivere tutto",
      ],
      correct: 0,
      why: "Un revert riporta la versione funzionante e conserva la cronologia.",
    },
    {
      q: "In quale branch deve lavorare l’agente?",
      options: [
        "In quello principale: è più veloce",
        "In un branch separato",
        "Senza branch, in una copia sul desktop",
      ],
      correct: 1,
      why: "Un branch non rompe la versione principale, e le sue modifiche si possono verificare prima di accettarle.",
    },
    {
      q: "Hai chiesto di modificare il modulo, ma il diff mostra altri 12 file. Che cosa fai?",
      options: [
        "Accetto: l’agente ne sa di più",
        "Chiedo perché servono e faccio togliere il superfluo",
        "Cancello quei file a mano nel branch principale",
      ],
      correct: 1,
      why: "Le modifiche superflue sono un guasto frequente. Ognuna deve essere giustificata dal compito.",
    },
    {
      q: "Dove metti la chiave di un sito pubblicato?",
      options: [
        "Nelle impostazioni del servizio, come variabile d’ambiente",
        "Nel file README",
        "Nel codice della pagina",
      ],
      correct: 0,
      why: "Così la chiave non finisce né nel repository né ai visitatori del sito.",
    },
    {
      q: "In che cosa PASSPORT.md differisce dal Passaporto del problema?",
      options: [
        "È lo stesso documento",
        "PASSPORT.md è solo per l’agente",
        "PASSPORT.md descrive come è fatto il progetto, mentre il Passaporto del problema mostra perché serve",
      ],
      correct: 2,
      why: "Il Passaporto del problema è il risultato del modulo M1, mentre PASSPORT.md vive nel repository e si aggiorna insieme al progetto.",
    },
  ],
};
