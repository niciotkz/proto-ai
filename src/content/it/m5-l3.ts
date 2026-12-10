import type { Lesson } from "../types";

export const lesson3: Lesson = {
  id: "m5-l3",
  num: 18,
  title: "Commercializzazione, lancio e piano a 90 giorni",
  hours: 2,
  goal: "Passare dal modello all’azione: commercializzazione, diritti, candidatura, demo, piano.",
  outcome:
    "Una valutazione del progetto secondo i criteri di commercializzazione del Kazakistan, un registro dei diritti, un passaporto della candidatura e un piano a 90 giorni con criteri di stop.",
  theory: [
    {
      h: "Perché questa lezione: la strada dal prototipo al mercato richiede un piano",
      figure: {
        kind: "stages",
        title: "Il livello di maturità tecnologica del caso",
        here: "Il caso oggi",
        current: 2,
        items: [
          { title: "TRL 1–2", text: "Idea e concetto" },
          { title: "TRL 3–5", text: "Modello e MVP" },
          { title: "TRL 6", text: "Il prototipo ha superato la sperimentazione" },
          { title: "TRL 7", text: "Un pilota presso un cliente" },
          { title: "TRL 8–9", text: "Un prodotto con clienti" },
        ],
      },
      p: [
        "Il modello è calcolato e il pitch è costruito. Ora bisogna decidere in che modo, concretamente, il risultato arriverà sul mercato: una licenza, una startup o un’implementazione interna; a chi appartengono i diritti; quali programmi di supporto sono adatti; e che cosa fare nei prossimi 90 giorni.",
        "Di seguito le regole del Kazakistan in vigore a novembre 2026. Sono un riferimento, non una consulenza legale: le condizioni dei programmi cambiano, quindi verifica ciascuna sulla pagina ufficiale.",
      ],
      rule: "Non gonfiare il livello di maturità: viene verificato durante la valutazione. Pubblicazioni, titoli di protezione e documentazione servono da conferma.",
      example:
        "La NASA ha inventato la scala TRL negli anni ’70 per distinguere una tecnologia che funziona in laboratorio da una che si può mandare in volo. Oggi progetti e finanziamenti vengono valutati con questa scala in tutto il mondo, anche in Kazakistan.",
    },
    {
      h: "Che cosa sono la commercializzazione, il TRL, un registro dei diritti e un passaporto della candidatura",
      figure: {
        kind: "formula",
        title: "Il passaporto di lancio",
        parts: [
          { label: "Via", value: "Licenza, startup, implementazione" },
          { label: "TRL", value: "Con una conferma" },
          { label: "Criteri", value: "8 punteggi da 1 a 9" },
          { label: "Diritti", value: "Un registro" },
          { label: "Piano", value: "90 giorni con una regola di stop" },
        ],
      },
      p: [
        "Le parole nuove della lezione rispondono a una sola domanda: che cosa bisogna decidere e mettere per iscritto perché il risultato arrivi sul mercato in modo legale e realistico?",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Commercializzazione",
            "Applicare i risultati della ricerca per portarli sul mercato e ricavarne un reddito",
            "Per scegliere una via verso il mercato",
          ],
          [
            "TRL",
            "Il livello di maturità tecnologica, una scala da 1 a 9",
            "Lo chiedono i finanziamenti e le valutazioni",
          ],
          [
            "Ufficio di trasferimento tecnologico",
            "La struttura dell’università che se ne occupa",
            "Il primo posto dove chiedere dei diritti",
          ],
          [
            "Registro dei diritti",
            "Che cosa è tuo, che cosa è di altri, e su quale base",
            "Lo chiederanno un partner e un programma",
          ],
          [
            "Passaporto della candidatura",
            "Una metrica — una versione — una fonte",
            "Le cifre non divergono tra un documento e l’altro",
          ],
          [
            "Criterio di stop",
            "Una condizione per rivedere il piano",
            "Non passare mesi su ciò che non funziona",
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
          { title: "Decisioni", result: "Che cosa serve adesso", tag: "5 min" },
          { title: "Via e TRL", result: "Metodo e livello", tag: "10 min" },
          { title: "Criteri", result: "8 punteggi con conferma", tag: "15 min" },
          { title: "Diritti", result: "Un registro dei diritti", tag: "10 min" },
          {
            title: "Programma e piano",
            result: "Passaporto della candidatura, 90 giorni",
            tag: "20 min",
          },
        ],
      },
      p: ["In questa lezione componi un passaporto di lancio. L’intero percorso ha 5 passi."],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Decidi se adesso servono una registrazione, uno status e un programma",
            "5 minuti",
            "Un elenco di decisioni",
          ],
          [
            "2",
            "Scegli un metodo di commercializzazione e determina il TRL",
            "10 minuti",
            "Via e livello",
          ],
          [
            "3",
            "Dai un punteggio al progetto secondo gli 8 criteri della valutazione",
            "15 minuti",
            "Un’autovalutazione",
          ],
          ["4", "Compila un registro dei diritti", "10 minuti", "Un registro"],
          [
            "5",
            "Scegli un programma e scrivi un piano a 90 giorni",
            "20 minuti",
            "Un passaporto della candidatura e un piano",
          ],
        ],
      },
      rule: "Comincia dal criterio più debole: il piano a 90 giorni deve colmare proprio quello.",
    },
    {
      h: "Passo 1. Distingui tre decisioni",
      figure: {
        kind: "cards",
        title: "Tre decisioni diverse",
        items: [
          {
            title: "Registrazione",
            text: "Impresa individuale (IP) o TOO (≈ S.r.l.)",
            note: "Quando arrivano i soldi",
          },
          {
            title: "Status",
            text: "Per esempio, partecipante di Astana Hub",
            note: "Quando il reddito viene dall’IT",
          },
          {
            title: "Programma",
            text: "Un acceleratore o un finanziamento",
            note: "Quando servono mentor o denaro",
          },
        ],
      },
      p: [
        "Perché: si confondono spesso, anche se ognuna ha i propri requisiti e nessuna sostituisce le altre.",
      ],
      table: {
        head: ["Decisione", "Che cos’è", "Quando serve"],
        rows: [
          [
            "Registrazione di un’impresa",
            "Un’impresa individuale (IP) o una società a responsabilità limitata (TOO)",
            "Quando compaiono soldi e contratti",
          ],
          [
            "Status",
            "Per esempio, partecipante di Astana Hub: un’azienda del Kazakistan con almeno il 90% del reddito da attività prioritarie",
            "Quando il reddito principale viene da un prodotto IT",
          ],
          [
            "Ingresso in un programma",
            "Un acceleratore, un finanziamento",
            "Quando servono mentor, clienti o denaro",
          ],
        ],
      },
    },
    {
      h: "Passo 1. Decidi quando e come registrarti",
      figure: {
        kind: "contrast",
        title: "IP e TOO",
        bad: "IP (impresa individuale)",
        good: "TOO (≈ S.r.l.)",
        rows: [
          ["Più semplice ed economica da gestire", "Più adempimenti"],
          ["Rispondi con il tuo patrimonio personale", "Una persona giuridica separata"],
          ["Difficile dividere le quote", "Le quote si possono dividere"],
          ["Una sola persona, contratti piccoli", "Soci, investitori, clienti aziendali"],
        ],
      },
      p: [
        "Perché: registrarsi troppo presto significa adempimenti inutili; troppo tardi significa un contratto perso.",
        "I fattori scatenanti: un pilota a pagamento, un contratto con un’organizzazione, un finanziamento, un’assunzione, un investimento. Prima di allora la registrazione non è obbligatoria. Si fa tramite eGov.kz.",
        "Dal 1° gennaio 2026 è in vigore un nuovo Codice tributario, quindi gli articoli più vecchi sulle tasse potrebbero essere superati. Scegli il regime fiscale insieme a un commercialista.",
      ],
    },
    {
      h: "Passo 2. Scegli un metodo di commercializzazione",
      figure: {
        kind: "cards",
        title: "Quattro metodi (legge n. 103-VIII, art. 42)",
        items: [
          {
            title: "Licenza",
            text: "Il diritto d’uso a pagamento",
            note: "I diritti restano a te",
          },
          {
            title: "Cessione dei diritti",
            text: "Vendere i diritti per intero",
            note: "Se non lo svilupperai tu",
          },
          { title: "Startup", text: "Una nuova azienda", note: "Team e domanda" },
          {
            title: "Produzione propria",
            text: "L’università lo applica da sé",
            note: "Il risultato serve internamente",
          },
        ],
      },
      p: [
        "Perché: il metodo determina con chi tratti, che cosa formalizzi e quanto riceve l’autore.",
        "La commercializzazione è l’applicazione pratica dei risultati della ricerca per portare sul mercato beni, processi e servizi nuovi o migliorati e ricavarne un reddito. Il documento principale è la legge del Kazakistan n. 103-VIII «Sulla politica scientifica e tecnologica» (2024). Ha sostituito la legge specifica sulla commercializzazione n. 381-V, quindi i materiali che citano la vecchia legge potrebbero essere superati.",
      ],
      table: {
        head: ["Metodo (art. 42)", "Che cos’è", "Quando è adatto"],
        rows: [
          [
            "Licenza",
            "Il diritto di usare il risultato a pagamento; i diritti stessi restano a te",
            "C’è un’azienda pronta a implementarlo",
          ],
          [
            "Cessione dei diritti",
            "Vendere i diritti esclusivi per intero",
            "Non intendi sviluppare il prodotto da te",
          ],
          [
            "Startup",
            "Una nuova azienda costruita sul risultato",
            "Ci sono un team e una domanda confermata",
          ],
          [
            "Produzione propria",
            "L’organizzazione applica da sé il risultato",
            "Il risultato serve all’università o all’azienda stessa",
          ],
        ],
      },
      example:
        "L’agente che corregge le soluzioni degli alunni potrebbe essere dato in licenza a una rete di scuole oppure sviluppato come abbonamento nella tua startup.",
    },
    {
      h: "Passo 2. Determina il TRL onestamente",
      figure: {
        kind: "outcomes",
        title: "Come si conferma un livello",
        items: [
          {
            title: "Confermato",
            text: "Un rapporto della sperimentazione, una pubblicazione, una documentazione",
            tone: "go",
          },
          { title: "In parte", text: "Funziona solo sui tuoi dati", tone: "change" },
          {
            title: "Gonfiato",
            text: "Un livello più alto dei criteri soddisfatti",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: il TRL mostra quanto uno sviluppo è vicino al mercato. In Kazakistan si determina con la metodologia del decreto n. 8 del 10 gennaio 2025, che ha una tabella 2 separata per le scienze sociali e umane, l’istruzione e le arti. Un livello conta come raggiunto solo se i suoi criteri sono soddisfatti per intero.",
      ],
      table: {
        head: ["TRL", "Che cosa significa", "Nel caso del corso (riferimento)"],
        rows: [
          [
            "1–2",
            "L’idea e il concetto sono formulati; gli ambiti di applicazione sono chiari",
            "Il Passaporto del problema",
          ],
          [
            "3–4",
            "È stato costruito un modello; le caratteristiche chiave e il funzionamento sono stati testati",
            "Uno scenario end-to-end con uno stub, i primi test",
          ],
          [
            "5",
            "Il funzionamento è dimostrato su un modello dettagliato, in condizioni vicine a quelle reali",
            "L’MVP sul set di riferimento",
          ],
          [
            "6",
            "Il funzionamento è dimostrato su un prototipo in scala reale, in condizioni realistiche",
            "Il prototipo finale ha superato la sperimentazione con gli insegnanti",
          ],
          [
            "7",
            "Il prototipo funziona all’interno di sistemi in esercizio, in condizioni reali",
            "Un pilota in una scuola privata",
          ],
          [
            "8",
            "Un prodotto reale è stato testato nelle condizioni d’uso previste",
            "Una versione finita con i primi clienti",
          ],
          [
            "9",
            "La tecnologia è dimostrata nella forma finale; si sta decidendo il lancio",
            "Il prodotto è pronto per la vendita",
          ],
        ],
      },
      rule: "Non gonfiare il livello: viene verificato durante la valutazione statale. Pubblicazioni, titoli di protezione e documentazione servono da conferma.",
    },
    {
      h: "Passo 3. Dai un punteggio al progetto secondo i criteri della valutazione",
      figure: {
        kind: "scores",
        title: "L’autovalutazione del caso (esempio), da 1 a 9",
        max: 9,
        mark: 5,
        markLabel: "Riferimento per una candidatura",
        items: [
          { name: "Rilevanza", score: 6, verdict: "Passaporto del problema, mercato", pass: true },
          {
            name: "Potenziale scientifico e tecnico",
            score: 6,
            verdict: "Novità confermata nel modulo M3",
            pass: true,
          },
          {
            name: "Prontezza alla commercializzazione",
            score: 4,
            verdict: "Nessun pilota presso un cliente",
          },
          { name: "Rischi", score: 5, verdict: "C’è una mappa dei rischi", pass: true },
          { name: "Ricerca di mercato", score: 4, verdict: "3 interviste con acquirenti" },
          {
            name: "Indicatori economici",
            score: 5,
            verdict: "Unit economics calcolata",
            pass: true,
          },
          { name: "Piano finanziario", score: 3, verdict: "Nessun budget" },
          { name: "Cofinanziamento", score: 1, verdict: "Nessun partner" },
        ],
      },
      p: [
        "Perché: i progetti che chiedono un finanziamento statale passano una valutazione tecnologica e una economica (di marketing) secondo il decreto n. 517 del 7 novembre 2024. Ogni voce riceve un punteggio da 1 a 9. La decisione sul finanziamento spetta al Consiglio scientifico nazionale.",
        "Questi criteri sono utili anche senza un finanziamento: sono un elenco di domande già pronto per qualsiasi progetto. I punteggi più bassi mostrano che cosa fare nei prossimi 90 giorni.",
      ],
      table: {
        head: ["Valutazione", "Criterio", "Che cosa si verifica", "Che cosa prendere dal corso"],
        rows: [
          [
            "Tecnologica",
            "Rilevanza",
            "L’importanza per l’economia mondiale e nazionale, la coerenza con le priorità",
            "Il Passaporto del problema, la stima del mercato",
          ],
          [
            "Tecnologica",
            "Potenziale scientifico e tecnico",
            "La novità, il confronto con gli analoghi, la fattibilità",
            "La matrice degli analoghi, la dichiarazione di novità",
          ],
          [
            "Tecnologica",
            "Prontezza alla commercializzazione",
            "La raggiungibilità dell’obiettivo, la competenza del team, le risorse materiali",
            "Il rapporto della sperimentazione, il prototipo, il team",
          ],
          [
            "Tecnologica",
            "Rischi",
            "I rischi tecnici e produttivi",
            "La mappa dei rischi",
          ],
          [
            "Economica",
            "Ricerca di mercato",
            "La domanda delle imprese, i consumatori, il mercato obiettivo, una dimensione del mercato confermata, i vantaggi",
            "Interviste, TAM/SAM/SOM, lettere d’intenti",
          ],
          [
            "Economica",
            "Indicatori economici",
            "Il modello di business, il costo e il prezzo, la dimensione del team, le materie prime e le forniture",
            "Lean Canvas, unit economics",
          ],
          [
            "Economica",
            "Piano finanziario",
            "La giustificazione dell’importo richiesto e il budget",
            "Il piano a 90 giorni, il budget",
          ],
          [
            "Economica",
            "Cofinanziamento",
            "1 punto per ogni 3% di cofinanziamento, fino a 9",
            "Un contratto con un partner",
          ],
        ],
      },
    },
    {
      h: "Passo 4. Stabilisci a chi appartengono i diritti",
      figure: {
        kind: "equation",
        title: "Il minimo dell’autore in caso di licenza (legge n. 103-VIII, art. 49)",
        items: [
          { value: "Importo del contratto", label: "royalty comprese" },
          { value: "30%", label: "almeno" },
          { value: "All’autore", label: "se i diritti sono del datore di lavoro" },
        ],
        ops: ["×", "="],
      },
      p: [
        "Perché: il compenso dell’autore dipende da chi detiene i diritti, quindi risolvi la questione all’inizio del progetto. Gli articoli qui sotto sono della legge n. 103-VIII.",
      ],
      table: {
        head: ["Situazione", "Che cosa è previsto", "Articolo"],
        rows: [
          [
            "Il risultato è stato creato con fondi pubblici",
            "I diritti appartengono all’ente di ricerca, salvo diversa previsione del contratto con l’autore",
            "Art. 33",
          ],
          [
            "Il risultato è stato creato insieme a un’impresa",
            "I diritti appartengono congiuntamente alle parti, salvo diversa previsione del contratto",
            "Art. 33",
          ],
          [
            "Creazione del risultato, diritti del datore di lavoro",
            "L’autore riceve almeno uno stipendio mensile medio, salvo diversa previsione del contratto",
            "Art. 49",
          ],
          [
            "Implementazione nella produzione propria",
            "L’autore riceve almeno 100 MCI (indice di calcolo mensile) all’anno, cioè 432.500 ₸ nel 2026, per la durata del titolo di protezione",
            "Art. 49",
          ],
          [
            "Licenza o cessione dei diritti",
            "L’autore riceve almeno il 30% dell’importo del contratto, royalty comprese",
            "Art. 49",
          ],
          [
            "L’autore è fondatore della startup",
            "La quota dell’autore nel capitale sociale è almeno del 15%",
            "Art. 49",
          ],
        ],
      },
      rule: "In un’università o in un ente di ricerca, comincia dall’ufficio di trasferimento tecnologico (centro di commercializzazione): è il suo lavoro. Meglio firmare l’accordo sui diritti prima che il progetto cominci.",
    },
    {
      h: "Passo 4. Compila un registro dei diritti",
      figure: {
        kind: "matrix",
        title: "Il registro dei diritti del caso",
        head: ["Materiale", "Diritti dell’autore", "C’è una base", "C’è una prova"],
        rows: [
          { name: "Codice del prototipo", cells: ["+", "+", "+"] },
          { name: "La libreria React", cells: ["−", "+", "+"] },
          { name: "Modello via API", cells: ["−", "+", "±"] },
          { name: "Elaborati sintetici", cells: ["+", "+", "+"] },
          { name: "La mappa degli errori della scuola", cells: ["−", "+", "+"] },
        ],
        legend:
          "+ sì · ± in parte · − no. Puoi usare ciò che appartiene ad altri se c’è una base: una licenza, le condizioni del servizio o un contratto.",
      },
      p: [
        "Perché: il registro mostra che cosa nel progetto è tuo, che cosa è di altri e su quale base lo usi. Lo chiederanno sia un partner sia un programma di supporto.",
      ],
      table: {
        head: ["Materiale", "Titolare", "Base", "Limitazioni", "Prova"],
        rows: [
          [
            "Codice del prototipo",
            "L’autore",
            "Creato dall’autore con l’agente",
            "Non su incarico del datore di lavoro",
            "La cronologia Git, il registro",
          ],
          [
            "La libreria React",
            "Gli autori della libreria",
            "Licenza MIT",
            "Mantenere l’avviso di copyright",
            "La tabella delle licenze",
          ],
          [
            "Modello via API",
            "Il fornitore",
            "Condizioni del servizio",
            "Che cosa si può inviare",
            "Link e data",
          ],
          ["Elaborati sintetici", "L’autore", "Creati per il progetto", "Nessuna", "Il registro"],
          [
            "La mappa degli errori della scuola",
            "Il cliente",
            "Il contratto del pilota",
            "Solo per questo cliente",
            "Il contratto",
          ],
        ],
      },
    },
    {
      h: "Passo 5. Scegli un programma in base alle sue condizioni reali",
      figure: {
        kind: "route",
        title: "Un percorso realistico dopo il corso",
        items: [
          {
            title: "Prototipo e pilota",
            result: "I diritti e un primo pilota",
            tag: "Ufficio di trasferimento tecnologico",
          },
          {
            title: "Un’azienda pronta a implementarlo",
            result: "Un contratto di licenza",
            tag: "Avvocato",
          },
          {
            title: "Team e clienti",
            result: "Accelerazione, finanziamento per startup",
            tag: "Astana Hub, QazInnovations",
          },
          {
            title: "Brevetto, partner, TRL 6+",
            result: "Un finanziamento statale",
            tag: "Fondo per la scienza",
          },
        ],
      },
      p: [
        "Perché: l’errore più comune è puntare subito a un grande finanziamento. A un prototipo del corso di solito mancano un brevetto, un partner e le vendite, e sono proprio questi gli obiettivi delle fasi successive.",
        "I finanziamenti per la commercializzazione li assegna la SpA «Fondo per la scienza», e la valutazione la svolge il Centro nazionale di valutazione scientifica e tecnica statale. Di seguito le condizioni del bando 2026–2028; possono cambiare a ogni nuovo bando. Se il tuo risultato è un software, risolvi in anticipo la questione della protezione: il bando richiede un brevetto, mentre i programmi per elaboratore in quanto tali non sono considerati invenzioni (legge sui brevetti, art. 6).",
      ],
      table: {
        head: ["Requisito del finanziamento statale 2026–2028", "Condizione"],
        rows: [
          ["Livello di maturità", "TRL 6 o superiore al momento della candidatura"],
          [
            "Protezione del risultato",
            "Un brevetto valido, con conferma dei diritti alla data della candidatura",
          ],
          [
            "Registrazione",
            "La ricerca conclusa è iscritta nel registro statale dei risultati presso il Centro di valutazione",
          ],
          [
            "Proponente",
            "Un soggetto di ricerca accreditato o un’istituzione formativa autonoma",
          ],
          [
            "Beneficiario del finanziamento",
            "Un’azienda operativa (3 anni di attività, 10 mln ₸ di tasse all’anno o 50 mln ₸ di fatturato) o una startup creata dopo la vittoria",
          ],
          [
            "Cofinanziamento",
            "In denaro: dal 25% per le università e gli enti di ricerca statali, dal 30% per una startup, dal 45% per le altre aziende",
          ],
          ["Importo", "Fino a 250 mln ₸ per progetto"],
          [
            "Team",
            "3–5 persone con istruzione superiore, tra cui un esperto di marketing e un contabile con almeno 3 anni di esperienza",
          ],
          [
            "Risultato",
            "Ricavi durante il progetto pari ad almeno il 15% dell’importo del finanziamento, poi 3 anni di rendicontazione",
          ],
          [
            "Ambiti",
            "10 priorità, tra cui TIC e IA, istruzione di qualità e tecnologie digitali nell’apprendimento, e turismo",
          ],
        ],
      },
      rule: "Le condizioni dei programmi cambiano. Verifica ogni requisito sulla pagina ufficiale del programma e annota il link e la data nel passaporto della candidatura.",
    },
    {
      h: "Passo 5. Componi un passaporto della candidatura",
      figure: {
        kind: "chain",
        title: "Ogni requisito porta a un documento",
        start: "Un requisito del programma",
        end: "Un documento del fascicolo",
        items: ["La pagina ufficiale e la data", "Una metrica — una versione", "Una fonte"],
      },
      p: [
        "Perché: se documenti diversi riportano tempi di correzione diversi, si smette di fidarsi di te. Il passaporto della candidatura tiene tutte le cifre in un unico posto.",
      ],
      list: [
        "Ogni requisito del programma → la pagina ufficiale → un documento.",
        "Passaporto della candidatura: una metrica — una versione — una fonte. Se documenti diversi riportano tempi diversi, si smette di fidarsi di te.",
        "Demo: uno scenario affidabile su dati sicuri, più una registrazione di riserva.",
      ],
    },
    {
      h: "Passo 5. Scrivi un piano a 90 giorni con criteri di stop",
      figure: {
        kind: "timeline",
        title: "Il piano a 90 giorni del caso",
        unit: "giorni",
        items: [
          { from: 0, to: 30, label: "3 lettere d’intenti" },
          { from: 30, to: 60, label: "1 pilota a pagamento" },
          { from: 60, to: 90, label: "3 abbonamenti" },
        ],
      },
      p: [
        "Perché: un piano senza criterio di stop si trasforma in mesi di lavoro su qualcosa che non funziona. Tre periodi. Per ciascuno: un obiettivo, un valore di partenza, una metrica obiettivo, un budget e un criterio di stop, cioè la condizione in cui il piano viene rivisto. Si scrive in anticipo, come il criterio di fallimento dell’ipotesi nel modulo M1.",
      ],
      table: {
        head: ["Giorni", "Obiettivo", "Metrica", "Budget", "Criterio di stop"],
        rows: [
          [
            "1–30",
            "Confermare la domanda degli acquirenti",
            "0 → 3 lettere d’intenti",
            "100.000 ₸",
            "Nessuna lettera: rivedere il segmento",
          ],
          [
            "31–60",
            "Avviare un pilota a pagamento",
            "0 → 1 pilota",
            "200.000 ₸",
            "Nessuno è pronto a pagare: rivedere il valore",
          ],
          [
            "61–90",
            "Conquistare i primi clienti",
            "0 → 3 abbonamenti",
            "300.000 ₸",
            "I clienti non rinnovano: analizzare i motivi",
          ],
        ],
      },
      rule: "Comincia il piano dal criterio più debole dell’autovalutazione. Nel caso sono il cofinanziamento e il piano finanziario, quindi i primi 30 giorni vanno alle lettere d’intenti e al budget.",
    },
  ],
  terms: [
    [
      "Fattori che fanno scattare la registrazione",
      "Un pilota a pagamento, un contratto, un finanziamento, un’assunzione, un investimento",
    ],
    [
      "Commercializzazione",
      "Applicare i risultati della ricerca per portare sul mercato beni, processi e servizi e ricavarne un reddito",
    ],
    ["TRL", "Il livello di maturità tecnologica, una scala da 1 a 9"],
    [
      "Contratto di licenza",
      "Il diritto di usare un risultato a pagamento; i diritti restano al titolare",
    ],
    [
      "Ufficio di trasferimento tecnologico",
      "Un’organizzazione o una struttura universitaria che si occupa della commercializzazione dei risultati",
    ],
    [
      "Fondo per la scienza",
      "Una società per azioni che assegna finanziamenti per la commercializzazione",
    ],
    [
      "Cofinanziamento",
      "I fondi del proponente o di un partner investiti nel progetto accanto al finanziamento",
    ],
    ["Registro dei diritti", "Materiale, titolare, base, limitazioni, prova"],
    ["Passaporto della candidatura", "Una metrica — una versione — una fonte"],
    ["Criterio di stop", "Una condizione per rivedere il piano"],
  ],
  templates: [
    {
      name: "Piano a 90 giorni",
      body: "Periodi 1–30, 31–60, 61–90: obiettivo, valore di partenza, metrica obiettivo, budget, criterio di stop",
    },
    {
      name: "Autovalutazione secondo i criteri della valutazione",
      body: "Criterio | Punteggio da 1 a 9 | Che cosa lo conferma | Che cosa rafforzare\nRilevanza\nPotenziale scientifico e tecnico\nProntezza alla commercializzazione\nRischi\nRicerca di mercato\nIndicatori economici\nPiano finanziario\nCofinanziamento",
    },
    {
      name: "Domande per l’ufficio di trasferimento tecnologico",
      body: "1. A chi appartengono i diritti sul mio risultato?\n2. Quale titolo di protezione è adatto, e che cosa non devo pubblicare prima del deposito?\n3. Quale TRL confermereste, e che cosa manca per il livello successivo?\n4. Quale metodo è realistico: una licenza, una startup o l’implementazione all’università?\n5. Quali programmi e partner sono adatti adesso?",
    },
    {
      name: "Registro dei diritti",
      body: "Materiale | Titolare | Base d’uso | Limitazioni | Prova",
    },
  ],
  practice: {
    title: "Passaporto di lancio",
    minutes: 60,
    steps: [
      "Passo 1. Decidi quali delle 3 decisioni ti servono adesso. (5 min)",
      "Passo 2. Scegli un metodo di commercializzazione e determina il TRL del progetto con la tabella. (10 min)",
      "Passo 3. Dai al progetto un punteggio da 1 a 9 per ciascuno degli 8 criteri e indica che cosa conferma ogni punteggio. (15 min)",
      "Passo 4. Compila un registro dei diritti che copra tutti i materiali del progetto. (10 min)",
      "Passo 5. Scegli un programma (un acceleratore o un finanziamento), annota i suoi requisiti con i link alle pagine ufficiali e raccogli le metriche in un passaporto della candidatura. (10 min)",
      "Passo 5. Scrivi un piano a 90 giorni con criteri di stop, cominciando dal criterio più debole. (10 min)",
    ],
    deliverable:
      "Passaporto di lancio: una valutazione secondo i criteri + un registro dei diritti + un passaporto della candidatura + un piano a 90 giorni.",
  },
  homework: [
    "Passo 5. Mostra una demo di 3 minuti a un esperto e annota il suo feedback.",
    "Passo 4. Porta le domande del modello all’ufficio di trasferimento tecnologico della tua università e aggiungi le risposte al piano a 90 giorni.",
  ],
  checklist: [
    "È scelto un metodo di commercializzazione, ed è chiaro perché.",
    "Il TRL è indicato, insieme a ciò che lo conferma.",
    "Ognuno degli 8 criteri ha un punteggio e una conferma.",
    "È chiaro a chi appartengono i diritti sul risultato e sui componenti di terzi.",
    "Ogni requisito del programma ha un link alla pagina ufficiale e la data della verifica.",
    "Il piano a 90 giorni ha criteri di stop.",
  ],
  mistakes: [
    "Basarsi sulla legge n. 381-V: non è più in vigore; ora si applica la legge n. 103-VIII.",
    "Gonfiare il TRL. Una dimostrazione sui tuoi dati non significa ancora funzionare in condizioni realistiche.",
    "Pubblicare il risultato prima di aver risolto la questione della protezione.",
    "Usare le condizioni di un bando passato: cambiano, quindi leggi la documentazione in vigore.",
    "Considerare il finanziamento statale l’unica strada. Spesso è più realistico cominciare da una licenza o da un pilota.",
  ],
  quiz: [
    {
      q: "Quale di questi eventi fa scattare la registrazione di un’impresa?",
      options: ["La prima intervista", "Un pilota a pagamento", "La pubblicazione di un deploy"],
      correct: 1,
      why: "Ricevere denaro in base a un contratto richiede una persona giuridica o un’impresa individuale.",
    },
    {
      q: "Il progetto ora ha un socio e un investitore, e i suoi clienti sono aziende. Quale forma è di solito più comoda?",
      options: ["TOO (≈ S.r.l.)", "IP (impresa individuale)", "Nessuna registrazione"],
      correct: 0,
      why: "In una TOO le quote si possono dividere, è una persona giuridica separata e le aziende ci lavorano più volentieri.",
    },
    {
      q: "Quale legge regola oggi la commercializzazione dei risultati della ricerca in Kazakistan?",
      options: [
        "La legge sulla commercializzazione n. 381-V",
        "Il Codice civile; non ci sono regole specifiche",
        "La legge n. 103-VIII «Sulla politica scientifica e tecnologica»",
      ],
      correct: 2,
      why: "La legge n. 103-VIII del 1° luglio 2024 ha sostituito la precedente legge n. 381-V.",
    },
    {
      q: "Quale livello di maturità era richiesto al momento della candidatura nel bando 2026–2028?",
      options: ["TRL 3 o superiore", "TRL 6 o superiore", "Solo TRL 9"],
      correct: 1,
      why: "La metodologia e la documentazione del bando richiedono un livello di partenza di almeno TRL 6.",
    },
    {
      q: "I diritti sono del datore di lavoro, e il risultato è stato ceduto in licenza. A che cosa ha diritto l’autore?",
      options: [
        "Almeno il 30% dell’importo del contratto",
        "A niente: i diritti non sono suoi",
        "Esattamente uno stipendio mensile medio",
      ],
      correct: 0,
      why: "Lo stabilisce l’articolo 49 della legge n. 103-VIII, e non c’è un tetto massimo.",
    },
    {
      q: "Come si assegna il punteggio al cofinanziamento nella valutazione economica?",
      options: [
        "Avere un partner dà subito 9 punti",
        "Non influisce sul punteggio",
        "1 punto per ogni 3%, fino a 9",
      ],
      correct: 2,
      why: "Questa scala è fissata dal decreto n. 517. L’importo minimo è indicato a parte nella documentazione del bando.",
    },
    {
      q: "Hai un prototipo dopo la sperimentazione, ma né brevetto né partner. Quale passo è realistico?",
      options: [
        "Chiedere subito un finanziamento statale",
        "Andare all’ufficio di trasferimento tecnologico e cercare un primo cliente",
        "Gonfiare il TRL nella candidatura",
      ],
      correct: 1,
      why: "Senza brevetto né partner le condizioni del bando non sono soddisfatte. Comincia dai diritti e da un primo pilota.",
    },
  ],
};
