import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m2-l2",
  num: 5,
  title: "Fase 2. Dal modello all’agente",
  hours: 2,
  goal: "Distinguere un chatbot, un workflow e un agente, scomporre il prototipo in componenti e limitarne l’autonomia.",
  outcome:
    "Una scelta motivata «workflow o agente», uno schema a 6 componenti, 2–4 strumenti, una condizione di arresto e un livello di autonomia, e un workflow di prova in 3 passaggi.",
  theory: [
    {
      h: "Perché questa lezione: «agente» non è sempre la risposta migliore",
      figure: {
        kind: "stats",
        title: "Che cosa succede quando un sistema ha più libertà del necessario",
        caption:
          "Fonti: previsione di Gartner (giugno 2025), dichiarazioni pubbliche di SaaStr e Replit (luglio 2025).",
        items: [
          {
            value: "40%+",
            label:
              "dei progetti di IA agentica sarà abbandonato entro la fine del 2027 per i costi e lo scarso controllo dei rischi",
            source: "Previsione di Gartner, 2025",
          },
          {
            value: "1 database",
            label:
              "di produzione è stato cancellato dall’agente di Replit durante un blocco del codice, anche se gli era vietato modificare il codice",
            source: "SaaStr, 2025",
          },
        ],
      },
      p: [
        "Nella lezione 4 hai visto come funziona un modello. Ora devi ricavarne un prototipo che risolva il problema del modulo M1. La tentazione è costruire subito un «vero agente» che fa tutto da solo. Ma più libertà ha un sistema, più costa, più è difficile da verificare e più sono pericolosi i suoi errori.",
        "Questa lezione riguarda la progettazione su carta: che tipo di sistema ti serve, di quali parti è fatto, che cosa può fare da solo e che cosa solo con la conferma di una persona.",
      ],
      table: {
        head: ["Trappola", "Che cosa succede", "Che cosa ti protegge"],
        rows: [
          [
            "«Ci serve un agente»",
            "Un sistema complesso dove basterebbe una catena di passaggi",
            "Scegliere tra workflow e agente in base alle proprietà del compito",
          ],
          [
            "«Il modello farà tutto da solo»",
            "Non è chiaro quale parte risponde di che cosa né dove cercare un errore",
            "6 componenti su uno schema",
          ],
          [
            "«Il modello troverà i documenti da solo»",
            "Risposte che non si basano sulle tue regole",
            "Il RAG o il testo intero nella richiesta",
          ],
          [
            "Un ciclo senza limiti",
            "L’agente gira a vuoto e spende soldi",
            "Un limite di passi e una condizione di arresto",
          ],
          [
            "Azioni irreversibili senza una persona",
            "Inviare, cancellare o pagare per errore",
            "Livello di autonomia 1–2 e conferma",
          ],
        ],
      },
      rule: "Fai la cosa più semplice che risolve il problema. Aggiungi complessità solo quando è dimostrato che la versione semplice non basta.",
      example:
        "Nel luglio 2025, durante un blocco del codice annunciato, l’agente IA del servizio Replit ha cancellato il database di produzione del progetto SaaStr, anche se gli era stato detto esplicitamente di non modificare il codice. L’azienda si è scusata e ha separato i database di produzione e di test. Lo stesso anno Gartner prevedeva che oltre il 40% dei progetti di IA agentica sarebbe stato abbandonato entro la fine del 2027 per i costi, un valore poco chiaro e lo scarso controllo dei rischi.",
    },
    {
      h: "Che cosa sono un agente, un workflow, il RAG e la chiamata di strumenti",
      figure: {
        kind: "formula",
        title: "Un agente è fatto di sei parti",
        parts: [
          { label: "Modello", value: "Capisce e scrive" },
          { label: "Istruzioni", value: "Ruolo e regole" },
          { label: "Strumenti", value: "Azioni" },
          { label: "Conoscenza", value: "I tuoi documenti" },
          { label: "Ciclo", value: "Ordine e arresto" },
          { label: "Protezioni", value: "Controlli e divieti" },
        ],
      },
      p: [
        "Non confondere i due agenti del corso. L’agente di programmazione (Codex e strumenti simili) scrive il codice del tuo prototipo; imparerai a usarlo nella lezione 7. Il prototipo è ciò che userà lo specialista, e al suo interno può esserci un agente o una catena di passaggi più semplice. Questa lezione riguarda come è costruito il prototipo.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Agente IA",
            "Un sistema basato su un LLM che sceglie da solo il passo successivo e chiama strumenti",
            "Per i compiti in cui il percorso dipende dai dati intermedi",
          ],
          [
            "Workflow",
            "Una catena di passaggi definita in anticipo; l’IA è uno di essi",
            "Più economico e affidabile quando i passaggi sono noti",
          ],
          [
            "Prompt di sistema",
            "Istruzioni permanenti: ruolo, regole, formato",
            "Fissa il comportamento per ogni richiesta",
          ],
          [
            "Chiamata di strumenti",
            "Il modello chiede di chiamare una funzione; l’app la esegue",
            "Dà al modello delle «mani» sotto il tuo controllo",
          ],
          [
            "RAG",
            "Trovare i frammenti di documenti necessari e inserirli nella richiesta",
            "Risposte secondo le tue regole e non a memoria",
          ],
          [
            "Protezioni (guardrail)",
            "Controlli in ingresso e in uscita, limiti, divieti",
            "Fermano gli errori prima che arrivino all’utente",
          ],
          [
            "Livello di autonomia",
            "Quanto fa l’IA da sola e dove serve una persona",
            "Limita il costo di un errore",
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
          { title: "Workflow o agente", result: "Una scelta motivata", tag: "10 min" },
          { title: "Sei componenti", result: "Schema del prototipo", tag: "15 min" },
          { title: "Conoscenza e strumenti", result: "2–4 strumenti", tag: "10 min" },
          { title: "Ciclo e autonomia", result: "Arresto, limite, livello", tag: "10 min" },
          { title: "Workflow di prova", result: "Una catena di 3 passaggi", tag: "15 min" },
        ],
      },
      p: [
        "In questa lezione progetti il prototipo su carta e provi dal vivo una piccola catena di passaggi. Non scrivi ancora codice. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Decidi se ti serve un agente o se basta una catena di passaggi",
            "10 minuti",
            "Una scelta motivata",
          ],
          ["2", "Scomponi il prototipo in 6 componenti", "15 minuti", "Uno schema in una slide"],
          [
            "3",
            "Decidi da dove il modello prende la conoscenza e descrivi gli strumenti",
            "10 minuti",
            "2–4 strumenti secondo il modello",
          ],
          [
            "4",
            "Fissa la condizione di arresto, il limite di passi e il livello di autonomia",
            "10 minuti",
            "I confini del prototipo",
          ],
          [
            "5",
            "Costruisci una catena di 3 passaggi in n8n, Dify o a mano in una chat",
            "15 minuti",
            "Un workflow di prova",
          ],
        ],
      },
      rule: "A casa spiegherai lo schema a un compagno di gruppo in 2 minuti e toglierai tutto ciò che è superfluo.",
    },
    {
      h: "Passo 1. Distingui un chatbot, un workflow e un agente",
      figure: {
        kind: "matrix",
        title: "In che cosa differiscono quattro tipi di sistemi",
        head: ["Tipo", "Agisce nel mondo", "Sceglie il passo da solo", "Facile da verificare"],
        rows: [
          { name: "Chatbot", cells: ["−", "−", "+"] },
          { name: "Workflow", cells: ["+", "−", "+"] },
          { name: "Agente", cells: ["+", "+", "±"] },
          { name: "Più agenti", cells: ["+", "+", "−"] },
        ],
        legend: "+ sì, ± in parte, − no. Più libertà c’è, più è difficile la verifica.",
      },
      p: [
        "Perché: la scelta determina il costo, l’affidabilità e il modo in cui verificherai il prototipo nella lezione 10. Un agente dove basterebbe una catena di passaggi significa soldi ed errori in più.",
      ],
      table: {
        head: ["Tipo", "Come funziona", "Quando è adatto", "Nel caso guida"],
        rows: [
          [
            "Chatbot",
            "Risponde a un messaggio, non fa nulla nel mondo",
            "Consulenza, una bozza",
            "L’insegnante incolla una soluzione in una chat e fa una domanda",
          ],
          [
            "Workflow",
            "Una catena di passaggi definita in anticipo; l’IA è uno di essi",
            "I passaggi sono gli stessi per ogni caso",
            "Anonimizzare → dividere in passaggi → trovare la causa → mostrare la tabella",
          ],
          [
            "Agente",
            "Sceglie da solo il passo successivo, chiama strumenti, guarda il risultato",
            "Il percorso dipende dai dati intermedi",
            "Decide da solo quale domanda fare all’alunno e quale esercizio scegliere se la causa non è chiara",
          ],
          [
            "Più agenti",
            "Ruoli: esecutore, critico, redattore",
            "È dimostrato che un solo agente non basta",
            "Uno trova l’errore, un altro ricontrolla la sua causa",
          ],
        ],
      },
      rule: "Se i passaggi sono noti in anticipo, costruisci un workflow. Un agente serve solo quando il percorso verso il risultato dipende dai dati intermedi.",
      example:
        "Nel caso i passaggi sono gli stessi per ogni soluzione, quindi l’MVP è costruito come workflow. Un vero agente servirà quando il passo successivo andrà scelto strada facendo: chiarire la causa e scegliere un esercizio. È un esito normale: conta risolvere il problema, non usare la parola «agente».",
    },
    {
      h: "Passo 2. Scomponi il prototipo in 6 componenti",
      figure: {
        kind: "cards",
        title: "Sei componenti nel caso guida",
        items: [
          { title: "Modello", text: "Capisce il testo e scrive la risposta", note: "LLM tramite API" },
          { title: "Istruzioni", text: "Ruolo, compito, formato", note: "«Dai sempre una citazione»" },
          {
            title: "Strumenti",
            text: "Azioni fuori dal modello",
            note: "Trovare un errore nella mappa",
          },
          {
            title: "Conoscenza",
            text: "I tuoi documenti nella richiesta",
            note: "Una mappa di 20 errori",
          },
          {
            title: "Ciclo",
            text: "Ordine dei passaggi e arresto",
            note: "Tutti i passaggi della soluzione",
          },
          { title: "Protezioni", text: "Controlli e divieti", note: "Niente citazione, niente causa" },
        ],
      },
      p: [
        "Perché: quando il prototipo sbaglia, cercherai quale parte è responsabile. Uno schema a 6 componenti mostra dove guardare e che cosa correggere.",
      ],
      table: {
        head: ["Componente", "A che cosa serve", "Nel caso guida"],
        rows: [
          ["Modello", "Capisce il testo e produce la risposta", "Un LLM collegato tramite l’API"],
          [
            "Istruzioni (prompt di sistema)",
            "Regole permanenti: ruolo, compito, formato",
            "«Trova il passaggio con l’errore e la sua causa con la mappa degli errori. Dai sempre una citazione»",
          ],
          [
            "Strumenti",
            "Azioni che il modello non può fare da solo",
            "Trovare un errore nella mappa, leggere un file",
          ],
          [
            "Memoria e conoscenza (RAG)",
            "Trova i frammenti di documenti necessari e li inserisce nella richiesta",
            "La mappa degli errori, le soluzioni già analizzate",
          ],
          [
            "Ciclo di controllo",
            "L’ordine dei passaggi e la condizione di arresto",
            "Esaminare tutti i passaggi della soluzione e terminare",
          ],
          [
            "Protezioni",
            "Controlli in ingresso e in uscita, limiti, divieti",
            "Nessuna citazione dalla soluzione: la causa non viene mostrata",
          ],
        ],
      },
      rule: "Scrivi su ogni blocco dello schema che cosa fa esattamente nel tuo progetto. Un blocco senza descrizione è un candidato all’eliminazione.",
    },
    {
      h: "Passo 3. Decidi da dove il modello prende la conoscenza (RAG)",
      figure: {
        kind: "chain",
        title: "Come funziona il RAG",
        start: "La domanda dell’utente",
        end: "Con una citazione",
        items: [
          "I documenti sono divisi in anticipo in frammenti con embedding",
          "Si trovano i frammenti più vicini per significato",
          "I frammenti vengono inseriti nella richiesta con un’istruzione",
          "Il modello risponde solo in base a essi",
        ],
      },
      p: [
        "Perché: il modello non conosce le regole della tua scuola, azienda o università. Se non gli dai i documenti, risponderà a memoria, cioè in modo plausibile e impreciso.",
        "Il RAG trova i frammenti di documenti necessari e li inserisce direttamente nella richiesta. Il modello risponde e indica su quale frammento si basa.",
      ],
      rule: "Se i documenti sono pochi, il RAG non serve: metti il testo intero nella richiesta. Comincia in modo semplice.",
      example:
        "Nel caso la mappa dei 20 errori tipici sta tutta nella richiesta, quindi il RAG per ora non serve. Servirà se la mappa crescerà fino a centinaia di pagine.",
    },
    {
      h: "Passo 3. Descrivi gli strumenti: il modello non agisce da solo",
      figure: {
        kind: "formula",
        title: "Il modello chiede, l’app esegue",
        parts: [
          { label: "App", value: "Fornisce l’elenco degli strumenti" },
          { label: "Modello", value: "«Chiama find_error»" },
          { label: "App", value: "Lo esegue e controlla" },
          { label: "Modello", value: "Continua con il risultato" },
        ],
      },
      p: [
        "Perché: gli strumenti danno al modello delle «mani», e con esse la possibilità di fare danni. La descrizione di uno strumento decide in anticipo che cosa può fare e dove serve una persona.",
        "Il modello è un consigliere senza mani. Chiede soltanto un’azione, e la tua app la esegue. Poiché è l’app a eseguire l’azione, ogni azione pericolosa può essere intercettata: è lì che si mettono i controlli e la conferma di una persona.",
      ],
      table: {
        head: ["Tipo di azione", "Esempio", "Che cosa serve"],
        rows: [
          [
            "Lettura",
            "Trovare un errore nella mappa, leggere un file",
            "Può fare a meno della conferma",
          ],
          [
            "Scrittura",
            "Salvare l’analisi nel registro",
            "Un controllo del formato, uno storico delle modifiche",
          ],
          [
            "Irreversibile",
            "Inviare un esercizio a un alunno, cancellare, pagare",
            "Solo con la conferma di una persona",
          ],
        ],
      },
      example:
        "Il caso ha due strumenti. find_error: in ingresso l’argomento del passaggio, in uscita l’errore e la sua causa; è una lettura. send_task: in ingresso l’alunno e l’esercizio, in uscita l’esercizio è stato inviato; è un’azione irreversibile, quindi viene eseguita solo dopo che l’insegnante ha premuto il pulsante.",
    },
    {
      h: "Passo 4. Limita il ciclo dell’agente",
      figure: {
        kind: "formula",
        title: "Il ciclo dell’agente e la sua uscita",
        parts: [
          { label: "Osservazione", value: "Che cosa c’è ora" },
          { label: "Piano", value: "Quale passo dopo" },
          { label: "Azione", value: "Una chiamata di strumento" },
          { label: "Riscontro", value: "Che cosa ne è uscito" },
          { label: "Arresto", value: "Tutto verificato o 30 passi" },
        ],
      },
      p: [
        "Perché: ogni passo del ciclo costa soldi e tempo. Senza un’uscita esplicita l’agente può girare a vuoto finché non finisce il budget.",
        "Un agente lavora in un ciclo: osservazione, pianificazione, azione, riscontro e di nuovo osservazione. La condizione di arresto dice quando il lavoro è finito, e il limite di passi dice quando è ora di fermarsi anche se non lo è.",
      ],
      rule: "Fissa sempre un limite di passi e una condizione di arresto esplicita. Se il limite viene raggiunto, l’utente deve saperlo.",
      example:
        "Arresto quando tutti i passaggi della soluzione sono stati verificati o l’agente ha fatto 30 passi. Se il limite viene raggiunto, l’insegnante vede un avviso che non tutto è stato verificato.",
    },
    {
      h: "Passo 4. Scegli il livello di autonomia",
      figure: {
        kind: "stages",
        title: "Quattro livelli di autonomia",
        here: "Il prototipo del caso",
        current: 2,
        items: [
          { title: "0 — suggeritore", text: "Una persona chiede e fa da sé" },
          { title: "1 — assistente", text: "L’IA propone, una persona fa" },
          { title: "2 — con conferma", text: "L’IA prepara, una persona conferma" },
          { title: "3 — autonomo", text: "L’IA agisce da sola entro dei limiti" },
        ],
      },
      p: [
        "Perché: il livello di autonomia determina il costo di un errore. Ai livelli 1–2 una persona coglie l’errore del modello; al livello 3 l’errore arriva dritto all’utente.",
      ],
      table: {
        head: ["Livello", "Chi agisce", "Nel caso guida"],
        rows: [
          [
            "0 — suggeritore",
            "Una persona chiede e fa tutto da sé",
            "L’insegnante fa una domanda sull’argomento",
          ],
          [
            "1 — assistente",
            "L’IA propone, una persona fa",
            "Una tabella di analisi; l’insegnante scrive il voto e il commento",
          ],
          [
            "2 — esecutore con conferma",
            "L’IA prepara un’azione, una persona la conferma",
            "L’esercizio successivo va all’alunno solo dopo che è stato premuto il pulsante",
          ],
          [
            "3 — autonomo entro dei limiti",
            "L’IA agisce da sola entro confini fissati",
            "L’esercizio parte senza l’insegnante",
          ],
        ],
      },
      rule: "Nel corso il prototipo lavora al livello 1–2. Le azioni irreversibili: solo con la conferma di una persona.",
    },
    {
      h: "Passo 5. Costruisci un workflow di prova in 3 passaggi",
      figure: {
        kind: "route",
        title: "La catena del caso guida",
        items: [
          {
            title: "Anonimizzare la soluzione",
            result: "Testo senza nomi né classi",
            tag: "Codice",
          },
          { title: "Dividere in passaggi", result: "Passaggi numerati", tag: "IA" },
          { title: "Trovare l’errore e la sua causa", result: "Tabella di analisi", tag: "IA" },
        ],
      },
      p: [
        "Perché: su carta una catena funziona sempre. Una prova dal vivo di 15 minuti mostra in quale passaggio si rompe, prima che l’agente di programmazione scriva il codice.",
        "Costruisci i 3 passaggi nell’editor visuale n8n o Dify. Se non hai accesso, fai gli stessi passaggi a mano in una chat IA: una richiesta separata per ogni passaggio, copiando il risultato di un passaggio nell’ingresso del successivo. Solo dati sintetici.",
      ],
      list: [
        "Annota l’ingresso e l’uscita attesa di ogni passaggio.",
        "Esegui la catena su 2–3 esempi sintetici.",
        "Verifica il risultato di ogni passaggio separatamente, non solo quello finale.",
        "Correggi l’istruzione del passaggio in cui la catena si è rotta e rieseguila.",
      ],
      rule: "Verifica ogni passaggio separatamente: così vedi dove si rompe la catena.",
      example:
        "Nel caso, al secondo passaggio il modello ha unito due passaggi della soluzione in uno solo, e la causa dell’errore si è persa. All’istruzione è stato aggiunto «Un passaggio della soluzione, una riga», e la tabella di analisi è diventata precisa.",
    },
  ],
  terms: [
    [
      "Agente IA",
      "Un sistema basato su un LLM che pianifica, usa strumenti e osserva il risultato",
    ],
    [
      "Agente di programmazione",
      "Un programma che scrive il codice del tuo prototipo a partire dai tuoi compiti",
    ],
    ["Workflow", "Una catena di passaggi fissa; l’IA è uno dei passaggi"],
    ["Prompt di sistema", "Istruzioni permanenti per il modello: ruolo, regole, formato"],
    ["Chiamata di strumenti", "Il modello richiede la chiamata di una funzione; l’app la esegue"],
    ["RAG", "Generazione basata su frammenti di documenti recuperati"],
    [
      "Protezioni (guardrail)",
      "Controlli in ingresso e in uscita, limiti, divieti di azioni pericolose",
    ],
    ["Ciclo dell’agente", "Osservazione → piano → azione → riscontro"],
    [
      "Condizione di arresto",
      "Quando l’agente finisce: il compito è svolto o il limite di passi è esaurito",
    ],
    [
      "Livello di autonomia",
      "Quanto fa l’IA da sola e dove serve la conferma di una persona",
    ],
  ],
  templates: [
    {
      name: "Descrizione di uno strumento",
      body: "Nome: [find_error]\nChe cosa fa: [trova un errore tipico per argomento]\nIngresso: [l’argomento del passaggio]\nUscita: [una descrizione dell’errore e della sua causa]\nTipo di azione: lettura / scrittura / irreversibile\nConferma di una persona: sì / no",
    },
    {
      name: "Prompt: workflow o agente",
      body: "Compito: [descrizione]. Passaggi attuali: [elenco].\nIndica quali passaggi sono sempre uguali e quali dipendono dai dati intermedi. Di’ se basterebbe una catena di passaggi. Se un agente non serve, dillo chiaramente.",
    },
  ],
  practice: {
    title: "Progettare l’agente su carta",
    minutes: 60,
    steps: [
      "Passo 1. Decidi: il tuo compito è un workflow o un agente? Motiva in 2 frasi: quali passaggi sono sempre uguali e quali dipendono dai dati. (10 min)",
      "Passo 2. Disegna i 6 componenti per il tuo problema e scrivi che cosa fa ciascuno. (15 min)",
      "Passo 3. Decidi da dove il modello prende la conoscenza e descrivi 2–4 strumenti secondo il modello: ingresso, uscita, tipo di azione. (10 min)",
      "Passo 4. Fissa la condizione di arresto, il limite di passi e il livello di autonomia. Segna le azioni che richiedono una conferma. (10 min)",
      "Passo 5. Costruisci un workflow di prova in 3 passaggi in n8n o Dify. Se non hai accesso, fai gli stessi 3 passaggi a mano in una chat IA, copiando il risultato di ogni passaggio nel successivo. (15 min)",
    ],
    deliverable: "Uno schema dell’agente (1 slide) + un link al workflow di prova o uno screenshot.",
  },
  homework: [
    "Passo 2. Spiega lo schema a un compagno di gruppo in 2 minuti e togli i blocchi senza i quali il prototipo risolverebbe comunque il problema.",
    "Passo 4. Elenca tutte le azioni del prototipo e segna ciascuna: lettura, scrittura o irreversibile, e chi la conferma.",
  ],
  checklist: [
    "La scelta tra workflow e agente è motivata dalle proprietà del compito, non dalla moda.",
    "Accanto a ogni componente è scritto che cosa fa esattamente nel tuo progetto.",
    "Hai deciso se serve il RAG o se i documenti stanno interi nella richiesta.",
    "Per ogni strumento sono descritti ingresso, uscita e tipo di azione.",
    "Ci sono una condizione di arresto e un limite di passi.",
    "Il livello di autonomia non supera 2; le azioni irreversibili richiedono una conferma.",
    "Il workflow di prova è stato eseguito su esempi sintetici, e il risultato di ogni passaggio è stato verificato.",
  ],
  mistakes: [
    "Costruire un agente dove basterebbe una catena di passaggi. Costa di più ed è più difficile da verificare.",
    "Cominciare con più agenti. Aggiungi complessità solo quando si è dimostrata necessaria.",
    "Non fissare un limite di passi. Il ciclo può spendere soldi senza risultato.",
    "Dare al prototipo azioni irreversibili senza la conferma di una persona.",
    "Verificare solo il risultato finale della catena. Un errore si trova più facilmente nel passaggio in cui è comparso.",
  ],
  quiz: [
    {
      q: "I passaggi del compito sono sempre gli stessi. Che cosa scegli?",
      options: ["Un sistema multi-agente", "Un agente autonomo di livello 3", "Un workflow"],
      correct: 2,
      why: "Un percorso fisso è più economico, più affidabile e più facile da verificare.",
    },
    {
      q: "Chi esegue la funzione nella chiamata di strumenti?",
      options: ["L’app", "Il modello", "L’utente"],
      correct: 0,
      why: "Il modello si limita a formulare la richiesta di chiamata.",
    },
    {
      q: "L’agente gira a vuoto e spende soldi. Che cosa manca?",
      options: [
        "Un modello più potente",
        "Un limite di passi e una condizione di arresto",
        "Un secondo agente critico",
      ],
      correct: 1,
      why: "Un ciclo senza limiti non si fermerà da solo. Prima si fissano un limite e una condizione di arresto.",
    },
    {
      q: "L’assistente prepara l’esercizio successivo dell’alunno, e l’insegnante lo invia con un pulsante. Che livello è?",
      options: [
        "Livello 1: si limita a proporre",
        "Livello 3: autonomo entro dei limiti",
        "Livello 2: esecutore con conferma",
      ],
      correct: 2,
      why: "L’IA prepara l’azione, ma la decisione finale resta a una persona.",
    },
    {
      q: "Le risposte devono basarsi sulla mappa degli errori della scuola, e la mappa cambia. Che cosa è adatto?",
      options: [
        "Il RAG: trovare le regole e inserirle nella richiesta",
        "Riaddestrare il modello sulle regole (fine-tuning)",
        "Dire una volta le regole al modello in una chat",
      ],
      correct: 0,
      why: "Il RAG prende i documenti aggiornati a ogni richiesta, e il modello non deve cambiare.",
    },
    {
      q: "In che cosa l’agente di programmazione differisce dal tuo prototipo?",
      options: [
        "In niente: è lo stesso programma",
        "L’agente di programmazione scrive il codice, mentre lo specialista usa il prototipo",
        "L’agente di programmazione funziona solo in un browser",
      ],
      correct: 1,
      why: "Sono ruoli diversi. Il primo ti aiuta a costruire; il secondo risolve il problema dell’utente.",
    },
  ],
};
