import type { Lesson } from "../types";

// Versione italiana della lezione 2 (src/content/m1.ts). Stessa struttura, stessi numeri e stesse risposte del quiz.
export const lesson2: Lesson = {
  id: "m1-l2",
  num: 2,
  title: "Formulazione del problema e analisi degli analoghi",
  hours: 2,
  goal: "Formulare il problema senza una soluzione e trovare uno «spazio bianco» tra gli analoghi.",
  outcome:
    "Una scheda del problema, un Problem Statement, un HMW, una matrice di 5–10 analoghi, un registro di ricerca e 1–2 spazi bianchi.",
  theory: [
    {
      h: "Perché questa lezione: come non risolvere il problema sbagliato",
      figure: {
        kind: "contrast",
        title: "Le trappole e ciò che protegge da esse",
        bad: "Come un progetto si perde",
        good: "Che cosa facciamo in questa lezione",
        rows: [
          ["«Gli insegnanti lo trovano scomodo»", "Una scheda con i numeri"],
          ["La formulazione dice già «agente»", "Un Problem Statement senza soluzione"],
          ["«Non ci sono analoghi»", "4 tipi di analoghi e un registro di ricerca"],
          ["Perdiamo contro altri modi di fare", "Una matrice degli analoghi"],
          ["La differenza non interessa a nessuno", "Le tre condizioni di uno spazio bianco"],
        ],
      },
      p: [
        "Dopo le interviste hai citazioni e numeri, ma non ancora una formulazione chiara né un’idea di che cosa stai sfidando. Salta questa fase e il progetto prende facilmente una strada sbagliata: il team risolve il compito sbagliato oppure è sicuro di non avere concorrenti.",
      ],
      table: {
        head: ["Che cosa va storto", "Come si presenta", "Che cosa ti protegge in questa lezione"],
        rows: [
          [
            "Il problema è descritto in modo vago",
            "«Gli insegnanti lo trovano scomodo»: non è chiaro che cosa migliorare né come verificarlo",
            "Una scheda con i numeri e un Problem Statement",
          ],
          [
            "La soluzione è scelta in anticipo",
            "La formulazione contiene già «agente» o «app»",
            "Un Problem Statement senza soluzione, e un HMW",
          ],
          [
            "Sembra che non ci siano concorrenti",
            "«Nessun analogo», anche se le persone in qualche modo se la cavano già",
            "4 tipi di analoghi e un registro di ricerca",
          ],
          [
            "Il prodotto perde contro altri modi di fare",
            "Nell’analisi di CB Insights (101 startup) il 19% ha indicato come motivo concorrenti più forti",
            "Una matrice degli analoghi",
          ],
          [
            "La novità non serve a nessuno",
            "Il prodotto è diverso, ma alle persone la differenza non importa",
            "Le tre condizioni di uno spazio bianco",
          ],
        ],
      },
      rule: "Il concorrente principale spesso non è un’altra startup, ma il modo in cui la persona se la cava oggi: a mano, in Excel o per niente.",
      example:
        "Juicero vendeva uno spremiagrumi Wi-Fi da 400 dollari con buste di frutta e verdura e aveva raccolto circa 120 milioni di dollari. Nell’aprile 2017 i giornalisti di Bloomberg hanno mostrato che le buste si potevano spremere a mano. Quattro mesi dopo l’azienda ha annunciato la chiusura. L’analogo principale si è rivelato essere le mani dell’acquirente.",
    },
    {
      h: "Che cosa sono la formulazione del problema e l’analisi degli analoghi",
      figure: {
        kind: "formula",
        title: "Come l’uno nasce dall’altro",
        parts: [
          { label: "Scheda", value: "I risultati delle interviste" },
          { label: "Problem Statement", value: "Il problema in una frase" },
          { label: "HMW", value: "Una domanda «Come potremmo…»" },
          { label: "Analoghi", value: "Tutti i modi usati oggi" },
          { label: "Matrice", value: "Confronto per criteri" },
          { label: "Spazio bianco", value: "La base della novità" },
        ],
      },
      p: [
        "La formulazione del problema è una descrizione esatta di chi perde che cosa e quando. L’analisi degli analoghi è un confronto di tutti i modi in cui le persone risolvono oggi questo problema. Insieme rispondono a due domande: che cosa fa male esattamente, e in che cosa la tua soluzione potrebbe essere migliore.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Scheda del problema",
            "Tutti i risultati delle interviste in una pagina",
            "Mostra che cosa è dimostrato e che cosa è ancora una supposizione",
          ],
          [
            "Problem Statement",
            "Il problema in una frase, senza soluzione",
            "Ti impedisce di scegliere la soluzione in anticipo",
          ],
          [
            "HMW",
            "Una domanda «Come potremmo…» con più risposte possibili",
            "Apre delle opzioni invece della prima idea",
          ],
          [
            "Analogo",
            "Qualunque modo di affrontare il problema oggi, anche manuale",
            "Mostra con che cosa verrai confrontato",
          ],
          [
            "Matrice degli analoghi",
            "Una tabella: gli analoghi nelle righe, i criteri importanti per le persone nelle colonne",
            "Confronta le opzioni sui fatti, non sulla pubblicità",
          ],
          [
            "Spazio bianco",
            "Qualcosa di importante che gli analoghi non fanno o fanno male",
            "La base della novità del tuo progetto",
          ],
        ],
      },
    },
    {
      h: "Da dove partire: i 5 passi di questa lezione",
      figure: {
        kind: "route",
        title: "Il percorso della lezione: 70 minuti",
        items: [
          { title: "I risultati in una pagina", result: "Scheda del problema", tag: "15 min" },
          {
            title: "Una frase e una domanda",
            result: "Problem Statement, HMW",
            tag: "10 min",
          },
          { title: "Cercare i modi di fare", result: "Registro di ricerca", tag: "20 min" },
          { title: "Confronto", result: "Matrice degli analoghi", tag: "15 min" },
          { title: "Che cosa manca", result: "1–2 spazi bianchi", tag: "10 min" },
        ],
      },
      p: [
        "In questa lezione trasformi i risultati grezzi delle interviste in una formulazione chiara e in una mappa di ciò con cui competi. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Raccogli i risultati delle interviste in una pagina",
            "15 minuti",
            "Una scheda del problema",
          ],
          [
            "2",
            "Scrivi il problema in una frase e trasformalo in una domanda",
            "10 minuti",
            "Un Problem Statement e un HMW",
          ],
          [
            "3",
            "Cerca tutti i modi in cui il problema viene risolto oggi",
            "20 minuti",
            "Un registro di ricerca",
          ],
          [
            "4",
            "Confronta questi modi su criteri importanti",
            "15 minuti",
            "Una matrice degli analoghi",
          ],
          [
            "5",
            "Trova ciò che manca alle persone",
            "10 minuti",
            "1–2 spazi bianchi con citazioni",
          ],
        ],
      },
      rule: "Parti dagli appunti delle 3 interviste della lezione 1. A casa, mostra la formulazione a un intervistato e confronta 2 analoghi su un solo esempio.",
    },
    {
      h: "Passo 1. Raccogli i risultati in una scheda del problema",
      figure: {
        kind: "equation",
        title: "Il costo del problema per un insegnante",
        caption:
          "Frequenza × tempo per caso × numero di persone; in denaro — ore × costo di un’ora.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "40 min", label: "per serie" },
          { value: "12", label: "serie a settimana" },
          { value: "8 h", label: "a settimana" },
          { value: "5.000 ₸", label: "costo di un’ora" },
          { value: "40.000 ₸", label: "persi a settimana" },
        ],
      },
      p: [
        "Perché: dopo le interviste hai citazioni e numeri sparsi. La scheda mostra che cosa è già dimostrato e che cosa è ancora una supposizione, e tutti i passi successivi si basano su di essa.",
        "La scheda raccoglie i risultati delle interviste in una pagina. Ogni numero deve avere una fonte: un’intervista, una misurazione o un documento. Se un numero è una tua stima, dillo.",
      ],
      table: {
        head: ["Campo", "Caso guida"],
        rows: [
          [
            "Chi soffre",
            "Un insegnante di matematica delle classi 7ª–9ª che corregge le soluzioni scritte degli alunni",
          ],
          [
            "Situazione",
            "Quando gli alunni consegnano soluzioni scritte, l’insegnante deve trovare il passaggio in cui il ragionamento si è interrotto, capirne la causa e scegliere l’esercizio successivo",
          ],
          [
            "Come si fa oggi",
            "Legge la soluzione accanto a una soluzione modello e a una tabella degli errori tipici, mostra i casi difficili a un metodologo esperto",
          ],
          [
            "Perdite",
            "40 minuti × 12 serie = 8 ore a settimana (secondo gli intervistati, 3 interviste). In circa 1 serie su 10, un secondo controllo trova una causa d’errore sfuggita (secondo gli intervistati, interviste 1 e 3)",
          ],
          [
            "Causa di fondo",
            "La mappa degli errori tipici non è scritta da nessuna parte; il controllo automatico vede la risposta, non il ragionamento",
          ],
          [
            "Prove",
            "3 interviste, 2 esempi del processo. «Il controllo automatico mette una croce, e io comunque rileggo la soluzione con i miei occhi» (intervista 2)",
          ],
          [
            "Successo: prima → dopo",
            "40 minuti per serie → sensibilmente meno, senza più errori sfuggiti di adesso. I numeri esatti arriveranno con l’ipotesi (lezione 3)",
          ],
        ],
      },
      rule: "Calcola le perdite così: frequenza × tempo per caso × numero di persone. In denaro — ore × costo di un’ora. Nel caso: 8 ore × 5.000 ₸ = 40.000 ₸ a settimana per insegnante.",
    },
    {
      h: "Passo 2. Scrivi il problema in una frase (Problem Statement)",
      figure: {
        kind: "formula",
        title: "Il Problem Statement scomposto",
        parts: [
          { label: "Chi", value: "Un insegnante di matematica" },
          { label: "Quando", value: "Corregge soluzioni scritte" },
          {
            label: "Che cosa ostacola",
            value: "Cerca a mano dove si è interrotto il ragionamento",
          },
          { label: "Conseguenza", value: "40 minuti ogni 10 elaborati e 1 errore sfuggito su 10" },
        ],
      },
      p: [
        "Perché: una sola frase ti costringe a scegliere ciò che conta. Se il problema non sta in una frase, non hai ancora capito che cosa stai risolvendo esattamente.",
        "Il problema in una frase: chi → quando → che cosa ostacola → conseguenza. Non deve contenere alcuna soluzione: appena ne compare una, smetti di confrontare le opzioni e scegli la tua in anticipo. Verifica la formulazione:",
      ],
      list: [
        "Nessuna parola che indichi una soluzione: IA, agente, bot, app, piattaforma, automatizzare.",
        "C’è un numero verificabile.",
        "Un intervistato che la legge dirà: «Sì, parla di me.»",
      ],
      table: {
        head: ["Male", "Che cosa non va"],
        rows: [
          [
            "«Serve un agente IA per controllare i lavori»",
            "È una soluzione; non c’è nessuna perdita",
          ],
          [
            "«Gli insegnanti non hanno un sistema comodo»",
            "Una soluzione travestita: l’assenza di un sistema non è ancora una perdita",
          ],
          [
            "«Gli insegnanti passano molto tempo a correggere»",
            "Nessuna situazione e nessun numero; non si può verificare",
          ],
        ],
      },
      example:
        "Quando corregge soluzioni scritte, un insegnante di matematica cerca a mano dove si è interrotto il ragionamento di ogni alunno, impiega circa 40 minuti per una serie di 10 elaborati e in circa 1 caso su 10 si lascia sfuggire la causa di un errore.",
    },
    {
      h: "Passo 2. Trasforma il problema in una domanda (HMW)",
      figure: {
        kind: "outcomes",
        title: "Quale domanda HMW va bene",
        items: [
          {
            title: "Troppo stretta",
            text: "«Come aggiungiamo un pulsante di controllo in Word?» — la soluzione è già scelta",
            tone: "stop",
          },
          {
            title: "Troppo ampia",
            text: "«Come miglioriamo il lavoro degli insegnanti?» — il risultato non si può verificare",
            tone: "stop",
          },
          {
            title: "Va bene",
            text: "«Come potremmo ridurre il tempo di correzione senza perdere più cause di errore?»",
            tone: "go",
          },
        ],
      },
      p: [
        "Perché: un problema descrive che cosa non va, e una domanda apre modi per migliorare le cose. La tecnica How Might We fu usata per la prima volta da Min Basadur alla Procter & Gamble negli anni Settanta e poi diffusa dallo studio di design IDEO.",
        "«Come potremmo…» trasforma il problema in una domanda con più risposte. Ti protegge dalla prima idea che viene in mente. Scrivi 3–5 varianti e scegline una.",
      ],
      table: {
        head: ["Formulazione", "Valutazione"],
        rows: [
          [
            "Come aggiungiamo un pulsante di controllo in Word?",
            "Troppo stretta: la soluzione è già scelta",
          ],
          [
            "Come miglioriamo il lavoro degli insegnanti?",
            "Troppo ampia: il risultato non si può verificare",
          ],
          [
            "Come potremmo ridurre il tempo di correzione senza aumentare il numero di cause d’errore sfuggite?",
            "Va bene: c’è un obiettivo e un vincolo, e più risposte possibili",
          ],
        ],
      },
    },
    {
      h: "Passo 3. Capisci che cosa conta come analogo",
      figure: {
        kind: "cards",
        title: "4 tipi di analoghi",
        items: [
          {
            title: "Diretto",
            text: "Un prodotto fatto proprio per questo compito",
            note: "Un tutor IA straniero",
          },
          {
            title: "Indiretto",
            text: "Uno strumento generico adattato al compito",
            note: "Controllo automatico, chat IA",
          },
          {
            title: "Manuale",
            text: "Il tuo processo o il lavoro di qualcun altro",
            note: "Excel, un collega metodologo",
          },
          {
            title: "Non fare nulla",
            text: "Non cambiare niente e accettare le perdite",
            note: "Guardare solo la risposta",
          },
        ],
      },
      p: [
        "Perché: un analogo è qualunque modo di risolvere il problema oggi, non solo un prodotto simile. Se ti confronti solo con i servizi, ti sfuggirà il rivale principale: l’abitudine.",
        "L’utente non ti confronta con il mercato, ma con ciò che fa oggi. Spesso il concorrente principale è il solito Excel o la decisione di non cambiare niente. Per questo la matrice deve includere almeno 3 dei 4 tipi di analoghi.",
      ],
      table: {
        head: ["Tipo", "Che cos’è", "Nel caso guida"],
        rows: [
          [
            "Diretto",
            "Un prodotto fatto proprio per questo compito",
            "Un tutor IA di matematica straniero",
          ],
          [
            "Indiretto",
            "Uno strumento generico adattato al compito",
            "Controllo automatico dei test con la griglia delle risposte, una chat IA generica",
          ],
          [
            "Manuale",
            "Il tuo processo o il lavoro di qualcun altro",
            "Una tabella degli errori tipici in Excel, un collega metodologo",
          ],
          [
            "Non fare nulla",
            "Non cambiare niente e accettare le perdite",
            "Guardare solo la risposta, senza leggere lo svolgimento",
          ],
        ],
      },
    },
    {
      h: "Passo 3. Trova analoghi in fonti diverse",
      figure: {
        kind: "cards",
        title: "Cinque tipi di fonti di analoghi",
        items: [
          {
            title: "Prodotti",
            text: "Motori di ricerca, Product Hunt, G2",
            note: "Che cosa si vende",
          },
          { title: "Codice e modelli", text: "GitHub, Hugging Face", note: "Che cosa si può costruire" },
          {
            title: "Brevetti",
            text: "PATENTSCOPE, Espacenet, NIIP",
            note: "Che cosa è già protetto",
          },
          { title: "Articoli", text: "Google Scholar", note: "Che cosa è stato verificato" },
          {
            title: "Persone",
            text: "Intervistati e chat professionali",
            note: "Che cosa si usa davvero",
          },
        ],
      },
      p: [
        "Perché: un solo motore di ricerca mostra per primo ciò che è ben promosso. Brevetti, articoli e conversazioni con le persone trovano ciò che non sta in prima pagina.",
        "Scrivi almeno 5 query in russo, kazako e inglese: per compito («analisi degli errori nella soluzione di un alunno»), per ruolo («strumenti per insegnanti di matematica»), per categoria («AI math tutor error diagnosis»). Poi controlla diversi tipi di fonti.",
      ],
      table: {
        head: ["Che cosa cerchiamo", "Dove"],
        rows: [
          ["Prodotti", "Motori di ricerca, Product Hunt, G2, Capterra"],
          ["Codice e modelli", "GitHub, Hugging Face"],
          [
            "Brevetti",
            "WIPO PATENTSCOPE, Espacenet, Google Patents, i registri statali del NIIP (Kazakistan)",
          ],
          ["Articoli", "Google Scholar"],
          [
            "Che cosa usano davvero le persone",
            "Intervistati e chat professionali: «Che cosa ha usato e perché ha smesso?»",
          ],
        ],
      },
      rule: "Fermati quando hai controllato almeno 3 tipi di fonti e 3 query di fila non hanno portato nuove opzioni.",
    },
    {
      h: "Passo 3. Tieni un registro di ricerca",
      figure: {
        kind: "funnel",
        title: "Il registro di ricerca del caso guida",
        caption:
          "4 fonti nel registro; 6 analoghi sono entrati nella matrice dopo il controllo del loro sito e della documentazione.",
        items: [
          { value: 36, label: "trovati con 4 query" },
          { value: 9, label: "adatti al compito" },
          { value: 6, label: "entrati nella matrice" },
        ],
      },
      p: [
        "Perché: senza una traccia scritta nessuno, nemmeno tu, può verificare che hai cercato davvero.",
        "«Non ci sono analoghi» significa quasi sempre «abbiamo cercato male», quindi senza registro una conclusione del genere non viene accettata. Il registro mostra dove e come hai cercato, così che qualcun altro possa ripetere la ricerca. Tienilo mentre cerchi: dopo non riuscirai a ricostruirlo.",
      ],
      table: {
        head: ["Data", "Fonte", "Query", "Trovati", "Pertinenti", "Conclusione"],
        rows: [
          [
            "12.11",
            "Google",
            "разбор ошибок в решении ученика",
            "10",
            "2",
            "App di esercitazione e controllo automatico delle risposte, nessuna analisi del ragionamento",
          ],
          [
            "12.11",
            "G2",
            "math error diagnosis software",
            "15",
            "3",
            "Analoghi diretti, interfaccia in inglese",
          ],
          [
            "12.11",
            "Google Patents",
            "student reasoning error detection",
            "8",
            "1",
            "Un metodo vicino; russo e kazako non indicati",
          ],
          [
            "12.11",
            "Interviste 1–3",
            "«Che cosa ha usato?»",
            "3",
            "3",
            "Una tabella degli errori in Excel, un collega metodologo, una chat IA generica",
          ],
        ],
      },
      rule: "Non mettere un analogo nella matrice finché non hai aperto il suo sito o la sua documentazione: l’IA può inventare sia un prodotto sia una funzione.",
    },
    {
      h: "Passo 4. Confronta gli analoghi in una matrice",
      figure: {
        kind: "matrix",
        title: "La matrice degli analoghi del caso guida",
        legend:
          "+ bene · ± in parte · − male · ? non verificabile. Non esiste un modo rapido che veda la causa di un errore e tuteli la privacy.",
        head: [
          "Analogo",
          "Velocità",
          "Causa dell’errore",
          "Russo e kazako",
          "Mappa degli errori",
          "Privacy",
        ],
        rows: [
          { name: "Excel e lettura", cells: ["−", "+", "+", "±", "+"] },
          { name: "Collega metodologo", cells: ["−", "+", "+", "+", "+"] },
          { name: "Controllo con griglia", cells: ["+", "−", "+", "−", "+"] },
          { name: "Tutor IA straniero", cells: ["+", "+", "?", "±", "±"] },
          { name: "Chat IA generica", cells: ["±", "±", "+", "−", "−"] },
          { name: "Solo la risposta", cells: ["+", "−", "+", "−", "+"] },
        ],
      },
      p: [
        "Perché: un elenco di nomi non spiega niente. Una tabella mette tutti i modi alla pari e mostra chi è forte in che cosa.",
      ],
      list: [
        "5–10 righe sono gli analoghi, 4–7 colonne sono i criteri.",
        "Prendi i criteri dalle interviste: ciò che le persone hanno definito importante. Non sceglierli su misura per la tua idea.",
        "Punteggi: «+» bene, «±» in parte, «−» male, «?» non verificabile. Ogni punteggio ha una fonte: verificato da noi, documentazione, recensione.",
        "Prova i 2 analoghi più forti sullo stesso esempio sintetico: così li confronti nella pratica, non in base alla loro pubblicità.",
      ],
      table: {
        head: [
          "Analogo",
          "Velocità",
          "Causa dell’errore",
          "Russo e kazako",
          "Mappa degli errori",
          "Privacy",
        ],
        rows: [
          ["Una tabella degli errori in Excel e la lettura", "−", "+", "+", "±", "+"],
          ["Collega metodologo", "−", "+", "+", "+", "+"],
          ["Controllo automatico con la griglia delle risposte", "+", "−", "+", "−", "+"],
          ["Tutor IA straniero", "+", "+", "?", "±", "±"],
          ["Chat IA generica", "±", "±", "+", "−", "−"],
          ["Guardare solo la risposta", "+", "−", "+", "−", "+"],
        ],
      },
    },
    {
      h: "Passo 5. Trova lo «spazio bianco»: tre condizioni",
      figure: {
        kind: "venn",
        title: "Lo spazio bianco è dove si incontrano tre condizioni",
        center: "Spazio bianco",
        items: [
          { title: "Debole per tutti", text: "Nessun analogo lo copre" },
          {
            title: "Importante per le persone",
            text: "Almeno 2 intervistati l’hanno detto da soli, con citazioni",
          },
          { title: "Alla tua portata", text: "Si può costruire e verificare durante il corso" },
        ],
      },
      p: [
        "Perché: uno spazio bianco suggerisce in che cosa il tuo progetto potrebbe essere più utile di ciò che esiste già. Su di esso si costruisce poi la dichiarazione di novità.",
        "Uno spazio bianco è ciò che gli analoghi non fanno o fanno male. Può essere un criterio o una combinazione. Non ogni lacuna è un’opportunità, quindi verifica tre condizioni:",
      ],
      list: [
        "Debole per tutti: nessun analogo lo copre.",
        "Importante per le persone: almeno 2 intervistati l’hanno detto da soli, e ci sono citazioni.",
        "Alla tua portata: si può costruire e verificare durante il corso.",
      ],
      rule: "Fai la domanda scomoda: perché questo spazio è ancora vuoto? Forse il mercato è piccolo, il compito è più difficile di quanto sembri, oppure non serve a nessuno. Annota la risposta come rischio e verificala nella sperimentazione.",
      example:
        "Nella matrice qui sopra i modi rapidi o non vedono la causa di un errore, o ignorano la mappa degli errori e mandano il lavoro a un servizio esterno, mentre quelli che tengono conto di tutto ciò sono lenti. Citazioni: «Non si può incollare un elaborato in una chat, ci sono il nome e la classe del bambino» (intervista 2); «Il libro di testo è uno solo, ma ogni classe fa i suoi errori» (intervista 3).",
    },
  ],
  terms: [
    ["Problem Statement", "Chi → quando → che cosa ostacola → conseguenza, senza soluzione"],
    [
      "Scheda del problema",
      "Chi soffre, la situazione, come si fa oggi, le perdite in numeri, la causa, le prove, il successo",
    ],
    ["HMW", "How Might We — una domanda «Come potremmo…» che ammette più soluzioni"],
    [
      "Analogo",
      "Qualunque modo di risolvere il problema oggi, compresi il lavoro manuale e il non fare nulla",
    ],
    [
      "Matrice degli analoghi",
      "5–10 analoghi × 4–7 criteri dalle interviste; ogni punteggio ha una fonte",
    ],
    [
      "«Spazio bianco»",
      "Ciò che gli analoghi non fanno o fanno male e che conta per le persone; la base della novità",
    ],
    ["Registro di ricerca", "Dove hai cercato, con quali query, quando e che cosa hai trovato"],
  ],
  templates: [
    {
      name: "Scheda del problema",
      body: "Chi soffre: [ruolo]\nSituazione: quando [condizione], deve [compito]\nCome si fa oggi: [passaggi, strumenti]\nPerdite: [numeri e fonte di ciascuno]\nCausa di fondo: [dai 5 perché]\nProve: [N interviste, citazioni]\nSuccesso: prima [valore] → dopo [valore]",
    },
    {
      name: "Problem Statement",
      body: "[Chi], quando [situazione], [come fa oggi], perde [numero: tempo, denaro, qualità] e di conseguenza [conseguenza].",
    },
    {
      name: "Registro di ricerca",
      body: "Data | Fonte | Query | Trovati | Pertinenti | Conclusione",
    },
    {
      name: "Matrice degli analoghi",
      body: "Analogo | Tipo | Criterio 1 | Criterio 2 | Criterio 3 | Criterio 4 | Criterio 5 | Fonte dei punteggi\nPunteggi: + bene, ± in parte, − male, ? non verificabile",
    },
    {
      name: "Prompt: trovare analoghi",
      body: "Problema: [Problem Statement].\nProponi 15 query di ricerca in russo, kazako e inglese: per compito, per ruolo e per categoria di prodotto. Poi suggerisci quali modi diretti, indiretti e manuali di risolverlo vale la pena verificare. Non nominare un prodotto se non sei sicuro che esista. Verificherò io ogni opzione.",
    },
  ],
  practice: {
    title: "Scheda, matrice, registro",
    minutes: 70,
    steps: [
      "Passo 1. Compila la scheda del problema con i numeri e le citazioni delle interviste. Indica la fonte accanto a ogni numero. (15 min)",
      "Passo 2. Scrivi un Problem Statement e verificalo con i 3 punti. Scrivi 3 varianti di HMW e scegline una. (10 min)",
      "Passo 3. Scrivi 5 query, cerca in almeno 3 tipi di fonti e tieni il registro mentre cerchi. (20 min)",
      "Passo 4. Costruisci la matrice: almeno 5 analoghi di 3 tipi e 5 criteri dalle interviste. Indica la fonte dei punteggi. (15 min)",
      "Passo 5. Individua 1–2 spazi bianchi, verifica le 3 condizioni, sostienili con citazioni e spiega perché questo spazio è vuoto. (10 min)",
    ],
    deliverable:
      "Una scheda del problema, un Problem Statement, un HMW, una matrice degli analoghi e un registro di ricerca.",
  },
  homework: [
    "Passo 4. Prova i 2 analoghi più forti su un solo esempio sintetico e affina i punteggi nella matrice.",
    "Passo 2. Mostra il Problem Statement a uno degli intervistati. Se non riconosce la sua situazione, correggi la formulazione.",
  ],
  checklist: [
    "Ogni numero della scheda ha una fonte; le stime sono segnalate.",
    "Il Problem Statement non contiene soluzioni e ha un numero verificabile.",
    "L’HMW ammette più di una soluzione.",
    "La matrice ha almeno 5 analoghi di 3 tipi, tra cui un modo manuale o il non fare nulla.",
    "I criteri vengono dalle interviste; ogni punteggio ha una fonte.",
    "Il registro riporta data, fonte, query e conclusione; sono stati controllati almeno 3 tipi di fonti.",
    "Lo spazio bianco soddisfa le 3 condizioni ed è sostenuto da almeno 2 citazioni.",
  ],
  mistakes: [
    "Scrivere «non ci sono analoghi». Di solito significa che hai cercato solo servizi o hai usato una sola query.",
    "Confrontarsi solo con i servizi di IA. Aggiungi il lavoro manuale e il non fare nulla.",
    "Scegliere i criteri su misura per la tua idea. Prendili dalle interviste.",
    "Indicare perdite senza numeri e senza fonti.",
    "Fidarsi senza verificare di un elenco di analoghi prodotto dall’IA: può inventare sia un prodotto sia una funzione.",
  ],
  quiz: [
    {
      q: "Quale di questi è un Problem Statement corretto?",
      options: [
        "I recruiter hanno bisogno di un agente IA che selezioni i CV da solo e faccia risparmiare ore di lavoro",
        "Un recruiter passa 2 ore al giorno nella prima selezione dei CV e si lascia sfuggire candidati forti",
        "I recruiter non hanno un sistema di selezione comodo, quindi la qualità delle assunzioni ne risente",
      ],
      correct: 1,
      why: "Contiene chi, la situazione, la perdita e la conseguenza, e nessuna soluzione. «Nessun sistema» è una soluzione travestita.",
    },
    {
      q: "Quale formulazione HMW va meglio?",
      options: [
        "Come potremmo integrare un agente IA nel sistema di selezione del personale?",
        "Come potremmo rendere il lavoro dei recruiter migliore e più efficiente?",
        "Come potremmo ridurre il tempo della prima selezione senza perdere candidati forti?",
      ],
      correct: 2,
      why: "C’è un obiettivo e un vincolo, e le risposte possono essere diverse. La variante con l’agente ha già scelto la soluzione, e «migliore e più efficiente» non si può verificare.",
    },
    {
      q: "Gli intervistati non usano alcun servizio e fanno tutto a mano. Che cosa va nella matrice?",
      options: [
        "Il lavoro manuale e gli altri modi che hai trovato",
        "Niente: nessun servizio significa nessun analogo",
        "Solo servizi stranieri che non usano",
      ],
      correct: 0,
      why: "Anche il lavoro manuale è un analogo, ed è proprio con esso che l’utente ti confronterà per primo.",
    },
    {
      q: "Hai controllato una sola query su Google e non hai trovato niente. Puoi scrivere «non ci sono analoghi»?",
      options: [
        "Sì, se indichi la data della ricerca",
        "No: servono query diverse, diversi tipi di fonti e un registro",
        "Sì, se nessuno degli intervistati ha nominato un analogo",
      ],
      correct: 1,
      why: "Una sola query non dimostra niente. La conclusione è accettata solo se la ricerca si può ripetere dal registro.",
    },
    {
      q: "Tutti gli analoghi sono deboli su un criterio, ma nessun intervistato l’ha menzionato. È uno spazio bianco?",
      options: [
        "Non ancora: la sua importanza per le persone non è confermata",
        "Sì: tutti gli analoghi sono deboli su questo criterio",
        "Sì, se questo criterio è facile da realizzare",
      ],
      correct: 0,
      why: "Una lacuna diventa un’opportunità solo se conta per le persone. Torna dagli intervistati e chiedi di casi in cui ha creato problemi.",
    },
    {
      q: "Una chat IA ha prodotto 10 analoghi con la descrizione delle loro funzioni. E adesso?",
      options: [
        "Riportare l’elenco nella matrice: si fa prima",
        "Tenere solo quelli che sembrano convincenti",
        "Aprire il sito di ciascuno, verificare le funzioni e annotarlo nel registro",
      ],
      correct: 2,
      why: "Un modello può inventare sia un prodotto sia una funzione. Nella matrice entra solo ciò che hai verificato.",
    },
  ],
};
