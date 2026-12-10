import type { Lesson } from "../types";

// Versione italiana della lezione 3 (src/content/m1.ts). Stessa struttura, stessi numeri e stesse risposte del quiz.
export const lesson3: Lesson = {
  id: "m1-l3",
  num: 3,
  title: "Novità, diritti e ipotesi",
  hours: 2,
  goal: "Formulare una novità verificabile e un’ipotesi con un valore di partenza e un criterio di fallimento.",
  outcome:
    "Una dichiarazione di novità, un’ipotesi, una tabella delle metriche: un Passaporto del problema completo (10 punti).",
  theory: [
    {
      h: "Perché questa lezione: come distinguere le prove dalle belle parole",
      figure: {
        kind: "bars",
        title: "100 studi di psicologia sono stati ripetuti",
        caption:
          "Open Science Collaboration, Science, 2015. Quota di studi con un risultato statisticamente significativo.",
        groups: [
          {
            label: "Risultato significativo",
            bars: [
              { label: "Negli studi originali", value: 97 },
              { label: "Nelle repliche", value: 36, accent: true },
            ],
          },
        ],
      },
      p: [
        "Hai già un problema e una mappa degli analoghi. Ora devi rispondere a tre domande: in che cosa ti distingui davvero, a chi appartiene il risultato e come saprai che la soluzione ha funzionato. Senza numeri scritti in anticipo, quasi qualunque risultato si può chiamare un successo.",
        "Non è solo un problema delle startup. Il progetto Open Science Collaboration (Science, 2015) ha ripetuto 100 studi di psicologia: gli studi originali avevano un risultato statisticamente significativo nel 97% dei casi, le repliche solo nel 36%. Le ragioni sono diverse, ma la lezione è la stessa: un risultato impressionante non è ancora una prova.",
      ],
      table: {
        head: ["Trappola", "Che cosa succede", "Che cosa ti protegge"],
        rows: [
          [
            "«Siamo unici»",
            "La differenza non si può né mostrare né verificare",
            "Tre verifiche della novità",
          ],
          [
            "Ai diritti si pensa alla fine",
            "Prima della discussione o di un contratto si scopre che il codice o i dati non si possono usare",
            "3 righe sui diritti",
          ],
          [
            "Nessun punto di partenza",
            "«È diventato più veloce», ma nessuno sa com’era prima",
            "Una misurazione del valore di partenza",
          ],
          [
            "Una cosa migliora a scapito di un’altra",
            "Il numero cresce mentre la qualità cala",
            "Metrica principale e metriche di salvaguardia",
          ],
          [
            "La conclusione è stata adattata al risultato",
            "L’ipotesi viene riformulata dopo l’esperimento",
            "Un criterio di fallimento scritto in anticipo",
          ],
        ],
      },
      rule: "Un numero scritto prima dell’esperimento è più onesto di un numero spiegato dopo.",
      example:
        "Wells Fargo: ai dipendenti furono imposti obiettivi di vendita durissimi e iniziarono ad aprire conti di nascosto, senza il consenso dei clienti. Nel 2016 le autorità di vigilanza statunitensi hanno multato la banca per 185 milioni di dollari. Più di 2 milioni di conti e carte potrebbero essere stati aperti senza autorizzazione; circa 5.300 dipendenti sono stati licenziati. Il numero delle vendite cresceva mentre i clienti ne pagavano le conseguenze: ecco che cosa succede quando conta un solo numero.",
    },
    {
      h: "Che cosa sono la novità, i diritti, il valore di partenza e l’ipotesi",
      figure: {
        kind: "formula",
        title: "Di che cosa è fatta una prova",
        parts: [
          { label: "Novità", value: "In che cosa ti distingui" },
          { label: "Diritti", value: "Che cosa puoi usare" },
          { label: "Valore di partenza", value: "Come stanno le cose ora" },
          { label: "Ipotesi", value: "Che cosa cambierà e perché" },
          { label: "Criterio di fallimento", value: "Quando ammettiamo un errore" },
          { label: "Passaporto del problema", value: "Tutto in un documento" },
        ],
      },
      p: [
        "Questa lezione introduce diversi concetti nuovi. Tutti rispondono a una sola domanda: come dimostrare che la tua soluzione è diversa e aiuta davvero.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          [
            "Novità del corso",
            "Una differenza motivata rispetto agli analoghi trovati",
            "Mostra perché le persone dovrebbero cambiare il loro modo abituale",
          ],
          [
            "Diritti sul risultato",
            "A chi appartengono il codice e i dati, e che cosa si può usare",
            "Elimina i rischi prima della pubblicazione e dei contratti",
          ],
          ["Metrica", "Un indicatore che si può misurare", "Trasforma «meglio» in un numero"],
          [
            "Valore di partenza",
            "Il valore della metrica prima della tua soluzione",
            "Dà un punto da cui misurare",
          ],
          [
            "Ipotesi",
            "Un’affermazione verificabile: che cosa cambierà e perché",
            "Trasforma una speranza in un esperimento",
          ],
          [
            "Criterio di fallimento",
            "La soglia oltre la quale ammetti di esserti sbagliato",
            "Ti impedisce di adattare la conclusione",
          ],
          [
            "Passaporto del problema",
            "Il documento finale del modulo, 1–2 pagine",
            "Raccoglie le prove; 10 punti",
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
          { title: "In che cosa ti distingui", result: "Dichiarazione di novità", tag: "20 min" },
          { title: "A chi appartiene il risultato", result: "3 righe sui diritti", tag: "5 min" },
          { title: "Come si lavora oggi", result: "Misurazione di partenza", tag: "15 min" },
          {
            title: "Numeri e condizione di fallimento",
            result: "Ipotesi e metriche",
            tag: "10 min",
          },
          { title: "Tutto in un documento", result: "Bozza del Passaporto", tag: "10 min" },
        ],
      },
      p: [
        "In questa lezione trasformi lo spazio bianco in una promessa verificabile e metti insieme il documento finale del modulo. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Trova e scrivi in che cosa ti distingui",
            "20 minuti",
            "Una dichiarazione di novità",
          ],
          [
            "2",
            "Stabilisci a chi appartiene il risultato e che cosa si può usare",
            "5 minuti",
            "3 righe sui diritti",
          ],
          [
            "3",
            "Prepara la misurazione di come si lavora oggi",
            "15 minuti",
            "Una misurazione di partenza pronta",
          ],
          [
            "4",
            "Scrivi un’ipotesi con i numeri e la condizione in cui è sbagliata",
            "10 minuti",
            "Un’ipotesi e una tabella delle metriche",
          ],
          [
            "5",
            "Metti tutto in un documento",
            "10 minuti",
            "Una bozza del Passaporto del problema",
          ],
        ],
      },
      rule: "A casa farai la misurazione, affinerai i numeri e consegnerai il Passaporto: 10 punti, settimana 2.",
    },
    {
      h: "Passo 1. Capisci che cosa conta come novità",
      figure: {
        kind: "venn",
        title: "La novità è dove si superano tre verifiche",
        center: "Novità",
        items: [
          { title: "Differenza", text: "La matrice mostra quali analoghi non lo fanno" },
          { title: "Importanza", text: "Almeno 2 intervistati l’hanno definita importante" },
          {
            title: "Verificabilità",
            text: "Si può misurare o mostrare nella sperimentazione del modulo M3",
          },
        ],
      },
      p: [
        "Perché: le parole «unico» e «innovativo» non dimostrano niente. La novità spiega perché una persona dovrebbe cambiare il suo modo abituale.",
        "Non è una scoperta mondiale, ma una differenza motivata e verificabile rispetto agli analoghi. Deve superare 3 verifiche:",
      ],
      list: [
        "Differenza: la tua matrice mostra quali analoghi non lo fanno.",
        "Importanza: almeno 2 intervistati l’hanno definita importante.",
        "Verificabilità: si può misurare o mostrare nella sperimentazione del modulo M3.",
      ],
      table: {
        head: ["Questa non è novità", "Perché"],
        rows: [
          ["«Usiamo una rete neurale»", "È un mezzo, e lo usano quasi tutti"],
          ["«Un’interfaccia comoda»", "Non è chiaro che cosa sia più comodo esattamente né di quanto"],
          ["«Il primo al mondo»", "Non si può dimostrare: conosci solo ciò che hai trovato"],
          [
            "«Più preciso degli analoghi»",
            "Senza numeri e senza una base di confronto sono solo parole",
          ],
        ],
      },
    },
    {
      h: "Passo 1. Scegli il tipo di novità",
      figure: {
        kind: "contrast",
        title: "Un tipo di novità invece dei paroloni",
        bad: "Suona forte",
        good: "Tipo di novità nel caso",
        rows: [
          [
            "«Usiamo una rete neurale»",
            "Nuovo metodo: un agente critico ricontrolla la causa dell’errore",
          ],
          ["«Il primo al mondo»", "Nuovo vincolo: il modello non riceve nomi né classi"],
          [
            "«Più preciso degli analoghi»",
            "Nuova qualità: meno sviste, serve una misurazione",
          ],
          [
            "«Tutto in uno»",
            "Nuova combinazione: analisi passo per passo + mappa degli errori + anonimizzazione",
          ],
        ],
      },
      p: [
        "Perché: il tipo mostra in che cosa consiste esattamente la differenza e suggerisce come verificarla. Una nuova combinazione si verifica in modo diverso da una nuova qualità.",
        "Di solito bastano 1–2 tipi. Scegli quelli che derivano dal tuo spazio bianco, non quelli che suonano più forti.",
      ],
      table: {
        head: ["Tipo", "In che cosa consiste la differenza", "Esempio"],
        rows: [
          [
            "Nuovo ambito",
            "Un metodo noto in un settore dove non si usa",
            "Analisi passo per passo del ragionamento — per i problemi di fisica e chimica",
          ],
          [
            "Nuova combinazione",
            "Un insieme che gli analoghi non hanno",
            "Analisi passo per passo del ragionamento + mappa degli errori + anonimizzazione",
          ],
          [
            "Nuovo segmento",
            "Un gruppo non servito: lingua, regione, dimensione",
            "Soluzioni in russo e kazako per le scuole senza metodologo",
          ],
          [
            "Nuovo metodo",
            "Un modo diverso di elaborare",
            "Un agente trova l’errore, un agente critico ricontrolla la sua causa",
          ],
          [
            "Nuova qualità",
            "Sensibilmente migliore su un criterio misurabile",
            "Meno sviste nello stesso tempo; serve una misurazione",
          ],
          [
            "Nuovo vincolo",
            "Funziona dove gli analoghi non possono",
            "Il modello non riceve i nomi né le classi degli alunni",
          ],
        ],
      },
    },
    {
      h: "Passo 1. Scrivi la dichiarazione di novità",
      figure: {
        kind: "formula",
        title: "La formula della dichiarazione di novità",
        parts: [
          { label: "Da chi ci distinguiamo", value: "Correzione manuale e chat IA" },
          {
            label: "La nostra soluzione",
            value: "Trova la causa con la mappa degli errori, senza nomi",
          },
          { label: "Che cosa offre", value: "La correzione richiede meno tempo" },
          { label: "Che cosa lo conferma", value: "Matrice, registro, misurazione nel modulo M3" },
        ],
      },
      p: [
        "Perché: la dichiarazione ti costringe a collegare la differenza a un effetto e a delle prove. Se non riesci a collegarli, la novità non c’è ancora.",
        "Per ora la novità è solo dichiarata. La prova ha tre parti, e l’ultima compare solo nel modulo M3.",
      ],
      list: [
        "Il registro di ricerca mostra che hai cercato onestamente.",
        "La matrice mostra la differenza rispetto agli analoghi trovati.",
        "La misurazione nella sperimentazione mostra che la differenza ha un effetto.",
      ],
      rule: "Scrivi «tra gli analoghi trovati», non «in tutto il mondo».",
      example:
        "«A differenza della correzione manuale e delle chat IA generiche, la nostra soluzione individua la causa di un errore tramite la mappa degli errori tipici e invia al modello solo testo anonimizzato, senza nomi né classi; questo permette di ridurre il tempo di correzione senza divulgare i dati degli alunni, come confermano una matrice di 6 analoghi e un registro di ricerca, e sarà verificato con una misurazione nella sperimentazione.»",
    },
    {
      h: "Passo 2. Risolvi la questione dei diritti",
      figure: {
        kind: "contrast",
        title: "I diritti: che cosa è rischioso e che cosa fare",
        bad: "Rischio",
        good: "Che cosa fare ora",
        rows: [
          ["Regole e prompt in un repository pubblico", "Tenere il know-how in uno privato"],
          [
            "Una libreria GPL in un prodotto chiuso",
            "Un elenco dei componenti con le loro licenze",
          ],
          [
            "Hai parlato di un’invenzione prima del deposito",
            "Prima una consulenza, poi una presentazione",
          ],
          [
            "Non è chiaro chi ha fatto che cosa",
            "La cronologia di Git e un registro del lavoro con l’IA",
          ],
        ],
      },
      p: [
        "Perché: il codice, i dati e il risultato del lavoro con l’IA possono non appartenerti o avere delle condizioni. Questi limiti costa meno scoprirli ora che dopo la pubblicazione o prima di un contratto.",
        "La questione dei diritti è più facile da risolvere ora che alla discussione o prima del primo contratto. Di seguito le norme del Kazakistan in vigore a novembre 2026: le leggi «Sul diritto d’autore e sui diritti connessi», «Sull’intelligenza artificiale» e la Legge sui brevetti. È un orientamento, non una consulenza legale.",
      ],
      table: {
        head: ["Che cosa", "Come funziona", "Che cosa fare"],
        rows: [
          [
            "Idea e metodo",
            "Il diritto d’autore non li tutela (legge sul diritto d’autore, art. 6)",
            "Proteggi la realizzazione, i dati e l’esperienza, non l’idea",
          ],
          [
            "Programma e banca dati",
            "Il diritto nasce con la loro creazione; non serve alcuna registrazione (ivi, artt. 7, 9). Si possono iscrivere volontariamente nel registro statale",
            "Conserva la cronologia di Git: mostra chi ha creato il codice e quando",
          ],
          [
            "Risultato del lavoro con l’IA",
            "Tutelato solo se una persona ha dato un contributo creativo; sono tutelati anche i prompt creativi (legge sull’IA, art. 23). La prassi si sta ancora formando",
            "Tieni un registro: che cosa hai deciso tu, che cosa ha generato l’agente, che cosa hai verificato e modificato",
          ],
          [
            "Opera del dipendente",
            "Se rientra nelle tue mansioni o in un incarico del datore di lavoro, i diritti patrimoniali spettano al datore di lavoro, salvo diversa previsione del contratto (legge sul diritto d’autore, art. 14)",
            "Controlla il contratto di lavoro e, se serve, accordati per iscritto",
          ],
          [
            "Brevetto",
            "I programmi e gli algoritmi in quanto tali non sono invenzioni. Dopo una divulgazione pubblica restano 6 mesi per depositare una domanda di brevetto per invenzione (Legge sui brevetti, art. 6)",
            "Pensi a un brevetto? Prima una consulenza, poi una presentazione",
          ],
          [
            "Know-how",
            "Tutelato finché resta segreto",
            "Non mettere in un repository pubblico le regole, i prompt e i dati in cui sta il tuo valore",
          ],
          [
            "Componenti di terzi",
            "MIT e Apache-2.0 permettono quasi tutto purché si conservino le note; GPL e AGPL possono obbligarti ad aprire il tuo codice. Dati e API hanno condizioni proprie",
            "Elenca librerie, dati e servizi insieme alle loro licenze e condizioni",
          ],
        ],
      },
      rule: "Nel Passaporto bastano 3 righe: a chi appartengono i diritti, quali componenti di terzi usi e a quali condizioni, quali dati prendi e se puoi usarli.",
    },
    {
      h: "Passo 3. Misura come stanno le cose ora (valore di partenza)",
      figure: {
        kind: "equation",
        title: "Il valore di partenza nel caso",
        caption: "2 insegnanti × 3 serie; intervallo 35–51 minuti.",
        ops: ["÷", "≈"],
        items: [
          { value: "257 min", label: "somma di 6 misurazioni" },
          { value: "6", label: "misurazioni" },
          { value: "43 min", label: "per serie in media" },
        ],
      },
      p: [
        "Perché: senza un punto di partenza non puoi dire se le cose sono migliorate. Una metrica è un indicatore che si può misurare, per esempio i minuti per una serie di elaborati.",
        "Il valore di partenza è il valore della metrica prima della tua soluzione. Senza di esso l’effetto non si può dimostrare. I numeri delle interviste non vanno bene: sono stime secondo le persone e vanno verificate con una misurazione.",
      ],
      list: [
        "Prepara 3 compiti identici su dati sintetici o anonimizzati. Per misurare la qualità, inserisci degli errori in anticipo e prepara una griglia di correzione.",
        "Chiedi ad almeno 2 persone di svolgere i compiti nel loro modo abituale. Condizioni uguali per tutti; nessun suggerimento.",
        "Cronometra ogni compito e confronta il risultato con la griglia.",
        "Annota tutti i valori, la media, l’intervallo (min–max) e il numero di partecipanti.",
      ],
      rule: "2 persone danno un orientamento, non una prova. Indica la dimensione del campione. Nella sperimentazione del modulo M3 i partecipanti saranno 10–20.",
      example:
        "2 insegnanti × 3 serie = 6 misurazioni: 38, 42, 47, 35, 44, 51 minuti. Media 43 minuti, intervallo 35–51. Gli elaborati contengono 30 errori di ragionamento inseriti apposta; la causa è sfuggita in 4 casi (13%). Le interviste parlavano di circa 40 minuti: la misurazione ha affinato la stima e mostrato l’intervallo.",
    },
    {
      h: "Passo 4. Scrivi l’ipotesi: 5 parti obbligatorie",
      figure: {
        kind: "formula",
        title: "Le 5 parti di un’ipotesi",
        parts: [
          { label: "Soluzione e pubblico", value: "Un agente per insegnanti di matematica" },
          { label: "Metrica", value: "Tempo per serie di elaborati" },
          { label: "Partenza e obiettivo", value: "43 → 26 minuti" },
          { label: "Meccanismo", value: "L’agente segnala gli errori in anticipo" },
          { label: "Criterio di fallimento", value: "> 34 minuti o > 13% di sviste" },
        ],
      },
      p: [
        "Perché: un’ipotesi trasforma una speranza in una verifica. Il filosofo Karl Popper sosteneva che un’affermazione scientifica è un’affermazione confutabile: per questo un’ipotesi ha una condizione in cui ammetti un errore.",
        "Un’ipotesi è un’affermazione che può essere confutata. Qui nominiamo già la soluzione: il Problem Statement descriveva il problema, l’ipotesi descrive il tuo modo di risolverlo. «L’agente farà risparmiare tempo» non è un’ipotesi: non ha un valore di partenza, un obiettivo né una condizione in cui ammetteresti un errore.",
      ],
      table: {
        head: ["Parte", "Domanda", "Nel caso guida"],
        rows: [
          [
            "Soluzione e pubblico",
            "Che cosa e per chi?",
            "Un agente di correzione delle soluzioni per insegnanti di matematica",
          ],
          ["Metrica", "Che cosa cambierà?", "Il tempo per correggere una serie di elaborati"],
          [
            "Partenza e obiettivo",
            "Da quale valore a quale valore?",
            "Da 43 a 26 minuti, con sviste non oltre il 13%",
          ],
          [
            "Meccanismo",
            "Perché funzionerà?",
            "L’agente segnala in anticipo il passaggio, la causa dell’errore e l’esercizio successivo; l’insegnante deve solo verificarli",
          ],
          [
            "Criterio di fallimento",
            "Che cosa mostrerà che ti sei sbagliato?",
            "Un tempo superiore a 34 minuti o sviste oltre il 13%",
          ],
        ],
      },
      example:
        "«Riteniamo che un agente di correzione delle soluzioni per insegnanti di matematica ridurrà la correzione di una serie di elaborati da 43 a 26 minuti con una quota di sviste non superiore al 13%, perché segnala in anticipo il passaggio, la causa dell’errore e l’esercizio successivo e all’insegnante resta solo da verificarli. L’ipotesi è sbagliata se il tempo medio resta sopra i 34 minuti o le sviste superano il 13%.»",
    },
    {
      h: "Passo 4. Scegli le metriche: una principale e quelle di salvaguardia",
      figure: {
        kind: "cards",
        title: "Una metrica principale e metriche di salvaguardia",
        items: [
          {
            title: "Principale: il tempo",
            text: "Il motivo per cui il progetto esiste",
            note: "43 → ≤ 26 min",
          },
          { title: "Salvaguardia: la qualità", text: "Non deve peggiorare", note: "Sviste ≤ 13%" },
          {
            title: "Salvaguardia: la sicurezza",
            text: "Non deve peggiorare",
            note: "0 nomi e classi nelle richieste",
          },
        ],
      },
      p: [
        "Perché: le persone e i sistemi migliorano ciò che viene misurato. Le metriche di salvaguardia ti impediscono di comprare il successo a spese della qualità o della sicurezza.",
        "Un numero si migliora facilmente a scapito di un altro: il tempo è sceso, ma le sviste sono aumentate. Scegli quindi una metrica principale, il motivo per cui il progetto esiste, e 1–2 metriche di salvaguardia che non devono peggiorare. Aggiungi adozione e costo se contano per il tuo progetto.",
      ],
      table: {
        head: ["Tipo", "Metrica nel caso", "Partenza", "Obiettivo", "Come misurare"],
        rows: [
          [
            "Efficienza (principale)",
            "Tempo per serie di elaborati",
            "43 min (35–51)",
            "≤ 26 min",
            "Un cronometro su elaborati sintetici",
          ],
          [
            "Qualità (salvaguardia)",
            "Cause di errore sfuggite",
            "13% (4 su 30)",
            "≤ 13%",
            "Confronto con la griglia degli errori inseriti",
          ],
          [
            "Sicurezza (salvaguardia)",
            "Nomi e classi nelle richieste al modello",
            "—",
            "0 casi",
            "Controlli a campione del registro delle richieste",
          ],
          [
            "Adozione",
            "Quota di partecipanti che hanno riusato l’assistente senza promemoria",
            "—",
            "≥ 60%",
            "Registro d’uso dopo la sperimentazione",
          ],
          [
            "Costo",
            "Costo della correzione di una serie",
            "≈ 3.600 ₸",
            "≤ 2.300 ₸",
            "Minuti × una tariffa di 5.000 ₸ l’ora + la fattura delle API",
          ],
        ],
      },
    },
    {
      h: "Passo 4. Calcola l’obiettivo e il criterio di fallimento",
      figure: {
        kind: "outcomes",
        title: "Che cosa mostrerà la sperimentazione",
        caption:
          "Obiettivo: 43 − 17 = 26 minuti (l’agente elimina il 60% dei 28 minuti di ricerca). Soglia di 34 minuti: un risparmio inferiore al 20% non ripaga.",
        items: [
          { title: "Ipotesi confermata", text: "≤ 26 minuti e sviste ≤ 13%", tone: "go" },
          { title: "Effetto parziale", text: "27–34 minuti: spiega lo scarto", tone: "change" },
          {
            title: "Ipotesi respinta",
            text: "> 34 minuti o sviste > 13%: un risultato onesto",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: un obiettivo preso dal nulla non verifica niente, e una soglia inventata dopo l’esperimento giustificherà qualunque risultato.",
        "L’obiettivo si calcola dal meccanismo, non si prende dal nulla. Nel caso, trovare il passaggio con l’errore e la sua causa richiede 28 dei 43 minuti. Se l’agente elimina circa il 60% di questa parte, cioè 17 minuti, ne restano 26.",
        "Il criterio di fallimento è la soglia oltre la quale non vale la pena adottare la soluzione. Scrivilo prima dell’esperimento e registra la data, per esempio con un commit Git: dopo l’esperimento qualunque risultato si spiega facilmente come un successo. Nel caso, un risparmio inferiore al 20% non ripaga il ricontrollo del risultato, quindi la soglia è 34 minuti.",
      ],
      table: {
        head: ["Risultato della sperimentazione", "Conclusione"],
        rows: [
          ["≤ 26 minuti e sviste ≤ 13%", "Ipotesi confermata"],
          [
            "27–34 minuti e sviste ≤ 13%",
            "Effetto parziale: l’obiettivo non è stato raggiunto, ma l’ipotesi non è respinta. Spiega lo scarto",
          ],
          [
            "> 34 minuti o sviste > 13%",
            "Ipotesi respinta. È un risultato onesto: descrivilo insieme alle sue cause",
          ],
        ],
      },
    },
    {
      h: "Passo 5. Il Passaporto del problema: che cosa consegni",
      figure: {
        kind: "equation",
        title: "Passaporto del problema: 10 punti",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "3", label: "Problema e prove" },
          { value: "3", label: "Analoghi" },
          { value: "2", label: "Novità e diritti" },
          { value: "2", label: "Ipotesi e metriche" },
          { value: "10", label: "punti, settimana 2" },
        ],
      },
      p: [
        "Perché: il Passaporto raccoglie le prove in un solo documento. Il docente gli assegna 10 punti, e su di esso costruisci l’agente nel modulo M2 e verifichi l’ipotesi nel modulo M3.",
        "1–2 pagine che riuniscono tutto il lavoro delle tre lezioni. Gli appunti delle interviste e il registro di ricerca si allegano a parte. Scadenza: settimana 2.",
      ],
      table: {
        head: ["Sezione", "Che cosa contiene", "Punti"],
        rows: [
          [
            "Problema e prove",
            "Problem Statement, scheda, almeno 3 interviste con citazioni, causa di fondo",
            "3",
          ],
          [
            "Analoghi",
            "Una matrice di almeno 5 analoghi di 3 tipi, il registro di ricerca, lo spazio bianco con citazioni",
            "3",
          ],
          ["Novità e diritti", "Dichiarazione di novità, 3 verifiche, 3 righe sui diritti", "2"],
          [
            "Ipotesi e metriche",
            "Ipotesi, valore di partenza misurato, obiettivo calcolato, criterio di fallimento, tabella delle metriche",
            "2",
          ],
        ],
      },
    },
    {
      h: "Passo 5. Esempio: il Passaporto del caso guida",
      figure: {
        kind: "stages",
        title: "A che cosa serve poi il Passaporto",
        here: "Sei qui",
        current: 2,
        items: [
          { title: "Lezione 1", text: "Problema e interviste" },
          { title: "Lezione 2", text: "Analoghi e spazio bianco" },
          { title: "Lezione 3", text: "Novità e ipotesi" },
          { title: "M2", text: "Costruiamo l’agente" },
          { title: "M3", text: "Verifichiamo l’ipotesi" },
        ],
      },
      p: [
        "Ecco come appare il risultato in breve. Nel tuo Passaporto le tabelle della scheda, della matrice e delle metriche sono riportate per intero.",
      ],
      table: {
        head: ["Sezione", "Contenuto"],
        rows: [
          [
            "Problema",
            "Quando corregge soluzioni scritte, un insegnante di matematica cerca a mano dove si è interrotto il ragionamento di ogni alunno, impiega circa 40 minuti per una serie di 10 elaborati e in circa 1 caso su 10 si lascia sfuggire la causa di un errore",
          ],
          [
            "Prove",
            "3 interviste. Perdite: 8 ore a settimana per insegnante. Cause: la mappa degli errori non è scritta da nessuna parte; il controllo automatico vede la risposta, non il ragionamento",
          ],
          [
            "Analoghi",
            "6 analoghi di 4 tipi, il registro di ricerca in allegato. Spazio bianco: un’analisi rapida delle cause degli errori con la mappa degli errori, senza mandare all’esterno i nomi degli alunni",
          ],
          [
            "Novità",
            "Una nuova combinazione e un nuovo vincolo: analisi passo per passo del ragionamento + mappa degli errori + anonimizzazione",
          ],
          [
            "Diritti",
            "I diritti appartengono all’autore; non è un’opera del dipendente. Librerie con licenza MIT e Apache-2.0, un modello tramite API, condizioni verificate. I dati sono sintetici",
          ],
          [
            "Ipotesi",
            "Da 43 a 26 minuti, sviste non oltre il 13%. Sbagliata se il tempo supera i 34 minuti o le sviste superano il 13%",
          ],
          [
            "Metriche",
            "Principale: il tempo. Di salvaguardia: le sviste; nomi e classi nelle richieste. Valore di partenza: 6 misurazioni, 2 partecipanti",
          ],
        ],
      },
    },
  ],
  terms: [
    ["Novità (del corso)", "Una differenza motivata e verificabile rispetto agli analoghi"],
    [
      "Oggetti di PI",
      "Programma, banca dati, invenzione, modello di utilità, know-how; un’idea non è tutelata",
    ],
    [
      "Opera del dipendente",
      "Creata nell’ambito delle mansioni o su incarico del datore di lavoro; i diritti patrimoniali spettano al datore di lavoro, salvo diversa previsione del contratto",
    ],
    [
      "Ipotesi",
      "Pubblico, azione, effetto, modo di misurare e condizione in cui è sbagliata",
    ],
    ["Valore di partenza", "Il valore della metrica prima dell’adozione, ottenuto con una misurazione"],
    ["Metrica principale", "L’indicatore per cui il progetto esiste"],
    [
      "Metrica di salvaguardia",
      "Un indicatore che non deve peggiorare a vantaggio di quella principale",
    ],
    [
      "Criterio di fallimento",
      "Una soglia scritta in anticipo oltre la quale l’ipotesi viene respinta",
    ],
    [
      "Passaporto del problema",
      "Un documento di 1–2 pagine: problema, prove, analoghi, novità, diritti, ipotesi, metriche",
    ],
  ],
  templates: [
    {
      name: "Dichiarazione di novità",
      body: "A differenza di [analoghi], la nostra soluzione [differenza], il che permette di [effetto], come confermato da [confronto, test, sperimentazione]",
    },
    {
      name: "Ipotesi",
      body: "Riteniamo che [agente] per [utenti] porterà [metrica] da [valore di partenza] a [obiettivo], perché [meccanismo]. L’ipotesi è sbagliata se [criterio di fallimento]",
    },
    {
      name: "Tabella delle metriche",
      body: "Tipo | Metrica | Valore di partenza (n, media, intervallo) | Obiettivo | Criterio di fallimento | Come e quando misurare",
    },
    {
      name: "Passaporto del problema",
      body: "1. Problema: [Problem Statement] + scheda\n2. Prove: [N interviste, citazioni, causa di fondo]\n3. Analoghi: [matrice, spazio bianco]; registro di ricerca in allegato\n4. Novità: [dichiarazione, tipo, come la verificheremo]\n5. Diritti: [a chi appartengono, componenti di terzi, fonti dei dati]\n6. Ipotesi: [formulazione + criterio di fallimento, data di stesura]\n7. Metriche: [tabella]",
    },
    {
      name: "Prompt: verificare l’ipotesi",
      body: "Ecco la mia ipotesi: [ipotesi]. Il valore di partenza è stato misurato così: [metodo, n].\nTrova i punti deboli: che cos’altro potrebbe spiegare un effetto simile, quale metrica potrebbe migliorare a scapito di un’altra, se l’obiettivo è realistico, se il criterio di fallimento è troppo indulgente. Non fare complimenti; elenca solo i problemi e come correggerli.",
    },
  ],
  practice: {
    title: "Novità, ipotesi e bozza del Passaporto",
    minutes: 60,
    steps: [
      "Passo 1. Partendo dallo spazio bianco, scegli 1–2 tipi di novità e verificali: differenza, importanza, verificabilità. (10 min)",
      "Passo 1. Scrivi la dichiarazione di novità dal modello. Sostituisci «meglio» e «unico» con una differenza concreta e un modo per verificarla. (10 min)",
      "Passo 2. Scrivi 3 righe sui diritti: a chi appartengono, quali componenti di terzi prendi e a quali condizioni, quali dati usi. (5 min)",
      "Passo 3. Prepara la misurazione di partenza: 3 compiti, una griglia di correzione, un cronometro, i partecipanti. Svolgi tu stesso un compito per provare le istruzioni. (15 min)",
      "Passo 4. Scrivi l’ipotesi con un obiettivo e un criterio di fallimento, compila la tabella delle metriche: 1 principale e 1–2 di salvaguardia. Finché non hai una misurazione, segna i numeri come provvisori. (10 min)",
      "Passo 5. Metti insieme una bozza del Passaporto dal modello e verifica l’ipotesi con il prompt dei modelli. (10 min)",
    ],
    deliverable:
      "Una bozza del Passaporto del problema: scheda, matrice, novità, diritti, ipotesi, metriche.",
  },
  homework: [
    "Passo 3. Fai la misurazione di partenza con almeno 2 partecipanti e annota tutti i valori.",
    "Passo 4. Affina l’obiettivo e il criterio di fallimento in base ai risultati della misurazione e registra la data in cui li hai scritti.",
    "Passo 5. Ripassa la checklist e consegna il Passaporto del problema. Scadenza: settimana 2.",
  ],
  checklist: [
    "La dichiarazione di novità supera le 3 verifiche e parla degli analoghi trovati, non del mondo intero.",
    "Sono indicati i diritti sul risultato, i componenti di terzi e le fonti dei dati.",
    "Il valore di partenza è misurato, non preso dalle interviste: ci sono i valori, una media, un intervallo e il numero di partecipanti.",
    "L’obiettivo è calcolato dal meccanismo.",
    "Il criterio di fallimento è scritto come numero, e la nota ha una data.",
    "Sono scelte 1 metrica principale e 1–2 di salvaguardia.",
    "Il Passaporto è di 1–2 pagine; gli appunti e il registro sono allegati a parte.",
  ],
  mistakes: [
    "Novità = «abbiamo l’IA». L’IA è un mezzo, non una differenza rispetto agli analoghi.",
    "Un obiettivo senza valore di partenza: «ridurremo del 50%» a partire da chissà che cosa.",
    "Prendere il valore di partenza dalle interviste invece che da una misurazione.",
    "Inventare il criterio di fallimento dopo l’esperimento.",
    "Tenere solo la metrica principale: si migliora facilmente a spese della qualità.",
    "Pensare ai diritti solo prima della discussione.",
  ],
  quiz: [
    {
      q: "Che cosa tutela il diritto d’autore?",
      options: [
        "L’idea di un servizio di correzione delle soluzioni",
        "Un metodo per trovare la causa di un errore",
        "Il codice sorgente del programma",
      ],
      correct: 2,
      why: "Un programma è oggetto del diritto d’autore. Il diritto d’autore non tutela idee e metodi.",
    },
    {
      q: "Quale dichiarazione di novità supera le tre verifiche?",
      options: [
        "Tra i 6 analoghi trovati, nessuno individua la causa di un errore con la mappa degli errori senza mandare all’esterno i nomi degli alunni; lo verificheremo con una misurazione",
        "Il nostro servizio è il primo correttore intelligente al mondo, basato sulle reti neurali più recenti e migliore di tutti gli altri",
        "La nostra soluzione usa la rete neurale più avanzata, quindi è sensibilmente più precisa e comoda di tutti gli analoghi noti",
      ],
      correct: 0,
      why: "Contiene una differenza rispetto agli analoghi trovati e un modo per verificarla. «Il primo al mondo» e «la rete neurale più avanzata» non si possono verificare.",
    },
    {
      q: "In un’intervista hanno detto: «La correzione richiede un’ora.» Puoi prenderlo come valore di partenza?",
      options: [
        "Sì, se l’hanno detto tutti e tre",
        "No: è una stima secondo loro; serve una misurazione",
        "Sì, se arrotondi per difetto",
      ],
      correct: 1,
      why: "Le persone spesso valutano male il proprio tempo. Il valore di partenza si ottiene con una misurazione su compiti identici.",
    },
    {
      q: "Quando si scrive il criterio di fallimento?",
      options: [
        "Dopo la sperimentazione, quando i dati sono visibili",
        "Alla discussione, se qualcuno lo chiede",
        "Prima dell’esperimento",
      ],
      correct: 2,
      why: "Altrimenti c’è la tentazione di adattare la conclusione ai dati.",
    },
    {
      q: "Il tempo è sceso del 40%, ma le sviste sono raddoppiate. Come valuti il risultato?",
      options: [
        "Ipotesi confermata: la metrica principale è stata raggiunta",
        "Ipotesi respinta: una metrica di salvaguardia è peggiorata",
        "Togliere la metrica delle sviste dal rapporto",
      ],
      correct: 1,
      why: "È proprio a questo che serve una metrica di salvaguardia: una correzione più veloce ma con più errori non è un successo. Nascondere i dati non è ammesso.",
    },
    {
      q: "Scrivi un programma su incarico del tuo datore di lavoro. A chi spettano di regola i diritti patrimoniali?",
      options: [
        "Al datore di lavoro, salvo diversa previsione del contratto",
        "A te, in quanto autore",
        "Allo sviluppatore dell’agente IA",
      ],
      correct: 0,
      why: "Lo stabilisce l’articolo 14 della legge sul diritto d’autore. I diritti morali restano all’autore.",
    },
    {
      q: "Che cosa aiuta a dimostrare il tuo contributo al codice scritto insieme a un agente?",
      options: [
        "Un nome del repository con il tuo cognome",
        "Una nota «scritto senza IA» nel README",
        "Un registro: che cosa hai deciso, che cosa ha generato l’agente, che cosa hai modificato",
      ],
      correct: 2,
      why: "Secondo l’articolo 23 della legge sull’IA il risultato è tutelato solo se una persona ha dato un contributo creativo, e devi poterlo dimostrare. Una nota falsa viola la regola della dichiarazione onesta.",
    },
  ],
};
