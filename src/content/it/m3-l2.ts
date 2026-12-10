import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m3-l2",
  num: 14,
  title: "Analisi onesta e rapporto",
  hours: 2,
  goal: "Analizzare i dati senza adattarli alla conclusione e verificare la dichiarazione di novità.",
  outcome: "Il rapporto di sperimentazione (15 punti, settimana 14).",
  theory: [
    {
      h: "Perché questa lezione: un risultato aggiustato è peggio di uno cattivo",
      figure: {
        kind: "contrast",
        title: "Aggiustare i dati o analizzarli onestamente",
        bad: "Dati aggiustati",
        good: "Analisi onesta",
        rows: [
          ["Scartare un partecipante scomodo", "Escludere solo secondo una regola del protocollo"],
          ["Passare a una metrica più favorevole", "Tenere la metrica principale del protocollo"],
          ["Mostrare solo la media", "La media, l’intervallo e quanti sono migliorati"],
          ["«Dimostrato»", "«È stata osservata una tendenza (n = 12)»"],
        ],
      },
      p: [
        "I dati sono raccolti. È il momento più pericoloso del progetto: il risultato non coincide quasi mai con ciò che speravi, e viene la tentazione di «correggerlo». Nel caso l’obiettivo era 26 minuti, e il risultato è stato 28.",
        "Questa lezione insegna a leggere i dati onestamente: calcolare, confrontare con il criterio scritto prima della sperimentazione, spiegare i fallimenti e scrivere una conclusione che non vada oltre i dati. Un risultato parziale onesto vale più di uno bello ma aggiustato.",
      ],
      rule: "Il verdetto lo dà una regola scritta prima dei dati, non il tuo umore dopo.",
      example:
        "Nel 2018 il professor Brian Wansink, noto per le sue ricerche sul comportamento alimentare, lasciò la Cornell University. Si scoprì che il suo laboratorio provava un’analisi dopo l’altra finché non trovava un risultato «interessante». Più di una decina dei suoi articoli furono ritrattati, anche se nessun numero era stato inventato di sana pianta: i dati erano stati semplicemente piegati per adattarli alla conclusione.",
    },
    {
      h: "Che cosa sono l’intervallo, il verdetto e una formulazione prudente",
      figure: {
        kind: "formula",
        title: "Di che cosa si compone il rapporto",
        parts: [
          { label: "Tabella", value: "12 partecipanti con codice" },
          { label: "Calcoli", value: "43 → 28 minuti" },
          { label: "Verdetto", value: "Effetto parziale" },
          { label: "Motivi", value: "Temi delle interviste" },
          { label: "Novità", value: "Verificata parte per parte" },
        ],
      },
      p: [
        "Le parole nuove della lezione rispondono a una sola domanda: che cosa hanno mostrato davvero i dati e fino a che punto ci si può fidare.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Intervallo",
            "Il minimo e il massimo accanto alla media",
            "Una media senza intervallo nasconde i fallimenti",
          ],
          [
            "Variazione in %",
            "(prima − dopo) / prima × 100",
            "Una scala confrontabile dell’effetto",
          ],
          [
            "Verdetto",
            "Ipotesi confermata, effetto parziale o ipotesi respinta",
            "Una conclusione secondo una regola scritta in anticipo",
          ],
          [
            "Metrica di salvaguardia",
            "Ciò che non deve peggiorare",
            "Un successo senza effetti collaterali",
          ],
          [
            "Scoperta esplorativa",
            "Un risultato al di fuori del protocollo",
            "Utile, ma va verificata a parte",
          ],
          [
            "Formulazione prudente",
            "«È stata osservata una tendenza» per un piccolo campione",
            "Una conclusione che non va oltre i dati",
          ],
          [
            "Limiti",
            "Ciò che impedisce di generalizzare la conclusione",
            "Mostrano fino a che punto ci si può fidare",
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
          { title: "Tabella dei dati", result: "Tutti i partecipanti con codice", tag: "10 min" },
          { title: "Calcoli", result: "Media, intervallo, %", tag: "10 min" },
          { title: "Verdetto", result: "Secondo il criterio di fallimento", tag: "5 min" },
          { title: "Interviste", result: "Temi e fallimenti", tag: "15 min" },
          { title: "Novità e rapporto", result: "Un rapporto avviato", tag: "20 min" },
        ],
      },
      p: [
        "In questa lezione trasformi i dati raccolti in un rapporto di sperimentazione. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          ["1", "Raccogli i dati in una tabella", "10 minuti", "Una tabella con i codici"],
          [
            "2",
            "Calcola la media, l’intervallo, la variazione e quanti sono migliorati",
            "10 minuti",
            "I calcoli",
          ],
          [
            "3",
            "Confronta con il criterio di fallimento e le metriche di salvaguardia",
            "5 minuti",
            "Un verdetto",
          ],
          [
            "4",
            "Analizza le interviste e i casi di fallimento",
            "15 minuti",
            "Temi con citazioni",
          ],
          [
            "5",
            "Verifica la novità parte per parte e inizia il rapporto",
            "20 minuti",
            "Un rapporto avviato",
          ],
        ],
      },
      rule: "Il rapporto si consegna nella settimana 14 e vale 15 punti. I suoi numeri chiave finiranno poi nella slide «Prove» e nell’articolo del modulo M4.",
    },
    {
      h: "Passo 1. Raccogli i dati in una tabella",
      figure: {
        kind: "formula",
        title: "Una riga della tabella è un partecipante",
        parts: [
          { label: "Codice", value: "P1" },
          { label: "Ordine", value: "Prima l’assistente" },
          { label: "Senza", value: "40 min" },
          { label: "Con l’assistente", value: "27 min" },
          { label: "Differenza", value: "13 min" },
        ],
      },
      p: [
        "Perché: la tabella è l’unica fonte di verità per tutti i calcoli. Ogni riga è un partecipante con il suo codice. Ecco i dati del caso del corso: tempo per serie di elaborati, in minuti.",
      ],
      table: {
        head: ["Partecipante", "Senza l’assistente", "Con l’assistente", "Differenza"],
        rows: [
          ["P1", "40", "27", "13"],
          ["P2", "37", "25", "12"],
          ["P3", "50", "29", "21"],
          ["P4", "44", "27", "17"],
          ["P5", "35", "38", "−3"],
          ["P6", "48", "26", "22"],
          ["P7", "43", "30", "13"],
          ["P8", "39", "24", "15"],
          ["P9", "53", "33", "20"],
          ["P10", "36", "26", "10"],
          ["P11", "47", "27", "20"],
          ["P12", "44", "24", "20"],
          ["Media", "43", "28", "15"],
        ],
      },
      rule: "Ogni partecipante resta nella tabella. Si può escludere qualcuno solo secondo una regola del protocollo, e il partecipante escluso viene indicato con il motivo.",
    },
    {
      h: "Passo 1. Non aggiustare i dati",
      figure: {
        kind: "outcomes",
        title: "Che cosa fare con un partecipante scomodo",
        items: [
          {
            title: "Tenere",
            text: "P5 è stato più lento con l’assistente: anche questo è un dato",
            tone: "go",
          },
          {
            title: "Escludere secondo una regola",
            text: "Solo se lo prevede il protocollo",
            tone: "change",
          },
          {
            title: "Cancellare di nascosto",
            text: "È falsificazione e un voto perso",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: falsificare i dati viola l’etica accademica ed è il modo più sicuro per perdere il voto. A volte sembra innocuo.",
      ],
      table: {
        head: ["Tentazione", "Il modo corretto"],
        rows: [
          [
            "Togliere il partecipante che ha peggiorato il risultato",
            "Escludere solo secondo una regola del protocollo, e dichiararlo",
          ],
          [
            "Sostituire la metrica principale con una più favorevole",
            "Tenere la metrica principale del protocollo; presentare la nuova scoperta come esplorativa",
          ],
          ["Mostrare solo la media", "La media, l’intervallo e quanti sono migliorati"],
          [
            "Scegliere solo le citazioni lusinghiere",
            "Includere anche le critiche e i casi di fallimento",
          ],
          [
            "Chiedere a un’IA di «migliorare» i risultati",
            "L’IA aiuta a calcolare e a trovare i punti deboli, ma i dati non cambiano",
          ],
        ],
      },
    },
    {
      h: "Passo 2. Calcola la media, l’intervallo e quanti sono migliorati",
      figure: {
        kind: "equation",
        title: "La variazione nel caso",
        items: [
          { value: "(43 − 28)", label: "minuti risparmiati" },
          { value: "43", label: "diviso per «prima»" },
          { value: "35%", label: "più veloce in media" },
        ],
        ops: ["÷", "="],
      },
      p: [
        "Perché: la media dice che cosa è successo nel complesso, l’intervallo quanto è variato da persona a persona, e il numero di chi è migliorato per quante persone ha funzionato davvero.",
      ],
      list: [
        "Media: la somma dei valori / il numero di partecipanti.",
        "Intervallo: il minimo e il massimo. Una media senza intervallo nasconde i fallimenti.",
        "Variazione in %: (prima − dopo) / prima × 100.",
        "Quanti partecipanti hanno migliorato il risultato e quanti no.",
      ],
      rule: "Mostra la media insieme all’intervallo e a quanti sono migliorati. Se prepari un articolo (M4), aggiungi un test statistico: per coppie prima/dopo di solito si sceglie il t-test per dati appaiati o il test di Wilcoxon.",
      example:
        "Senza l’assistente 43 minuti (35–53), con l’assistente 28 minuti (24–38). Variazione: (43 − 28) / 43 = 35%. 11 partecipanti su 12 hanno lavorato più velocemente.",
    },
    {
      h: "Passo 2. Se confronti delle classi: calcola l’incremento",
      figure: {
        kind: "equation",
        title: "La versione del caso con gli alunni",
        items: [
          { value: "+17", label: "incremento in 7A: 54 → 71%" },
          { value: "+8", label: "incremento in 7B: 52 → 60%" },
          { value: "+9", label: "punti a favore del prototipo" },
        ],
        ops: ["−", "="],
      },
      p: [
        "Perché: le classi non sono quasi mai uguali all’inizio. Confrontare i punteggi finali non è corretto: la classe più forte vincerebbe anche senza il prototipo. Si confronta l’incremento: quanto è cresciuta ogni classe dal test iniziale a quello finale.",
      ],
      table: {
        head: ["Classe", "Test iniziale", "Test finale", "Incremento"],
        rows: [
          ["7A, con il prototipo (n = 25)", "54%", "71%", "+17"],
          ["7B, senza il prototipo (n = 24)", "52%", "60%", "+8"],
          ["Differenza di incremento", "", "", "+9 punti"],
        ],
      },
      rule: "Una classe contro una classe non è un’assegnazione casuale. Nella conclusione scrivi «in una classe è stato osservato un incremento maggiore» e indica i limiti: alunni diversi, orari delle lezioni, eventi esterni.",
    },
    {
      h: "Passo 3. Confronta il risultato con il criterio di fallimento",
      figure: {
        kind: "outcomes",
        title: "La regola del Passaporto del problema",
        items: [
          {
            title: "Confermata",
            text: "26 minuti o meno, sviste non oltre il 13%",
            tone: "go",
          },
          {
            title: "Effetto parziale",
            text: "Tra 26 e 34 minuti; nel caso: 28",
            tone: "change",
          },
          { title: "Respinta", text: "Oltre 34 minuti, oppure sviste oltre il 13%", tone: "stop" },
        ],
      },
      p: [
        "Perché: il verdetto lo stabilisce la regola del protocollo, non il tuo umore. Le metriche di salvaguardia si verificano alla pari di quella principale: un successo che ha rotto qualcosa non è un successo.",
      ],
      table: {
        head: ["Metrica", "Senza l’assistente", "Con l’assistente", "Obiettivo", "Esito"],
        rows: [
          [
            "Tempo per serie (principale)",
            "43 min (35–53)",
            "28 min (24–38)",
            "≤ 26 min",
            "Obiettivo non raggiunto; soglia di 34 minuti non superata",
          ],
          [
            "Cause di errore mancate (salvaguardia)",
            "13% (8 su 60)",
            "10% (6 su 60)",
            "≤ 13%",
            "Rispettato",
          ],
          [
            "Nomi e classi nelle richieste (salvaguardia)",
            "—",
            "0 casi",
            "0 casi",
            "Rispettato",
          ],
          [
            "Riutilizzo senza promemoria",
            "—",
            "58% (7 su 12)",
            "≥ 60%",
            "Leggermente sotto l’obiettivo",
          ],
          [
            "Costo della correzione di una serie",
            "≈ 3.600 ₸",
            "≈ 2.400 ₸",
            "≤ 2.300 ₸",
            "Leggermente sopra l’obiettivo",
          ],
        ],
      },
      example:
        "Verdetto secondo la regola del modulo M1: effetto parziale. L’obiettivo non è stato raggiunto, ma l’ipotesi non è respinta, perché il tempo non ha superato i 34 minuti e le sviste sono rimaste al 13% o meno.",
    },
    {
      h: "Passo 4. Analizza le interviste e i fallimenti",
      figure: {
        kind: "bars",
        title: "Temi delle interviste nel caso, % dei partecipanti",
        groups: [
          {
            label: "Dei 12 insegnanti, l’hanno citato",
            bars: [
              { label: "Le citazioni velocizzano la verifica", value: 75, accent: true },
              { label: "I falsi allarmi infastidiscono", value: 42 },
              { label: "Nessuna fiducia nella tabella", value: 25, accent: true },
            ],
          },
        ],
      },
      p: [
        "Perché: le interviste non decorano il rapporto, spiegano i numeri. La procedura è semplice: trascrivi le citazioni → raggruppa quelle simili → dai un nome al tema → conta quante persone lo citano → trova chi la pensa diversamente.",
      ],
      table: {
        head: ["Tema", "Quanti l’hanno citato", "Citazione"],
        rows: [
          [
            "Le citazioni velocizzano la verifica",
            "9 su 12",
            "«Non cerco più la riga: vedo subito dove il ragionamento si inceppa»",
          ],
          [
            "I falsi allarmi infastidiscono",
            "5 su 12",
            "«Alcune segnalazioni le ho guardate per niente»",
          ],
          [
            "Nessuna fiducia nella tabella",
            "3 su 12",
            "«Non mi sono fidato della tabella e ho ricontrollato tutto» (P5)",
          ],
        ],
      },
      rule: "Analizza i fallimenti a parte. P5 ha lavorato più lentamente con l’assistente, e la sua citazione spiega perché i 26 minuti non sono stati raggiunti: gli insegnanti rileggono comunque le soluzioni.",
    },
    {
      h: "Passo 5. Verifica la dichiarazione di novità parte per parte",
      figure: {
        kind: "matrix",
        title: "La dichiarazione di novità del caso",
        head: ["Parte della dichiarazione", "Prototipo", "Chat IA generica"],
        rows: [
          { name: "La causa dell’errore dalla mappa degli errori", cells: ["+", "±"] },
          { name: "Esce solo testo anonimizzato", cells: ["+", "−"] },
          { name: "Riduce il tempo di correzione", cells: ["±", "?"] },
        ],
        legend:
          "+ confermato · ± in parte · − no · ? non verificato. Una chat IA generica è stata provata sugli stessi elaborati: Recall del 63% contro il 90%.",
      },
      p: [
        "Perché: una dichiarazione di novità è fatta di parti, e ognuna può essere confermata separatamente. Conviene provare l’analogo più vicino della matrice degli analoghi sugli stessi compiti.",
      ],
      table: {
        head: ["Parte della dichiarazione", "Come è stata verificata", "Esito"],
        rows: [
          [
            "Trova la causa dell’errore dalla mappa degli errori",
            "Una chat IA generica sugli stessi elaborati: Recall del 63% contro il 90%",
            "Confermata",
          ],
          [
            "Invia solo testo anonimizzato",
            "Registro delle richieste: 0 casi con nomi o classi",
            "Confermata",
          ],
          [
            "Riduce il tempo di correzione",
            "Da 43 a 28 minuti; obiettivo di 26 minuti non raggiunto",
            "In parte",
          ],
        ],
      },
      rule: "Non scrivere «novità confermata» nel complesso se ne è stata confermata solo una parte. Di’ esattamente che cosa è stato confermato.",
    },
    {
      h: "Passo 5. Scrivi una conclusione che non vada oltre i dati",
      figure: {
        kind: "contrast",
        title: "Una formulazione prudente",
        bad: "Da evitare",
        good: "Da scrivere",
        rows: [
          [
            "È dimostrato che l’assistente velocizza il lavoro del 35%",
            "È stata osservata una tendenza a una riduzione del tempo del 35% (n = 12)",
          ],
          [
            "Gli insegnanti sono soddisfatti del prototipo",
            "9 su 12 hanno apprezzato le citazioni; 3 non si sono fidati della tabella",
          ],
          [
            "Il prototipo è pronto per la diffusione",
            "Un effetto parziale in una sola sessione su elaborati sintetici",
          ],
        ],
      },
      p: [
        "Perché: con un campione di 10–20 persone si vede una tendenza, non una legge di natura. La commissione e chi valuta un articolo controllano prima di tutto se la conclusione va oltre i dati.",
      ],
      example:
        "«È stata osservata una tendenza alla riduzione del tempo di correzione, da 43 a 28 minuti (n = 12; 11 partecipanti hanno lavorato più velocemente). L’obiettivo di 26 minuti non è stato raggiunto; la soglia di fallimento non è stata superata. Il campione è piccolo, i dati sono sintetici e c’è stata una sola sessione.»",
    },
    {
      h: "Passo 5. Indica i limiti e il passo successivo",
      figure: {
        kind: "cards",
        title: "I limiti del caso",
        items: [
          {
            title: "Campione",
            text: "12 insegnanti di 3 scuole",
            note: "Una tendenza, non una legge",
          },
          { title: "Selezione", text: "Sono venuti 12 dei 15 invitati", note: "Rifiuti annotati" },
          { title: "Brevità", text: "Una sola sessione", note: "Possibile effetto novità" },
          { title: "Dati", text: "Soluzioni sintetiche", note: "Non una classe reale" },
        ],
      },
      p: [
        "Perché: i limiti mostrano fino a che punto ci si può fidare della conclusione. Un limite dichiarato onestamente rafforza il lavoro, non lo indebolisce: verrà trovato comunque, ma allora sarà usato contro di te.",
      ],
      table: {
        head: ["Risultato", "Che cosa fare dopo"],
        rows: [
          ["Ipotesi confermata", "Verificare con più persone e nel lavoro reale"],
          [
            "Effetto parziale",
            "Trovare il motivo principale dello scarto, correggerlo, ripetere",
          ],
          [
            "Ipotesi respinta",
            "Capire che cosa non va: il problema, il meccanismo o la realizzazione. È un risultato onesto",
          ],
        ],
      },
      example:
        "Nel caso il motivo principale dello scarto è la sfiducia. Il passo successivo: mostrare quali passaggi della soluzione sono stati verificati e perché, poi misurare di nuovo.",
    },
    {
      h: "Metriche di prodotto",
      p: [
        "Non sono obbligatorie per il rapporto, ma torneranno utili nel percorso startup (M5): mostrano come viene usato il prototipo dopo la sperimentazione.",
      ],
      table: {
        head: ["Metrica", "Che cosa mostra", "Nel caso del corso"],
        rows: [
          ["KPI", "La principale misura di successo del prodotto", "Serie corrette a settimana"],
          [
            "Funnel",
            "In quale passaggio le persone abbandonano",
            "Ha aperto → ha caricato → ha letto la tabella fino in fondo",
          ],
          ["Retention", "Chi è tornato", "7 su 12 dopo una settimana"],
          [
            "Eventi",
            "Quali azioni vengono scritte nel registro",
            "Caricamento, visualizzazione di una citazione",
          ],
          [
            "Feedback",
            "Che cosa dicono gli utenti stessi",
            "Un pulsante «utile / non utile» sotto un’analisi",
          ],
        ],
      },
    },
  ],
  terms: [
    ["Analisi onesta", "Punto di partenza, medie e intervallo, limiti e fallimenti"],
    ["Intervallo", "Il minimo e il massimo, oppure la deviazione standard"],
    [
      "Verdetto",
      "Ipotesi confermata, effetto parziale o ipotesi respinta, secondo un criterio scritto in anticipo",
    ],
    ["Formulazione prudente", "«È stata osservata una tendenza» per un piccolo campione"],
    [
      "Scoperta esplorativa",
      "Un risultato al di fuori del protocollo; richiede una verifica a parte",
    ],
    ["Falsificazione", "Una violazione dell’etica: un voto perso"],
    [
      "Limiti",
      "Ciò che impedisce di generalizzare la conclusione: campione, selezione, brevità, dati",
    ],
    ["Funnel", "I passaggi di un utente e la quota di chi arriva al successivo"],
    ["Retention", "La quota di utenti che sono tornati"],
    ["Incremento", "La differenza tra il risultato finale e quello iniziale di una classe"],
  ],
  templates: [
    {
      name: "Rapporto di sperimentazione",
      body: "1. Scopo e ipotesi: [dal Passaporto del problema, con il criterio di fallimento]\n2. Metodo: [disegno, partecipanti, compiti, rifiuti]\n3. Risultati: [tabella dei dati, media, intervallo, quanti sono migliorati]\n4. Analisi: [confronto con il criterio, temi delle interviste, fallimenti]\n5. Verifica della dichiarazione di novità: [parte per parte]\n6. Limiti: [campione, selezione, brevità, dati]\n7. Conclusioni e passi successivi: [verdetto, che cosa cambiare]",
    },
    {
      name: "Formule del foglio di calcolo",
      body: 'Media: =AVERAGE(B2:B13)\nMinimo e massimo: =MIN(B2:B13) e =MAX(B2:B13)\nVariazione: =(B14-C14)/B14\nQuanti sono migliorati: =COUNTIF(D2:D13,">0")\nIn Excel in italiano: MEDIA, MIN, MAX, CONTA.SE, con «;» tra gli argomenti',
    },
    {
      name: "Verifica della dichiarazione di novità",
      body: "Parte della dichiarazione | Come è stata verificata | Risultato | Confermata: sì / in parte / no",
    },
    {
      name: "Prompt: verifica delle conclusioni",
      body: "Ecco i dati anonimizzati della sperimentazione: [tabella]. Ecco il criterio di fallimento: [criterio]. Ecco le mie conclusioni: [conclusioni].\nRicalcola le medie e le percentuali. Indica dove una conclusione va oltre i dati, che cos’altro potrebbe spiegare il risultato e quali formulazioni vanno attenuate. Non aggiungere dati che qui non ci sono.",
    },
  ],
  practice: {
    title: "Analisi e rapporto",
    minutes: 60,
    steps: [
      "Passo 1. Raccogli i dati in una tabella: partecipante × metrica × senza / con il prototipo. (10 min)",
      "Passo 2. Calcola le medie, l’intervallo, la variazione in % e quanti sono migliorati. (10 min)",
      "Passo 3. Confronta con il criterio di fallimento e annota il verdetto: ipotesi confermata, effetto parziale o ipotesi respinta. (5 min)",
      "Passo 4. Analizza le interviste: temi, 3 citazioni sui motivi e, a parte, i casi di fallimento. (15 min)",
      "Passo 5. Verifica la dichiarazione di novità parte per parte: la differenza è confermata? (5 min)",
      "Passo 5. Inizia il rapporto con il modello: metodo, risultati, verdetto. (15 min)",
    ],
    deliverable:
      "Una tabella dei dati con i calcoli, un verdetto, i temi delle interviste e un rapporto avviato.",
  },
  homework: [
    "Passo 5. Completa il rapporto di 2–4 pagine. Consegna nella settimana 14.",
    "Passo 5. Riporta i risultati chiave nella slide «Prove» per la discussione.",
  ],
  checklist: [
    "Tutti i partecipanti sono nella tabella con il codice, e gli eventuali esclusi sono indicati con il motivo.",
    "Accanto alla media sono indicati l’intervallo e quanti sono migliorati.",
    "Il verdetto deriva dal criterio di fallimento scritto prima della sperimentazione.",
    "Le metriche di salvaguardia sono verificate alla pari di quella principale.",
    "I casi di fallimento e le critiche sono analizzati a parte.",
    "La dichiarazione di novità è verificata parte per parte.",
    "Le formulazioni non vanno oltre i dati, e i limiti sono indicati.",
  ],
  mistakes: [
    "Mostrare solo la media. I fallimenti spariscono, e sono proprio loro a spiegare di più.",
    "Togliere un partecipante scomodo senza una regola nel protocollo.",
    "Scrivere «dimostrato» con un campione di 10–20 persone.",
    "Scegliere solo le citazioni lusinghiere.",
    "Dichiarare un successo sulla metrica principale senza guardare quelle di salvaguardia.",
    "Scrivere «novità confermata» senza verificare ogni parte della dichiarazione.",
  ],
  quiz: [
    {
      q: "12 partecipanti, e il tempo è sceso del 30%. Come va scritto?",
      options: [
        "È dimostrata una riduzione del 30%",
        "L’agente rende sempre il lavoro 1,5 volte più veloce",
        "È stata osservata una tendenza a una riduzione del tempo di circa il 30%",
      ],
      correct: 2,
      why: "Un piccolo campione non autorizza a generalizzare.",
    },
    {
      q: "La media era di 40 minuti ed è diventata 30. Qual è la variazione?",
      options: ["25%", "10%", "33%"],
      correct: 0,
      why: "(40 − 30) / 40 = 25%. Si divide per il valore «prima».",
    },
    {
      q: "L’obiettivo è 26 minuti, la soglia di fallimento 34, il risultato 28, e le sviste sono nei limiti. Qual è il verdetto?",
      options: [
        "L’ipotesi è confermata",
        "L’ipotesi è respinta",
        "Effetto parziale: l’obiettivo non è raggiunto, ma l’ipotesi non è respinta",
      ],
      correct: 2,
      why: "Il risultato sta tra l’obiettivo e la soglia. È esattamente la regola scritta in anticipo.",
    },
    {
      q: "Un partecipante ha lavorato più lentamente con il prototipo. Che cosa fai?",
      options: [
        "Lo escludo: rovina la media",
        "Lo tengo nei dati e capisco perché",
        "Lo conto nella media ma non lo menziono",
      ],
      correct: 1,
      why: "Spesso sono i fallimenti a spiegare meglio un risultato. Si può escludere qualcuno solo secondo una regola del protocollo.",
    },
    {
      q: "Perché le interviste, se hai già i numeri?",
      options: [
        "I numeri mostrano che cosa è successo, e le interviste spiegano perché",
        "Per raccogliere elogi per il rapporto",
        "Per sostituire le misurazioni del tempo",
      ],
      correct: 0,
      why: "Senza i motivi non è chiaro che cosa correggere né se ci si può fidare del numero.",
    },
    {
      q: "Nei dati hai notato un effetto interessante che non era nel protocollo. Come lo descrivi?",
      options: [
        "Come il risultato principale del lavoro",
        "Per niente: violerebbe il protocollo",
        "Come una scoperta esplorativa da verificare a parte",
      ],
      correct: 2,
      why: "La scoperta è utile, ma non si può spacciare per una verifica dichiarata in anticipo.",
    },
    {
      q: "Che cosa deve contenere la sezione dei limiti?",
      options: [
        "Solo ciò che dipende da altre persone",
        "La dimensione del campione, la selezione dei partecipanti, la brevità, l’effetto novità",
        "Niente: indebolirebbe il lavoro",
      ],
      correct: 1,
      why: "I limiti dichiarati mostrano fino a che punto ci si può fidare della conclusione.",
    },
  ],
};
