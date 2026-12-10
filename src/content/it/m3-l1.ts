import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m3-l1",
  num: 13,
  title: "Progettare la sperimentazione",
  hours: 2,
  goal: "Pianificare un esperimento onesto prima della prima esecuzione.",
  outcome: "Un protocollo di sperimentazione e un modulo di consenso informato.",
  theory: [
    {
      h: "Perché questa lezione: buoni test non dimostrano ancora l’utilità",
      figure: {
        kind: "stages",
        title: "Dove ti trovi nel percorso del progetto",
        here: "Tu sei qui",
        current: 2,
        items: [
          { title: "Passaporto del problema", text: "M1: ipotesi e criterio di fallimento" },
          { title: "Test", text: "Lezione 10: il sistema funziona" },
          { title: "Sperimentazione", text: "M3: aiuta le persone?" },
          { title: "Discussione e articolo", text: "M4: che cosa è stato dimostrato" },
        ],
      },
      p: [
        "Nella lezione 10 hai verificato che l’agente trova gli errori sul set di riferimento. Ma il lavoro serve alle persone, non a un set di esempi. Un sistema può trovare tutto mentre gli insegnanti non se ne fidano e ricontrollano ogni soluzione da zero. Allora non c’è alcun beneficio, anche se i test sono verdi.",
        "La sperimentazione risponde a questa domanda con 10–20 partecipanti reali. Questa lezione spiega come pianificarla prima della prima esecuzione, perché ci si possa fidare del risultato, anche se non è quello che speravi.",
      ],
      table: {
        head: ["Che cosa confrontiamo", "Test", "Sperimentazione"],
        rows: [
          ["Domanda", "Il sistema funziona?", "È utile alle persone?"],
          [
            "Chi partecipa",
            "Tu e l’agente di programmazione",
            "10–20 persone del gruppo target",
          ],
          [
            "Materiale",
            "Un set di riferimento con una griglia di correzione",
            "Compiti realistici in condizioni vicine al lavoro reale",
          ],
          [
            "Risultato nel caso",
            "Recall del 90% sul set",
            "Gli insegnanti impiegano meno tempo per una serie di elaborati",
          ],
        ],
      },
      rule: "Buoni test non dimostrano l’utilità. La dimostra solo una verifica sulle persone, pianificata in anticipo.",
      example:
        "Nel 1924–1932 alcuni ricercatori dello stabilimento Hawthorne, negli Stati Uniti, studiarono come l’illuminazione influisse sul lavoro. La produttività saliva dopo quasi ogni cambiamento, anche quando la luce veniva abbassata: gli operai sapevano di essere osservati. Da allora l’«effetto Hawthorne» ricorda che senza un piano accurato non si misura il prototipo, ma il semplice fatto dell’esperimento.",
    },
    {
      h: "Che cosa sono una sperimentazione, un protocollo e una prova pilota",
      figure: {
        kind: "formula",
        title: "Di che cosa si compone un protocollo",
        parts: [
          { label: "Ipotesi", value: "43 → 26 minuti" },
          { label: "Disegno", value: "Prima / dopo, ordine bilanciato" },
          { label: "Partecipanti", value: "12 insegnanti" },
          { label: "Compiti", value: "2 serie equivalenti" },
          { label: "Consenso", value: "5 punti" },
        ],
      },
      p: [
        "Le parole nuove della lezione rispondono a una sola domanda: come impostare un esperimento perché il risultato dipenda dal prototipo e non dal caso o dalle tue speranze.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Sperimentazione",
            "La verifica dell’utilità su persone reali",
            "La risposta alla domanda principale del corso",
          ],
          [
            "Disegno della sperimentazione",
            "Come è impostato il confronto «senza» e «con»",
            "Perché ci sia un termine di confronto",
          ],
          [
            "Controbilanciamento",
            "Metà comincia con il prototipo, metà senza",
            "Elimina l’effetto apprendimento",
          ],
          [
            "Distorsione (bias)",
            "Tutto ciò che, oltre al prototipo, cambia il risultato",
            "Per sapere da che cosa proteggersi",
          ],
          [
            "Regole di esclusione",
            "Quando i dati di un partecipante non contano",
            "Non si può scartare a posteriori un partecipante scomodo",
          ],
          [
            "Consenso informato",
            "La persona capisce a che cosa acconsente",
            "L’etica e la legge sui dati personali",
          ],
          [
            "Prova pilota",
            "Un’esecuzione di prova con 1 persona",
            "Trovare le lacune del protocollo prima che arrivino i partecipanti",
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
          { title: "Ipotesi e disegno", result: "Un disegno motivato", tag: "10 min" },
          { title: "Partecipanti", result: "Criteri e un elenco", tag: "10 min" },
          { title: "Compiti e misure", result: "Serie e una tabella", tag: "25 min" },
          { title: "Consenso", result: "Un modulo in 5 punti", tag: "5 min" },
          { title: "Prova pilota e blocco", result: "Un protocollo datato", tag: "10 min" },
        ],
      },
      p: [
        "In questa lezione scrivi il protocollo e lo provi su una persona. La sperimentazione vera e propria si svolge dopo la lezione, prima della lezione 14. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Riprendi l’ipotesi del modulo M1 e scegli un disegno",
            "10 minuti",
            "Un disegno motivato",
          ],
          [
            "2",
            "Decidi chi invitare e quante persone",
            "10 minuti",
            "Criteri di selezione e un elenco",
          ],
          [
            "3",
            "Prepara compiti equivalenti e decidi che cosa misurare",
            "25 minuti",
            "Serie, istruzioni, una tabella",
          ],
          ["4", "Scrivi un modulo di consenso", "5 minuti", "Un modulo in 5 punti"],
          ["5", "Fai una prova pilota e blocca il protocollo", "10 minuti", "Un protocollo datato"],
        ],
      },
      rule: "Il protocollo si scrive prima dei dati. Tutto ciò che si decide dopo il primo partecipante è già un adattare il piano ai risultati.",
    },
    {
      h: "Passo 1. Riprendi l’ipotesi del modulo M1 senza modificarla",
      figure: {
        kind: "formula",
        title: "Che cosa verifichiamo nel caso",
        parts: [
          { label: "Oggi", value: "43 min per serie" },
          { label: "Obiettivo", value: "26 min con l’assistente" },
          { label: "Salvaguardia", value: "Sviste ≤ 13%" },
          { label: "Fallimento", value: "Più di 34 min" },
        ],
      },
      p: [
        "Perché: la sperimentazione non inventa niente di nuovo. Verifica ciò che hai scritto nel Passaporto del problema: l’ipotesi, la metrica principale e quelle di salvaguardia, il criterio di fallimento.",
        "Non puoi cambiarli per comodità: proprio per questo sono stati scritti in anticipo. Se ora l’ipotesi ti sembra debole, è una conclusione per il rapporto, non un motivo per riscriverla prima della verifica.",
      ],
      table: {
        head: ["Che cosa riprendiamo", "Nel caso"],
        rows: [
          [
            "Ipotesi",
            "Con l’assistente un insegnante corregge una serie di 10 elaborati in 26 minuti invece di 43",
          ],
          ["Metrica principale", "Tempo per serie, in minuti"],
          [
            "Metriche di salvaguardia",
            "Cause di errore mancate non oltre il 13%; 0 nomi e 0 classi nelle richieste",
          ],
          ["Criterio di fallimento", "Tempo oltre 34 minuti, oppure sviste oltre il 13%"],
        ],
      },
      rule: "Ricopia l’ipotesi e il criterio di fallimento parola per parola. Qualsiasi ritocco la trasforma in un’altra ipotesi.",
    },
    {
      h: "Passo 1. Scegli il disegno della sperimentazione",
      figure: {
        kind: "matrix",
        title: "Quale disegno va bene per 10–20 persone",
        head: ["Disegno", "Poche persone", "Conclusione sulla causa", "Condizioni reali"],
        rows: [
          { name: "Prima / dopo, ordine bilanciato", cells: ["+", "±", "±"] },
          { name: "Due gruppi", cells: ["−", "+", "±"] },
          { name: "Confronto affiancato", cells: ["+", "±", "−"] },
          { name: "Sperimentazione osservativa", cells: ["+", "−", "+"] },
        ],
        legend: "+ adatto, ± in parte, − non adatto",
      },
      p: [
        "Perché: il disegno decide con che cosa confronti. Senza confronto «28 minuti» non significa niente: forse gli insegnanti ci avrebbero messo comunque quel tempo.",
      ],
      table: {
        head: ["Disegno", "Come funziona", "Punto di forza", "Punto debole"],
        rows: [
          [
            "Prima / dopo",
            "Le stesse persone lavorano senza il prototipo e con il prototipo",
            "Ognuno è confrontato con se stesso; bastano 10–20 persone",
            "Effetto apprendimento: la seconda volta è più veloce anche senza prototipo",
          ],
          [
            "Due gruppi",
            "Un gruppo di controllo e uno sperimentale, assegnati a caso",
            "La conclusione più convincente sulla causa",
            "Servono più persone: con 10–20 ogni gruppo è piccolo",
          ],
          [
            "Confronto affiancato",
            "Un compito svolto in due modi, risultati confrontati da un esperto",
            "Veloce, comodo per giudicare la qualità",
            "Mostra male che cosa succederà nel lavoro quotidiano",
          ],
          [
            "Sperimentazione osservativa",
            "Uso reale con un registro delle azioni",
            "Condizioni reali; il comportamento è visibile",
            "Nessun confronto: la causa è difficile da dimostrare",
          ],
        ],
      },
      rule: "Per 10–20 partecipanti di solito va bene un disegno prima/dopo con ordine bilanciato: metà comincia con il prototipo, metà senza.",
      example:
        "Nel caso ci sono 12 insegnanti e 2 serie sintetiche di elaborati equivalenti. Ogni insegnante corregge una serie con l’assistente e l’altra senza. Quale serie e quale modo vengono prima si alterna.",
    },
    {
      h: "Passo 2. Recluta partecipanti del gruppo target",
      figure: {
        kind: "funnel",
        title: "Invita più persone di quante ne servono",
        items: [
          { value: 15, label: "Invitati" },
          { value: 13, label: "Hanno accettato" },
          { value: 12, label: "Sono venuti e hanno finito" },
        ],
      },
      p: [
        "Perché: una conclusione vale solo per le persone su cui è stata verificata. Se vengono i tuoi amici e degli entusiasti, scoprirai che il prototipo piace ai tuoi amici.",
        "Ti servono 10–20 persone che svolgono loro stesse questo lavoro. I criteri di selezione si scrivono prima degli inviti, e i rifiuti man mano: finiranno nella sezione dei limiti.",
      ],
      list: [
        "Annota in anticipo i criteri di selezione: per esempio, almeno 1 anno di esperienza nell’insegnamento della matematica.",
        "Invita circa il 20% di persone in più di quante ne servono: qualcuno non verrà.",
        "Non prendere persone che hanno aiutato a costruire il prototipo: conoscono già la risposta.",
        "Annota chi ha rifiutato e perché.",
      ],
      rule: "Più i partecipanti somigliano ai futuri utenti, più vale la conclusione. Cercali dove lavora il gruppo target, non nella chat del tuo gruppo.",
      example:
        "Nel caso sono stati invitati 15 insegnanti di matematica di tre scuole, 13 hanno accettato e 12 sono venuti e hanno finito entrambi i compiti. I rifiuti sono annotati: due non avevano tempo, uno si è ammalato.",
    },
    {
      h: "Passo 2. Una sperimentazione in una scuola statale: con chi accordarsi",
      figure: {
        kind: "route",
        title: "L’ordine degli accordi in una scuola",
        items: [
          { title: "Università", result: "Una lettera di presentazione", tag: "Tutor" },
          {
            title: "Dirigente scolastico",
            result: "Consenso e date",
            tag: "Coordina il vicepreside",
          },
          { title: "Insegnanti", result: "Consenso volontario", tag: "Ognuno decide" },
          { title: "Genitori", result: "Consenso scritto", tag: "Per gli alunni" },
          { title: "Alunni", result: "Una spiegazione chiara", tag: "Possono rifiutare" },
        ],
      },
      p: [
        "Perché: non si entra semplicemente in una scuola statale con un prototipo. Il dirigente risponde della didattica, i genitori dei figli, e ogni insegnante ha un programma che non si può stravolgere. Gli accordi presi in anticipo proteggono sia la scuola sia il tuo risultato.",
        "Una breve sperimentazione di solito si concorda con il dirigente sulla base di una lettera dell’università. Lo status ufficiale di sede sperimentale serve per programmi lunghi condotti come esperimento, non per uno o due incontri. Informati in anticipo sulla procedura presso la tua università e l’ufficio scolastico locale.",
      ],
      table: {
        head: ["Chi", "Che cosa serve", "Documento"],
        rows: [
          [
            "Università",
            "Confermare che si tratta di un progetto di studio",
            "Una lettera di presentazione firmata dal tutor",
          ],
          [
            "Dirigente",
            "Dare il permesso e scegliere classi e orari senza stravolgere l’orario delle lezioni",
            "Il consenso del dirigente o una voce nel piano della scuola",
          ],
          [
            "Insegnanti",
            "Accettare di partecipare e capire che si valuta il prototipo, non loro",
            "Un modulo di consenso per gli insegnanti",
          ],
          [
            "Genitori",
            "Permettere al figlio di partecipare e il trattamento dei suoi dati anonimizzati",
            "Il consenso scritto del rappresentante legale",
          ],
          [
            "Alunni",
            "Capire che cosa succede e sapere che possono rifiutare",
            "Una breve spiegazione in classe",
          ],
        ],
      },
      rule: "I dati personali si trattano con il consenso della persona o del suo rappresentante legale (legge del Kazakistan «Sui dati personali e sulla loro protezione»). Per un alunno minore di 18 anni acconsentono i genitori, e il consenso si può revocare in qualsiasi momento.",
      example:
        "Nel caso i partecipanti sono insegnanti, quindi sono bastati una lettera dell’università, il consenso del dirigente e quello dei 12 insegnanti. Se l’agente desse esercizi direttamente agli alunni, servirebbe anche il consenso dei genitori di ogni classe.",
    },
    {
      h: "Passo 3. Rendi i compiti equivalenti e proteggi il risultato dalle distorsioni",
      figure: {
        kind: "contrast",
        title: "Che cosa distorce il risultato e come proteggersi",
        bad: "Distorsione",
        good: "Protezione",
        rows: [
          ["La seconda volta è più veloce da sola", "Bilanciare l’ordine"],
          ["Una serie è più difficile dell’altra", "Stessa lunghezza e stesso numero di errori"],
          ["Piace perché è nuovo", "Misurare il comportamento, non l’opinione"],
          ["Il ricercatore suggerisce", "Un’unica istruzione scritta"],
        ],
      },
      p: [
        "Perché: una distorsione è tutto ciò che, oltre al prototipo, cambia il risultato. Nei numeri non si vede, quindi ci si protegge in anticipo, nel protocollo.",
      ],
      table: {
        head: ["Distorsione", "Che cosa succede", "Come proteggersi"],
        rows: [
          [
            "Effetto apprendimento",
            "La seconda volta è più veloce indipendentemente dal prototipo",
            "Bilanciare l’ordine, usare compiti equivalenti",
          ],
          [
            "Effetto novità",
            "Piace perché è nuovo",
            "Misurare il comportamento, non solo l’opinione; vedere se le persone tornano",
          ],
          [
            "Effetto osservatore",
            "Sotto osservazione le persone si impegnano di più",
            "Le stesse condizioni in entrambe le varianti",
          ],
          [
            "Bias di selezione",
            "Sono venuti conoscenti ed entusiasti",
            "Scrivere in anticipo i criteri di selezione e annotare i rifiuti",
          ],
          [
            "Influenza del ricercatore",
            "Suggerimenti, spinte, simpatia per il prototipo",
            "Un’unica istruzione scritta; nessun aiuto durante il compito",
          ],
          [
            "Compiti diseguali",
            "Una serie è più difficile dell’altra",
            "Stessa lunghezza e stesso numero di errori, controbilanciamento",
          ],
        ],
      },
      example:
        "Nel caso ogni serie ha 10 soluzioni sintetiche con 5 errori di ragionamento inseriti, degli stessi tipi: spostamento di un termine, segno, radici, frazioni, ordine delle operazioni. C’è un’unica istruzione scritta; durante il compito il ricercatore tace.",
    },
    {
      h: "Passo 3. Se i partecipanti sono alunni: scegli e abbina le classi",
      figure: {
        kind: "cards",
        title: "Come scegliere una coppia di classi",
        items: [
          {
            title: "Classi parallele",
            text: "7A e 7B, lo stesso programma",
            note: "Argomenti e ore coincidono",
          },
          {
            title: "Lo stesso insegnante",
            text: "O insegnanti con un’esperienza simile",
            note: "Altrimenti confronti gli insegnanti",
          },
          {
            title: "Test iniziale",
            text: "Un breve test prima dell’inizio",
            note: "Le classi devono essere vicine",
          },
          {
            title: "Non escludere nessuno",
            text: "La classe di controllo riceve il prototipo dopo",
            note: "È etico",
          },
        ],
      },
      p: [
        "Perché: se il prototipo lo usano gli alunni, non confronti più una persona con se stessa ma le classi tra loro. A scuola non si possono rimescolare i ragazzi a caso, quindi si prendono classi esistenti e si verifica prima dell’inizio che siano simili.",
        "La classe sperimentale lavora con il prototipo; quella di controllo studia come al solito. Entrambe fanno lo stesso test iniziale e finale. Meglio decidere a sorte quale classe sarà sperimentale che scegliere quella «forte».",
      ],
      table: {
        head: ["Che cosa abbinare", "Come", "Che cosa succede se non lo fai"],
        rows: [
          [
            "Livello della classe",
            "Un test iniziale sull’argomento prima dell’inizio",
            "Il miglioramento verrà dalla classe più forte, non dal prototipo",
          ],
          [
            "Insegnanti",
            "Lo stesso insegnante in entrambe le classi",
            "Confronterai gli insegnanti",
          ],
          [
            "Argomenti e tempo",
            "Gli stessi argomenti, ore e compiti a casa",
            "Una classe avrà semplicemente studiato di più",
          ],
          [
            "Test",
            "Gli stessi esercizi e criteri; correzione senza sapere di quale classe si tratta",
            "Chi corregge favorirà senza volerlo una delle classi",
          ],
          [
            "Periodo",
            "2–4 settimane, senza vacanze né olimpiadi nel mezzo",
            "Un evento esterno inghiottirà il risultato",
          ],
        ],
      },
      example:
        "Una versione del caso con gli alunni: la 7A (25 alunni) lavora con i suggerimenti dell’agente sulle equazioni di primo grado, la 7B (24 alunni) studia come al solito. L’insegnante è lo stesso; il test iniziale dà 54% e 52%, quindi le classi sono vicine. Dopo 2 settimane entrambe fanno lo stesso test finale.",
    },
    {
      h: "Passo 3. Decidi che cosa misurare e con che cosa",
      figure: {
        kind: "timeline",
        title: "La sessione di un partecipante",
        unit: "min",
        items: [
          { from: 0, to: 5, label: "Consenso e istruzioni" },
          { from: 5, to: 50, label: "Serie 1" },
          { from: 50, to: 55, label: "Pausa" },
          { from: 55, to: 100, label: "Serie 2" },
          { from: 100, to: 110, label: "Questionario e intervista" },
        ],
      },
      p: [
        "Perché: servono sia i numeri sia le parole. Le metriche mostrano che cosa è successo, e una breve intervista spiega perché. Prendi le metriche dalla tabella del Passaporto del problema.",
      ],
      table: {
        head: ["Che cosa misurare", "Con che cosa", "Quando"],
        rows: [
          [
            "Tempo (metrica principale)",
            "Un cronometro; inizio e fine annotati nella tabella",
            "A ogni compito",
          ],
          [
            "Qualità (salvaguardia)",
            "Confronto del risultato con la griglia degli errori inseriti",
            "Dopo ogni compito",
          ],
          [
            "Voto di facilità d’uso da 1 a 5",
            "Una domanda del questionario",
            "Dopo entrambi i compiti",
          ],
          [
            "Motivi",
            "Un’intervista di 5 minuti su ciò che è appena successo",
            "Subito dopo i compiti",
          ],
          ["Ritorno", "Il registro di utilizzo", "Una settimana dopo"],
        ],
      },
      rule: "Chiedi di ciò che la persona ha appena fatto, non del futuro. «Dove non ti sei fidato della tabella?» è meglio di «Lo userai?».",
    },
    {
      h: "Passo 4. Ottieni il consenso informato",
      figure: {
        kind: "cards",
        title: "I cinque punti del modulo di consenso",
        items: [
          {
            title: "Scopo",
            text: "Verifichiamo il prototipo, non la persona",
            note: "Nessun voto",
          },
          {
            title: "Compito",
            text: "Che cosa fare e quanto tempo richiede",
            note: "Circa 110 minuti",
          },
          {
            title: "Volontarietà",
            text: "Si può andare via in qualsiasi momento",
            note: "Senza spiegazioni",
          },
          {
            title: "Dati",
            text: "Che cosa annotiamo e come lo anonimizziamo",
            note: "Codici P1, P2…",
          },
          {
            title: "Contatto",
            text: "A chi rivolgersi per domande",
            note: "Nome e recapiti",
          },
        ],
      },
      p: [
        "Perché: un partecipante deve capire a che cosa acconsente. È un requisito dell’etica della ricerca e della legge sui dati personali, e anche una condizione per risposte oneste: chi teme di essere giudicato lavora in modo diverso.",
        "Se il progetto passa per un’università, informati in anticipo se serve l’approvazione di un comitato etico.",
      ],
      rule: "Usa solo materiali sintetici o anonimizzati a norma di legge. Indica i partecipanti con codici come P1, P2, e conserva la chiave dei codici a parte, oppure non conservarla affatto.",
      example:
        "Nel caso gli insegnanti correggono soluzioni inventate, e nella tabella finiscono solo codici. La frase «verifichiamo il prototipo, non te» viene per prima: senza di essa alcuni insegnanti cercherebbero di mettersi in mostra invece di lavorare come al solito.",
    },
    {
      h: "Passo 4. I dati degli alunni senza nomi e cognomi",
      figure: {
        kind: "chain",
        title: "Il percorso dei dati di un alunno",
        start: "L’elenco della classe resta all’insegnante",
        end: "La tabella si cancella dopo il rapporto",
        items: [
          "L’insegnante distribuisce i codici: 7A-01, 7A-02…",
          "L’alunno firma l’elaborato solo con il codice",
          "La tabella e l’IA ricevono codice, punteggio e classe",
          "L’elenco «codice — nome» resta a scuola",
        ],
      },
      p: [
        "Perché: al ricercatore non serve sapere chi è 7A-14, ma solo come è cambiato il suo risultato. Meno dati personali tieni, meno ne puoi perdere o esporre.",
      ],
      list: [
        "Non esportare dati dal registro elettronico: contiene nomi e cognomi, voti e recapiti.",
        "Non fotografare quaderni con i nomi. Se serve una scansione, copri il nome prima di farla.",
        "L’elenco «codice — nome» lo tiene a scuola l’insegnante, non tu.",
        "Al modello e nel rapporto vanno solo il codice, la classe e i punteggi. Niente foto, voci o informazioni sulla salute.",
        "Un alunno senza il consenso dei genitori studia insieme a tutti, ma il suo elaborato non entra nei dati.",
      ],
      rule: "Se nella tabella si può riconoscere un bambino preciso — dal nome, da una combinazione rara di dettagli o da una foto — i dati non sono anonimizzati. Correggi prima dell’analisi.",
    },
    {
      h: "Passo 5. Fai una prova pilota e blocca il protocollo",
      figure: {
        kind: "chain",
        title: "Che cosa ha mostrato la prova pilota nel caso",
        start: "Una prova pilota con 1 insegnante",
        end: "Il protocollo è bloccato",
        items: [
          "Non era chiaro se scrivere la causa dell’errore",
          "Un esempio aggiunto all’istruzione",
          "Qualcuno ha dimenticato di fermare il cronometro",
          "Ora il tempo lo annota una seconda persona",
        ],
      },
      p: [
        "Perché: una prova pilota è una prova generale con 1 persona. Di solito mostra che l’istruzione non è chiara, il compito è troppo lungo o il cronometro è scomodo. Meglio scoprirlo con la prima persona che con la quinta. I dati della prova pilota non entrano nei risultati.",
        "Qui si scrivono anche le regole di esclusione: quando i dati di un partecipante non contano. Per esempio, se non ha finito il compito perché è caduta la connessione.",
      ],
      rule: "Blocca il protocollo con una data — per esempio con un commit in Git — prima del primo partecipante reale. Da quel momento l’ipotesi e il criterio di fallimento non cambiano.",
    },
  ],
  terms: [
    ["Sperimentazione", "La verifica dell’ipotesi di utilità su persone reali"],
    ["Gruppo di controllo", "I partecipanti che lavorano senza il prototipo"],
    [
      "Controbilanciamento",
      "Metà dei partecipanti comincia con il prototipo, metà senza",
    ],
    ["Effetto apprendimento", "Il secondo tentativo è più veloce indipendentemente dal prototipo"],
    ["Effetto novità", "Una cosa nuova piace solo perché è nuova"],
    ["Effetto Hawthorne", "Le persone lavorano in modo diverso quando sanno di essere osservate"],
    [
      "Bias di selezione",
      "I partecipanti non somigliano al gruppo target — per esempio, sono tuoi conoscenti",
    ],
    ["Protocollo di sperimentazione", "Il piano dell’esperimento, fatto prima dell’esecuzione"],
    [
      "Regole di esclusione",
      "Condizioni scritte in anticipo per i casi in cui i dati di un partecipante non contano",
    ],
    ["Prova pilota", "Un’esecuzione di prova con 1 persona per collaudare il protocollo"],
    ["Consenso informato", "Partecipazione volontaria, diritto di ritirarsi, anonimizzazione"],
    [
      "Rappresentante legale",
      "Un genitore o un tutore; acconsente per un alunno minore di 18 anni",
    ],
    ["Classe di controllo", "Una classe parallela che studia senza il prototipo"],
    ["Test iniziale", "Un test prima dell’inizio per accertarsi che le classi siano simili"],
  ],
  templates: [
    {
      name: "Protocollo di sperimentazione",
      body: "Ipotesi e criterio di fallimento: [invariati, dal Passaporto del problema]\nDisegno: [quale e perché]\nPartecipanti: [quanti, criteri di selezione, dove li hai cercati]\nCompiti: [quali, e in che cosa sono equivalenti]\nOrdine: [chi comincia con che cosa]\nMetriche: [che cosa misuriamo, con che cosa, quando]\nRegole di esclusione: [quando i dati non contano]\nEtica: [consenso, anonimizzazione, conservazione]\nData di blocco: [data, commit]",
    },
    {
      name: "Modulo di consenso",
      body: "1. Scopo: verifichiamo il prototipo [nome], non te.\n2. Che cosa farai: [compiti], circa [N] minuti.\n3. La partecipazione è volontaria: puoi rifiutare o ritirarti in qualsiasi momento, senza dare motivazioni e senza conseguenze.\n4. Dati: annotiamo [tempo, risposte, citazioni]. I materiali sono inventati; i risultati sono anonimizzati e pubblicati solo in forma aggregata.\n5. Contatto: [chi e come].\nConsenso: [data, firma o spunta]",
    },
    {
      name: "Tabella dei dati",
      body: "Codice partecipante | Ordine | Tempo senza | Tempo con | Sviste senza | Sviste con | Voto 1–5 | Note",
    },
    {
      name: "Pacchetto per la scuola",
      body: "1. Una lettera dell’università: chi sei, l’argomento, le date, che cosa si chiede alla scuola, il contatto del tutor.\n2. Il consenso del dirigente: classi, date, lezioni, quali insegnanti partecipano.\n3. Il consenso degli insegnanti: scopo, compito, tempo, volontarietà.\n4. Il consenso dei genitori: che cosa farà il figlio, quali dati annotiamo senza nomi e cognomi, il diritto di rifiutare e di revocare il consenso, il contatto.\n5. I codici degli alunni: l’elenco «codice — nome» lo conserva l’insegnante a scuola.",
    },
    {
      name: "Consenso dei genitori",
      body: "Gentili genitori! Uno studente di [università] sta sperimentando l’assistente didattico [nome] nella classe [classe] dal [data] al [data].\nChe cosa farà vostro figlio: [compiti], durante le normali lezioni, senza carico aggiuntivo.\nDati: solo un codice, la classe e i punteggi dei test. Non riceviamo nomi e cognomi, foto né voti del registro.\nLa partecipazione è volontaria: potete rifiutare o revocare il consenso in qualsiasi momento, e questo non influisce sui voti.\nContatto: [nome, telefono o e-mail].\n[ ] Acconsento   [ ] Non acconsento   Firma, data: ____",
    },
    {
      name: "Breve intervista (5 minuti)",
      body: "1. Mostrami dove il prototipo ti ha aiutato questa volta.\n2. Dove ti ha ostacolato, o dove non ti sei fidato?\n3. Che cosa hai ricontrollato a mano, e perché?\n4. Che cosa hai fatto diversamente dal solito?",
    },
    {
      name: "Prompt: punti deboli del protocollo",
      body: "Ecco il protocollo di sperimentazione: [protocollo].\nTrova che cosa potrebbe distorcere il risultato: l’effetto apprendimento, la selezione dei partecipanti, i suggerimenti, compiti diseguali. Proponi correzioni precise. Non fare complimenti; elenca solo i problemi.",
    },
  ],
  practice: {
    title: "Protocollo",
    minutes: 60,
    steps: [
      "Passo 1. Ricopia senza modifiche l’ipotesi e il criterio di fallimento dal Passaporto. Scegli un disegno e spiega perché è adatto. (10 min)",
      "Passo 2. Definisci 10–20 partecipanti: criteri di selezione, dove cercarli, una riserva. (10 min)",
      "Passo 3. Prepara 2–3 compiti realistici equivalenti e un’istruzione scritta. (15 min)",
      "Passo 3. Descrivi che cosa misuri e come (tempo, errori, un voto da 1 a 5), e prepara la tabella dei dati. (10 min)",
      "Passo 4. Scrivi un modulo di consenso in 5 punti. (5 min)",
      "Passo 5. Fai una prova pilota con 1 persona e correggi il protocollo. (10 min)",
    ],
    deliverable: "Protocollo di sperimentazione + modulo di consenso + note della prova pilota.",
  },
  homework: [
    "Passo 5. Blocca il protocollo con una data prima del primo partecipante.",
    "Passo 5. Svolgi la sperimentazione e raccogli i dati prima della lezione 14: tutta l’analisi si basa su di essi.",
  ],
  checklist: [
    "L’ipotesi e il criterio di fallimento coincidono con il Passaporto del problema.",
    "La scelta del disegno è motivata, e l’ordine dei compiti è bilanciato.",
    "I criteri di selezione e le regole di esclusione sono scritti in anticipo.",
    "I compiti sono equivalenti e non contengono dati reali.",
    "Per ogni metrica è indicato con che cosa e quando si misura.",
    "Il modulo di consenso contiene tutti e 5 i punti.",
    "La prova pilota è fatta, e il protocollo è bloccato con una data.",
    "Se la sperimentazione è in una scuola: ci sono il consenso del dirigente, quello dei genitori e i codici al posto di nomi e cognomi.",
  ],
  mistakes: [
    "Cambiare l’ipotesi o il criterio di fallimento quando si vede dove vanno i dati.",
    "Invitare solo amici e compagni di gruppo: vogliono aiutarti.",
    "Far lavorare tutti prima alla vecchia maniera e poi con il prototipo: così misuri anche l’effetto apprendimento.",
    "Dare suggerimenti al partecipante durante il compito.",
    "Saltare la prova pilota e scoprire al quinto partecipante che l’istruzione non è chiara.",
    "Chiedere «Ti è piaciuto?» invece di misurare il comportamento.",
  ],
  quiz: [
    {
      q: "Come vanno assegnati i partecipanti ai gruppi?",
      options: [
        "I più bravi nel gruppo sperimentale",
        "Secondo il desiderio dei partecipanti",
        "A caso",
      ],
      correct: 2,
      why: "L’assegnazione casuale riduce le distorsioni sistematiche.",
    },
    {
      q: "In che cosa una sperimentazione si distingue dai test?",
      options: [
        "La sperimentazione verifica l’utilità per le persone; i test verificano che il sistema funzioni",
        "Sono la stessa cosa con un numero diverso di esempi",
        "La sperimentazione serve solo alle startup",
      ],
      correct: 0,
      why: "Un sistema può superare tutti i test e tuttavia non aiutare le persone nel loro lavoro.",
    },
    {
      q: "Tutti lavorano prima senza il prototipo, poi con il prototipo. Il tempo è diminuito. Che cosa può aver distorto il risultato?",
      options: [
        "Il prezzo di una richiesta al modello",
        "L’effetto apprendimento: la seconda volta è più veloce anche senza prototipo",
        "La dimensione del file del protocollo",
      ],
      correct: 1,
      why: "Parte del miglioramento può essere semplice esperienza. Per questo l’ordine si bilancia.",
    },
    {
      q: "Metà dei partecipanti comincia con il prototipo, metà senza. Perché?",
      options: [
        "Per svolgere la sperimentazione più in fretta",
        "Per renderla più interessante per i partecipanti",
        "Perché l’effetto apprendimento non favorisca un solo modo",
      ],
      correct: 2,
      why: "Il controbilanciamento dà a entrambi i modi lo stesso vantaggio di venire per secondi.",
    },
    {
      q: "Che cosa devi dire a un partecipante prima dell’inizio?",
      options: [
        "Che il prototipo è ottimo e ti serve il suo sostegno",
        "Che la partecipazione è volontaria e può ritirarsi in qualsiasi momento",
        "Che il risultato influirà sulla sua reputazione",
      ],
      correct: 1,
      why: "La volontarietà e il diritto di ritirarsi sono la base del consenso informato.",
    },
    {
      q: "Perché fare una prova pilota con una sola persona?",
      options: [
        "Per trovare i problemi del protocollo e correggerli prima dell’esecuzione principale",
        "Per avere i primi dati per il rapporto",
        "Per sostituire la sperimentazione se mancano i partecipanti",
      ],
      correct: 0,
      why: "Una prova pilota collauda il protocollo, quindi i suoi dati non entrano nei risultati.",
    },
    {
      q: "Durante la sperimentazione è diventato chiaro che l’obiettivo non si raggiungerà. Puoi cambiare il criterio di fallimento?",
      options: [
        "Sì, se lo spieghi nel rapporto",
        "No: è stato scritto in anticipo, e l’osservazione va nelle conclusioni",
        "Sì, purché nessuno lo sappia",
      ],
      correct: 1,
      why: "Un criterio vale proprio perché è stato fissato prima dei dati. Cambiarlo annulla la verifica.",
    },
  ],
};
