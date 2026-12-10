import type { Lesson } from "../types";

export const lesson9: Lesson = {
  id: "m2-l9",
  num: 12,
  title: "Fase 9. Presentazione e discussione",
  hours: 2,
  goal: "Preparare una discussione di 7–10 minuti e le risposte alle domande.",
  outcome:
    "Le slide, una demo provata, le risposte a 10 domande probabili (la discussione vale 35 punti).",
  theory: [
    {
      h: "Perché questa lezione: come si perde un buon progetto in 8 minuti",
      figure: {
        kind: "stats",
        title: "Il prezzo di una sola frase non verificata in una demo",
        caption:
          "Fonte: il calo delle azioni di Alphabet dopo il video promozionale di Bard (febbraio 2023). Il resto è il formato di discussione del corso.",
        items: [
          {
            value: "≈ 100 mld $",
            label:
              "di valore di mercato persi da Alphabet in un giorno dopo l’errore di Bard in una demo promozionale",
            source: "Alphabet, 2023",
          },
          {
            value: "8–10 min",
            label: "per la discussione, demo dal vivo compresa",
            source: "Formato del corso",
          },
          {
            value: "2 min",
            label: "una registrazione di riserva della demo in caso di guasto",
            source: "Caso guida",
          },
        ],
      },
      p: [
        "Il prototipo è pubblicato e i rapporti sono pronti. Resta da mostrarlo a persone che vedono il progetto per la prima volta e decideranno in 8–10 minuti. La discussione vale 35 punti del corso ed è anche una prova generale di un colloquio con un datore di lavoro, una fondazione che eroga finanziamenti o un acceleratore.",
        "Hai già quasi tutto: la discussione si compone dei materiali prodotti nel corso. Questa lezione spiega come disporli, mostrarli e difenderli di fronte alle domande.",
      ],
      table: {
        head: ["Trappola", "Che cosa succede", "Che cosa ti protegge"],
        rows: [
          [
            "Slide piene di testo",
            "La commissione legge invece di ascoltare",
            "La regola della slide",
          ],
          [
            "Una demo «come viene»",
            "Un guasto sul palco si mangia il tempo",
            "Un solo scenario e una registrazione di riserva",
          ],
          [
            "Il codice l’ha scritto l’agente, non c’è niente da spiegare",
            "Dubbi sulla paternità del lavoro",
            "Il registro e il racconto con parole tue",
          ],
          [
            "Una domanda sui dati ti coglie impreparato",
            "Una risposta incerta sulla sicurezza",
            "Una slide su architettura e sicurezza",
          ],
          [
            "Dopo la discussione tutto si dimentica",
            "Nessuno vede il lavoro",
            "Un portfolio di una pagina",
          ],
        ],
      },
      rule: "Una discussione non valuta quanto hai fatto, ma quanto chiaramente spieghi che cosa hai fatto e perché ci si può fidare.",
      example:
        "Nel febbraio 2023 Google ha mostrato il suo chatbot Bard in un video promozionale, e il chatbot ha sbagliato un fatto sul telescopio James Webb. Gli astronomi hanno notato l’errore, e in un giorno Alphabet ha perso circa 100 miliardi di dollari di valore di mercato. Una sola frase non verificata in una demo è costata più dell’intero video.",
    },
    {
      h: "Che cosa sono la struttura della discussione, lo scenario della demo e il portfolio",
      figure: {
        kind: "formula",
        title: "Di che cosa si compone una discussione",
        parts: [
          { label: "Materiali del corso", value: "Già fatti" },
          { label: "Slide", value: "8–10, titolo = conclusione" },
          { label: "Demo", value: "Un solo scenario" },
          { label: "Risposte", value: "10 domande" },
          { label: "Portfolio", value: "Una pagina" },
        ],
      },
      p: [
        "Le parole nuove della lezione rispondono a una sola domanda: come convincere in 8 minuti che il problema è reale, la soluzione funziona e tu capisci come è costruita.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Struttura della discussione",
            "7 parti, dal problema ai piani",
            "Non si perde niente di importante",
          ],
          [
            "Titolo-conclusione",
            "Il titolo della slide dice la cosa principale",
            "L’idea è chiara senza spiegazioni",
          ],
          [
            "Scenario della demo",
            "Un solo percorso utente provato in anticipo",
            "La demo non si trasforma in debug",
          ],
          [
            "Registrazione di riserva",
            "Un video della demo in caso di guasto",
            "Un guasto non si mangia la discussione",
          ],
          [
            "Contributo personale",
            "Che cosa hai deciso e verificato tu",
            "La domanda principale sul lavoro con un agente",
          ],
          [
            "Prompt «esaminatore»",
            "Il modello fa domande scomode",
            "Una prova prima della commissione",
          ],
          [
            "Portfolio",
            "Una pagina con i link a tutto",
            "Un materiale per un datore di lavoro",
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
          { title: "Struttura e slide", result: "8–10 slide", tag: "25 min" },
          { title: "Domande probabili", result: "10 domande e risposte", tag: "15 min" },
          { title: "Demo e prova", result: "8 minuti cronometrati", tag: "15 min" },
          {
            title: "Domande scomode",
            result: "3 domande da un compagno di gruppo",
            tag: "10 min",
          },
          { title: "Portfolio", result: "Una pagina", tag: "10 min" },
        ],
      },
      p: [
        "In questa lezione costruisci il tuo intervento e lo provi prima di presentarti davanti alla commissione. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Componi le slide secondo la struttura; ogni titolo è una conclusione",
            "25 minuti",
            "8–10 slide",
          ],
          [
            "2",
            "Annota le domande probabili, anche su dati e sicurezza",
            "15 minuti",
            "10 domande e risposte",
          ],
          [
            "3",
            "Prova con un cronometro e una demo dal vivo",
            "15 minuti",
            "Un intervento di 8 minuti",
          ],
          [
            "4",
            "Rispondi alle domande scomode di un compagno di gruppo",
            "10 minuti",
            "Risposte migliorate",
          ],
          ["5", "Prepara una pagina di portfolio", "10 minuti", "Un link al portfolio"],
        ],
      },
      rule: "Dopo la sperimentazione del modulo M3 completerai la slide «Prove» e farai un’altra prova.",
    },
    {
      h: "Passo 1. Costruisci la discussione secondo la struttura",
      figure: {
        kind: "timeline",
        title: "Una discussione di 8 minuti",
        unit: "min",
        items: [
          { from: 0, to: 1, label: "Problema" },
          { from: 1, to: 2, label: "Soluzioni esistenti" },
          { from: 2, to: 3, label: "Novità" },
          { from: 3, to: 5, label: "Dimostrazione" },
          { from: 5, to: 6, label: "Come funziona" },
          { from: 6, to: 7, label: "Prove" },
          { from: 7, to: 8, label: "Risultati e piani" },
        ],
      },
      p: [
        "Perché: la commissione ha poco tempo e molti progetti. Una struttura familiare la aiuta a seguire il tuo ragionamento e aiuta te a non dimenticare nulla.",
        "Quasi tutto è pronto: la discussione si compone dei materiali che hai prodotto nel corso.",
      ],
      table: {
        head: ["Parte", "Minuti", "Che cosa dire", "Da dove prenderlo"],
        rows: [
          ["Problema (con i numeri)", "1", "Chi perde quanto", "Passaporto del problema"],
          [
            "Soluzioni esistenti",
            "1",
            "Che cosa non fanno gli analoghi",
            "Matrice degli analoghi",
          ],
          [
            "Novità",
            "1",
            "In che cosa ti distingui e come è stato verificato",
            "Dichiarazione di novità",
          ],
          [
            "Dimostrazione",
            "2",
            "Un solo scenario, dall’accesso al risultato",
            "Prototipo",
          ],
          [
            "Come funziona (architettura)",
            "1",
            "Lo schema, il meccanismo della novità, dove si conservano i dati",
            "Lezione 9",
          ],
          ["Prove", "1", "I test e la sperimentazione", "Lezioni 10 e 14"],
          [
            "Risultati e piani",
            "1",
            "Che cosa si è confermato, i limiti, i passi successivi",
            "L’ipotesi del modulo M1",
          ],
        ],
      },
      rule: "I risultati della sperimentazione arriveranno solo nel modulo M3, il prossimo. Per ora prepara la struttura, la demo e le risposte alle domande, e completa la slide «Prove» prima della discussione.",
    },
    {
      h: "Passo 1. Fai di ogni titolo di slide una conclusione",
      figure: {
        kind: "contrast",
        title: "Un titolo è una conclusione, non un argomento",
        bad: "Titolo debole",
        good: "Titolo forte",
        rows: [
          ["Risultati", "La correzione di una serie di elaborati è scesa da 43 a 28 minuti"],
          [
            "Analoghi",
            "Nessuno dei 6 analoghi trova la causa di un errore in base alla mappa degli errori senza inviare i nomi all’esterno",
          ],
          ["Architettura", "L’anonimizzazione avviene prima della chiamata al modello"],
        ],
      },
      p: [
        "Perché: la commissione legge un titolo in un secondo. Se contiene una conclusione, la slide è chiara ancora prima che tu cominci a parlare.",
        "Una slide, un’idea. I numeri in caratteri grandi. Le fonti indicate. Niente paragrafi di testo: la slide aiuta ad ascoltarti, non ti sostituisce. Un titolo è una conclusione, non il nome di un argomento.",
      ],
      table: {
        head: ["Titolo debole", "Titolo forte"],
        rows: [
          ["Risultati", "La correzione di una serie di elaborati è scesa da 43 a 28 minuti"],
          [
            "Analoghi",
            "Nessuno dei 6 analoghi trova la causa di un errore in base alla mappa degli errori senza inviare i nomi all’esterno",
          ],
          ["Architettura", "L’anonimizzazione avviene prima della chiamata al modello"],
        ],
      },
    },
    {
      h: "Passo 2. Preparati alle domande sulla paternità del lavoro",
      figure: {
        kind: "chain",
        title: "Se non sai spiegare un blocco dello schema",
        start: "Il blocco non è chiaro",
        end: "Lo capisco da solo",
        items: [
          "Chiedere all’agente di spiegare il blocco",
          "Raccontarlo con parole tue, senza aiuto",
          "Spiegarlo a un compagno di gruppo in un minuto",
        ],
      },
      p: [
        "Perché: è la domanda principale per un progetto fatto con un agente. La risposta «ha fatto tutto l’agente» annulla il lavoro, mentre il registro delle deleghe lo dimostra.",
        "La discussione verifica che tu capisca il tuo progetto. Il codice può averlo scritto l’agente, ma sarai tu a doverlo spiegare.",
      ],
      table: {
        head: ["Domanda", "Che cosa si aspettano", "Da dove viene la risposta"],
        rows: [
          [
            "Che cosa hai fatto esattamente tu e che cosa l’agente?",
            "Esempi concreti",
            "Registro delle deleghe",
          ],
          [
            "Perché questa architettura?",
            "Perché non qualcosa di più semplice",
            "Lo schema e la scelta del pattern",
          ],
          [
            "Che cosa succede se il modello sbaglia?",
            "Quale verifica c’è e chi decide",
            "Mappa dei rischi",
          ],
          [
            "Come hai verificato il risultato?",
            "Numeri e dimensione del campione",
            "Rapporto di verifica",
          ],
          ["Che cosa non ha funzionato?", "Una risposta onesta", "Classi di errore, limiti"],
        ],
      },
      rule: "Se non sai spiegare un blocco del tuo schema, chiedi all’agente di spiegarlo e raccontalo con parole tue, senza aiuto.",
    },
    {
      h: "Passo 2. Prepara una slide su architettura e sicurezza",
      figure: {
        kind: "formula",
        title: "La slide «Come funziona»",
        parts: [
          { label: "Tre livelli", value: "Interfaccia, server, database" },
          { label: "Dati", value: "Dove si conservano" },
          { label: "Protezione", value: "Chiavi e dati personali" },
          { label: "Guasto", value: "Come si torna indietro" },
        ],
      },
      p: [
        "Perché: la commissione non chiederà solo «che cosa fa», ma anche «dove sono i dati e che cosa succede in caso di guasto». Una slide preparata in anticipo permette di rispondere con calma a queste domande.",
        "La commissione non chiederà solo «che cosa fa», ma anche «dove sono i dati e che cosa succede in caso di guasto». Prepara una slide: i tre livelli dell’app, dove si conservano i dati, come sono protetti le chiavi e i dati personali, e come tornerai indietro dopo un guasto.",
      ],
      table: {
        head: ["Domanda della commissione", "Una risposta forte"],
        rows: [
          [
            "Dove si conservano i dati degli utenti?",
            "In PostgreSQL presso un fornitore in Kazakistan; al modello vanno solo dati anonimizzati",
          ],
          [
            "Come sono protette le chiavi?",
            "Solo sul server, in variabili d’ambiente, con un tetto di spesa",
          ],
          [
            "Che cosa succede se il modello non è disponibile?",
            "Un messaggio chiaro, un nuovo tentativo, le altre funzioni continuano a lavorare",
          ],
          [
            "Chi ha verificato la sicurezza del codice dell’agente?",
            "Io: un audit secondo l’OWASP Top 10, i test, il registro delle deleghe",
          ],
        ],
      },
    },
    {
      h: "Passo 3. Prova la demo",
      figure: {
        kind: "outcomes",
        title: "Che cosa fare durante la demo",
        items: [
          { title: "Funziona", text: "Un solo scenario su dati di prova", tone: "go" },
          {
            title: "È lenta",
            text: "Racconta che cosa succede mentre carica",
            tone: "change",
          },
          {
            title: "Si è rotta",
            text: "Passa subito alla registrazione di riserva",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: una demo dal vivo convince più di qualsiasi slide, ma solo se funziona. Provare sulla stessa attrezzatura elimina la maggior parte delle sorprese.",
      ],
      list: [
        "Un solo scenario affidabile su dati di prova. Non mostrare tutto di fila.",
        "Apri in anticipo le schede necessarie ed entra negli account.",
        "Fai la demo sul computer e sulla rete su cui presenterai.",
        "Tieni una registrazione dello schermo di riserva. Se qualcosa si rompe, passaci subito invece di fare debug sul palco.",
      ],
      example:
        "Nel caso, la demo è un solo percorso: l’insegnante incolla una soluzione sintetica, preme «Analizza» e vede una tabella con una citazione e una causa. Le schede sono aperte in anticipo, e una registrazione dello schermo di 2 minuti aspetta sul desktop.",
    },
    {
      h: "Passo 4. Rispondi alle domande scomode",
      figure: {
        kind: "cards",
        title: "Quattro tecniche per una domanda difficile",
        items: [
          { title: "Pausa", text: "Due secondi per pensare", note: "Non è una debolezza" },
          {
            title: "Prima il punto",
            text: "Rispondi in una frase",
            note: "I dettagli se te li chiedono",
          },
          {
            title: "«Non lo so, ma…»",
            text: "Con onestà, e come verificherai",
            note: "Meglio che inventare",
          },
          { title: "Dati", text: "Mostrare invece di discutere", note: "Una slide o un rapporto" },
        ],
      },
      p: [
        "Perché: le risposte alle domande mostrano se capisci il progetto. Una domanda scomoda durante la prova è un regalo: alla discussione non ti coglierà impreparato.",
        "Chiedi a un compagno di gruppo, o a un modello con il prompt «esaminatore», di farti 3 domande a cui preferiresti non rispondere. Annota le risposte e migliora le più deboli.",
      ],
      list: [
        "Perché non una normale chat con un modello?",
        "Che cosa succede se il modello sbaglia la causa?",
        "Perché sei sicuro che i dati degli alunni non escano dal sistema?",
      ],
      rule: "Non inventare una risposta. «Non lo so, ma ecco come lo verificherò» suona più forte di un errore detto con sicurezza.",
      example:
        "Nel caso, alla domanda «Perché non una normale chat?» si risponde con una frase: «Una chat non conosce la mappa degli errori dell’insegnante e riceve i nomi degli alunni, mentre il nostro prototipo anonimizza la soluzione prima del modello e cerca la causa solo nella mappa.» I dettagli sono sulla slide dell’architettura.",
    },
    {
      h: "Passo 5. Prepara un portfolio",
      figure: {
        kind: "route",
        title: "Che cosa mettere nel portfolio",
        items: [
          { title: "Il prototipo a un indirizzo", result: "Si può provare", tag: "Lezione 11" },
          { title: "Repository", result: "Codice e cronologia", tag: "Lezione 7" },
          { title: "Rapporto di verifica", result: "La prova della qualità", tag: "Lezione 10" },
          { title: "Registro delle deleghe", result: "Il tuo contributo", tag: "Lezione 8" },
          { title: "Video demo", result: "2 minuti", tag: "Lezione 11" },
        ],
      },
      p: [
        "Perché: tra sei mesi qualcuno ti chiederà «che cosa sai fare?». Una pagina di link risponde meglio di qualsiasi racconto.",
        "Repository, deploy, rapporti, video: raccoglili su una sola pagina. È il tuo materiale per un datore di lavoro o un acceleratore.",
      ],
    },
  ],
  terms: [
    [
      "Struttura della discussione",
      "Problema → soluzioni → novità → demo → come funziona → prove → risultati",
    ],
    ["Demo di riserva", "Una registrazione dello schermo in caso di guasto"],
    ["Regola della slide", "Una slide, un’idea"],
    ["Titolo-conclusione", "Un titolo di slide che dice il risultato, non l’argomento"],
    ["Portfolio", "Una pagina con i link a tutti i risultati del progetto"],
    [
      "Slide dell’architettura",
      "I livelli dell’app, dove si conservano i dati, la protezione e un piano per i guasti",
    ],
  ],
  templates: [
    {
      name: "Piano della discussione",
      body: "1. Problema: [chi, quanto perde]\n2. Soluzioni: [che cosa non fanno gli analoghi]\n3. Novità: [la differenza]\n4. Demo: [un solo scenario]\n5. Come funziona: [schema, meccanismo della novità]\n6. Prove: [test + sperimentazione]\n7. Risultati: [che cosa si è confermato, limiti, piani]",
    },
    {
      name: "Prompt: esaminatore",
      body: "Sei un membro severo della commissione. Ecco il mio progetto: [problema, schema, risultati dei test]. Fammi 10 domande scomode: sul mio contributo personale, sull’architettura, sugli errori del modello, sui dati e sui limiti delle conclusioni. Falle una alla volta, aspetta la mia risposta e dimmi che cosa c’è di debole.",
    },
  ],
  practice: {
    title: "Prova generale",
    minutes: 75,
    steps: [
      "Passo 1. Componi 8–10 slide secondo la struttura. Ogni titolo è una conclusione. (25 min)",
      "Passo 2. Annota 10 domande probabili, anche su dati e sicurezza, con risposte brevi. (15 min)",
      "Passo 3. Prova con un cronometro e la demo: stai negli 8 minuti. (15 min)",
      "Passo 4. Fatti fare 3 domande scomode da un compagno di gruppo. (10 min)",
      "Passo 5. Prepara una pagina di portfolio. (10 min)",
    ],
    deliverable: "Le slide + un elenco di domande e risposte + un link al portfolio.",
  },
  homework: [
    "Passo 1. Dopo la sperimentazione del modulo M3, aggiungi i suoi risultati alla slide «Prove» e fai un’altra prova.",
  ],
  checklist: [
    "L’intervento sta in 7–10 minuti, demo compresa.",
    "Ogni slide porta un’idea, e il suo titolo dice una conclusione.",
    "Per ogni numero è indicata la fonte.",
    "La demo di riserva è registrata e si apre senza internet.",
    "Sai spiegare ogni blocco dello schema senza aiuto.",
    "Per la domanda sul tuo contributo personale hai esempi tratti dal registro.",
    "C’è una slide sull’architettura: livelli, dove si conservano i dati, protezione delle chiavi e piano per i guasti.",
  ],
  mistakes: [
    "Leggere il testo dalle slide.",
    "Mostrare tutte le funzioni invece di un solo scenario affidabile.",
    "Dire «è dimostrato» con un campione piccolo. Scrivi «si è osservata una tendenza».",
    "Non saper spiegare il codice che ha scritto l’agente.",
    "Nascondere ciò che non ha funzionato. Un’analisi onesta vale di più.",
  ],
  quiz: [
    {
      q: "Che cosa fai se la demo dal vivo si rompe?",
      options: [
        "Ti scusi e chiudi",
        "Fai debug sul palco",
        "Passi alla registrazione di riserva",
      ],
      correct: 2,
      why: "La demo di riserva si prepara proprio per questo.",
    },
    {
      q: "Quale titolo di slide è migliore?",
      options: [
        "Risultati",
        "La correzione è scesa da 43 a 28 minuti",
        "I nostri successi nella sperimentazione",
      ],
      correct: 1,
      why: "Il titolo dice una conclusione, quindi il punto principale si vede subito.",
    },
    {
      q: "Ti chiedono: «Che cosa hai fatto esattamente tu e che cosa l’agente?» Come rispondi?",
      options: [
        "In modo concreto, basandoti sul registro delle deleghe",
        "«Ha fatto tutto l’agente, io l’ho solo avviato»",
        "«Ho scritto tutto io», anche se non è vero",
      ],
      correct: 0,
      why: "Hai posto il compito, verificato il lavoro e rispondi del risultato. Il registro lo mostra con i fatti.",
    },
    {
      q: "Non sai spiegare un blocco del tuo schema. Che cosa fai prima della discussione?",
      options: [
        "Togli il blocco dalla slide",
        "Speri che nessuno lo chieda",
        "Chiedi all’agente di spiegarlo e lo racconti con parole tue",
      ],
      correct: 2,
      why: "La comprensione dell’architettura si valuta a parte. Togliere un blocco dalla slide non significa capirlo.",
    },
    {
      q: "Su una slide c’è un paragrafo di testo. Che cosa correggi?",
      options: [
        "Rimpicciolisci il carattere",
        "Tieni un’idea e un numero grande",
        "Leggi il paragrafo ad alta voce",
      ],
      correct: 1,
      why: "La slide aiuta ad ascoltarti; non sostituisce l’intervento.",
    },
    {
      q: "La sperimentazione non è ancora stata fatta. Che cosa fai con la slide «Prove»?",
      options: [
        "Mostri i risultati dei test e aggiungi la sperimentazione prima della discussione",
        "Scrivi i risultati attesi come fatti",
        "Togli del tutto la slide",
      ],
      correct: 0,
      why: "Un’aspettativa non si può spacciare per un risultato. La slide si completa quando arrivano i dati.",
    },
    {
      q: "La commissione chiede: «Dove si conservano i dati degli utenti?» Quale risposta è più forte?",
      options: [
        "«Nel cloud»",
        "«In PostgreSQL presso un fornitore in Kazakistan; al modello vanno solo dati anonimizzati»",
        "«Se n’è occupato l’agente»",
      ],
      correct: 1,
      why: "Una risposta concreta mostra che capisci il tuo sistema e che cosa richiede la legge.",
    },
  ],
};
