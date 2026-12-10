import type { RoadmapContent } from "@/lib/roadmap-plan";

export const roadmap: RoadmapContent = {
  example: {
    name: "Agente IA dell’insegnante",
    description:
      "Un agente per un insegnante di matematica: trova l’errore nel ragionamento di un alunno, ne spiega la causa e propone il passo di apprendimento successivo. L’insegnante controlla la raccomandazione e prende la decisione. Dopo Proto AI ci sono un prototipo funzionante e una sperimentazione con 12 partecipanti.",
    audience: "Insegnanti di matematica e alunni delle classi 7–9",
    sector: "education",
    disciplines: "",
  },
  semesters: [
    {
      title: "Fondamenta",
      outcome: "Il prototipo è diventato un progetto Python chiaro, con un valore misurabile",
      disciplines: [
        {
          category: "engineering",
          discipline: "Python e algoritmi",
          topic: "Variabili, funzioni, collezioni, eccezioni, test, Git",
          application:
            "Porta in Python lo scenario principale del prototipo. Separa input, elaborazione e output, e aggiungi la gestione degli errori.",
          artifact: "Un repository con un pacchetto Python e dei test",
          checks: [
            "Chi arriva per la prima volta avvia il progetto dal README",
            "I test coprono input normali, vuoti e non validi",
            "Nessun segreto né dato personale in Git",
          ],
        },
        {
          category: "engineering",
          discipline: "Matematica e statistica",
          topic: "Vettori, probabilità, campionamento, intervalli di confidenza",
          application:
            "Trasforma il valore del prototipo in un’ipotesi misurabile. Confronta il lavoro con e senza il prodotto sugli stessi compiti.",
          artifact: "Una metrica di base e un protocollo di misurazione",
          checks: [
            "La metrica e la sua unità sono definite",
            "Sono indicate la dimensione del campione e l’incertezza",
            "Una correlazione non viene presentata come causalità",
          ],
        },
        {
          category: "product",
          discipline: "Design e ricerca sugli utenti",
          topic: "CustDev, percorso dell’utente, accessibilità, UX",
          application:
            "Intervista persone del pubblico di riferimento. Traccia il percorso dal problema al risultato verificato del prodotto.",
          artifact: "Una mappa degli scenari e un mock-up interattivo",
          checks: [
            "Le interviste separano il problema dalla soluzione proposta",
            "Lo scenario principale funziona da tastiera",
            "L’utente può correggere il risultato dell’agente",
          ],
        },
        {
          category: "responsibility",
          discipline: "Etica e pensiero critico",
          topic: "Limiti dell’automazione, consenso, distorsioni",
          application:
            "Descrivi che cosa il prodotto non deve decidere da solo. Mantieni una persona al controllo e la possibilità di rinunciare all’IA.",
          artifact: "Una mappa dei rischi e regole di partecipazione",
          checks: [
            "I partecipanti sanno che si usa l’IA",
            "Un errore si può contestare e correggere",
            "Esiste uno scenario senza raccomandazione automatica",
          ],
        },
      ],
    },
    {
      title: "MVP funzionante",
      outcome: "Il prodotto conserva i dati, ha un’API ed è pronto per la ricerca",
      disciplines: [
        {
          category: "engineering",
          discipline: "Database e SQL",
          topic: "Schema dei dati, SQL, migrazioni, permessi di accesso",
          application:
            "Progetta come il prodotto conserva input, risultati e correzioni. Tieni l’identità dell’utente separata dal materiale per l’analisi.",
          artifact: "Un database con migrazioni e un dizionario dei dati",
          checks: [
            "I permessi di un utente si limitano ai suoi dati",
            "La cancellazione dei dati è testata",
            "C’è un backup e un test di ripristino",
          ],
        },
        {
          category: "engineering",
          discipline: "Sviluppo web e API",
          topic: "HTTP, FastAPI, validazione, interfaccia, autorizzazione",
          application:
            "Collega la logica Python all’interfaccia del prototipo tramite un’API. Mostra gli stati di attesa, errore e correzione.",
          artifact: "Un MVP con un’interfaccia e un’API documentata",
          checks: [
            "Un input non valido non arriva mai all’elaborazione",
            "I risultati degli altri non sono accessibili",
            "Un errore del servizio non fa perdere il lavoro dell’utente",
          ],
        },
        {
          category: "research",
          discipline: "Metodologia della ricerca",
          topic: "Ipotesi, rassegna della letteratura, disegno sperimentale",
          application:
            "Trova analoghi del prodotto e articoli di ricerca. Annota con precisione che cosa verificherà la sperimentazione e in che cosa la tua soluzione è diversa.",
          artifact: "Una rassegna degli analoghi e un piano di ricerca",
          checks: [
            "Ogni fonte ha un link verificabile",
            "I criteri di successo sono scritti prima dell’esperimento",
            "Sono indicati i limiti e una spiegazione alternativa",
          ],
        },
        {
          category: "responsibility",
          discipline: "Diritto e protezione dei dati",
          topic: "Consenso, minimizzazione dei dati, licenze, conservazione",
          application:
            "Verifica i diritti su materiali e dipendenze. Definisci la base giuridica per trattare i dati personali e il luogo in cui sono conservati.",
          artifact: "Un registro dei dati e un audit delle licenze",
          checks: [
            "I dati si raccolgono solo per lo scopo dichiarato",
            "Il periodo di conservazione e la cancellazione sono definiti",
            "I requisiti del Kazakistan sulla conservazione dei dati personali sono rispettati",
          ],
        },
      ],
    },
    {
      title: "Intelligenza",
      outcome: "Il modello è testato sui dati; il pubblico e il valore sono stati trovati",
      disciplines: [
        {
          category: "engineering",
          discipline: "Machine learning",
          topic: "Suddivisione dei dati, baseline, classificazione, valutazione",
          application:
            "Costruisci un modello semplice per uno dei compiti del prodotto. Confrontalo con delle regole e con l’agente attuale su un set tenuto da parte.",
          artifact: "Un modello di ML e un rapporto riproducibile",
          checks: [
            "Nessuna contaminazione tra addestramento e valutazione",
            "Sono inclusi una baseline, le metriche e un’analisi degli errori",
            "I dati e la versione del modello sono registrati",
          ],
        },
        {
          category: "engineering",
          discipline: "Reti neurali e LLM",
          topic: "Attenzione, tokenizzazione, prompt, output strutturato",
          application:
            "Confronta diversi approcci per la parte IA del prototipo. Scegli in base a qualità, latenza e costo, non a quanto è famoso il modello.",
          artifact: "Un confronto tra modelli e un contratto di risposta",
          checks: [
            "La risposta supera un controllo della struttura",
            "Sono indicati il costo e il tempo di uno scenario",
            "L’incertezza non è nascosta dietro un testo sicuro",
          ],
        },
        {
          category: "product",
          discipline: "Marketing e posizionamento",
          topic: "Segmenti, proposta di valore, canali, CustDev",
          application:
            "Scegli un primo segmento ristretto del pubblico. Verifica per quale risultato le persone sono pronte a usare il prodotto e a pagare.",
          artifact: "Un posizionamento e un esperimento di acquisizione",
          checks: [
            "Ci sono un segmento, un problema e un’alternativa concreti",
            "Le promesse sono supportate da misurazioni",
            "Il costo di acquisizione e la conversione sono registrati",
          ],
        },
        {
          category: "research",
          discipline: "Disciplina applicata dell’ambito",
          topic: "Criteri degli esperti, validità, contesto professionale",
          application:
            "Chiedi a un esperto dell’ambito di esaminare le raccomandazioni del prodotto. Trasforma i suoi criteri in una griglia di valutazione.",
          artifact: "Una griglia dell’esperto e un insieme di risposte di riferimento",
          checks: [
            "La griglia è testata su diversi esempi",
            "Sono inclusi i casi controversi e i disaccordi tra esperti",
            "La correttezza disciplinare è separata dallo stile della risposta",
          ],
          domain: true,
        },
      ],
    },
    {
      title: "Qualità dimostrata",
      outcome:
        "Un agente affidabile, una sperimentazione riproducibile e la protezione dalle minacce",
      disciplines: [
        {
          category: "engineering",
          discipline: "RAG e agenti intelligenti",
          topic: "Ricerca, embedding, citazione, strumenti",
          application:
            "Collega al prodotto una base di conoscenza verificata. L’agente usa solo gli strumenti consentiti e mostra le fonti.",
          artifact: "Una pipeline RAG e un agente controllato",
          checks: [
            "Le fonti si possono aprire e verificare",
            "Senza prove l’agente rifiuta di rispondere",
            "Le injection nei documenti non cambiano le regole di accesso",
          ],
        },
        {
          category: "engineering",
          discipline: "Ingegneria della qualità",
          topic: "Set di riferimento, regressioni, carico, osservabilità",
          application:
            "Raccogli un insieme di casi reali e difficili. Ogni modifica al prototipo passa prima i controlli automatici.",
          artifact: "Un set di valutazione e controlli CI",
          checks: [
            "Il set di riferimento non si usa per regolare il modello",
            "Una regressione blocca il rilascio",
            "Qualità, latenza e costo si monitorano insieme",
          ],
        },
        {
          category: "research",
          discipline: "Comunicazione scientifica",
          topic: "Sperimentazione, riproducibilità, articolo, visualizzazione",
          application:
            "Svolgi la sperimentazione del prodotto secondo un protocollo scritto in anticipo. Prepara un rapporto che un altro gruppo di ricerca possa ripetere.",
          artifact: "Un rapporto della sperimentazione e una bozza di articolo",
          checks: [
            "I dati sono anonimizzati e il consenso è stato ottenuto",
            "Sono mostrati i risultati negativi e i limiti",
            "Le conclusioni non vanno oltre le prove raccolte",
          ],
        },
        {
          category: "responsibility",
          discipline: "Sicurezza dell’IA",
          topic: "Modello delle minacce, prompt injection, casi di abuso, audit",
          application:
            "Verifica come si comporta il prodotto con input dannosi e quando il modello sbaglia. Limita i permessi degli strumenti e le azioni dell’agente.",
          artifact: "Un modello delle minacce e un protocollo di red team",
          checks: [
            "Nessuna azione pericolosa avviene in automatico",
            "I dati sensibili non finiscono nei log",
            "Ogni rischio critico ha una protezione e un responsabile",
          ],
        },
      ],
    },
    {
      title: "Implementazione reale",
      outcome:
        "Il prodotto funziona presso un’organizzazione partner; l’economia e i rilasci sono testati",
      disciplines: [
        {
          category: "engineering",
          discipline: "DevOps e infrastruttura cloud",
          topic: "Container, CI/CD, staging, monitoraggio, rollback",
          application:
            "Pubblica il prodotto in un ambiente di test e automatizza il rilascio. Verifica il ripristino dopo un aggiornamento fallito.",
          artifact: "Staging, una pipeline e istruzioni per il rollback",
          checks: [
            "Gli ambienti di test e di produzione sono separati",
            "Il rollback è provato nella pratica",
            "I log hanno un periodo di conservazione e accessi limitati",
          ],
        },
        {
          category: "product",
          discipline: "Economia e imprenditorialità",
          topic: "Unit economics, piani tariffari, budget, contratti",
          application:
            "Calcola il costo dello scenario completo del prodotto, compresi IA, infrastruttura e assistenza. Confronta il prezzo con il valore per il pubblico.",
          artifact: "Un modello finanziario e un piano di vendite di prova",
          checks: [
            "Il calcolo include costi variabili e fissi",
            "È mostrata la sensibilità alla crescita del carico",
            "Il prezzo si basa su un test della domanda, non su un’ipotesi",
          ],
        },
        {
          category: "product",
          discipline: "Product management",
          topic: "Priorità, roadmap, analisi dei dati, team",
          application:
            "Scegli il miglioramento che porta più valore all’utente. Organizza feedback, assistenza e il lavoro del team.",
          artifact: "Un piano dei rilasci e l’analisi dei dati del prodotto",
          checks: [
            "Ogni funzione ha un’ipotesi verificabile",
            "Le metriche non premiano ciò che danneggia l’utente",
            "Qualcuno è responsabile dell’assistenza e degli errori",
          ],
        },
        {
          category: "responsibility",
          discipline: "Pratica professionale",
          topic: "Introduzione di prova, formazione, cambiamento dei processi",
          application:
            "Inserisci il prodotto nel lavoro reale del pubblico. Concorda le regole d’uso, l’assistenza e i criteri per interrompere la prova.",
          artifact: "Una prova presso un’organizzazione partner e un registro dei feedback",
          checks: [
            "Il partner conosce i limiti del prodotto",
            "I partecipanti hanno ricevuto istruzioni e assistenza",
            "Le condizioni di interruzione sono state concordate in anticipo",
          ],
        },
      ],
    },
    {
      title: "Produzione",
      outcome: "La discussione PRR, la tesi e un lancio controllato del prodotto",
      disciplines: [
        {
          category: "engineering",
          discipline: "Ingegneria di produzione",
          topic: "SLO, carico, incidenti, backup, esercizio",
          application:
            "Sottoponi il prodotto a test di carico e di guasto. Registra gli obiettivi di disponibilità e latenza, il budget e la procedura di risposta.",
          artifact: "Production Readiness Review",
          checks: [
            "Il carico corrisponde al piano per utenti reali",
            "Il ripristino e il rollback d’emergenza sono testati",
            "Ogni segnale di guasto ha un responsabile e istruzioni",
          ],
        },
        {
          category: "product",
          discipline: "Portare il prodotto sul mercato",
          topic: "Lancio, vendite, onboarding, fidelizzazione, assistenza",
          application:
            "Svolgi un lancio controllato per il pubblico scelto. Monitora l’utilità, l’uso ripetuto e le richieste di assistenza.",
          artifact: "Un piano di lancio e un rapporto sulla prima versione",
          checks: [
            "C’è un canale per assistenza e feedback",
            "Il prezzo e le condizioni sono chiari per l’utente",
            "La crescita non peggiora la qualità né la sicurezza",
          ],
        },
        {
          category: "research",
          discipline: "Tesi di laurea e discussione del prodotto",
          topic: "Novità scientifica, prove, dimostrazione",
          application:
            "Riunisci i risultati ingegneristici e di ricerca attorno a un solo prodotto. Mostra il percorso dal prototipo al sistema funzionante.",
          artifact: "Tesi di laurea, demo e portfolio",
          checks: [
            "Ogni affermazione è supportata da un prodotto concreto del lavoro",
            "La demo include un guasto e un ripristino, non solo il successo",
            "Il contributo personale e l’uso dell’IA sono dichiarati",
          ],
        },
        {
          category: "responsibility",
          discipline: "Crescita responsabile",
          topic: "Audit, accessibilità, rischi, sviluppo sostenibile",
          application:
            "Rivaluta i rischi del prodotto con un nuovo pubblico. Verifica accessibilità, reclami, costi e conseguenze dell’automazione.",
          artifact: "Un audit del prodotto e un piano per l’anno successivo",
          checks: [
            "I gruppi vulnerabili sono inclusi nella revisione",
            "Gli utenti possono rinunciare all’IA e cancellare i loro dati",
            "I rischi noti e i limiti d’uso sono pubblicati",
          ],
        },
      ],
    },
  ],
  sectors: {
    education: {
      object: "i lavori degli alunni e le raccomandazioni",
      example:
        "analisi dell’errore → causa → passo di apprendimento successivo; la decisione finale resta all’insegnante",
      subject: "Pedagogia e psicologia dell’apprendimento",
    },
    business: {
      object: "le richieste dei clienti e le operazioni di lavoro",
      example:
        "richiesta → proposta verificata → conferma di un dipendente; confrontare tempo di gestione e qualità",
      subject: "Management e processi aziendali",
    },
    health: {
      object: "richieste anonimizzate e materiali di riferimento",
      example:
        "richiesta → fonte verificata → invio a uno specialista; il prodotto non fa diagnosi e non prescrive cure",
      subject: "Pratica basata sulle evidenze ed etica professionale",
    },
    general: {
      object: "gli input e i risultati del tuo scenario",
      example:
        "input → risultato verificabile → decisione dello specialista; misurare tempo, qualità e tasso di errore",
      subject: "L’ambito disciplinare della tua specializzazione",
    },
  },
  invalid: "Compila il nome, il pubblico e la descrizione del prototipo (almeno 30 caratteri).",
  forProduct: (name, text) => `Per «${name}»: ${text}`,
  objects: (objects) => `Con che cosa lavora: ${objects}.`,
  checkExample: (example) => `Esempio di verifica: ${example}.`,
  audience: (audience) => `Pubblico: ${audience}.`,
  briefCheck: (description) => `Lo scenario principale corrisponde alla descrizione: ${description}`,
  extra: {
    topic: "Applicare la disciplina al tuo prodotto",
    application: (discipline, name, audience) =>
      `Scegli un metodo di «${discipline}» e applicalo al compito di «${name}». Verifica che cosa è cambiato per il pubblico: ${audience}. Concorda il risultato con il tuo docente.`,
    artifact: (discipline, name) => `Relazione pratica: ${discipline} × ${name}`,
    checks: [
      "Il metodo è indicato e motivato",
      "C’è un risultato prima e dopo averlo applicato",
      "I limiti sono discussi con il docente",
    ],
  },
  markdown: {
    title: (name) => `${name} — roadmap di 3 anni`,
    audience: (audience) => `Pubblico: ${audience}`,
    note: "Un piano costruito su discipline universali; concordalo con il piano di studi della tua università.",
    semester: (year, id, title) => `Anno ${year} · Semestre ${id}: ${title}`,
    learn: (topic) => `Da studiare: ${topic}`,
    artifact: (artifact) => `Prodotto: ${artifact}`,
    marked: "Risultati segnati",
  },
};
