import type { Lesson } from "../types";

export const lesson6: Lesson = {
  id: "m2-l6",
  num: 9,
  title: "Fase 6. Architettura e MVP",
  hours: 2,
  goal: "Progettare un’architettura in cui il meccanismo di novità sia visibile, e costruire l’MVP.",
  outcome:
    "Uno schema dell’architettura, una stima dei costi, uno scenario completo funzionante e un README. Discussione intermedia: settimana 11 (15 punti).",
  theory: [
    {
      h: "Perché questa lezione: un MVP non è una versione ridotta di tutto ciò che avevi previsto",
      figure: {
        kind: "stats",
        title: "Lanciare tutto insieme o verificare un solo scenario",
        caption:
          "Fonti: rapporti interni sul lancio di HealthCare.gov (2013), il racconto del fondatore di Dropbox sull’MVP in video.",
        items: [
          {
            value: "≈ 6",
            label:
              "persone sono riuscite a sottoscrivere un’assicurazione il primo giorno su un portale lanciato tutto insieme",
            source: "HealthCare.gov, 2013",
          },
          {
            value: "5.000 → 75.000",
            label: "la lista d’attesa è cresciuta in una notte dopo un video di 3 minuti con un solo scenario",
            source: "Dropbox, 2007",
          },
        ],
      },
      p: [
        "Hai un backlog, AGENTS.md e una prima esperienza di delega. È ora di costruire ciò per cui tutto questo è stato fatto: un prototipo su cui verificare l’ipotesi del modulo M1. Per questo ti servono uno schema in cui la novità sia visibile, una stima dei costi e uno scenario che funzioni dall’inizio alla fine.",
        "La discussione intermedia è nella settimana 11 e vale 15 punti. Lì non si mostra il numero di funzioni, ma un percorso utente funzionante e il meccanismo di novità sullo schema.",
      ],
      table: {
        head: ["Trappola", "Che cosa succede", "Che cosa ti protegge"],
        rows: [
          [
            "La novità solo a parole",
            "Lo schema non ha nessun blocco che la realizzi",
            "Il meccanismo di novità sullo schema",
          ],
          [
            "Tutto affidato al modello",
            "Costoso, lento e imprevedibile",
            "Codice ovunque sia possibile",
          ],
          [
            "Un pattern complesso fin dall’inizio",
            "Agenti dove basterebbe una catena",
            "I pattern, dal semplice al complesso",
          ],
          [
            "La fattura dell’API arriva come una sorpresa",
            "Il budget finisce durante la sperimentazione",
            "Una stima dei costi e dei limiti",
          ],
          [
            "Tante funzioni, nessuna finita",
            "Niente da mostrare alla discussione",
            "Un solo scenario completo",
          ],
        ],
      },
      rule: "Prima il percorso dall’ingresso al risultato con uno stub, poi il modello vero, poi tutto il resto.",
      example:
        "Nel 2013 il portale statunitense dell’assicurazione sanitaria HealthCare.gov è stato lanciato tutto insieme, e il primo giorno, secondo rapporti interni, circa 6 persone sono riuscite a sottoscrivere un’assicurazione tramite esso. Nel 2007 Dropbox, invece di un prodotto, ha mostrato un video di tre minuti con uno scenario completo, e la lista d’attesa è passata in una notte da 5.000 a 75.000 persone: l’ipotesi è stata verificata prima che si costruisse tutto.",
    },
    {
      h: "Che cosa sono un meccanismo di novità, un’architettura, un MVP e uno scenario completo",
      figure: {
        kind: "formula",
        title: "I tre livelli di un’app e il modello",
        parts: [
          { label: "Browser", value: "Mostra" },
          { label: "Server", value: "Decide e chiama il modello" },
          { label: "Modello", value: "Lavora con il significato" },
          { label: "Database", value: "Conserva" },
        ],
      },
      p: [
        "L’architettura risponde alla domanda: che cosa succede ai dati dall’ingresso al risultato, e chi risponde di che cosa: il codice, il modello o una persona.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Meccanismo di novità",
            "Il blocco dello schema che realizza la dichiarazione di novità del modulo M1",
            "La novità si può mostrare e verificare",
          ],
          [
            "Schema dell’architettura",
            "5–8 blocchi dall’ingresso al risultato",
            "Mostra dove lavorano il codice, il modello e una persona",
          ],
          [
            "Frontend, backend, database",
            "Che cosa vede il browser, che cosa decide il server, che cosa si conserva",
            "I confini di sicurezza",
          ],
          [
            "Pattern",
            "Una soluzione tipo: una catena, il RAG, un agente, un critico",
            "Non reinventare e non complicare",
          ],
          [
            "Rate limit",
            "Un limite di richieste e token per periodo",
            "Il prototipo non si bloccherà durante la sperimentazione",
          ],
          ["MVP", "Un prodotto minimo per verificare l’ipotesi", "Verificare in fretta l’essenziale"],
          [
            "Stub",
            "Una risposta provvisoria al posto del modello",
            "Verificare prima tutta la catena",
          ],
          [
            "Wireframe",
            "Una bozza di schermata senza colori né caratteri",
            "Trovare i passaggi superflui prima del codice",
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
          { title: "Schema e novità", result: "5–8 blocchi per livello", tag: "15 min" },
          { title: "Pattern", result: "Perché niente di più semplice", tag: "5 min" },
          { title: "Costo", result: "1 compito e 1.000 al mese", tag: "10 min" },
          { title: "Schermate", result: "3–5 wireframe", tag: "10 min" },
          {
            title: "Scenario completo",
            result: "Un MVP con uno stub e un README",
            tag: "25 min",
          },
        ],
      },
      p: [
        "In questa lezione progetti tutto il prototipo e costruisci il primo percorso utente funzionante. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Disegna lo schema per livelli e metti in evidenza il meccanismo di novità",
            "15 minuti",
            "Uno schema dell’architettura",
          ],
          [
            "2",
            "Scegli il pattern più semplice che va bene",
            "5 minuti",
            "Un pattern motivato",
          ],
          [
            "3",
            "Calcola il costo di un compito e di un mese di lavoro",
            "10 minuti",
            "Una stima dei costi",
          ],
          [
            "4",
            "Disegna le schermate dello scenario e verificale con il brief",
            "10 minuti",
            "Wireframe di 3–5 schermate",
          ],
          [
            "5",
            "Affida all’agente lo scenario completo con uno stub e scrivi il README",
            "25 minuti",
            "Un percorso funzionante a un indirizzo",
          ],
        ],
      },
      rule: "A casa sostituirai lo stub con il modello, pubblicherai l’MVP e ti preparerai alla discussione intermedia della settimana 11.",
    },
    {
      h: "Passo 1. Mostra il meccanismo di novità sullo schema",
      figure: {
        kind: "venn",
        title: "Il meccanismo di novità sta dove si incontrano tre condizioni",
        center: "Meccanismo di novità",
        items: [
          { title: "Dichiarato nel modulo M1", text: "La mappa degli errori e l’anonimizzazione" },
          { title: "Sullo schema", text: "Un blocco separato che si può indicare" },
          { title: "Verificabile", text: "Un test mostrerà che il blocco funziona" },
        ],
      },
      p: [
        "Perché: alla discussione ti chiederanno dove si trova, nel prototipo, ciò che ti distingue dagli analoghi. La risposta deve essere un blocco dello schema, non una frase.",
        "Lo schema deve avere un blocco preciso che realizza la dichiarazione di novità del modulo M1. Nel caso erano state dichiarate la mappa degli errori e l’anonimizzazione, quindi sullo schema sono blocchi separati.",
      ],
      rule: "Se non riesci a indicare il meccanismo di novità sullo schema, nel prototipo non c’è novità.",
    },
    {
      h: "Passo 1. Disegna uno schema di 5–8 blocchi",
      figure: {
        kind: "chain",
        title: "Il percorso di una soluzione nel caso guida",
        start: "Testo della soluzione",
        end: "Registro",
        items: [
          "Anonimizzazione: codice, novità",
          "Divisione in passaggi: codice",
          "Diagnosi con la mappa degli errori: modello, novità",
          "Verifica dell’output: codice",
          "Interfaccia: decide l’insegnante",
        ],
      },
      p: [
        "Perché: lo schema mostra dove il modello serve davvero. Ogni blocco affidato al codice è più economico, più veloce e più prevedibile.",
        "Lo schema spiega che cosa succede ai dati dall’ingresso al risultato. Fai con il codice tutto ciò che il codice normale sa fare: è prevedibile, gratuito e più facile da verificare. Lascia al modello il lavoro con il significato.",
      ],
      table: {
        head: ["Blocco nel caso", "Che cosa fa", "Chi lo fa"],
        rows: [
          ["1. Ingresso", "Riceve il testo della soluzione", "Codice"],
          [
            "2. Anonimizzazione (novità)",
            "Sostituisce nomi, classe e scuola con etichette",
            "Codice",
          ],
          ["3. Divisione", "Divide la soluzione in passaggi", "Codice"],
          [
            "4. Diagnosi con la mappa degli errori (novità)",
            "Trova la causa dell’errore e sceglie il passo successivo",
            "Modello",
          ],
          [
            "5. Verifica dell’output",
            "C’è una citazione dalla soluzione, il formato è corretto",
            "Codice",
          ],
          [
            "6. Interfaccia",
            "Mostra la tabella; la decisione la prende l’insegnante",
            "Codice e una persona",
          ],
          ["7. Registro", "Annota che cosa è stato verificato e quanto è costato", "Codice"],
        ],
      },
    },
    {
      h: "Passo 1. Separa i livelli: interfaccia, server, database",
      figure: {
        kind: "cards",
        title: "Che cosa non deve fare ciascun livello",
        items: [
          {
            title: "Browser",
            text: "Schermate e moduli",
            note: "Niente chiavi e niente controllo dei permessi",
          },
          {
            title: "Server",
            text: "Logica e chiamata al modello",
            note: "Non fidarsi dei dati del browser",
          },
          {
            title: "Database",
            text: "Utenti, registrazioni, registro",
            note: "Niente dati personali reali in un database di prova",
          },
          {
            title: "Accesso e ruoli",
            text: "Chi sei e che cosa puoi fare",
            note: "Non scrivere una crittografia propria",
          },
        ],
      },
      p: [
        "Perché: l’agente scriverà il codice per qualsiasi livello, ma se non hai fissato i confini, la chiave finirà nel browser e il controllo dei permessi dove è facile aggirarlo.",
        "Un prototipo usato da persone ha tre livelli. L’agente scriverà il codice per qualsiasi livello, ma sei tu a fissare i confini tra loro: che cosa vede il browser, che cosa decide il server e che cosa conserva il database.",
      ],
      table: {
        head: ["Livello", "Che cosa fa", "Una scelta tipica per un MVP", "Che cosa non deve fare"],
        rows: [
          [
            "Interfaccia (frontend)",
            "Schermate, moduli, stati di caricamento e di errore",
            "React con componenti già pronti (Next.js, TanStack Start), Tailwind CSS",
            "Conservare chiavi e controllare i permessi",
          ],
          [
            "Server (backend, API)",
            "Logica, chiamate al modello con la chiave, controllo dei permessi",
            "Le funzioni server del framework, Node.js o Python (FastAPI)",
            "Fidarsi dei dati del browser senza verificarli",
          ],
          [
            "Database",
            "Utenti, registrazioni, registro",
            "PostgreSQL; per un prototipo di esercitazione, SQLite",
            "Conservare dati personali reali in un database di prova",
          ],
          [
            "Accesso e ruoli",
            "Chi sei e che cosa puoi fare",
            "Un fornitore di accesso già pronto o una libreria collaudata",
            "Scrivere una crittografia propria",
          ],
        ],
      },
      rule: "Del browser non ci si può fidare: tutto ciò che decide «consentito o no» si verifica sul server.",
      example:
        "Il percorso di una richiesta nel caso: l’insegnante incolla la soluzione di un alunno → un server in Kazakistan verifica i permessi e salva la registrazione → al modello va solo il testo della soluzione, senza il nome dell’alunno → l’analisi viene salvata nel database e compare sullo schermo.",
    },
    {
      h: "Passo 2. Scegli il pattern più semplice",
      figure: {
        kind: "stages",
        title: "I pattern, dal semplice al complesso",
        here: "Il caso",
        current: 1,
        items: [
          { title: "Una richiesta", text: "Il compito si risolve in un passo" },
          { title: "Una catena di passaggi", text: "I passaggi sono noti in anticipo" },
          { title: "RAG", text: "Basato sui tuoi documenti" },
          { title: "Agente", text: "Il percorso dipende dai dati" },
          { title: "Agente + critico", text: "Una seconda chiamata verifica la prima" },
          { title: "Più agenti", text: "Le soluzioni semplici non sono bastate" },
        ],
      },
      p: [
        "Perché: ogni passo verso destra aggiunge costo, ritardo e nuovi errori. La complessità deve ripagarsi nel risultato dei test, non nell’effetto che fa.",
      ],
      table: {
        head: ["Pattern", "Quando usarlo"],
        rows: [
          ["Una richiesta", "Il compito si risolve in un passo"],
          ["Una catena di passaggi", "I passaggi sono noti in anticipo. Comincia da qui"],
          ["RAG", "La risposta deve basarsi sui tuoi documenti"],
          ["Un agente con strumenti", "Il percorso dipende dai dati intermedi"],
          [
            "Agente + critico",
            "Un errore costa caro: una seconda chiamata verifica la prima. Più costoso, ma meno errori",
          ],
          ["Più agenti", "È dimostrato che le opzioni semplici non bastano"],
        ],
      },
      rule: "Aggiungi complessità solo quando un test ha mostrato che l’opzione più semplice non funziona.",
      example:
        "Nel caso è stata scelta una catena di passaggi: i passaggi sono gli stessi per ogni soluzione, e la mappa dei 20 errori sta nella richiesta. Un critico come seconda chiamata verrà aggiunto solo se i test della lezione 10 mostreranno più del 13% di sviste.",
    },
    {
      h: "Passo 3. Calcola il costo e fissa dei limiti",
      figure: {
        kind: "equation",
        title: "Il costo del caso guida",
        caption: "Prezzi indicativi: ingresso 1 $ per 1 mln di token, uscita 4 $ per 1 mln.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "0,004 $", label: "una chiamata" },
          { value: "20", label: "chiamate per serie" },
          { value: "0,08 $", label: "una serie di 10 elaborati" },
          { value: "1.000", label: "serie al mese" },
          { value: "80 $", label: "al mese" },
        ],
      },
      p: [
        "Perché: un prototipo dal costo imprevedibile non si può dare alle persone per la sperimentazione. Calcolarlo prima del lancio mostra se rientri nel budget.",
        "Costo di un compito ≈ ((token in ingresso × prezzo) + (token in uscita × prezzo)) × numero di chiamate. Controlla i prezzi sulla pagina del fornitore: cambiano spesso, e tra un modello e l’altro differiscono di decine di volte.",
        "Il rate limit è un limite di richieste e token per periodo. Il caching del prompt rende più economiche le ripetizioni se l’inizio della richiesta è lo stesso. Fissa i limiti in anticipo: quanto si può spendere e quanto aspettare.",
      ],
      example:
        "Prezzi indicativi: ingresso 1 $ per 1 mln di token, uscita 4 $ per 1 mln. Per una chiamata: 2.000 token in ingresso e 500 in uscita = 0,002 $ + 0,002 $ = 0,004 $. Una serie di 10 soluzioni, 2 chiamate per soluzione (analisi e passo successivo) = 0,08 $. 1.000 serie al mese = 80 $.",
    },
    {
      h: "Passo 4. Disegna le schermate dello scenario",
      figure: {
        kind: "cards",
        title: "I quattro stati di ogni schermata",
        items: [
          {
            title: "Caricamento",
            text: "L’analisi è in corso",
            note: "«Analisi della soluzione…»",
          },
          {
            title: "Vuoto",
            text: "Ancora nessun dato",
            note: "«Incolla il testo di una soluzione»",
          },
          {
            title: "Errore",
            text: "Che cosa è successo e che cosa fare",
            note: "«Il file supera 1 MB, accorcialo»",
          },
          { title: "Successo", text: "Il risultato", note: "Una tabella di analisi con citazioni" },
        ],
      },
      p: [
        "Perché: un insegnante non si arrovellerà davanti a una schermata poco chiara. I wireframe rivelano i passaggi superflui prima che l’agente li programmi.",
        "La UX è il percorso di una persona verso il risultato: quanti passaggi, dove esita, che cosa vede quando qualcosa va storto. La UI è l’aspetto delle schermate. Prima lo scenario e i wireframe, poi colori e caratteri: una bella schermata non salva dai passaggi superflui.",
      ],
      list: [
        "Una schermata: un compito principale e un pulsante principale.",
        "Il sistema mostra sempre il suo stato: caricamento, vuoto, errore, successo (euristiche di Nielsen).",
        "Un errore dice che cosa è successo e come rimediare, non «Errore 500».",
        "Prima il telefono: la schermata funziona a una larghezza di 375 px senza scorrimento orizzontale.",
        "Le notazioni della materia sono quelle a cui si è abituati: le formule con KaTeX, non «x^2/3».",
        "Accessibilità secondo le WCAG 2.2: contrasto del testo di almeno 4,5:1, etichette sui campi, uso da tastiera.",
        "Un design system: gli stessi pulsanti, spaziature e colori; dai all’agente un link ai componenti, non «fallo bello».",
      ],
      example:
        "Un test con cinque utenti: dai il compito «analizza una soluzione», resta in silenzio e annota dove la persona si è bloccata. Secondo Jakob Nielsen, cinque persone trovano la maggior parte dei problemi di un’interfaccia.",
    },
    {
      h: "Passo 5. Costruisci un solo scenario completo",
      figure: {
        kind: "route",
        title: "Dallo stub alla discussione",
        items: [
          {
            title: "Scenario con uno stub",
            result: "Il percorso dall’ingresso alla tabella",
            tag: "Lezione",
          },
          { title: "Stub → modello", result: "Un’analisi vera", tag: "Casa", home: true },
          {
            title: "Pubblicazione e README",
            result: "L’MVP a un indirizzo",
            tag: "Casa",
            home: true,
          },
          {
            title: "Discussione intermedia",
            result: "15 punti",
            tag: "Settimana 11",
            home: true,
          },
        ],
      },
      p: [
        "Perché: un solo scenario che funziona fino in fondo verifica l’ipotesi. Dieci funzioni iniziate non verificano niente.",
        "Un MVP è un prodotto minimo per verificare l’ipotesi, non una versione ridotta di tutto ciò che avevi previsto. Costruisci prima il percorso dall’ingresso al risultato con uno stub al posto del modello, poi collega il modello. Così vedi subito che tutta la catena funziona.",
      ],
      table: {
        head: ["Nell’MVP del caso", "Non ora"],
        rows: [
          ["Caricamento di una soluzione in .txt", "Foto di quaderni e scansioni"],
          ["Analisi secondo 20 errori tipici", "Un editor della mappa degli errori"],
          ["Una tabella di analisi con citazioni", "Invio degli esercizi direttamente all’alunno"],
          ["Un registro delle verifiche", "Profili personali e ruoli"],
        ],
      },
    },
    {
      h: "Passo 5. Descrivi il modello dei dati prima del codice",
      figure: {
        kind: "formula",
        title: "Le entità del caso guida",
        parts: [
          { label: "Utente", value: "L’insegnante" },
          { label: "Soluzione", value: "Testo anonimizzato" },
          { label: "Analisi", value: "Passaggio, citazione, causa" },
          { label: "Errore tipico", value: "Dalla mappa" },
        ],
      },
      p: [
        "Perché: l’agente scrive tabelle in fretta, ma solo tu puoi decidere quali dati servono e dove, tra essi, ci sono dati personali.",
        "Prima di affidare il database all’agente, descrivi le entità, i campi e i collegamenti: «soluzione», «errore tipico», «analisi», «utente». L’agente scrive tabelle in fretta, ma decidere quali dati servono davvero e dove sono i dati personali spetta a te.",
      ],
      table: {
        head: ["Decisione", "Perché"],
        rows: [
          [
            "Un database relazionale (PostgreSQL) come scelta predefinita",
            "Collegamenti, transazioni, strumenti e hosting maturi",
          ],
          [
            "Ogni tabella ha una chiave primaria; i collegamenti passano per chiavi esterne",
            "Niente duplicati né registrazioni «orfane»",
          ],
          [
            "Lo schema cambia solo tramite migrazioni",
            "Ogni modifica è riproducibile e si può annullare",
          ],
          [
            "Indici sui campi di ricerca e di collegamento",
            "Le query non rallentano quando i dati crescono",
          ],
          [
            "Un utente del database separato con permessi minimi",
            "Una chiave dell’app trapelata non permetterà di cancellare tutto",
          ],
          [
            "Backup programmati e prove di ripristino",
            "Un backup da cui non si è mai ripristinato potrebbe non funzionare",
          ],
        ],
      },
      rule: "In sviluppo e nei prompt: solo dati sintetici o anonimizzati. I dati personali compaiono solo in produzione, in un database situato in Kazakistan.",
    },
    {
      h: "Passo 5. Scrivi il README e preparati alla discussione",
      figure: {
        kind: "formula",
        title: "Le cinque sezioni del README",
        parts: [
          { label: "Scopo", value: "Che cosa e per chi" },
          { label: "Avvio", value: "Come aprirlo" },
          { label: "Esempio", value: "Che cosa inserire" },
          { label: "Limiti", value: "Che cosa non sa fare" },
          { label: "IA", value: "Dove e come si usa" },
        ],
      },
      p: [
        "Perché: il README lo leggono il docente, gli esperti e tu stesso un mese dopo. Se da esso non si riesce ad avviare il progetto, per loro il progetto non esiste.",
        "Il README spiega a una persona esterna che cos’è il progetto e come avviarlo: scopo, avvio, esempio, limiti, uso dell’IA.",
        "Alla discussione intermedia (settimana 11) mostra lo schema con il meccanismo di novità, uno scenario completo dal vivo, la stima dei costi e il README.",
      ],
    },
  ],
  terms: [
    ["Meccanismo di novità", "Il blocco del prototipo che realizza la dichiarazione di novità"],
    [
      "Schema dell’architettura",
      "I blocchi del prototipo e il percorso dei dati dall’ingresso al risultato",
    ],
    ["Agente + critico", "Una seconda chiamata al modello verifica la prima"],
    ["Rate limit", "Un limite al numero di richieste e di token"],
    ["Caching del prompt", "Il riuso dell’inizio di una richiesta"],
    ["MVP", "Un solo scenario completo per verificare l’ipotesi"],
    ["Stub", "Un sostituto provvisorio di una parte del sistema con una risposta fissa"],
    ["README", "Come capire, avviare e verificare il progetto"],
    ["Frontend", "La parte dell’app nel browser: schermate e moduli"],
    ["Backend", "La parte server: logica, chiavi, accesso al database"],
    ["API", "Le regole con cui l’interfaccia parla con il server"],
    ["UX", "Il percorso dell’utente verso il risultato"],
    ["UI", "L’aspetto e gli elementi delle schermate"],
    ["Wireframe", "Una bozza schematica di schermata senza stili"],
    ["Design system", "Un insieme di componenti già pronti e di regole di stile"],
    ["Migrazione", "Una modifica registrata dello schema del database"],
  ],
  templates: [
    {
      name: "Stima dei costi",
      body: "Ingresso per chiamata: [N] token × [prezzo per 1 mln]\nUscita per chiamata: [N] token × [prezzo per 1 mln]\nChiamate per compito: [N]\nCosto di un compito: [importo]\nCompiti al mese: [N]\nCosto al mese: [importo]\nFonte e data dei prezzi: [link, data]",
    },
    {
      name: "README",
      body: "Scopo: [quale problema risolve e per chi]\nAvvio: [link o passi]\nEsempio: [ingresso → risultato]\nLimiti: [che cosa non sa fare, dove sbaglia]\nUso dell’IA: [modello, che cosa ha fatto l’agente, che cosa ha verificato una persona]\nAutori: [chi]",
    },
    {
      name: "Prompt: critica dell’architettura",
      body: "Ecco lo schema del prototipo: [blocchi]. Problema: [Problem Statement]. Novità: [dichiarazione].\nTrova i blocchi che si possono togliere o sostituire con codice normale. Mostra dove si perdono dati, che cosa succede quando il modello sbaglia e se il meccanismo di novità è visibile. Non fare complimenti; elenca solo i problemi.",
    },
    {
      name: "Brief dell’interfaccia per l’agente",
      body: "Utente: [chi]\nCompito principale della schermata: [un’azione]\nScenario: [passo 1 → passo 2 → risultato]\nStati: caricamento, vuoto, errore, successo\nTelefono: larghezza di 375 px senza scorrimento orizzontale\nAccessibilità: contrasto, etichette dei campi, uso da tastiera\nComponenti: [design system o libreria]\nDa non fare: [che cosa è superfluo]",
    },
    {
      name: "Modello dei dati",
      body: "Entità | Campi e tipi | Chiave primaria | Collegamenti | Eventuali dati personali | Dove si conserva\n[soluzione] | [id, testo, data] | [id] | [utente] | [no] | [PostgreSQL, Kazakistan]",
    },
    {
      name: "Prompt: schema del database e protezione dei dati",
      body: "Crea uno schema PostgreSQL per il prototipo: tabelle [entità del modello dei dati]. Non toccare il resto della logica.\n- Conserva le password solo come hash (Argon2id o bcrypt), mai in chiaro.\n- Prendi la stringa di connessione al database dalla variabile d’ambiente DATABASE_URL, non dal codice.\n- Invia al modello esterno solo il testo del compito, senza nomi né ID degli utenti.\nNei commenti dello schema, segna quali campi sono dati personali. Alla fine, mostra in quale file si fa l’hash della password e dove si costruisce la richiesta al modello.",
    },
  ],
  practice: {
    title: "Dallo schema all’MVP",
    minutes: 65,
    steps: [
      "Passo 1. Disegna uno schema di 5–8 blocchi secondo i livelli «interfaccia, server, database», evidenzia a colori il meccanismo di novità e indica per ogni blocco: codice o modello. (15 min)",
      "Passo 2. Scegli un pattern e motiva perché niente di più semplice va bene. (5 min)",
      "Passo 3. Calcola il costo di un compito e di 1.000 compiti al mese. (10 min)",
      "Passo 4. Disegna i wireframe di 3–5 schermate dello scenario e verificali con il brief dell’interfaccia: stati, telefono, accessibilità. (10 min)",
      "Passo 5. Affida all’agente lo scenario completo con uno stub al posto del modello e verificalo all’indirizzo. (20 min)",
      "Passo 5. Scrivi una bozza del README. (5 min)",
    ],
    deliverable:
      "Uno schema + una stima dei costi + uno scenario completo con uno stub + una bozza del README.",
  },
  homework: [
    "Passo 5. Sostituisci lo stub con il modello vero e fai funzionare lo scenario su dati sintetici.",
    "Passo 5. Pubblica l’MVP a un indirizzo, completa il README e prepara una demo per la discussione intermedia della settimana 11.",
    "Passo 5. Descrivi il modello dei dati secondo il modello: entità, chiavi, collegamenti, dove sono i dati personali e dove saranno conservati.",
  ],
  checklist: [
    "Il meccanismo di novità è visibile sullo schema come blocco separato.",
    "Per ogni blocco è indicato se è codice o modello.",
    "Il pattern scelto è motivato: perché niente di più semplice.",
    "La stima dei costi riporta la fonte e la data dei prezzi.",
    "Lo scenario completo va dall’ingresso al risultato a un indirizzo pubblico.",
    "Il README contiene i limiti e una sezione sull’uso dell’IA.",
    "I livelli sono separati: le chiavi e il controllo dei permessi stanno solo sul server.",
    "La schermata principale è stata verificata a 375 px di larghezza e con il brief dell’interfaccia.",
    "Hai trovato da solo nel codice dove si fa l’hash della password e dove si costruisce la richiesta al modello.",
  ],
  mistakes: [
    "Cominciare con un sistema multi-agente. Prima una catena semplice.",
    "Fare un MVP di 10 funzioni, nessuna finita.",
    "Non calcolare il costo. Un prototipo riuscito può risultare più caro del lavoro manuale.",
    "Affidare al modello ciò che il codice normale fa in modo affidabile.",
    "Disegnare uno schema senza meccanismo di novità.",
    "Controllare i permessi solo nell’interfaccia: un pulsante nascosto non protegge i dati.",
    "Modificare lo schema del database a mano, senza migrazioni.",
  ],
  quiz: [
    {
      q: "Da quale pattern cominci?",
      options: ["Più agenti", "Agente + critico", "Una catena di passaggi"],
      correct: 2,
      why: "L’architettura più semplice che funziona è la base. La complessità si aggiunge solo quando si è dimostrata necessaria.",
    },
    {
      q: "Una richiesta: 2.000 token in ingresso a 1 $ per milione, 500 in uscita a 4 $ per milione. Il costo?",
      options: ["0,004 $", "0,04 $", "0,0004 $"],
      correct: 0,
      why: "0,002 $ + 0,002 $ = 0,004 $ per chiamata.",
    },
    {
      q: "Una serie sono 20 chiamate al modello, e una chiamata costa 0,004 $. Quanto costano 1.000 serie?",
      options: ["8 $", "80 $", "800 $"],
      correct: 1,
      why: "0,004 $ × 20 = 0,08 $ per serie, × 1.000 = 80 $.",
    },
    {
      q: "Il meccanismo di novità non si può mostrare sullo schema. Che cosa significa?",
      options: [
        "Il prototipo per ora non ha novità",
        "Lo schema è troppo semplice",
        "La novità si vedrà alla discussione",
      ],
      correct: 0,
      why: "La novità deve essere realizzata da un blocco preciso; altrimenti resta una dichiarazione.",
    },
    {
      q: "Quale MVP è quello giusto?",
      options: [
        "10 funzioni, nessuna finita",
        "Un solo scenario completo che verifica l’ipotesi",
        "Un’interfaccia bella senza risultato",
      ],
      correct: 1,
      why: "Lo scopo di un MVP è verificare l’ipotesi, non mostrare tutto il piano.",
    },
    {
      q: "Che cosa conviene affidare al codice normale invece che al modello?",
      options: [
        "Collegare il ragionamento di un alunno a un errore tipico",
        "Spiegare la causa di un errore",
        "Sostituire i nomi con etichette durante l’anonimizzazione",
      ],
      correct: 2,
      why: "Il codice è prevedibile e gratuito. Il modello serve dove conta il significato.",
    },
    {
      q: "Dove verifichi se un utente può aprire il lavoro di un altro?",
      options: [
        "Nell’interfaccia: nascondo il pulsante",
        "Sul server, a ogni richiesta",
        "Da nessuna parte, se il link è lungo",
      ],
      correct: 1,
      why: "Una richiesta al server si può inviare aggirando l’interfaccia, quindi è il server a controllare i permessi.",
    },
    {
      q: "Che cosa riguarda la UX e non la UI?",
      options: ["Il colore del pulsante", "Quanti passaggi fino al risultato", "Il carattere del titolo"],
      correct: 1,
      why: "La UX è il percorso verso il risultato; la UI è l’aspetto.",
    },
    {
      q: "Il database viene copiato ogni notte, ma il ripristino dal backup non è mai stato provato. Che cosa significa?",
      options: [
        "I dati sono protetti in modo affidabile",
        "Non si sa se il backup funzionerà: prova il ripristino",
        "I backup non servono se c’è HTTPS",
      ],
      correct: 1,
      why: "Un backup ha valore solo se da esso si può ripristinare.",
    },
  ],
};
