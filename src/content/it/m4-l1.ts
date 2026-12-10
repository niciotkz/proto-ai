import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m4-l1",
  num: 15,
  title: "Dal prototipo all’articolo di ricerca",
  hours: 2,
  goal: "Trasformare un risultato ingegneristico in un contributo scientifico e progettare un articolo IMRaD.",
  outcome:
    "Una RQ, un protocollo di ricerca e una tabella di sintesi della letteratura, un piano di ablazione, uno scheletro IMRaD e una rivista scelta.",
  theory: [
    {
      h: "Perché questa lezione: un prototipo funzionante non è ancora un articolo",
      figure: {
        kind: "stages",
        title: "Dove ti trovi nel percorso del progetto",
        here: "Tu sei qui",
        current: 3,
        items: [
          { title: "Problema", text: "M1: passaporto e ipotesi" },
          { title: "Prototipo", text: "M2: funziona ed è pubblicato" },
          { title: "Sperimentazione", text: "M3: l’utilità per le persone" },
          { title: "Articolo", text: "M4: conoscenza nuova per gli altri" },
        ],
      },
      p: [
        "Un prototipo è utile a chi lo usa. Un articolo è utile a persone che non lo vedranno mai: comunica una conoscenza verificabile, che si può replicare e su cui si può costruire. Per questo a un revisore non interessa «che cosa hai fatto», ma «che cosa si sa ora, e perché ci si può fidare».",
        "Hai già quasi tutto per un articolo: il Passaporto del problema, il protocollo di sperimentazione datato, la tabella dei dati e il rapporto. Questa lezione spiega come ricavarne un manoscritto e scegliere dove inviarlo.",
      ],
      table: {
        head: ["Risultato ingegneristico", "Contributo scientifico"],
        rows: [
          [
            "Abbiamo costruito un assistente per gli insegnanti",
            "Correggere con una mappa esplicita degli errori tipici riduce la quota di cause mancate rispetto a una richiesta generica a un modello",
          ],
          [
            "Il prototipo velocizza il lavoro",
            "Il tempo di correzione scende senza aumentare le sviste, ma gli insegnanti rileggono comunque le soluzioni",
          ],
          [
            "Agli utenti è piaciuto",
            "Sono stati individuati tre motivi per cui gli specialisti diffidano della marcatura automatica dei testi",
          ],
        ],
      },
      rule: "Un contributo è una conoscenza nuova e verificabile, non la descrizione di un prodotto.",
      example:
        "Nel 2015, 270 ricercatori cercarono di replicare 100 esperimenti di psicologia pubblicati. Un risultato significativo fu ottenuto solo in circa il 36% dei casi (Open Science Collaboration, Science). Da allora le riviste chiedono proprio ciò di cui parla questa lezione: una domanda posta in anticipo, metodi riproducibili e limiti onesti alle conclusioni.",
    },
    {
      h: "Che cosa sono un contributo, una RQ, una sintesi, un’ablazione e IMRaD",
      figure: {
        kind: "formula",
        title: "Di che cosa si compone un articolo",
        parts: [
          { label: "Lacuna", value: "Che cosa non si sa" },
          { label: "RQ", value: "Una domanda con un confronto" },
          { label: "Metodi", value: "Ripetibili" },
          { label: "Risultati", value: "Solo fatti" },
          { label: "Contributo", value: "Non più di tre" },
        ],
      },
      p: [
        "Le parole nuove della lezione rispondono a una sola domanda: come trasformare il lavoro su un prototipo in una conoscenza che un altro ricercatore possa verificare.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          ["Lacuna", "Che cosa manca nella letteratura", "Giustifica perché l’articolo esiste"],
          [
            "RQ",
            "Una domanda di ricerca con un confronto",
            "Stabilisce a che cosa rispondono i dati",
          ],
          [
            "Sintesi",
            "Confrontare gli studi per idee",
            "Mostra la lacuna invece di riassumere articoli",
          ],
          [
            "Riproducibilità",
            "Una descrizione che permette di ripetere il lavoro",
            "Senza di essa non ci si fida del risultato",
          ],
          [
            "Ablazione",
            "Disattivare un componente per vederne il contributo",
            "Dimostra da dove viene l’effetto",
          ],
          [
            "Minacce alla validità",
            "Che cosa può aver distorto il risultato",
            "Limiti onesti alla conclusione",
          ],
          [
            "IMRaD",
            "Introduzione, Metodi, Risultati e Discussione",
            "La struttura standard di un articolo",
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
            title: "Contributo e RQ",
            result: "Lacuna, domanda, tipo di articolo",
            tag: "10 min",
          },
          { title: "Letteratura", result: "5 fonti e una sintesi", tag: "25 min" },
          { title: "Metodi e ablazione", result: "Un piano di ablazione", tag: "5 min" },
          { title: "Scheletro IMRaD", result: "3–5 punti per sezione", tag: "15 min" },
          { title: "Rivista", result: "2 riviste verificate", tag: "5 min" },
        ],
      },
      p: [
        "In questa lezione progetti l’articolo, e lo finisci a casa. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Formula il contributo, la lacuna e la RQ, e scegli il tipo di articolo",
            "10 minuti",
            "Una RQ secondo il modello",
          ],
          [
            "2",
            "Cerca la letteratura secondo un protocollo e compila la tabella di sintesi",
            "25 minuti",
            "5 fonti e una sintesi",
          ],
          [
            "3",
            "Pianifica un’ablazione e indica le minacce alla validità",
            "5 minuti",
            "Un piano di ablazione",
          ],
          [
            "4",
            "Componi uno scheletro IMRaD con i materiali del corso",
            "15 minuti",
            "Uno scheletro dell’articolo",
          ],
          ["5", "Scegli una rivista e verificala", "5 minuti", "2 riviste"],
        ],
      },
      rule: "Prima la domanda e i metodi, poi il testo. Una bella introduzione senza una RQ chiara è la prima cosa che un revisore boccerà.",
    },
    {
      h: "Passo 1. Formula un contributo, non un prodotto",
      figure: {
        kind: "contrast",
        title: "Prodotto e contributo",
        bad: "Descrizione di un prodotto",
        good: "Contributo scientifico",
        rows: [
          ["Abbiamo costruito un’app", "Una mappa esplicita degli errori riduce le sviste"],
          ["Il prototipo velocizza il lavoro", "Meno tempo senza aumentare le sviste"],
          ["Agli insegnanti è piaciuto", "3 motivi di sfiducia nella marcatura"],
        ],
      },
      p: [
        "Perché: un revisore legge per primo il contributo. Se descrive un’app, l’articolo sembra una pubblicità, non una ricerca.",
        "Un contributo risponde alla domanda «che cosa si sa ora che prima non si sapeva». Un buon contributo è utile anche a chi non vedrà mai il tuo prototipo. Non formulare più di tre contributi.",
      ],
      rule: "La prova: togli dalla frase il nome del prototipo. Se il senso resta, è un contributo. Se sparisce, è la descrizione di un prodotto.",
    },
    {
      h: "Passo 1. Trova la lacuna e poni la RQ",
      figure: {
        kind: "formula",
        title: "Il modello di RQ, applicato al caso",
        parts: [
          { label: "Intervento", value: "Una mappa esplicita degli errori" },
          { label: "Metrica", value: "Quota di cause mancate" },
          { label: "Chi", value: "Insegnanti di matematica" },
          { label: "Condizioni", value: "Soluzioni in russo" },
          { label: "Termine di confronto", value: "Una richiesta generica a un modello" },
        ],
      },
      p: [
        "Perché: la domanda determina che cosa misuri e che cosa puoi affermare. Una domanda troppo ampia non si può chiudere con i dati di 12 partecipanti.",
      ],
      list: [
        "La lacuna è ciò che manca nella letteratura. Cercala nelle sezioni Discussione e nei limiti degli articoli recenti: sono gli autori stessi a scrivere che cosa resta da studiare.",
        "La RQ è la domanda di ricerca: precisa, con un confronto, e tale che i tuoi dati possano rispondere.",
        "Il contributo è ciò che l’articolo aggiunge. Non più di tre.",
      ],
      table: {
        head: ["RQ debole", "Che cosa non va", "Meglio"],
        rows: [
          [
            "Si può usare l’IA nell’istruzione?",
            "Troppo ampia, e la risposta è ovvia",
            "Di quanto una mappa esplicita degli errori tipici cambia la quota di cause mancate nella correzione di soluzioni di matematica in russo, rispetto a una richiesta generica a un modello?",
          ],
          [
            "Quale modello è migliore?",
            "Migliore per che cosa, e secondo quale metrica?",
            "Come influisce l’anonimizzazione del testo su Precision e Recall nella correzione delle soluzioni?",
          ],
        ],
      },
      rule: "L’HARKing — adattare l’ipotesi al risultato — è inaccettabile. Il protocollo datato del modulo M3 mostra che la domanda e i criteri sono venuti prima dei dati.",
    },
    {
      h: "Passo 1. Scegli il tipo di articolo",
      figure: {
        kind: "cards",
        title: "Che tipo di articolo puoi scrivere",
        items: [
          {
            title: "Studio pilota",
            text: "Una prima verifica su un piccolo campione",
            note: "La tua opzione principale",
          },
          {
            title: "Studio di caso",
            text: "L’analisi di un’applicazione concreta",
            note: "Il contesto conta",
          },
          {
            title: "Metodologico",
            text: "Un approccio e la sua prima verifica",
            note: "Istruzione, discipline umanistiche",
          },
          {
            title: "Rassegna",
            text: "Sistematizzare i lavori esistenti",
            note: "Pochi dati propri",
          },
        ],
      },
      p: [
        "Perché: il tipo di articolo stabilisce che cosa ci si aspetta da esso. Uno studio pilota non deve dimostrare un effetto, ma deve mostrare onestamente che cosa vale la pena verificare dopo.",
      ],
      table: {
        head: ["Tipo", "Di che cosa tratta", "Quando è adatto"],
        rows: [
          [
            "Studio pilota",
            "Una prima verifica su un piccolo campione",
            "Una sperimentazione con 10–20 persone: la tua opzione principale",
          ],
          [
            "Studio di caso",
            "L’analisi dettagliata di un’applicazione concreta",
            "Un solo gruppo di lavoro, quando il contesto conta",
          ],
          [
            "Articolo metodologico",
            "La descrizione di un approccio e della sua prima verifica",
            "Un nuovo modo di lavorare, spesso nell’istruzione e nelle discipline umanistiche",
          ],
          [
            "Rassegna",
            "Sistematizzare i lavori su un tema",
            "Quando hai pochi dati propri ma molta letteratura",
          ],
        ],
      },
      rule: "Chiama il lavoro con il suo nome. 12 partecipanti fanno uno studio pilota, non una prova di efficacia.",
    },
    {
      h: "Passo 2. Cerca la letteratura secondo un protocollo",
      figure: {
        kind: "funnel",
        title: "Il protocollo di ricerca nel caso",
        items: [
          { value: 120, label: "Trovati con le query" },
          { value: 34, label: "Pertinenti dal titolo" },
          { value: 12, label: "Pertinenti dall’abstract" },
          { value: 10, label: "Letti per intero" },
        ],
      },
      p: [
        "Perché: il protocollo mostra a un revisore che non hai scelto solo articoli comodi. E ti permette di ripetere la ricerca tu stesso dopo un mese.",
        "Tieni un protocollo di ricerca bibliografica, come nel modulo M1: dove hai cercato, con quali query, quando e che cosa hai trovato. Cerca in Google Scholar, Semantic Scholar e OpenAlex, e per i lavori in russo in eLibrary e CyberLeninka. Annota in anticipo i criteri di selezione: per esempio, studi empirici degli ultimi 5 anni su materiale simile.",
      ],
      rule: "Apri e leggi ogni fonte tu stesso. L’IA inventa riferimenti e attribuisce agli articoli conclusioni di altri autori.",
    },
    {
      h: "Passo 2. Fai una sintesi, non un riassunto",
      figure: {
        kind: "matrix",
        title: "Che cosa hanno misurato gli studi A, B e C, e che cosa manca",
        head: ["Fonte", "Tempo", "Qualità", "Persone nel ciclo", "Mappa degli errori"],
        rows: [
          { name: "Articolo A", cells: ["+", "−", "+", "−"] },
          { name: "Articolo B", cells: ["−", "+", "−", "−"] },
          { name: "Articolo C", cells: ["−", "−", "+", "?"] },
        ],
        legend:
          "+ studiato · − non studiato · ? non chiaro. Le fonti sono inventate. La colonna vuota «Mappa degli errori» è la lacuna.",
      },
      p: [
        "Perché: un riassunto procede articolo per articolo: «A ha fatto questo, B ha fatto quello». Una sintesi procede idea per idea: che cosa si sa, dove gli studi divergono, che cosa nessuno ha verificato. Per questo serve una tabella.",
      ],
      table: {
        head: ["Fonte", "Metodo", "Risultato", "Limite", "Legame con la RQ"],
        rows: [
          [
            "Articolo A",
            "Esperimento, 40 insegnanti",
            "30% di tempo in meno",
            "Testi in inglese; sviste non misurate",
            "Nessun dato sulla qualità",
          ],
          [
            "Articolo B",
            "Confronto di modelli su un dataset",
            "Recall fino all’85%",
            "Nessuna persona coinvolta",
            "Nessun legame con il lavoro reale",
          ],
          [
            "Articolo C",
            "Interviste, 15 insegnanti",
            "Sfiducia nei suggerimenti",
            "Nessuna misurazione",
            "Spiega un possibile scarto",
          ],
        ],
      },
      example:
        "Gli articoli A e B mostrano che i modelli velocizzano la verifica e trovano molti errori, ma misurano o il tempo o la qualità e ignorano la mappa degli errori di una scuola concreta. Come una mappa esplicita influisca sulle sviste nel lavoro di un insegnante non è stato studiato.",
    },
    {
      h: "Passo 3. Rendi il risultato riproducibile",
      figure: {
        kind: "formula",
        title: "Che cosa annotare perché l’esperimento si possa ripetere",
        parts: [
          { label: "Modello", value: "Nome e versione" },
          { label: "Data", value: "Quando è stato eseguito" },
          { label: "Prompt", value: "Testo completo" },
          { label: "Dati", value: "Un set sintetico" },
          { label: "Confronto", value: "Baseline" },
        ],
      },
      p: [
        "Perché: i modelli vengono aggiornati di continuo. Senza nome, versione e data il tuo esperimento non si può ripetere, nemmeno da te tra sei mesi.",
      ],
      table: {
        head: ["Concetto", "Che cosa significa", "Nel caso del corso"],
        rows: [
          [
            "Riproducibilità",
            "Dati, procedura e confronto sono descritti in modo che il lavoro si possa ripetere",
            "Il protocollo, gli elaborati sintetici, il prompt, il nome e la versione del modello, la data",
          ],
          [
            "Baseline",
            "Il termine di confronto",
            "La correzione manuale e una richiesta generica a un modello",
          ],
          [
            "Ablazione",
            "Disattivare un componente per vederne il contributo",
            "Il prototipo senza la mappa degli errori",
          ],
          [
            "Manuale di codifica",
            "Le regole per codificare le interviste",
            "Il tema «sfiducia»: definizione, esempio, quando non applicarlo",
          ],
        ],
      },
      rule: "I modelli vengono aggiornati di continuo. Senza nome, versione e data l’esperimento non si può ripetere.",
    },
    {
      h: "Passo 3. Pianifica un’ablazione",
      figure: {
        kind: "bars",
        title: "Ablazione nel caso: Recall sul set di riferimento, %",
        groups: [
          {
            label: "Configurazione",
            bars: [
              { label: "Sistema completo", value: 90, accent: true },
              { label: "Senza la mappa degli errori", value: 67, accent: true },
              { label: "Senza l’anonimizzazione", value: 93 },
            ],
          },
        ],
      },
      p: [
        "Perché: se funziona un sistema fatto di più blocchi, non è chiaro quale blocco produca l’effetto. Fai passare lo stesso set di riferimento disattivando i blocchi uno alla volta.",
      ],
      table: {
        head: ["Configurazione", "Recall", "Precision", "Conclusione"],
        rows: [
          ["Sistema completo", "90%", "84%", "Il termine di confronto"],
          [
            "Senza la mappa degli errori",
            "67%",
            "61%",
            "La mappa degli errori dà il contributo principale",
          ],
          [
            "Senza l’anonimizzazione",
            "93%",
            "85%",
            "L’anonimizzazione abbassa appena la qualità, ma protegge i dati",
          ],
        ],
      },
      rule: "Disattiva un solo componente alla volta e usa ogni volta lo stesso set. Altrimenti non si capisce quale blocco abbia fatto la differenza.",
    },
    {
      h: "Passo 3. Indica tu per primo le minacce alla validità",
      figure: {
        kind: "cards",
        title: "Quattro minacce alla validità nel caso",
        items: [
          { title: "Interna", text: "Effetto apprendimento", note: "Ordine bilanciato" },
          {
            title: "Esterna",
            text: "12 insegnanti, dati sintetici",
            note: "Una conclusione per questo gruppo",
          },
          { title: "Di costrutto", text: "Tempo ≠ qualità", note: "Una metrica di salvaguardia" },
          { title: "Statistica", text: "Un piccolo campione", note: "Un test e prudenza" },
        ],
      },
      p: [
        "Perché: le minacce alla validità sono ciò che può aver distorto il risultato. Se le indichi per primo, per un revisore è più difficile trovarle al posto tuo. Molto lo hai già affrontato nel modulo M3.",
      ],
      table: {
        head: ["Tipo", "Domanda", "Nel caso del corso", "Che cosa è stato fatto"],
        rows: [
          [
            "Interna",
            "L’effetto è dovuto proprio al prototipo?",
            "Effetto apprendimento",
            "Ordine bilanciato",
          ],
          [
            "Esterna",
            "Si può trasferire ad altri?",
            "12 insegnanti, elaborati sintetici",
            "La conclusione è limitata a questo gruppo",
          ],
          [
            "Di costrutto",
            "Misuriamo ciò che volevamo misurare?",
            "Il tempo non è la qualità",
            "Una metrica di salvaguardia per le sviste",
          ],
          [
            "Statistica",
            "I dati bastano per la conclusione?",
            "Un piccolo campione",
            "Un test statistico, formulazioni prudenti",
          ],
        ],
      },
    },
    {
      h: "Passo 4. Componi uno scheletro IMRaD con i materiali del corso",
      figure: {
        kind: "route",
        title: "Un ordine di scrittura comodo",
        items: [
          { title: "Metodi", result: "Che cosa è stato fatto", tag: "Protocollo M3" },
          { title: "Risultati", result: "Solo fatti", tag: "Rapporto M3" },
          { title: "Discussione", result: "Significato e limiti", tag: "Analisi, sintesi" },
          { title: "Introduzione", result: "Lacuna e RQ", tag: "Passaporto M1" },
          { title: "Abstract", result: "Tutto in 200 parole", tag: "Per ultimo" },
        ],
      },
      p: [
        "Perché: Introduzione, Metodi, Risultati e Discussione è la struttura standard di un articolo empirico. Conviene non scrivere in quest’ordine: Metodi → Risultati → Discussione → Introduzione → abstract.",
      ],
      table: {
        head: ["Sezione", "A quale domanda risponde", "Che cosa prendere dal corso"],
        rows: [
          [
            "Introduzione",
            "Perché è importante, qual è la lacuna, qual è la RQ?",
            "Il Passaporto del problema, la tabella di sintesi",
          ],
          [
            "Metodi",
            "Che cosa è stato fatto, e si può ripetere?",
            "Il protocollo di sperimentazione, lo schema del prototipo",
          ],
          [
            "Risultati",
            "Che cosa è venuto fuori? Solo fatti",
            "Tabelle e metriche, temi delle interviste",
          ],
          [
            "Discussione",
            "Che cosa significa, e dove sono i limiti della conclusione?",
            "L’analisi, i limiti, il confronto con la letteratura",
          ],
        ],
      },
      rule: "Una conclusione che non va oltre i dati: prima i fatti, poi l’interpretazione.",
    },
    {
      h: "Passo 4. Usa l’IA in modo onesto",
      figure: {
        kind: "contrast",
        title: "L’IA nel lavoro su un articolo",
        bad: "Non consentito",
        good: "Consentito",
        rows: [
          ["Indicare l’IA tra gli autori", "Cercare i punti deboli nella logica"],
          ["Incollare testo senza verificarlo", "Migliorare lo stile del proprio testo"],
          ["Prendere riferimenti senza aprirli", "Suggerire query di ricerca"],
          ["«Migliorare» i dati", "Aiutare nei calcoli che poi verifichi"],
        ],
      },
      p: [
        "Perché: la posizione del COPE e della maggior parte degli editori è che l’IA non può essere autore, perché non risponde del lavoro, e che il suo uso va dichiarato. Leggi le regole della rivista prima dell’invio: sono diverse.",
      ],
      table: {
        head: ["Consentito", "Non consentito"],
        rows: [
          [
            "Trovare i punti deboli nella logica e nella struttura",
            "Indicare l’IA tra gli autori",
          ],
          [
            "Migliorare lo stile del tuo testo o tradurlo, poi verificare",
            "Incollare testo generato senza verifica né dichiarazione",
          ],
          [
            "Suggerire query di ricerca",
            "Prendere riferimenti e citazioni senza aprire la fonte",
          ],
          ["Aiutare nei calcoli che ricontrollerai", "Inventare o «migliorare» i dati"],
        ],
      },
      rule: "Alla fine dell’articolo va una dichiarazione sull’uso dell’IA: quale strumento, per che cosa, e che la responsabilità del testo è tua.",
    },
    {
      h: "Passo 5. Scegli una rivista e verificala",
      figure: {
        kind: "outcomes",
        title: "Dove inviare il tuo primo articolo",
        items: [
          {
            title: "Una rivista verificata",
            text: "Indicizzata in Scopus o WoS, o nell’elenco del Kazakistan",
            tone: "go",
          },
          {
            title: "Un convegno o una raccolta universitaria",
            text: "Feedback e una prima esperienza",
            tone: "change",
          },
          {
            title: "Un invito «in 3 giorni»",
            text: "Il segno di una rivista predatoria",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: pagare una rivista predatoria significa soldi persi e una macchia sul curriculum. Una verifica richiede 10 minuti.",
        "I segni di una rivista predatoria: pubblicazione a pagamento senza una vera revisione tra pari, promesse di pubblicare in pochi giorni, inviti in massa via e-mail, un ambito che copre «tutto», nessun contatto né comitato editoriale chiaro. Un pericolo a parte sono le riviste clonate: siti che copiano una rivista vera.",
      ],
      table: {
        head: ["Che cosa verificare", "Dove", "Come"],
        rows: [
          [
            "Indicizzazione",
            "Scopus Sources, Web of Science Master Journal List",
            "Trova la rivista tramite l’ISSN e vai sul suo sito dal link dell’elenco",
          ],
          [
            "Riconoscimento in Kazakistan",
            "L’elenco delle pubblicazioni riconosciute dall’organo competente per la scienza e l’istruzione superiore",
            "Controlla l’elenco in vigore e i requisiti della tua università",
          ],
          [
            "Accesso aperto",
            "DOAJ",
            "La rivista è nella directory, e i suoi costi sono indicati apertamente",
          ],
          [
            "Affidabilità",
            "La checklist Think. Check. Submit.",
            "Rispondi alle sue domande prima dell’invio",
          ],
        ],
      },
      rule: "La tua prima pubblicazione non deve per forza essere in Scopus. Un convegno o una raccolta universitaria ti danno feedback ed esperienza.",
      example:
        "Nel 2017 alcuni ricercatori inviarono a 360 riviste la candidatura di una scienziata inventata, «Anna O. Szust», per un posto nel comitato editoriale. 48 riviste la accettarono, per lo più presenti negli elenchi di riviste predatorie (Nature, 2017). Una rivista predatoria non controlla nemmeno i suoi editor, figuriamoci gli articoli.",
    },
    {
      h: "Passo 5. Invia l’articolo e rispondi ai revisori",
      figure: {
        kind: "chain",
        title: "Il percorso di un manoscritto dopo l’invio",
        start: "Invio",
        end: "Pubblicazione",
        items: [
          "Lettera di accompagnamento",
          "Revisione tra pari",
          "Lettera di risposta e modifiche",
          "Decisione dell’editor",
        ],
      },
      p: [
        "Perché: una revisione non è un verdetto ma un elenco di modifiche. Quasi ogni articolo viene rimandato per revisione, e ciò che conta è una risposta cortese e precisa a ogni osservazione.",
      ],
      list: [
        "Lettera di accompagnamento: che cosa hai studiato, che cosa c’è di nuovo, perché questa rivista.",
        "CRediT è uno standard di 14 ruoli d’autore: per esempio, concettualizzazione, metodologia, scrittura. L’IA non riceve un ruolo.",
        "Scienza aperta: l’articolo, i dati e il codice si richiamano a vicenda e hanno versioni. Zenodo assegna un identificativo DOI permanente.",
        "Una lettera di risposta risponde a ogni osservazione del revisore e indica la modifica. Se non sei d’accordo, spiega cortesemente perché.",
      ],
    },
    {
      h: "Passo 5. Proteggere il risultato prima della pubblicazione",
      figure: {
        kind: "stages",
        title: "L’ordine da seguire se il risultato diventerà un prodotto",
        here: "Da decidere ora",
        current: 0,
        items: [
          { title: "Protezione", text: "Una domanda di brevetto o un know-how" },
          { title: "Pubblicazione", text: "Divulgazione pubblica" },
          { title: "Commercializzazione", text: "M5: prodotto e finanziamenti" },
        ],
      },
      p: [
        "Perché: un articolo è una divulgazione pubblica. Se pensi di commercializzare il risultato, risolvi prima la questione della protezione e pubblica dopo.",
        "Dopo una divulgazione pubblica hai 6 mesi per depositare una domanda di brevetto per invenzione (legge del Kazakistan sui brevetti, art. 6). I programmi e gli algoritmi in quanto tali non sono considerati invenzioni, quindi parlane in anticipo con l’ufficio di trasferimento tecnologico della tua università. Le pubblicazioni e i titoli di protezione funzionano insieme: entrambi attestano il livello di maturità di una tecnologia.",
      ],
      rule: "L’ordine: protezione → pubblicazione → commercializzazione. I criteri e le condizioni in Kazakistan sono trattati nella lezione 18 (M5).",
    },
  ],
  terms: [
    ["Contributo scientifico", "Una conoscenza nuova e verificabile"],
    ["Lacuna", "Ciò che manca nella letteratura esistente"],
    ["RQ", "Domanda di ricerca (research question)"],
    ["HARKing", "Un’ipotesi formulata dopo i risultati: inaccettabile"],
    ["Studio pilota", "Una prima verifica su un piccolo campione"],
    [
      "Sintesi della letteratura",
      "Confrontare gli studi per idee invece di riassumerli uno per uno",
    ],
    ["Riproducibilità", "Una descrizione che permette a qualcun altro di ripetere il lavoro"],
    ["Ablazione", "Verificare il contributo di un componente disattivandolo"],
    ["Minacce alla validità", "Che cosa può aver distorto il risultato"],
    ["Manuale di codifica", "Le regole per codificare le interviste (codebook)"],
    ["IMRaD", "Introduzione, Metodi, Risultati e Discussione"],
    ["Rivista predatoria", "Pubblicazione a pagamento senza una vera revisione tra pari"],
    ["Rivista clonata", "Un sito che copia una rivista vera"],
    [
      "Lettera di risposta",
      "Una risposta a ogni osservazione del revisore che indica la modifica",
    ],
    ["CRediT", "I ruoli d’autore"],
    ["COPE", "Comitato per l’etica delle pubblicazioni (Committee on Publication Ethics)"],
  ],
  templates: [
    {
      name: "Formulazione della RQ",
      body: "Come cambia [intervento] la [metrica] per [chi] in [condizioni] rispetto a [termine di confronto]?",
    },
    {
      name: "Tabella di sintesi",
      body: "Fonte | Metodo | Risultato | Limite | Legame con la RQ",
    },
    {
      name: "Protocollo di ricerca bibliografica",
      body: "Data | Banca dati (Google Scholar, Semantic Scholar, OpenAlex, eLibrary, CyberLeninka) | Query | Trovati | Selezionati dal titolo | Dall’abstract | Letti\nCriteri di selezione: [tipo di studi, anni, lingua, materiale]",
    },
    {
      name: "Scheletro IMRaD",
      body: "Introduzione: [importanza; che cosa si sa; la lacuna; RQ e contributo]\nMetodi: [partecipanti; materiali; disegno; prototipo, modello e versione; metriche; etica]\nRisultati: [tabelle; risultato principale; fallimenti; temi delle interviste]\nDiscussione: [risposta alla RQ; confronto con la letteratura; minacce alla validità; che cosa fare dopo]\nAlla fine: [dichiarazione sull’IA; disponibilità dei dati; ruoli degli autori]",
    },
    {
      name: "Dichiarazione sull’uso dell’IA",
      body: "Nella preparazione di questo lavoro è stato usato [strumento, versione] per [scopo]. L’autore ha verificato il risultato, ha apportato modifiche e si assume la piena responsabilità del contenuto della pubblicazione.",
    },
    {
      name: "Lettera di risposta",
      body: "Osservazione del revisore: [citazione]\nChe cosa è stato fatto: [modifica, oppure motivazione del perché non si è cambiato nulla]\nDove: [sezione, pagina]",
    },
    {
      name: "Prompt: un revisore severo",
      body: "Sei un revisore severo di una rivista scientifica. Ecco lo scheletro dell’articolo: [testo] e la tabella di sintesi: [tabella].\nTrova dove una conclusione va oltre i dati, dove la lacuna non è giustificata e quali minacce alla validità non sono indicate. Basati solo su questo testo e non inventare fonti. Non fare complimenti; elenca solo i problemi.",
    },
  ],
  practice: {
    title: "Scheletro dell’articolo",
    minutes: 60,
    steps: [
      "Passo 1. Formula il contributo, la lacuna e 1 RQ secondo il modello. (10 min)",
      "Passo 2. Trova le prime 5 fonti (Google Scholar, Semantic Scholar) e tieni un protocollo di ricerca. (15 min)",
      "Passo 2. Compila per loro la tabella di sintesi: fonte | metodo | risultato | limite | legame con la RQ. (10 min)",
      "Passo 3. Pianifica un’ablazione: quale componente disattiverai e che cosa confronterai. (5 min)",
      "Passo 4. Scrivi uno scheletro IMRaD con 3–5 punti per sezione. (15 min)",
      "Passo 5. Scegli 2 riviste e verificale in Scopus o Web of Science e per i segni di pratiche predatorie. (5 min)",
    ],
    deliverable:
      "RQ + protocollo di ricerca + una tabella di sintesi avviata + un piano di ablazione + uno scheletro IMRaD + una rivista scelta.",
  },
  homework: [
    "Passo 2. Porta le fonti a 10, apri ognuna tu stesso e completa la tabella di sintesi.",
    "Passo 3. Esegui l’ablazione sul set di riferimento e registra il risultato in una tabella.",
    "Passo 4. Scrivi una bozza della sezione Metodi: gran parte è già nel protocollo di sperimentazione.",
  ],
  checklist: [
    "Il contributo è formulato come conoscenza nuova, non come descrizione di un prodotto.",
    "La RQ contiene un confronto, e i tuoi dati possono rispondere.",
    "Almeno 10 fonti, ognuna aperta da te personalmente.",
    "La tabella di sintesi mostra la lacuna invece di riassumere articoli.",
    "Sono indicati il nome, la versione e la data del modello usato.",
    "Le minacce alla validità sono indicate, e la conclusione non va oltre i dati.",
    "La rivista è verificata negli elenchi e con la checklist, e la dichiarazione sull’IA è pronta.",
    "Hai deciso se il risultato va protetto prima della pubblicazione.",
  ],
  mistakes: [
    "Descrivere il prodotto invece del contributo: «abbiamo costruito un’app».",
    "Riassumere gli articoli uno per uno invece di fare una sintesi.",
    "Prendere riferimenti dall’IA senza aprirli.",
    "Cambiare la domanda per adattarla al risultato e spacciarla per quella iniziale.",
    "Chiamare prova di efficacia uno studio pilota con 12 persone.",
    "Non indicare la versione del modello: l’esperimento diventa irriproducibile.",
    "Pagare una rivista senza averla verificata negli elenchi. Meglio andare sul suo sito dal link in Scopus: le riviste clonate sembrano vere.",
  ],
  quiz: [
    {
      q: "A che cosa serve un’ablazione?",
      options: [
        "A velocizzare il modello",
        "Ad accorciare l’articolo",
        "A mostrare il contributo di un componente specifico",
      ],
      correct: 2,
      why: "Disattivare un componente mostra che l’effetto viene proprio da quel componente.",
    },
    {
      q: "Quale di queste frasi è un contributo scientifico?",
      options: [
        "Regole esplicite riducono la quota di sviste rispetto a una richiesta generica",
        "Abbiamo costruito un’app comoda per gli insegnanti",
        "Il prototipo è pubblicato e funziona a un indirizzo",
      ],
      correct: 0,
      why: "Un contributo è una conoscenza nuova e verificabile. Il resto descrive un prodotto.",
    },
    {
      q: "Quale domanda di ricerca è migliore?",
      options: [
        "Si può usare l’IA nel diritto?",
        "Come influisce l’anonimizzazione del testo sul Recall nella correzione delle soluzioni?",
        "Qual è il modello migliore in questo momento?",
      ],
      correct: 1,
      why: "La domanda è precisa, con una metrica chiara, e i dati possono rispondere.",
    },
    {
      q: "Un’ipotesi è stata formulata dopo i risultati e spacciata per quella iniziale. Come si chiama?",
      options: ["Ablazione", "Riproducibilità", "HARKing"],
      correct: 2,
      why: "È un adattamento inaccettabile. Un protocollo datato protegge da esso sia te sia il lettore.",
    },
    {
      q: "Quale sezione IMRaD spiega perché il risultato è venuto così?",
      options: ["Metodi", "Discussione", "Risultati"],
      correct: 1,
      why: "I Risultati contengono solo fatti. L’interpretazione e i limiti vanno nella Discussione.",
    },
    {
      q: "Si può indicare l’IA come coautore di un articolo?",
      options: [
        "No: non risponde del lavoro, e il suo uso va dichiarato",
        "Sì, se ha scritto più di metà del testo",
        "Sì, se la rivista non lo chiede",
      ],
      correct: 0,
      why: "È la posizione del COPE e della maggior parte degli editori. La responsabilità resta agli autori.",
    },
    {
      q: "Arriva un invito via e-mail: pubblicazione in 3 giorni, pagamento anticipato. Che cosa fai?",
      options: [
        "Pago finché l’offerta è valida",
        "Chiedo a un’IA se la rivista è affidabile, poi invio",
        "Lo considero un segno di pratica predatoria e verifico la rivista negli elenchi",
      ],
      correct: 2,
      why: "Una vera revisione tra pari non si fa in 3 giorni, e la rivista potrebbe essere un clone.",
    },
    {
      q: "Vuoi un brevetto e stai per inviare un articolo. Che cosa fai per prima cosa?",
      options: [
        "Risolvo la questione della protezione: dopo la pubblicazione ho 6 mesi per depositare",
        "Pubblico: un brevetto si può ottenere in qualsiasi momento",
        "Nascondo i risultati ai revisori",
      ],
      correct: 0,
      why: "Un articolo è una divulgazione pubblica. Il periodo di grazia per depositare una domanda è limitato a 6 mesi.",
    },
  ],
};
