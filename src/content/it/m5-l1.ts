import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m5-l1",
  num: 16,
  title: "Cliente, mercato, modello di business",
  hours: 2,
  goal: "Capire chi paga, quanti sono e per che cosa.",
  outcome: "Un Lean Canvas e una stima bottom-up di TAM/SAM/SOM.",
  theory: [
    {
      h: "Perché questa lezione: un buon prodotto non si vende da solo",
      figure: {
        kind: "stages",
        title: "Dove ti trovi nel percorso del progetto",
        here: "Tu sei qui",
        current: 2,
        items: [
          { title: "Prototipo", text: "M2: funziona" },
          { title: "Sperimentazione", text: "M3: aiuta le persone" },
          { title: "Mercato", text: "M5: chi pagherà, e quanto" },
          { title: "Lancio", text: "M5: economia, diritti, piano" },
        ],
      },
      p: [
        "La sperimentazione ha dimostrato che il prototipo aiuta gli insegnanti. Ma chi paga spesso non è chi usa, e paga solo quando il beneficio supera il prezzo e le seccature. Questa lezione spiega come trovare quella persona, contare quante ce ne sono e mettere un modello di business su una pagina.",
        "Anche una conclusione onesta «il mercato è piccolo» è un risultato: dice quali soldi cercare, e se cercarli.",
      ],
      table: {
        head: ["Tipo", "Obiettivo", "Come cresce", "Nel caso del corso"],
        rows: [
          [
            "Progetto del corso",
            "Verificare l’ipotesi e discutere il lavoro",
            "Non deve crescere",
            "Un prototipo per il corso",
          ],
          [
            "Piccola impresa",
            "Un reddito stabile con un modello noto",
            "Insieme al numero di persone",
            "Configurare l’agente per scuole private",
          ],
          [
            "Startup",
            "Trovare un modello che possa scalare",
            "Il reddito cresce più in fretta dei costi",
            "Un abbonamento per le scuole",
          ],
        ],
      },
      rule: "Un progetto del corso può non diventare mai una startup. È normale: prima verifica se qualcuno pagherà.",
      example:
        "CB Insights ha analizzato 111 startup fallite: il 35% ha indicato come motivo che il mercato non aveva bisogno del loro prodotto (2021). È il secondo motivo più frequente dopo la mancanza di soldi. Si verifica sulla carta e nelle conversazioni, molto prima di spendere denaro.",
    },
    {
      h: "Che cosa sono un acquirente, un segmento, TAM/SAM/SOM e un Lean Canvas",
      figure: {
        kind: "formula",
        title: "Di che cosa si compone un modello di business",
        parts: [
          { label: "Acquirente", value: "Chi decide e paga" },
          { label: "Segmento", value: "Da chi cominciare" },
          { label: "Valore", value: "Il beneficio in denaro" },
          { label: "Mercato", value: "Clienti × prezzo × frequenza" },
          { label: "Canvas", value: "Tutto su una pagina" },
        ],
      },
      p: [
        "Le parole nuove della lezione rispondono a una sola domanda: chi pagherà, quanti clienti così ci sono e perché a loro conviene pagare.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Startup",
            "Un’organizzazione temporanea alla ricerca di un modello scalabile (Steve Blank)",
            "Per distinguerla da una piccola impresa",
          ],
          ["Acquirente", "Chi prende la decisione e paga", "Spesso l’utente non paga"],
          [
            "Primo segmento",
            "Il gruppo di clienti da cui cominci",
            "Non si può vendere a tutti insieme",
          ],
          [
            "Proposta di valore",
            "Il beneficio per il cliente, in numeri",
            "Collega il prezzo al beneficio",
          ],
          [
            "TAM / SAM / SOM",
            "Il mercato totale / quello servibile / quello raggiungibile",
            "Per capire la dimensione dell’opportunità",
          ],
          [
            "Lean Canvas",
            "Un modello di business su una pagina",
            "Per vedere tutte le ipotesi in un colpo d’occhio",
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
          { title: "Ruoli", result: "Utente, acquirente, influenzatore", tag: "10 min" },
          { title: "Primo segmento", result: "Bisogno, budget, accesso", tag: "5 min" },
          { title: "Lean Canvas", result: "9 blocchi con segni", tag: "20 min" },
          { title: "Mercato", result: "TAM/SAM/SOM con fonti", tag: "15 min" },
          { title: "Interviste", result: "Domande per l’acquirente", tag: "10 min" },
        ],
      },
      p: [
        "In questa lezione componi un modello di business e prepari una conversazione con l’acquirente. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Distingui l’utente, l’acquirente e l’influenzatore",
            "10 minuti",
            "Una mappa dei ruoli",
          ],
          ["2", "Scegli il primo segmento", "5 minuti", "Un segmento motivato"],
          [
            "3",
            "Formula il valore e compila il Lean Canvas",
            "20 minuti",
            "Un canvas con i segni",
          ],
          ["4", "Stima il mercato dal basso", "15 minuti", "TAM/SAM/SOM con fonti"],
          ["5", "Prepara le domande per l’acquirente", "10 minuti", "Una traccia di intervista"],
        ],
      },
      rule: "Ogni numero del modello è un’ipotesi finché interviste, statistiche o un pagamento non lo confermano.",
    },
    {
      h: "Passo 1. Distingui l’utente dall’acquirente",
      figure: {
        kind: "cards",
        title: "Tre ruoli intorno al prodotto nel caso",
        items: [
          {
            title: "Utente",
            text: "Fa risparmiare tempo, è comodo",
            note: "Un insegnante di matematica",
          },
          { title: "Acquirente", text: "Si ripagherà", note: "Il dirigente scolastico" },
          { title: "Influenzatore", text: "Ci sono rischi", note: "Il vicepreside" },
        ],
      },
      p: [
        "Perché: lo usa il medico, paga la clinica. Lo usa lo studente, paga l’università. Sono persone diverse con domande diverse, quindi intervista entrambe.",
      ],
      table: {
        head: ["Ruolo", "Che cosa conta", "Che cosa chiedere", "Nel caso del corso"],
        rows: [
          [
            "Utente",
            "Fa risparmiare tempo, è comodo",
            "«Come l’hai fatto l’ultima volta?»",
            "Un insegnante di matematica",
          ],
          [
            "Acquirente",
            "Si ripagherà",
            "«Come avete acquistato uno strumento simile? Chi ha deciso, e con quale budget?»",
            "Il dirigente scolastico",
          ],
          [
            "Influenzatore",
            "Ci sono rischi",
            "«Che cosa verificate prima di collegare un nuovo servizio?»",
            "Il vicepreside",
          ],
        ],
      },
      rule: "Non chiedere «Quanto paghereste?». Chiedi quanto pagano già per qualcosa di simile e come è stata presa la decisione.",
    },
    {
      h: "Passo 2. Scegli il primo segmento",
      figure: {
        kind: "matrix",
        title: "Il primo segmento nel caso",
        head: ["Segmento", "Bisogno acuto", "Ha un budget", "Facile da raggiungere"],
        rows: [
          { name: "Reti di scuole e licei", cells: ["+", "+", "−"] },
          { name: "Scuole e centri privati con 1–3 insegnanti", cells: ["+", "+", "+"] },
          { name: "Insegnanti privati", cells: ["±", "−", "+"] },
        ],
        legend: "+ sì · ± in parte · − no. Si comincia dove tutti e tre sono un sì.",
      },
      p: [
        "Perché: non si può cominciare con tutti insieme. Scegli il primo segmento secondo tre segni: il bisogno è acuto, c’è un budget e le persone si possono raggiungere.",
      ],
      table: {
        head: ["Segmento", "Bisogno", "Budget", "Accesso", "Conclusione"],
        rows: [
          [
            "Reti di scuole e licei",
            "Alto",
            "Grande",
            "Difficile: acquisti lunghi, reparti IT propri",
            "Più avanti",
          ],
          [
            "Scuole private e centri di formazione con 1–3 insegnanti di matematica",
            "Alto",
            "Sì",
            "Facile: tramite insegnanti che conosci",
            "Cominciare qui",
          ],
          ["Insegnanti privati", "Medio", "Piccolo", "Facile", "Possibile più avanti"],
        ],
      },
    },
    {
      h: "Passo 3. Esprimi il valore in denaro",
      figure: {
        kind: "equation",
        title: "Il beneficio per una scuola privata al mese",
        items: [
          { value: "15 min", label: "risparmiati per serie" },
          { value: "52", label: "serie al mese" },
          { value: "5.000 ₸", label: "un’ora di lavoro di un insegnante" },
          { value: "65.000 ₸", label: "di beneficio al mese" },
        ],
        ops: ["×", "×", "="],
      },
      p: [
        "Perché: il valore si esprime come beneficio per il cliente, non come funzioni. Il prezzo deve essere nettamente inferiore a quel beneficio, altrimenti non c’è motivo di comprare.",
      ],
      example:
        "Per le scuole private dove un insegnante corregge le soluzioni a mano, l’agente riduce la correzione di una serie da 43 a 28 minuti e, a differenza delle chat IA generiche, non manda all’esterno i nomi degli alunni. Beneficio: 15 minuti × 52 serie al mese = 13 ore; 13 × 5.000 ₸ = 65.000 ₸ al mese. Un prezzo di 25.000 ₸ lascia il cliente in vantaggio.",
      rule: "La formula della proposta di valore: per [segmento] che ha [problema], [prodotto] dà [beneficio in numeri], a differenza di [alternativa].",
    },
    {
      h: "Passo 3. Decidi come far pagare",
      figure: {
        kind: "matrix",
        title: "Modelli di pagamento per un prodotto di IA",
        head: ["Modello", "Reddito prevedibile", "Protegge il margine", "Vendite rapide"],
        rows: [
          { name: "Abbonamento", cells: ["+", "±", "+"] },
          { name: "Pagamento a consumo", cells: ["−", "+", "+"] },
          { name: "Licenza per un’organizzazione", cells: ["+", "±", "−"] },
          { name: "Implementazione", cells: ["±", "+", "−"] },
          { name: "Freemium", cells: ["−", "−", "+"] },
        ],
        legend: "+ sì · ± dipende dai limiti e dal contratto · − no.",
      },
      p: [
        "Perché: in un software normale un nuovo cliente non costa quasi niente, ma in un prodotto di IA ogni richiesta al modello costa denaro. Il modello di pagamento decide chi paga quelle richieste.",
      ],
      table: {
        head: ["Modello", "Come si paga", "Quando è adatto", "Rischio per un prodotto di IA"],
        rows: [
          [
            "Abbonamento",
            "Un importo fisso ogni mese",
            "Il compito è regolare",
            "Un cliente attivo si mangia il margine: servono limiti",
          ],
          [
            "Pagamento a consumo",
            "Per serie di elaborati o per richiesta",
            "Il compito è irregolare",
            "Il reddito è difficile da prevedere",
          ],
          [
            "Licenza per un’organizzazione",
            "L’organizzazione paga per tutti",
            "L’acquirente è un’università o un’azienda",
            "Cicli di vendita lunghi",
          ],
          [
            "Implementazione",
            "Una tantum per la configurazione, più l’assistenza",
            "Ogni cliente è particolare",
            "Scala male",
          ],
          [
            "Freemium",
            "La base gratis, il resto a pagamento",
            "Moltissimi utenti",
            "Ogni richiesta gratuita al modello costa denaro",
          ],
        ],
      },
    },
    {
      h: "Passo 3. Compila il Lean Canvas e segna che cosa è confermato",
      figure: {
        kind: "matrix",
        title: "Il Lean Canvas del caso: che cosa confermano i dati",
        head: ["Blocco", "Confermato"],
        rows: [
          { name: "Problema", cells: ["+"] },
          { name: "Segmenti", cells: ["±"] },
          { name: "Proposta di valore", cells: ["+"] },
          { name: "Soluzione", cells: ["+"] },
          { name: "Canali", cells: ["?"] },
          { name: "Ricavi", cells: ["?"] },
          { name: "Costi", cells: ["±"] },
          { name: "Metriche chiave", cells: ["±"] },
          { name: "Vantaggio sleale", cells: ["?"] },
        ],
        legend:
          "+ dati dei moduli M1 e M3 · ± in parte · ? ancora un’ipotesi. Le domande con «?» vanno nelle interviste con gli acquirenti.",
      },
      p: [
        "Perché: è un modello di business su una pagina. È un insieme di ipotesi, quindi segna che cosa hanno confermato i dati dei moduli M1 e M3 e che cosa non ancora.",
      ],
      table: {
        head: ["Blocco", "Domanda", "Nel caso del corso"],
        rows: [
          [
            "Problema",
            "Quali sono i 3 problemi principali?",
            "Il tempo di correzione, le sviste, gli elaborati che non si possono incollare in una chat",
          ],
          [
            "Segmenti",
            "Chi sono i primi clienti?",
            "Scuole private e centri di formazione con 1–3 insegnanti di matematica",
          ],
          [
            "Proposta di valore",
            "Perché proprio tu?",
            "Una correzione secondo la mappa degli errori, senza mandare all’esterno i nomi degli alunni",
          ],
          [
            "Soluzione",
            "Quali sono le 3 funzioni principali?",
            "Anonimizzazione, correzione, una tabella con citazioni e il passo successivo",
          ],
          [
            "Canali",
            "Come raggiungere i clienti?",
            "Insegnanti che conosci, chat di insegnanti per materia, convegni",
          ],
          ["Ricavi", "Come e quanto pagano?", "Un abbonamento di 25.000 ₸ al mese"],
          [
            "Costi",
            "Dove vanno i soldi?",
            "Richieste al modello, hosting, acquisizione dei clienti",
          ],
          ["Metriche chiave", "Come capisci che stai crescendo?", "Scuole attive, serie a settimana"],
          [
            "Vantaggio sleale",
            "Che cosa è difficile da copiare?",
            "Una libreria di mappe degli errori per argomento, la fiducia degli insegnanti",
          ],
        ],
      },
    },
    {
      h: "Passo 4. Stima il mercato dal basso",
      figure: {
        kind: "funnel",
        title: "Il mercato del caso nelle scuole (ognuna × 25.000 ₸ × 12)",
        items: [
          { value: 8000, label: "TAM: tutte le scuole — 2,4 mld ₸" },
          { value: 1500, label: "SAM: private ad Almaty e Astana — 450 mln ₸" },
          { value: 75, label: "SOM: in 1–3 anni — 22,5 mln ₸" },
        ],
      },
      p: [
        "Perché: calcola così: numero di clienti × prezzo × frequenza. Una frase come «l’1% di un mercato da 10 miliardi di dollari» non dimostra niente: così si ottiene qualsiasi cifra.",
      ],
      table: {
        head: ["Livello", "Che cos’è", "Calcolo nel caso", "Totale annuo"],
        rows: [
          ["TAM", "Il mercato totale", "8.000 scuole × 25.000 ₸ × 12 mesi", "2,4 mld ₸"],
          [
            "SAM",
            "Il segmento che puoi servire",
            "1.500 scuole private e centri di formazione di Almaty e Astana × 25.000 ₸ × 12",
            "450 mln ₸",
          ],
          [
            "SOM",
            "La quota che puoi conquistare realisticamente in 1–3 anni",
            "75 scuole (5% del SAM) × 25.000 ₸ × 12",
            "22,5 mln ₸",
          ],
        ],
      },
      rule: "Ogni numero ha bisogno di una fonte: l’Ufficio nazionale di statistica, un’associazione di settore, le tue interviste. Segnala le stime.",
      example:
        "22,5 mln ₸ all’anno sono una piccola impresa, non un’azienda per un fondo di venture capital. Questa conclusione è utile: dice quali soldi cercare, e se cercarli.",
    },
    {
      h: "Passo 5. Prepara l’intervista con l’acquirente",
      figure: {
        kind: "contrast",
        title: "Le domande per l’acquirente",
        bad: "Domanda sbagliata",
        good: "Domanda giusta",
        rows: [
          ["Quanto paghereste?", "Quanto pagate oggi per qualcosa di simile?"],
          ["Vi interesserebbe un abbonamento?", "Quale strumento avete comprato per ultimo?"],
          ["Lo userete?", "Chi ha deciso, e chi avrebbe potuto bloccare?"],
        ],
      },
      p: [
        "Perché: un acquirente prometterà per cortesia qualsiasi cosa. Gli acquisti passati e i budget dicono la verità. È la stessa regola del Mom Test del modulo M1, ma per chi paga.",
      ],
      list: [
        "Come risolvete questo problema oggi, e quanto costa?",
        "Quale strumento simile avete comprato per ultimo?",
        "Chi ha preso la decisione, e chi avrebbe potuto bloccarla?",
        "Con quale budget avete pagato, e quanto è durato l’acquisto?",
        "Che cosa avete verificato prima di collegarlo?",
      ],
      rule: "Lo scopo delle prime interviste non è vendere, ma capire come si compra qui. Una vendita senza questa comprensione fallirà al momento dell’acquisto.",
    },
  ],
  terms: [
    [
      "Startup",
      "Un’organizzazione temporanea alla ricerca di un modello di business ripetibile e scalabile",
    ],
    ["Acquirente", "La persona che prende la decisione e paga; può non essere l’utente"],
    ["TAM / SAM / SOM", "Il mercato totale / quello servibile / quello raggiungibile"],
    ["Stima bottom-up", "Numero di clienti × prezzo × frequenza, con le fonti"],
    ["Proposta di valore", "Quale beneficio dà il prodotto, e a chi"],
    ["Lean Canvas", "Un modello di business su una pagina"],
    ["Freemium", "Una versione base gratuita, una estesa a pagamento"],
  ],
  templates: [
    {
      name: "Proposta di valore",
      body: "Per [segmento] che ha [problema], [prodotto] dà [beneficio in numeri], a differenza di [alternativa].",
    },
    {
      name: "Stima del mercato",
      body: "TAM: [tutti i clienti] × [prezzo] × [frequenza] = [totale]\nSAM: [clienti raggiungibili] × [prezzo] × [frequenza] = [totale]\nSOM: [quota realistica in 1–3 anni] × [prezzo] × [frequenza] = [totale]\nFonte di ogni numero: [link o intervista, data]",
    },
    {
      name: "Domande per l’acquirente",
      body: "1. Come risolvete questo problema oggi, e quanto costa?\n2. Quale strumento simile avete comprato per ultimo?\n3. Chi ha preso la decisione, e chi avrebbe potuto bloccarla?\n4. Con quale budget avete pagato?\n5. Quanto è durato l’acquisto?\n6. Che cosa avete verificato prima di collegarlo?\n7. Con chi altro dovrei parlare?",
    },
    {
      name: "Prompt: critica del modello di business",
      body: "Ecco un Lean Canvas: [canvas]. Ecco i dati delle interviste: [dati anonimizzati].\nSegna i blocchi che i dati non confermano. Trova dove l’utente e l’acquirente sono confusi, dove il prezzo non è legato al beneficio e quali numeri vanno verificati. Non inventare dati. Non fare complimenti; elenca solo i problemi.",
    },
  ],
  practice: {
    title: "Canvas e mercato",
    minutes: 60,
    steps: [
      "Passo 1. Distingui l’utente, l’acquirente e l’influenzatore. Annota che cosa conta per ciascuno. (10 min)",
      "Passo 2. Scegli il primo segmento secondo tre segni: bisogno, budget, accesso. (5 min)",
      "Passo 3. Compila il Lean Canvas basandoti sui dati dei moduli M1 e M3. Segna che cosa è confermato. (20 min)",
      "Passo 4. Stima TAM, SAM e SOM dal basso, con le fonti dei numeri. (15 min)",
      "Passo 5. Prepara le domande per l’acquirente sul budget e sul processo di acquisto. (10 min)",
    ],
    deliverable: "Lean Canvas + una stima del mercato con fonti + domande per l’acquirente.",
  },
  homework: [
    "Passo 5. Fai 3 interviste con acquirenti sul budget e sul processo di acquisto.",
    "Passo 3. Aggiorna il Canvas: segna che cosa è stato confermato e che cosa no, e ricalcola il mercato.",
  ],
  checklist: [
    "L’utente e l’acquirente sono indicati separatamente.",
    "È scelto un solo primo segmento, ed è chiaro perché.",
    "Il prezzo è legato al beneficio in numeri.",
    "Il mercato è stimato dal basso, e ogni numero ha una fonte.",
    "Il Canvas indica che cosa confermano i dati.",
    "Sono state fatte 3 interviste con acquirenti.",
  ],
  mistakes: [
    "Stimare il mercato come «l’1% di un numero grande». Non è un calcolo, è una speranza.",
    "Intervistare solo gli utenti. Chi paga spesso è un’altra persona.",
    "Cominciare con tutti i segmenti insieme.",
    "Fissare un prezzo senza legame con il beneficio del cliente.",
    "Dare accesso gratuito senza calcolare quanto costa ogni richiesta al modello.",
  ],
  quiz: [
    {
      q: "Qual è il modo giusto di stimare un mercato?",
      options: [
        "L’1% del mercato mondiale dell’IA",
        "Prendere una cifra da un comunicato stampa",
        "Clienti × prezzo × frequenza",
      ],
      correct: 2,
      why: "Una stima bottom-up si può verificare, ed è onesta.",
    },
    {
      q: "60 aziende pagano ciascuna 15.000 ₸ al mese. Qual è il reddito annuo?",
      options: ["10,8 mln ₸", "162 mln ₸", "900.000 ₸"],
      correct: 0,
      why: "60 × 15.000 × 12 = 10.800.000 ₸. Controlla i calcoli: è facile sbagliare di un ordine di grandezza.",
    },
    {
      q: "Gli studenti usano il servizio, e paga l’università. Chi intervisti?",
      options: [
        "Solo gli studenti",
        "Sia gli studenti sia chi decide all’università",
        "Solo il rettore",
      ],
      correct: 1,
      why: "L’utente e l’acquirente giudicano il prodotto in modo diverso, ed entrambi influiscono sulla vendita.",
    },
    {
      q: "Quale domanda per un acquirente è migliore?",
      options: [
        "Quanto paghereste per un servizio così?",
        "Vi interesserebbe un abbonamento così?",
        "Come avete acquistato uno strumento simile l’ultima volta?",
      ],
      correct: 2,
      why: "Il comportamento passato è più affidabile delle promesse. È la stessa regola del Mom Test del modulo M1.",
    },
    {
      q: "Il beneficio per il cliente è di 65.000 ₸ al mese. Quale prezzo è ragionevole?",
      options: [
        "Nettamente inferiore al beneficio, per esempio 25.000 ₸",
        "Pari al beneficio: 65.000 ₸",
        "Superiore al beneficio: così il prodotto vale di più",
      ],
      correct: 0,
      why: "Pagare deve convenire al cliente, tenendo conto delle seccature e del rischio di cambiare strumento.",
    },
    {
      q: "Che cosa rende pericoloso un piano gratuito per un prodotto di IA?",
      options: [
        "Niente: il software si copia gratis",
        "Ogni richiesta gratuita al modello costa denaro",
        "È vietato dalla legge sull’IA",
      ],
      correct: 1,
      why: "A differenza di un software normale, un prodotto di IA ha un costo per ogni richiesta.",
    },
  ],
};
