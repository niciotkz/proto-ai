import type { Lesson } from "../types";

// Versione italiana della lezione 1 (src/content/m1.ts). Stessa struttura, stessi numeri e stesse risposte del quiz.
export const lesson1: Lesson = {
  id: "m1-l1",
  num: 1,
  title: "Il problema professionale e il CustDev",
  hours: 2,
  goal: "Trovare un problema reale e ricorrente di uno specialista e confermarlo con le interviste.",
  outcome:
    "Una tabella di selezione di 3 problemi, una traccia di intervista e gli appunti di 3 interviste, una catena di 5 perché, un enunciato JTBD e una decisione scritta: andare avanti, riformulare o abbandonare.",
  theory: [
    {
      h: "Perché questa lezione: perché i progetti non vanno da nessuna parte",
      figure: {
        kind: "bars",
        title: "Perché i progetti chiudono",
        caption: "Fonti: BLS (USA) e CB Insights. Un’azienda poteva indicare più motivi.",
        groups: [
          {
            label: "Quante organizzazioni chiudono",
            bars: [
              { label: "Nel primo anno", value: 20 },
              { label: "Entro 5 anni", value: 50, accent: true },
              { label: "Ancora attive dopo 10 anni", value: 35 },
            ],
          },
          {
            label: "Motivi indicati per la chiusura",
            bars: [
              { label: "Soldi finiti (di solito la fine)", value: 70 },
              { label: "Scarsa aderenza prodotto-mercato", value: 43, accent: true },
              { label: "Nessun bisogno del mercato", value: 42, accent: true },
              { label: "Tempismo sbagliato", value: 29 },
              { label: "Unit economics in perdita", value: 19 },
            ],
          },
        ],
      },
      p: [
        "La maggior parte dei nuovi progetti chiude, e spesso il motivo non è il codice scritto male. Un team passa mesi a costruire un prodotto, lo lancia e scopre che alle persone non serve abbastanza da usarlo o pagarlo. Si chiama mancanza di bisogno del mercato (no market need).",
        "Negli studi di CB Insights un’azienda poteva indicare più motivi, quindi le percentuali sommate superano il 100%.",
      ],
      table: {
        head: ["Indicatore", "Valore", "Fonte e cosa sapere"],
        rows: [
          [
            "Chiudono nel primo anno",
            "Circa 20%",
            "BLS, USA: tutte le nuove organizzazioni con dipendenti, non solo le startup",
          ],
          ["Chiudono entro 5 anni", "Circa 50%", "BLS, USA: gli stessi dati"],
          [
            "Ancora attive dopo 10 anni",
            "Circa 35%",
            "BLS: il 34,7% delle organizzazioni aperte nel 2013 era ancora attivo nel 2023",
          ],
          [
            "Motivo: nessun bisogno del mercato",
            "42%",
            "CB Insights, 101 analisi post-mortem di startup fallite; il motivo n. 1 in quel campione",
          ],
          [
            "Motivo: scarsa aderenza prodotto-mercato",
            "43%",
            "CB Insights, 2026: 431 aziende finanziate da venture capital e fallite; la causa di fondo indicata più spesso",
          ],
          [
            "Motivo: soldi finiti",
            "70%",
            "Stesso campione: di solito la fine, non la causa di fondo",
          ],
          ["Motivo: tempismo sbagliato", "29%", "Stesso campione"],
          ["Motivo: unit economics in perdita", "19%", "Stesso campione"],
        ],
      },
      rule: "Si cita spesso «il 90% delle startup muore», ma questo dato non ha un’unica fonte affidabile. Nei tuoi documenti indica sempre la fonte, il Paese e il campione.",
      example:
        "Quibi era un servizio di video brevi per smartphone. Ha raccolto 1,75 miliardi di dollari, è stato lanciato nell’aprile 2020 e ha annunciato la chiusura nell’ottobre dello stesso anno. Nel primo mese ha avuto 2,6 milioni di installazioni, e a luglio contava circa 72.000 abbonati paganti (stima di Sensor Tower). I motivi erano diversi, ma i soldi non sono bastati a salvare un prodotto che la gente non voleva pagare.",
    },
    {
      h: "Che cos’è il CustDev",
      figure: {
        kind: "stages",
        title: "Le 4 fasi del CustDev secondo Steve Blank",
        here: "Sei qui",
        current: 0,
        items: [
          { title: "Scoperta del cliente", text: "Le persone hanno il problema?" },
          { title: "Validazione del cliente", text: "Lo useranno o pagheranno?" },
          { title: "Creazione della clientela", text: "Come raggiungere il mercato più ampio?" },
          { title: "Costruzione dell’azienda", text: "Come diventare un’organizzazione?" },
        ],
      },
      p: [
        "Il CustDev (customer development, sviluppo del cliente) significa verificare il problema e la domanda con persone reali prima di investire tempo e denaro nello sviluppo. L’approccio è stato descritto dall’imprenditore Steve Blank in The Four Steps to the Epiphany (2005). Il suo consiglio principale: esci dall’edificio e parla con le persone.",
        "Blank ha individuato quattro fasi. In questa lezione lavori sulla prima.",
      ],
      list: [
        "Scoperta del cliente: le persone hanno questo problema?",
        "Validazione del cliente: sono pronte a usare una soluzione o a pagarla?",
        "Creazione della clientela: come raggiungere il mercato più ampio?",
        "Costruzione dell’azienda: come passare da un progetto a un’organizzazione?",
      ],
      table: {
        head: ["Domanda", "Il modo abituale", "CustDev"],
        rows: [
          [
            "Da dove si parte",
            "Da un’idea e dalle funzionalità",
            "Dalle persone e dal loro problema",
          ],
          [
            "Quando si scopre la verità",
            "Dopo il lancio, quando i soldi sono spesi",
            "Prima dello sviluppo, quando cambiare costa poco",
          ],
          [
            "Che cosa conta come conferma",
            "Complimenti e previsioni",
            "Casi recenti, numeri e tentativi di risolvere il problema",
          ],
          ["Quanto costa un errore", "Mesi di lavoro", "Qualche conversazione"],
        ],
      },
      rule: "Il CustDev non dimostra che un prodotto decollerà. Mostra a basso costo ciò che non serve a nessuno.",
    },
    {
      h: "Da dove partire: i 5 passi di questa lezione",
      figure: {
        kind: "route",
        title: "Il percorso della lezione",
        items: [
          { title: "3 problemi con i numeri", result: "3 schede", tag: "In aula" },
          { title: "Punteggio e scelta", result: "Problema scelto", tag: "In aula" },
          { title: "Domande e inviti", result: "Traccia", tag: "In aula" },
          {
            title: "3 interviste da 20 minuti",
            result: "Appunti di 3 interviste",
            tag: "A casa",
            home: true,
          },
          { title: "Causa e decisione", result: "5 perché, JTBD", tag: "A casa", home: true },
        ],
      },
      p: [
        "In questa lezione non costruisci ancora nulla. Verifichi se le persone hanno un problema reale che valga un progetto. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Quando", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Trova 3 problemi e scrivili con i numeri",
            "In aula",
            "3 schede secondo la formula",
          ],
          [
            "2",
            "Dai un punteggio e scegline uno",
            "In aula",
            "Una tabella di selezione e il problema scelto",
          ],
          [
            "3",
            "Prepara le domande e invita le persone alle interviste",
            "In aula",
            "Una traccia e gli inviti inviati",
          ],
          ["4", "Conduci 3 interviste da 20 minuti", "A casa", "Appunti di 3 interviste"],
          [
            "5",
            "Trova la causa e decidi come proseguire",
            "A casa",
            "Una catena di 5 perché, un JTBD e una decisione",
          ],
        ],
      },
      rule: "Fai tutti i passi prima di pensare a un agente. Adesso il tuo compito è scoprire la verità sul problema, non difendere l’idea.",
    },
    {
      h: "Passo 1. Scrivi un problema, non un’idea",
      figure: {
        kind: "formula",
        title: "La formula del problema, con l’esempio dell’insegnante",
        parts: [
          { label: "Chi", value: "Un insegnante di matematica" },
          { label: "Situazione", value: "Corregge le soluzioni a mano" },
          { label: "Che cosa perde", value: "Tempo" },
          { label: "Quanto", value: "40 minuti ogni 10 elaborati" },
          { label: "Quanto spesso", value: "12 serie a settimana" },
        ],
      },
      p: [
        "Perché: un’idea non si può verificare, un problema con i numeri sì. Senza numeri non saprai se le cose sono migliorate.",
        "Un progetto non parte dalla tecnologia, ma dalla perdita di una persona precisa. «Un agente per insegnanti» è un’idea: non è chiaro a chi serva, che cosa risolva e come verificarne il risultato. Un problema si scrive in modo da poterlo misurare.",
      ],
      table: {
        head: ["Idea", "Problema"],
        rows: [
          [
            "Un agente per insegnanti",
            "Un insegnante di matematica corregge a mano le soluzioni scritte degli alunni: 40 minuti per una serie di 10 elaborati, 12 serie a settimana",
          ],
          [
            "Un chatbot per le scuole",
            "Un coordinatore di classe raccoglie a mano le risposte dei genitori da tre chat di gruppo: 3 ore a settimana, alcune risposte si perdono",
          ],
          [
            "L’IA per le risorse umane",
            "Un recruiter legge a mano 100 candidature per posizione: 4 ore per posizione, i candidati forti si perdono nel flusso",
          ],
        ],
      },
      rule: "Scrivi il problema con la formula: chi → in quale situazione → che cosa perde → quanto → quanto spesso.",
      example:
        "Un insegnante di matematica (chi) corregge a mano le soluzioni scritte degli alunni (in quale situazione) e perde tempo (che cosa perde): 40 minuti per una serie di 10 elaborati (quanto), 12 serie a settimana (quanto spesso).",
    },
    {
      h: "Passo 1. Dove trovare 3 problemi",
      figure: {
        kind: "cards",
        title: "Quattro posti dove si nascondono i problemi",
        items: [
          {
            title: "Il tuo lavoro",
            text: "Che cosa hai fatto a mano la settimana scorsa",
            note: "Un Excel fatto in casa è segno di una perdita",
          },
          {
            title: "Uno specialista",
            text: "Che cosa ha richiesto più tempo",
            note: "Chiedigli di mostrartelo",
          },
          {
            title: "L’osservazione",
            text: "Un’ora accanto a una persona al lavoro",
            note: "Vedi le perdite a cui si è abituata",
          },
          {
            title: "Chat e annunci di lavoro",
            text: "«A mano», «di nuovo», le ripetizioni negli annunci",
            note: "Un lavoro per cui si pagano delle persone",
          },
        ],
      },
      p: [
        "Perché: la prima idea sembra spesso la migliore solo perché è tua.",
        "Ne servono esattamente 3: con una sola opzione non hai niente con cui confrontarla e difenderai la primissima idea.",
      ],
      table: {
        head: ["Fonte", "Che cosa fare"],
        rows: [
          [
            "Il tuo lavoro",
            "Ripensa alla settimana scorsa: che cosa hai fatto a mano, copiato da un file all’altro, ricontrollato dopo gli altri?",
          ],
          [
            "Uno specialista che conosci",
            "Chiedi: «Che cosa ti ha preso più tempo la settimana scorsa? Fammi vedere com’è»",
          ],
          [
            "L’osservazione",
            "Siediti un’ora accanto a qualcuno. Le persone si abituano alle perdite e smettono di parlarne",
          ],
          ["Le chat professionali", "Cerca «a mano», «di nuovo», «come fate», «c’è un modello?»"],
          [
            "Gli annunci di lavoro",
            "Una mansione ripetuta in decine di annunci è un lavoro regolare per cui si pagano delle persone",
          ],
        ],
      },
      rule: "Cerca le soluzioni di ripiego: un Excel fatto in casa, una macro, un tirocinante dedicato a quel compito. La persona paga già in tempo o in denaro, quindi la perdita è reale.",
    },
    {
      h: "Passo 2. Dai un punteggio a ogni problema",
      figure: {
        kind: "formula",
        title: "Selezione: 6 criteri, 0–2 punti ciascuno",
        caption: "Passa con 9 su 12 o più e nessuno zero in «Dati» e «Sicurezza».",
        parts: [
          { label: "Frequenza", value: "0–2" },
          { label: "Costo", value: "0–2" },
          { label: "Struttura", value: "0–2" },
          { label: "Dati", value: "0–2, non 0" },
          { label: "Verificabilità", value: "0–2" },
          { label: "Sicurezza", value: "0–2, non 0" },
        ],
      },
      p: [
        "Perché: anche un problema reale può non andare bene per un progetto del corso: è troppo raro, non ci sono dati oppure un errore è pericoloso. La selezione scarta queste opzioni prima che tu spenda tempo nelle interviste.",
        "Dai a ogni problema da 0 a 2 punti su 6 criteri e sommali. Così scegli in base alle caratteristiche, non a quanto ti piace l’idea.",
      ],
      table: {
        head: ["Criterio", "0", "1", "2"],
        rows: [
          [
            "Frequenza",
            "Meno di una volta al mese",
            "1–3 volte al mese",
            "Ogni settimana o più spesso",
          ],
          [
            "Costo",
            "Non si può quantificare",
            "Fino a 2 ore a settimana o errori minori",
            "2 ore a settimana o più, oppure errori che costano denaro o qualità",
          ],
          [
            "Struttura",
            "Input e risultato cambiano ogni volta",
            "L’input è chiaro, il risultato dipende da un’opinione",
            "L’input è chiaro, il risultato si può verificare",
          ],
          [
            "Dati",
            "Nessun esempio, non si possono simulare",
            "Sono possibili solo esempi sintetici",
            "Si possono ottenere esempi reali anonimizzati",
          ],
          [
            "Verificabilità",
            "Non è chiaro che cosa significhi «meglio»",
            "Solo una misura indiretta",
            "Una metrica diretta che si può rilevare subito",
          ],
          [
            "Sicurezza",
            "Un errore è irreversibile: salute, diritti, grandi somme",
            "Un errore costa caro, ma decide una persona",
            "Un errore si vede e si corregge facilmente",
          ],
        ],
      },
      rule: "Un problema passa se ottiene 9 su 12 o più e non ha zeri in «Dati» e «Sicurezza». Uno zero in uno dei due significa scarto, qualunque sia il totale: senza esempi il progetto non si può verificare, e un agente del corso non deve lavorare dove un errore è irreversibile.",
    },
    {
      h: "Passo 2. Esempio: come l’insegnante ha scelto un problema",
      figure: {
        kind: "scores",
        title: "Selezione dei tre problemi dell’insegnante",
        max: 12,
        mark: 9,
        markLabel: "Soglia: 9 su 12, nessuno zero in dati e sicurezza",
        items: [
          {
            name: "Correzione delle soluzioni scritte",
            score: 10,
            verdict: "Lo scegliamo",
            pass: true,
          },
          { name: "Relazione di fine quadrimestre", score: 7, verdict: "Troppo basso: serve 9" },
          {
            name: "Previsione del voto finale",
            score: 3,
            verdict: "Scartato: zero in dati e sicurezza",
          },
        ],
      },
      p: [
        "L’insegnante ha scritto 3 problemi e ha dato un punteggio a ciascuno. La correzione delle soluzioni ottiene 1 punto in dati e in sicurezza: gli elaborati reali contengono dati di minori, quindi usiamo elaborati sintetici; un errore costa caro, ma la decisione resta all’insegnante.",
      ],
      table: {
        head: [
          "Criterio",
          "Correzione delle soluzioni scritte",
          "Relazione di fine quadrimestre",
          "Previsione del voto finale",
        ],
        rows: [
          ["Frequenza", "2", "0", "1"],
          ["Costo", "2", "1", "2"],
          ["Struttura", "2", "2", "0"],
          ["Dati", "1", "1", "0"],
          ["Verificabilità", "2", "1", "0"],
          ["Sicurezza", "1", "2", "0"],
          [
            "Totale",
            "10 — lo scegliamo",
            "7 — troppo basso, serve 9",
            "3 — scartato: zero in dati e sicurezza",
          ],
        ],
      },
      rule: "Se nessun problema arriva a 9, cerca nuovi candidati invece di abbassare la soglia. Se ne passano due, prendi quello con la perdita più costosa.",
    },
    {
      h: "Passo 3. Chiedi del passato, non dell’idea",
      figure: {
        kind: "contrast",
        title: "Una domanda sull’idea contro una domanda sul passato",
        bad: "Ottiene risposte di cortesia",
        good: "Ottiene fatti",
        rows: [
          ["«Userebbe un agente IA?»", "«Come ha corretto gli elaborati l’ultima volta?»"],
          ["«Di solito ci vuole molto?»", "«Quanto è durata l’ultima correzione?»"],
          ["«Quanto pagherebbe?»", "«Che cosa ha provato, e quanto è costato?»"],
        ],
      },
      p: [
        "Perché: le persone prevedono male il proprio comportamento futuro, ma ricordano bene che cosa hanno fatto la settimana scorsa. Per questo il passato dà fatti e le promesse no.",
        "Il pericolo principale di un’intervista è la cortesia. Racconta la tua idea e te la loderanno, e questo non significa nulla. The Mom Test (Rob Fitzpatrick) insegna a fare domande in modo che perfino tua madre, che vuole bene a te e alla tua idea, dica la verità.",
      ],
      list: [
        "Parla della vita dell’altra persona, non della tua idea.",
        "Chiedi di casi passati precisi, non di opinioni o del futuro.",
        "Ascolta più di quanto parli.",
      ],
      table: {
        head: ["Male", "Che cosa non va", "Bene"],
        rows: [
          [
            "«Userebbe un agente IA per correggere le soluzioni?»",
            "Vende l’idea; la risposta sarà di cortesia",
            "«Mi racconti come ha corretto gli elaborati l’ultima volta»",
          ],
          [
            "«Di solito la correzione richiede molto tempo?»",
            "Suggerisce la risposta e chiede del «di solito»",
            "«Quanto è durata l’ultima correzione?»",
          ],
          [
            "«Quanto pagherebbe per questo?»",
            "Un futuro ipotetico",
            "«Che cosa ha già provato? Quanto è costato?»",
          ],
          [
            "«È un grosso problema?»",
            "È facile dire «sì», ma non c’è nessun fatto",
            "«Che cosa è successo l’ultima volta che le è sfuggito un errore di un alunno?»",
          ],
        ],
      },
      rule: "Controlla ogni domanda: riguarda il passato, non usa il condizionale e non menziona la tua idea.",
    },
    {
      h: "Passo 3. Scrivi una traccia da 20 minuti",
      figure: {
        kind: "timeline",
        title: "Un’intervista da 20 minuti",
        unit: "min",
        items: [
          { from: 0, to: 2, label: "Presentazione" },
          { from: 2, to: 10, label: "Ultimo caso" },
          { from: 10, to: 15, label: "Costo" },
          { from: 15, to: 18, label: "Tentativi di soluzione" },
          { from: 18, to: 20, label: "Chiusura" },
        ],
      },
      p: [
        "Perché: senza una traccia la conversazione scivola verso la tua idea. L’ordine conta: prima un caso preciso, poi il costo, poi i tentativi di risolvere il problema.",
        "Invita chi fa il lavoro in prima persona, non solo i responsabili. Il corso richiede 3 interviste. Per essere sicuro del problema ne servono 5–7: fermati quando due conversazioni di fila non portano nulla di nuovo. Costruisci le tue 7 domande a partire dalla tabella.",
      ],
      table: {
        head: ["Minuti", "Obiettivo", "Che cosa dire"],
        rows: [
          [
            "0–2",
            "Presentazione",
            "«Sto studiando come i [ruolo] svolgono [compito]. Non vendo niente. Posso annotare delle citazioni senza nomi e senza il nome dell’azienda?»",
          ],
          [
            "2–10",
            "Ultimo caso",
            "«Mi racconti l’ultima volta che l’ha fatto. Come è iniziato? Quali passaggi ha seguito? Dove si è bloccato?»",
          ],
          [
            "10–15",
            "Costo",
            "«Quanto tempo ha richiesto? Quanto spesso succede? Che cosa succede se sbaglia? Chi altro è coinvolto?»",
          ],
          [
            "15–18",
            "Tentativi di soluzione",
            "«Che cosa ha già provato? Perché ha lasciato perdere? Adesso paga per questo?»",
          ],
          [
            "18–20",
            "Chiusura",
            "«Che cosa non le ho chiesto e avrei dovuto chiederle? Con chi altro dovrei parlare? Posso vedere un esempio senza dati personali o commerciali?»",
          ],
        ],
      },
    },
    {
      h: "Passo 4. Conduci le interviste e annota i fatti",
      figure: {
        kind: "contrast",
        title: "Che cosa va negli appunti dell’intervista",
        bad: "Supposizione",
        good: "Fatto",
        rows: [
          [
            "«Gli insegnanti lo trovano scomodo»",
            "«Ci metto quasi un’ora per serie» — secondo l’intervistato",
          ],
          ["Un numero senza indicazione", "Tempo cronometrato — misurato"],
          ["Una parafrasi con parole tue", "Una citazione testuale tra virgolette"],
          ["L’elaborato di un alunno con il nome", "Un esempio anonimizzato"],
        ],
      },
      p: [
        "Perché: la memoria sostituisce in fretta ciò che hai sentito con ciò che volevi sentire. Gli appunti separano i fatti dalle supposizioni, e su di essi si basano i documenti delle prossime lezioni.",
        "Compila il modello «Appunti dell’intervista» seguendo queste regole. Se l’intervistato scivola nelle opinioni, non discutere: la tabella mostra come riportarlo a un caso preciso.",
      ],
      list: [
        "Le citazioni vanno parola per parola tra virgolette, le conclusioni su una riga a parte. Se le mescoli, tra una settimana non distinguerai un fatto da una tua supposizione.",
        "Indica la natura dei numeri: «secondo l’intervistato» o «misurato». Spesso le persone stimano male il proprio tempo, quindi nella lezione 3 verificherai la stima con una misurazione.",
        "Compila gli appunti subito dopo la conversazione, finché ricordi i dettagli.",
        "Non prendere nomi, dettagli o documenti con dati personali. Se ti serve un esempio, chiedine uno anonimizzato.",
      ],
      table: {
        head: ["L’intervistato dice", "Tu rispondi"],
        rows: [
          ["«Ottima idea!»", "«Grazie. E l’ultima volta come l’ha risolto?»"],
          ["«Di solito io…», «sempre», «mai»", "«Pensi all’ultimo caso. Quando è stato?»"],
          [
            "«Lo comprerei di sicuro»",
            "«Che cosa ha già fatto per risolverlo? Ha pagato per questo?»",
          ],
          [
            "«Servirebbe una certa funzione»",
            "«A che cosa le serve? Come se la cava adesso senza?»",
          ],
        ],
      },
    },
    {
      h: "Passo 5. Trova la causa: i 5 perché",
      figure: {
        kind: "chain",
        title: "Dalla lamentela alla causa",
        start: "Sintomo: la correzione richiede 40 minuti",
        end: "Causa",
        items: [
          "Ogni soluzione viene letta passo per passo a mano",
          "Il controllo automatico vede solo una risposta sbagliata",
          "Conta la causa dell’errore, e la griglia delle risposte non distingue le cause",
          "La mappa degli errori tipici non è scritta da nessuna parte",
          "Nessuno ne è responsabile",
        ],
      },
      p: [
        "Perché: se curi il sintomo, l’agente automatizzerà la cosa sbagliata. La causa mostra che cosa va cambiato davvero, e a volte si scopre che l’IA non serve affatto.",
        "Una lamentela è un sintomo. Continua a chiedere «perché?» finché non arrivi a una causa su cui puoi agire. Cinque è un’indicazione: a volte ne bastano tre. Sostieni ogni risposta con un fatto. Se le cause sono più di una, costruisci catene separate.",
      ],
      table: {
        head: ["Domanda", "Risposta", "Come lo sappiamo"],
        rows: [
          [
            "Perché la correzione richiede 40 minuti?",
            "Ogni soluzione viene letta passo per passo a mano, accanto a una soluzione modello",
            "Interviste 1, 2, 3",
          ],
          [
            "Perché a mano?",
            "Gli alunni risolvono a modo loro, e il controllo automatico segnala solo una risposta sbagliata senza mostrare dove si è interrotto il ragionamento",
            "Intervista 2, è stato mostrato un esempio",
          ],
          [
            "Perché non segnare semplicemente le risposte sbagliate?",
            "Conta la causa dell’errore, non solo la risposta; un controllo con la griglia delle risposte non le distingue",
            "Interviste 1, 3",
          ],
          [
            "Perché non correggere solo gli elaborati deboli?",
            "La mappa degli errori tipici non è scritta da nessuna parte; sta nella testa di un metodologo esperto",
            "Intervista 3",
          ],
          ["Perché la mappa non è scritta?", "Nessuno ne è responsabile", "Intervista 3"],
        ],
      },
      rule: "Una catena che finisce con «il dipendente è distratto» non è finita. Chiedi perché il processo lo permette.",
      example:
        "Questa catena ha due cause di fondo: la mappa degli errori tipici non è scritta, e non esiste uno strumento che analizzi il ragionamento passo per passo. La prima si risolve senza alcuna IA. Scoperte del genere sono una parte normale e preziosa della ricerca.",
    },
    {
      h: "Passo 5. Scrivi il lavoro che la persona vuole portare a termine (JTBD)",
      figure: {
        kind: "formula",
        title: "Il JTBD dell’insegnante del caso",
        caption:
          "In questa frase non c’è nessuna soluzione: né agente né IA — solo la situazione, l’azione e il risultato.",
        parts: [
          { label: "Quando", value: "Ricevo delle soluzioni scritte" },
          {
            label: "Voglio",
            value: "Vedere subito dove e perché il ragionamento si è interrotto",
          },
          { label: "Per", value: "Dare il passo successivo lo stesso giorno" },
        ],
      },
      p: [
        "Perché: alle persone serve un risultato, non uno strumento. Formulare il lavoro ti tiene sull’obiettivo della persona, non sulle funzionalità del prodotto.",
        "Il JTBD (jobs to be done, i lavori da svolgere) è una frase su ciò che la persona sta davvero cercando di ottenere. La tua soluzione non c’è. La frase segue il modello: «Quando [situazione], voglio [azione], per [risultato].»",
      ],
      example:
        "Il JTBD del caso è: «Quando ricevo delle soluzioni scritte, voglio vedere subito dove e perché si è interrotto il ragionamento di ogni alunno, per dargli il passo successivo lo stesso giorno e non lasciarmi sfuggire un’incomprensione.»",
    },
    {
      h: "Passo 5. Decidi come proseguire",
      figure: {
        kind: "outcomes",
        title: "Tre decisioni possibili",
        items: [
          {
            title: "Andare avanti",
            text: "2 su 3 hanno descritto il problema da soli, con un caso recente e dei numeri",
            tone: "go",
          },
          {
            title: "Riformulare",
            text: "La perdita è reale, ma il problema sta in un altro passaggio, in un altro ruolo o in un’altra causa",
            tone: "change",
          },
          {
            title: "Abbandonare",
            text: "Nessun caso, nessun numero: «scomodo ma sopportabile»",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: una ricerca ha valore solo se può cambiare il piano. Condizioni descritte in anticipo ti impediscono di piegare la conclusione alla tua idea preferita.",
      ],
      table: {
        head: ["Decisione", "Che cosa hai sentito"],
        rows: [
          [
            "Andare avanti",
            "Almeno 2 su 3 hanno descritto il problema da soli, hanno ricordato un caso recente, hanno dato dei numeri e hanno raccontato come lo aggirano adesso",
          ],
          [
            "Riformulare",
            "La perdita è reale ma diversa: il problema sta in un altro passaggio, in un altro ruolo o in un’altra causa",
          ],
          [
            "Abbandonare",
            "Nessun caso recente, nessun numero, nessuno ha provato a cambiare qualcosa: «sì, è scomodo, ma sopportabile»",
          ],
        ],
      },
      rule: "3 interviste non dimostrano la domanda. Verificano che il problema non sia inventato. Abbandonare è un buon risultato: non passerai il corso su un prodotto che non serve a nessuno.",
    },
    {
      h: "Che cos’altro può aiutare",
      p: [
        "Questi metodi sono facoltativi nella lezione 1. Usali se le interviste non hanno dato un quadro chiaro.",
      ],
      table: {
        head: ["Metodo", "Quando", "Che cosa ottieni"],
        rows: [
          [
            "Osservazione",
            "Il processo è difficile da descrivere a parole",
            "I passaggi reali e le perdite di cui le persone non parlano",
          ],
          [
            "Mappa del processo attuale (as-is)",
            "Dopo 2–3 interviste",
            "Passaggi, passaggi di consegne, attese ed errori: vedi esattamente dove si perde tempo",
          ],
          [
            "Questionario",
            "Solo dopo le interviste",
            "La scala: quante persone affrontano il problema. Un questionario non rivela le cause",
          ],
        ],
      },
      rule: "Una chat con l’IA può trovare le domande ipotetiche nella tua traccia, ma non sostituisce le persone reali: le risposte di un «rispondente sintetico» non contano come interviste. Incolla in una chat le citazioni e i documenti degli intervistati solo dopo averli anonimizzati.",
    },
  ],
  terms: [
    ["CustDev", "Verificare il problema e il bisogno con persone reali prima dello sviluppo"],
    [
      "Problema professionale",
      "Una perdita ricorrente di tempo, denaro o qualità per uno specialista preciso",
    ],
    ["The Mom Test", "Chiedere del comportamento passato della persona, non della tua idea"],
    [
      "Soluzione di ripiego",
      "Un Excel fatto in casa, una macro o un tirocinante al posto di uno strumento pronto; segno di una perdita reale",
    ],
    [
      "Criterio di stop",
      "Uno zero in «Dati» o «Sicurezza» esclude un candidato qualunque sia il totale",
    ],
    [
      "Mappa del processo attuale (as-is)",
      "Come si svolge il lavoro adesso: passaggi, passaggi di consegne, attese, errori",
    ],
    [
      "5 perché",
      "Chiedere «perché?» di seguito finché non si arriva a una causa su cui si può agire",
    ],
    ["JTBD", "Il «lavoro» per cui una persona «assume» una soluzione"],
    ["No market need", "Mancanza di bisogno — un motivo frequente di chiusura delle startup"],
  ],
  templates: [
    { name: "JTBD", body: "Quando [situazione], voglio [azione], per [risultato]" },
    {
      name: "Invito all’intervista",
      body: "Buongiorno [nome]! Sto studiando come i [ruolo] svolgono [compito]. Non vendo niente: mi serve la Sua esperienza. Ha 20 minuti questa settimana? Le domande riguardano solo come lavora adesso. Non registrerò nomi né il nome dell’azienda.",
    },
    {
      name: "Appunti dell’intervista",
      body: "Intervistato: [ruolo, esperienza, senza nome]\nData: [data]\nUltimo caso: [quando, che cosa è successo]\nPassaggi: [come ha fatto]\nTempo: [numero, secondo l’intervistato]\nFrequenza: [volte a settimana]\nCosto di un errore: [che cosa succede]\nChe cosa ha provato: [strumenti, perché ha lasciato perdere]\nCitazioni: [almeno 2, parola per parola]\nLa mia conclusione: [separata dai fatti]",
    },
    {
      name: "Prompt: verifica delle domande dell’intervista",
      body: "Sei un ricercatore che conosce The Mom Test. Verifica le mie domande per l’intervista. Per ciascuna, di’ se riguarda l’esperienza passata e se contiene una formulazione che suggerisce la risposta, un’ipotesi o un riferimento alla soluzione. Riscrivi le domande sbagliate.\nDomande: [elenco]",
    },
  ],
  practice: {
    title: "Selezione dei problemi e preparazione delle interviste",
    minutes: 60,
    steps: [
      "Passo 1. Scrivi 3 problemi con la formula: chi → in quale situazione → che cosa perde → quanto → quanto spesso. Se non c’è un numero esatto, metti la tua stima e segnalala. (10 min)",
      "Passo 2. Dai a ogni problema un punteggio su 6 criteri, calcola il totale, applica il criterio di stop e scegli il problema migliore con 9 punti o più. (15 min)",
      "Passo 3. Scrivi una traccia di 7 domande. Controllale una per una: riguardano il passato, non usano il condizionale e non menzionano la tua idea. (15 min)",
      "Passo 3. Fai un’intervista di prova di 8 minuti con un compagno: annota le domande sbagliate e i momenti in cui parli dell’idea. Correggi la traccia. Niente compagno? Verifica le domande con il prompt dei modelli. (15 min)",
      "Passo 3. Invia gli inviti ad almeno 5 persone che fanno questo lavoro in prima persona: non tutti risponderanno, e ti servono 3 incontri. (5 min)",
    ],
    deliverable: "Una tabella di selezione, una traccia di intervista e gli inviti inviati.",
  },
  homework: [
    "Passo 4. Prima della lezione 2, conduci 3 interviste da 20 minuti: la scheda del problema si basa su di esse. Compila gli appunti subito dopo ogni conversazione.",
    "Passo 5. Costruisci una catena di 5 perché per la lamentela più frequente e sostieni ogni anello con un fatto.",
    "Passo 5. Scrivi il lavoro dell’utente in formato JTBD.",
    "Passo 5. Prendi una decisione: andare avanti, riformulare o abbandonare. Sostienila con delle citazioni.",
  ],
  checklist: [
    "Ognuno dei 3 problemi è scritto con la formula e contiene un numero.",
    "Il problema scelto ha 9 punti o più e nessuno zero in «Dati» e «Sicurezza».",
    "Le domande della traccia non usano il condizionale né le parole «agente» o «IA».",
    "Le interviste sono state fatte con persone che svolgono questo lavoro in prima persona.",
    "Gli appunti di ogni intervista contengono l’ultimo caso, il tempo, il costo di un errore e almeno 2 citazioni testuali.",
    "La catena di 5 perché finisce con una causa nel processo, non in una persona.",
    "La decisione è scritta e si basa su fatti emersi dalle interviste.",
  ],
  mistakes: [
    "Partire dalla tecnologia: «Voglio costruire un agente GPT». Prima scrivi la perdita con la formula.",
    "Raccontare l’idea all’inizio della conversazione. Dopo senti cortesia, non fatti.",
    "Prendere i complimenti e i «lo comprerei» come conferma. La conferma è un caso recente, dei numeri e dei tentativi di risolvere il problema.",
    "Chiedere solo agli amici o solo ai responsabili. Cerca chi fa il lavoro in prima persona.",
    "Scegliere un problema senza modo di ottenere dati. Non si potrà verificare né nei test né nella sperimentazione.",
  ],
  quiz: [
    {
      q: "Quale domanda segue il Mom Test?",
      options: [
        "Considera la correzione a mano degli elaborati un grosso problema?",
        "Comprerebbe un servizio che corregge gli elaborati al posto Suo?",
        "Come ha corretto gli elaborati l’ultima volta, e quanto tempo ci ha messo?",
      ],
      correct: 2,
      why: "Una domanda su un caso passato preciso dà un fatto. Le altre opzioni raccolgono opinioni e promesse.",
    },
    {
      q: "L’intervistato dice: «Ottima idea, la userei di sicuro.» Che cosa fai?",
      options: [
        "Chiedo che cosa ha già fatto per risolvere questo compito e se ha pagato per farlo",
        "Registro la risposta come conferma della domanda",
        "Racconto di più sull’idea per rafforzare il suo interesse",
      ],
      correct: 0,
      why: "Complimenti e promesse non sono dati. Torna a ciò che la persona ha già fatto.",
    },
    {
      q: "Un problema ha ottenuto 10 su 12, ma ha 0 in «Sicurezza». Che cosa fai?",
      options: [
        "Lo scelgo: il totale supera la soglia",
        "Lo abbandono: è un criterio di stop",
        "Lo scelgo e cambio il punteggio in 1",
      ],
      correct: 1,
      why: "Uno zero in sicurezza significa che un errore è irreversibile. Un totale alto non lo compensa.",
    },
    {
      q: "Dopo 3 interviste tutti concordano che è «scomodo», ma nessuno ha ricordato un caso recente o ha provato a cambiare qualcosa. Qual è la decisione?",
      options: [
        "Abbandonare questo problema o cercare un’altra perdita",
        "Andare avanti: tutti e tre erano d’accordo",
        "Fare un questionario e confermare il risultato con un numero",
      ],
      correct: 0,
      why: "Nessun caso, nessun numero e nessun tentativo di soluzione: la perdita non è così importante. Un questionario non lo cambia.",
    },
    {
      q: "La catena di 5 perché è finita con «il dipendente è distratto». E adesso?",
      options: [
        "La registro come causa di fondo",
        "Mi fermo: ho fatto cinque domande",
        "Chiedo perché il processo permette un errore del genere",
      ],
      correct: 2,
      why: "Una causa che sta in una persona si corregge raramente. Cerca che cosa, nel processo, lascia che l’errore avvenga e passi inosservato.",
    },
    {
      q: "Quando è appropriato un questionario?",
      options: [
        "Prima delle interviste, per capire che cosa chiedere",
        "Dopo le interviste, per stimare la scala",
        "Al posto delle interviste, perché ci saranno più risposte",
      ],
      correct: 1,
      why: "Un questionario mostra quante persone affrontano il problema, ma non rivela le cause. Le sue domande nascono dalle interviste.",
    },
  ],
};
