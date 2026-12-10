import type { Lesson } from "../types";

export const lesson8: Lesson = {
  id: "m2-l8",
  num: 11,
  title: "Fase 8. Pubblicazione e documentazione",
  hours: 2,
  goal: "Pubblicare il prototipo in sicurezza e mettere in ordine la documentazione.",
  outcome:
    "Un indirizzo pubblico, una checklist compilata, un README e una tabella delle licenze: il prototipo finale (25 punti).",
  theory: [
    {
      h: "Perché questa lezione: «funziona sul mio computer» non è ancora un rilascio",
      figure: {
        kind: "stats",
        title: "Il prototipo funzionava; nessuno aveva controllato lo storage",
        caption:
          "Fonti: notizie sulla fuga di dati dell’app Tea (luglio 2025); il termine di notifica è fissato dalla legge del Kazakistan sui dati personali.",
        items: [
          {
            value: "72.000",
            label: "immagini sono trapelate dallo storage cloud non protetto dell’app",
            source: "Tea, 2025",
          },
          {
            value: "13.000",
            label: "di esse erano selfie e foto di documenti d’identità inviati per la verifica",
            source: "Tea, 2025",
          },
          {
            value: "1 giorno",
            label: "lavorativo per comunicare all’organo competente una fuga di dati personali",
            source: "Legge del Kazakistan sui dati personali",
          },
        ],
      },
      p: [
        "Il prototipo è stato verificato nella lezione 10. Ora lo useranno persone che non conosci, su dispositivi che non hai mai visto. Tutto ciò che si poteva rimandare «a dopo» diventa obbligatorio: chiavi, dati, limiti, licenze, documentazione.",
        "Il risultato della lezione è il prototipo finale: 25 punti, la parte più grande del voto del corso. Chi valuta deve poter aprire tutto dai link, senza il tuo aiuto.",
      ],
      table: {
        head: ["Trappola", "Che cosa succede", "Che cosa ti protegge"],
        rows: [
          [
            "Dati «da qualche parte nel cloud»",
            "Una violazione della legge sui dati personali",
            "Uno schema: i dati in Kazakistan",
          ],
          [
            "La chiave è visibile nel browser",
            "Estranei usano la chiave a tue spese",
            "La richiesta al modello parte dal server",
          ],
          [
            "L’ha scritto l’agente, quindi è sicuro",
            "I dati altrui si aprono con un link",
            "Una verifica secondo l’OWASP Top 10",
          ],
          [
            "Pubblicare direttamente in produzione",
            "Gli utenti vedono una versione rotta",
            "Lo staging e il rollback",
          ],
          [
            "La documentazione dopo",
            "Chi valuta non riesce né ad avviare né a valutare",
            "README, licenze, pacchetto finale",
          ],
        ],
      },
      rule: "Ciò che pubblichi non è codice ma responsabilità: verso i dati, il denaro e le persone che lo usano.",
      example:
        "Nel luglio 2025 l’app Tea, in cui le donne condividevano recensioni sugli uomini, ha lasciato lo storage cloud senza protezione. Sono trapelate circa 72.000 immagini, tra cui circa 13.000 selfie e foto di documenti che le utenti avevano inviato per la verifica dell’identità. Il prototipo funzionava, ma nessuno aveva controllato lo storage.",
    },
    {
      h: "Che cosa sono gli ambienti, il deploy, la localizzazione dei dati e il pacchetto finale",
      figure: {
        kind: "formula",
        title: "Il percorso di una versione fino all’utente",
        parts: [
          { label: "Controlli CI", value: "Build, test, segreti" },
          { label: "Staging", value: "Un indirizzo di prova" },
          { label: "Produzione", value: "La vedono gli utenti" },
          { label: "Monitoraggio", value: "Errori e spese" },
          { label: "Rollback", value: "In pochi minuti" },
        ],
      },
      p: [
        "Le parole nuove della lezione rispondono a una sola domanda: che cosa bisogna fare perché un estraneo possa usare il tuo prototipo in sicurezza.",
      ],
      table: {
        head: ["Concetto", "In parole semplici", "A che cosa serve"],
        rows: [
          ["Produzione", "La versione che le persone usano", "Qui tutti vedono gli errori"],
          [
            "Staging",
            "Una copia di prova per verificare una nuova versione",
            "Coglie i guasti prima degli utenti",
          ],
          ["CI/CD", "Verifiche e rilasci automatici", "Nessuna persona dimentica un passo"],
          [
            "Health check",
            "Un indirizzo che risponde «funziono»",
            "Il monitoraggio viene a sapere di un guasto",
          ],
          [
            "Localizzazione dei dati",
            "I dati personali dei cittadini del Kazakistan si conservano in Kazakistan",
            "Un obbligo di legge",
          ],
          [
            "OWASP Top 10",
            "Un elenco delle vulnerabilità più comuni delle applicazioni web",
            "Una checklist per rivedere il codice dell’agente",
          ],
          [
            "Tabella delle licenze",
            "Tutto ciò che viene da terzi e le condizioni d’uso",
            "Il diritto di pubblicare il prototipo",
          ],
          [
            "Video demo",
            "Una registrazione dello scenario di 2 minuti",
            "Una demo di riserva se il sito cade",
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
          { title: "Dove e come pubblicare", result: "Un passaporto di hosting", tag: "10 min" },
          { title: "Chiavi e vulnerabilità", result: "Un audit di sicurezza", tag: "15 min" },
          { title: "Deploy e limiti", result: "Un tetto di spesa", tag: "5 min" },
          { title: "Checklist", result: "Un avviso sull’IA", tag: "10 min" },
          { title: "Documenti e demo", result: "README, licenze, video", tag: "30 min" },
        ],
      },
      p: [
        "In questa lezione prepari il prototipo all’incontro con le persone e metti insieme il pacchetto finale. L’intero percorso ha 5 passi.",
      ],
      table: {
        head: ["Passo", "Che cosa fai", "Tempo", "Che cosa ottieni"],
        rows: [
          [
            "1",
            "Decidi dove funziona ogni parte e dove vivono i dati",
            "10 minuti",
            "Un passaporto di hosting e sicurezza",
          ],
          [
            "2",
            "Controlla le chiavi, la cronologia di Git e le vulnerabilità",
            "15 minuti",
            "Il risultato dell’audit",
          ],
          [
            "3",
            "Predisponi gli ambienti, i limiti e un piano per i guasti",
            "5 minuti",
            "Un tetto di spesa",
          ],
          [
            "4",
            "Percorri la checklist prima del rilascio",
            "10 minuti",
            "Un avviso sull’IA nell’interfaccia",
          ],
          [
            "5",
            "Scrivi il README e la tabella delle licenze e registra una demo",
            "30 minuti",
            "Il pacchetto finale",
          ],
        ],
      },
      rule: "A casa una persona esterna al corso percorrerà lo scenario all’indirizzo senza il tuo aiuto, e tu correggerai ciò su cui si è bloccata.",
    },
    {
      h: "Passo 1. Scegli come pubblicare",
      figure: {
        kind: "matrix",
        title: "Modi di pubblicare: che cosa permettono",
        head: ["Modo", "Un indirizzo per le persone", "Dati personali dei cittadini del Kazakistan"],
        rows: [
          { name: "Un servizio web nel cloud", cells: ["+", "−"] },
          { name: "Un repository con istruzioni", cells: ["−", "−"] },
          { name: "Un container", cells: ["±", "±"] },
          { name: "Un server dell’università", cells: ["+", "+"] },
          { name: "Un cloud in Kazakistan", cells: ["+", "+"] },
          { name: "Una video demo", cells: ["−", "−"] },
        ],
        legend: "+ sì, ± dipende da dove gira, − no.",
      },
      p: [
        "Perché: il modo scelto determina il costo, la velocità degli aggiornamenti e la possibilità di conservare dati personali.",
      ],
      table: {
        head: ["Modo", "Quando è adatto", "Che cosa ricordare"],
        rows: [
          [
            "Un servizio web nel cloud",
            "Le persone hanno bisogno di un indirizzo",
            "Le chiavi solo sul server",
          ],
          [
            "Un repository con istruzioni",
            "Chi valuta lo avvierà da sé",
            "Provare le istruzioni su un computer pulito",
          ],
          [
            "Un container",
            "L’ambiente va riprodotto esattamente",
            "Affidare la configurazione all’agente e verificare che si avvii",
          ],
          [
            "Un server dell’università",
            "I dati non possono uscire dall’istituto",
            "Accordarsi in anticipo con l’ufficio informatico",
          ],
          [
            "Un cloud in Kazakistan",
            "Il servizio conserva dati personali o funziona su un dominio .kz",
            "Un data center in Kazakistan, un contratto e i backup",
          ],
          ["Una video demo", "Il minimo e un piano di riserva", "Registrarla in ogni caso"],
        ],
      },
    },
    {
      h: "Passo 1. Decidi dove conservare i dati",
      figure: {
        kind: "outcomes",
        title: "Dove possono vivere i dati del prototipo",
        items: [
          {
            title: "Un data center in Kazakistan",
            text: "Adatto ai dati personali dei cittadini del Kazakistan",
            tone: "go",
          },
          {
            title: "Una piattaforma estera",
            text: "Solo dati sintetici o anonimizzati",
            tone: "change",
          },
          {
            title: "Dati personali in una richiesta a un modello estero",
            text: "È un trasferimento all’estero: anonimizza",
            tone: "stop",
          },
        ],
      },
      p: [
        "Perché: dove si conservano i dati personali è un obbligo di legge, non una questione di gusti. Spostare il database dopo il lancio è più difficile che scegliere bene dall’inizio.",
        "Secondo il comma 2 dell’articolo 12 della legge del Kazakistan «Sui dati personali e sulla loro protezione», i dati personali si conservano in un database situato in Kazakistan. Se un servizio raccoglie nomi e cognomi, IIN, numeri di telefono o voti di cittadini del Kazakistan, il suo database deve funzionare in un data center kazako.",
        "Un testo con dati personali in una richiesta a un modello estero è un trasferimento di quei dati all’estero. Anonimizza i dati prima della richiesta, come nel caso. Secondo le regole della zona di dominio, anche un sito su un dominio .kz o .қаз deve funzionare su un server in Kazakistan.",
      ],
      table: {
        head: ["Dove ospitare", "Adatto a"],
        rows: [
          [
            "Un cloud in Kazakistan (per esempio QazCloud, PS Cloud)",
            "Un servizio con dati personali, un dominio .kz",
          ],
          ["Un server dell’università", "Dati di esercitazione e servizi interni"],
          [
            "Una piattaforma di pubblicazione estera",
            "Una demo senza dati personali: materiali sintetici e aperti",
          ],
        ],
      },
      rule: "Quando scegli un fornitore, verifica: un data center in Kazakistan, un contratto e uno SLA, la cifratura, i backup, e dove sono conservati i backup stessi.",
    },
    {
      h: "Passo 1. Scegli un percorso: una demo nel cloud o dati reali in Kazakistan",
      figure: {
        kind: "matrix",
        title: "Tre percorsi per pubblicare un prototipo da studenti",
        head: [
          "Percorso",
          "Gratuito per una demo",
          "Un pannello comodo per le tabelle",
          "Dati personali dei cittadini del Kazakistan",
        ],
        rows: [
          { name: "A. Cloudflare Workers + D1", cells: ["+", "±", "−"] },
          { name: "B. Supabase + hosting dell’interfaccia", cells: ["+", "+", "−"] },
          { name: "C. Un server in Kazakistan (Docker)", cells: ["−", "±", "+"] },
        ],
        legend:
          "+ sì, ± in parte, − no. I percorsi A e B servono a una demo su dati sintetici; il percorso C, a utenti reali.",
      },
      p: [
        "Perché: uno studente deve mostrare in fretta il prototipo alla commissione e ai primi utenti e, quando arrivano persone reali con i loro dati, rispettare la legge. Sono due fasi diverse, e ognuna ha il suo percorso.",
        "Una demo (dati sintetici o anonimizzati): percorso A o B. Entrambi sono gratuiti per cominciare, ed entrambi si configurano in una serata con l’agente di programmazione. Utenti reali con nomi, voti, numeri di telefono: percorso C, un server in un data center kazako.",
      ],
      table: {
        head: ["Percorso", "Che cos’è", "Quando sceglierlo", "Che cosa ricordare"],
        rows: [
          [
            "A. Cloudflare Workers + D1",
            "Il sito e il server funzionano come un Worker, il database è D1 (SQLite nel cloud). I comandi passano da Wrangler",
            "Un progetto in JS o TS che ha bisogno di un’unica piattaforma per tutto",
            "Le chiavi solo come segreti di Wrangler. Il database è all’estero",
          ],
          [
            "B. Supabase",
            "Un database PostgreSQL con accesso già pronto (anche Google) e un pannello delle tabelle. L’interfaccia su Vercel, Netlify o Cloudflare Pages; Lovable collega Supabase da solo",
            "Ti servono tabelle nel browser, un’autenticazione pronta, uno storage di file",
            "Attiva l’RLS per ogni tabella. Un progetto gratuito va in pausa dopo una settimana di inattività",
          ],
          [
            "C. Un server in Kazakistan",
            "Un server Ubuntu in affitto (PS Cloud, QazCloud e altri) o un server dell’università; l’app e PostgreSQL in Docker, l’HTTPS tramite Caddy",
            "Ci sono dati personali di cittadini del Kazakistan o un dominio .kz",
            "A pagamento; aggiornamenti e backup sono a carico tuo",
          ],
        ],
      },
      rule: "Comincia da A o B su dati sintetici. Passa a C prima che la prima persona reale entri nel sistema.",
      example:
        "La piattaforma Proto AI stessa è pubblicata per la sperimentazione secondo il percorso A: Cloudflare Workers e un database D1, con accesso tramite Google. Per gli studenti di un’università con dati reali, il suo codice funziona senza modifiche secondo il percorso C, su un server in Kazakistan con un database in un unico file.",
    },
    {
      h: "Passo 1. Disegna lo schema: interfaccia all’estero, dati in Kazakistan",
      figure: {
        kind: "chain",
        title: "Per dove passano i dati nel caso guida",
        start: "Il browser dell’insegnante",
        end: "Risposta",
        items: [
          "Interfaccia: una piattaforma estera, senza dati personali",
          "Server e PostgreSQL: Kazakistan, i dati personali solo qui",
          "Modello di IA: solo testo anonimizzato",
        ],
      },
      p: [
        "Perché: lo schema mostra i confini che i dati attraversano. Alla discussione ti chiederanno, schema alla mano, dove vivono i dati personali.",
        "Un’opzione comune per un progetto da studenti: l’interfaccia resta su una piattaforma estera, mentre il server e il database con i dati personali funzionano su un server in Kazakistan, per esempio in Docker. Disegna uno schema così nel README: dove vive ciascun tipo di dati e quali confini attraversa.",
      ],
      table: {
        head: ["Parte", "Dove funziona", "Quali dati"],
        rows: [
          [
            "Interfaccia (frontend)",
            "Vercel o un’altra piattaforma di pubblicazione",
            "Nessun dato personale: solo il codice delle pagine. L’indirizzo dell’API viene da una variabile d’ambiente",
          ],
          [
            "Server (API) e PostgreSQL",
            "Un server in Kazakistan, Docker e docker-compose",
            "Account, nomi degli alunni, voti. I segreti in .env sul server",
          ],
          [
            "Il collegamento tra loro",
            "HTTPS, CORS solo per il dominio dell’interfaccia",
            "Le richieste dell’utente alla tua API",
          ],
          [
            "Modello di IA",
            "Un fornitore estero",
            "Solo il testo del compito, senza nomi né ID",
          ],
        ],
      },
      rule: "La richiesta al modello parte dal server, quindi non la vedrai nella scheda Network del browser. Controlla due posti: in Network, che il browser parli solo con la tua API; nel registro delle richieste al modello sul server, che il testo non contenga nomi né ID.",
    },
    {
      h: "Passo 2. Tieni la chiave solo sul server",
      figure: {
        kind: "contrast",
        title: "Dove vive la chiave del modello",
        bad: "Chiave nel browser",
        good: "Chiave sul server",
        rows: [
          [
            "Qualsiasi visitatore vede il codice della pagina",
            "Il browser parla solo con la tua API",
          ],
          [
            "La chiave è visibile nella scheda Network",
            "La richiesta al modello parte dal server",
          ],
          [
            "Le spese non sono controllate",
            "Il server controlla permessi e limiti",
          ],
        ],
      },
      p: [
        "Perché: una chiave nel browser la recupera in un minuto chiunque prema F12. Da quel momento viene usata a tue spese.",
        "Tutto ciò che gira nel browser è visibile a qualsiasi visitatore. Perciò la richiesta al modello con la chiave deve passare dalla parte server, non dal codice della pagina. Chiedi all’agente di mostrare dove viene usata la chiave e controlla tu stesso.",
      ],
    },
    {
      h: "Passo 2. Verifica le vulnerabilità comuni",
      figure: {
        kind: "cards",
        title: "Che cosa verificare per primo nel codice dell’agente",
        items: [
          {
            title: "Controllo degli accessi difettoso",
            text: "I dati altrui con un link",
            note: "Il server controlla i permessi",
          },
          {
            title: "Iniezioni",
            text: "Iniezioni SQL e prompt injection",
            note: "Parametri e separazione dei dati",
          },
          {
            title: "Segreti nel codice",
            text: "Chiavi nella cronologia di Git",
            note: "Cercare nella cronologia, revocare la chiave",
          },
          {
            title: "Dipendenze vulnerabili",
            text: "Falle nelle librerie di terze parti",
            note: "Un audit delle dipendenze",
          },
        ],
      },
      p: [
        "Perché: l’agente scrive codice che funziona, ma non sempre codice sicuro. Una vulnerabilità in un prototipo pubblicato si trova prima di quanto pensi.",
        "L’agente scrive codice che funziona, ma non sempre codice sicuro. Verifica il prototipo rispetto alle vulnerabilità più comuni delle applicazioni web dell’elenco OWASP Top 10 e chiedi all’agente di mostrare dove è realizzata ciascuna protezione.",
      ],
      table: {
        head: ["Vulnerabilità", "Come proteggersi"],
        rows: [
          [
            "Controllo degli accessi difettoso: i dati altrui con un link",
            "Controllare i permessi sul server a ogni richiesta",
          ],
          [
            "Iniezioni: iniezioni SQL e prompt injection",
            "Query parametrizzate; il testo dell’utente è un dato, non comandi per il modello",
          ],
          [
            "Autenticazione debole",
            "Una libreria già pronta, l’hash delle password, tentativi limitati",
          ],
          ["Segreti nel codice", "Variabili d’ambiente e un gestore di segreti"],
          [
            "Dipendenze vulnerabili",
            "Aggiornare e controllare regolarmente i pacchetti (npm audit, Dependabot)",
          ],
          [
            "Nessun registro degli eventi",
            "Un registro senza dati personali e avvisi sugli errori",
          ],
        ],
      },
      rule: "Se trapelano dati personali, il titolare del database deve comunicarlo all’organo competente entro un giorno lavorativo dalla scoperta.",
    },
    {
      h: "Passo 3. Separa gli ambienti",
      figure: {
        kind: "stages",
        title: "Tre ambienti",
        here: "Gli utenti vedono questo",
        current: 2,
        items: [
          { title: "Locale", text: "Il tuo computer" },
          { title: "Staging", text: "Un indirizzo di prova per verificare" },
          { title: "Produzione", text: "La versione in uso" },
        ],
      },
      p: [
        "Perché: un errore colto nello staging non disturba nessuno. Lo stesso errore in produzione disturba tutti gli utenti insieme.",
        "Locale → prova (staging) → produzione. Una nuova versione si verifica prima nell’ambiente di prova: i servizi di pubblicazione di solito creano un indirizzo separato per un branch. Gli utenti vedono solo la produzione.",
      ],
    },
    {
      h: "Passo 3. Predisponi deploy, monitoraggio e rollback",
      figure: {
        kind: "cards",
        title: "Quattro reti di sicurezza dopo la pubblicazione",
        items: [
          {
            title: "Chiavi separate",
            text: "Staging e produzione hanno ciascuno le proprie",
            note: "Nessuna chiave comune",
          },
          {
            title: "Health check",
            text: "Un indirizzo «funziono»",
            note: "Il monitoraggio viene a sapere di un guasto",
          },
          {
            title: "Monitoraggio",
            text: "Errori, tempi, spese",
            note: "Un tetto di spesa presso il fornitore",
          },
          { title: "Rollback", text: "La versione precedente", note: "Con un solo pulsante" },
        ],
      },
      p: [
        "Perché: dopo la pubblicazione non sei seduto accanto a ogni utente. Il monitoraggio e il rollback lo fanno al posto tuo.",
        "Ogni modifica passa per verifiche automatiche (CI): la build, i test, la ricerca di segreti. Poi va nello staging e solo dopo in produzione (CD). Le migrazioni del database si applicano prima del rilascio del codice, e come annullarle si decide in anticipo.",
      ],
      list: [
        "Staging e produzione hanno variabili d’ambiente diverse; gli ambienti non condividono chiavi.",
        "Un health check è un indirizzo che risponde «funziono»: tramite esso il monitoraggio viene a sapere di un guasto.",
        "Monitoraggio: errori, tempo di risposta, spese per il modello.",
        "Rollback in pochi minuti: la versione precedente torna con un solo comando o pulsante.",
      ],
    },
    {
      h: "Passo 3. Percorso A: una demo su Cloudflare con Codex",
      figure: {
        kind: "route",
        title: "Dal repository a un indirizzo workers.dev",
        items: [
          { title: "Account e accesso", result: "wrangler login", tag: "Tu" },
          {
            title: "Database D1",
            result: "L’ID del database nella configurazione",
            tag: "Tu + Codex",
          },
          {
            title: "Configurazione e migrazioni",
            result: "wrangler.jsonc, le tabelle",
            tag: "Codex",
          },
          { title: "Segreti", result: "Le chiavi su Cloudflare", tag: "Tu" },
          { title: "Deploy e verifica", result: "L’indirizzo si apre", tag: "Tu + Codex" },
        ],
      },
      p: [
        "Perché: è la strada più breve dal prototipo a un indirizzo se il progetto è in JavaScript o TypeScript. Sito, server e database vivono in un unico account, e il piano gratuito basta per una demo e una sperimentazione.",
      ],
      list: [
        "1. Registrati su cloudflare.com. Nel terminale del progetto: npx wrangler login, accedi nel browser e premi Allow. Lo fai tu, non l’agente.",
        "2. Crea il database: npx wrangler d1 create project-name-db. Copia il database_id dalla risposta.",
        "3. Dai a Codex il prompt «Demo su Cloudflare» dai modelli della lezione. Aggiungerà wrangler.jsonc con il collegamento al database, sposterà lo schema nella cartella migrations e configurerà la build per Workers.",
        "4. Applica le migrazioni: npx wrangler d1 migrations apply project-name-db --remote.",
        "5. Imposta tu i segreti: npx wrangler secret put OPENAI_API_KEY (o la chiave del tuo modello). Il valore si digita nel terminale e non finisce mai nella chat con l’agente.",
        "6. Pubblica: npx wrangler deploy. Wrangler stamperà un indirizzo come https://name.your-subdomain.workers.dev. Al primo deploy Cloudflare ti chiederà di scegliere un sottodominio.",
        "7. Apri l’indirizzo in modalità in incognito, percorri lo scenario principale e controlla la scheda Network: la chiave non deve esserci.",
      ],
      rule: "L’agente prepara configurazioni e comandi, mentre l’accesso all’account, le chiavi e la conferma del deploy spettano a te. Non incollare mai una chiave nella chat con l’agente: impostala con il comando secret put.",
      example:
        "Se il browser dice che il certificato «non è ancora valido», controlla l’orologio del computer: un certificato nuovo viene emesso in pochi minuti, e se l’orologio è indietro, il browser lo considera proveniente dal futuro.",
    },
    {
      h: "Passo 3. Percorso B: una demo su Supabase con Codex",
      figure: {
        kind: "route",
        title: "Database e accesso su Supabase, interfaccia su un hosting",
        items: [
          { title: "Progetto Supabase", result: "URL e chiavi", tag: "Tu" },
          { title: "Tabelle e RLS", result: "Migrazioni SQL", tag: "Codex" },
          { title: "Accesso", result: "E-mail o Google", tag: "Tu + Codex" },
          { title: "Interfaccia", result: "Vercel o Pages", tag: "Codex" },
          { title: "Verifica", result: "I dati altrui sono chiusi", tag: "Tu" },
        ],
      },
      p: [
        "Perché: quando ti serve un database con un pannello comodo «come Excel», un accesso Google pronto e uno storage di file. Lovable collega Supabase da solo, e nel tuo progetto lo fa Codex a partire da un prompt.",
      ],
      list: [
        "1. Crea un progetto su supabase.com. La regione è la più vicina agli utenti, per esempio Frankfurt. Salva la password del database in un gestore di password.",
        "2. In Project Settings → API prendi il Project URL e la chiave pubblica (anon o publishable). La chiave segreta (service_role o secret) è solo per il server, mai nel codice delle pagine.",
        "3. Dai a Codex il prompt «Demo su Supabase». Descriverà le tabelle con migrazioni SQL, attiverà Row Level Security per ogni tabella e scriverà regole: un utente vede solo le proprie righe.",
        "4. Applica lo schema: npx supabase login, npx supabase link --project-ref PROJECT-ID, npx supabase db push. Oppure incolla l’SQL nel SQL Editor del pannello.",
        "5. Accesso: Authentication → Providers → Google. Inserisci tu l’ID client e il segreto di Google nel pannello di Supabase.",
        "6. Pubblica l’interfaccia su Vercel, Netlify o Cloudflare Pages: collega il repository e imposta l’URL e la chiave pubblica come variabili d’ambiente dell’hosting.",
        "7. Verifica i permessi: accedi con due account diversi. Il secondo non deve vedere i dati del primo né sulla pagina né con una richiesta diretta.",
      ],
      rule: "La chiave pubblica di Supabase è visibile a tutti, quindi i dati non li protegge la chiave ma le regole RLS. Una tabella senza RLS è aperta a chiunque apra il sito.",
      example:
        "Un progetto Supabase gratuito va in pausa dopo una settimana di inattività. Prima della discussione, apri il pannello e riattiva il progetto in anticipo.",
    },
    {
      h: "Passo 3. Percorso C: un server in Kazakistan per i dati reali",
      figure: {
        kind: "chain",
        title: "Un server in Kazakistan, dall’affitto all’HTTPS",
        start: "Affittare un server Ubuntu in Kazakistan",
        end: "https://il-tuo-dominio.kz",
        items: [
          "Accesso con chiave SSH, firewall: 22, 80, 443",
          "Docker: l’app + PostgreSQL",
          "Caddy ottiene l’HTTPS da solo",
          "Backup fuori dal server",
        ],
      },
      p: [
        "Perché: per legge, i dati personali dei cittadini del Kazakistan si conservano in un database sul territorio del Kazakistan. Appena nel prototipo compaiono alunni, insegnanti o clienti reali, la strada della demo è finita.",
        "Va bene un server dell’università o un affitto presso un fornitore kazako con un data center nel paese. Per un progetto da studenti di solito bastano 2 core, 4 GB di memoria e un disco da 40 GB.",
      ],
      list: [
        "1. Affitta un server Ubuntu 24.04 in Kazakistan. Accesso con chiave SSH; disattiva l’accesso con password.",
        "2. Acquista un dominio .kz o prendi un sottodominio dell’università. Punta il record A del dominio all’IP del server.",
        "3. Dai a Codex il prompt «Server in Kazakistan». Scriverà un Dockerfile, un docker-compose.yml (l’app, PostgreSQL, Caddy), un Caddyfile e un README con i comandi.",
        "4. Sul server fallo tu: installa Docker, copia il progetto (git clone), crea il file .env con password e chiavi, esegui docker compose up -d.",
        "5. Caddy otterrà da solo il certificato HTTPS per il dominio. Controlla l’indirizzo in modalità in incognito.",
        "6. Backup: un pg_dump giornaliero programmato verso uno storage fuori da questo server, anch’esso in Kazakistan. Prova un ripristino una volta al mese.",
        "7. Aggiornamento: git pull e docker compose up -d --build. Prima dell’aggiornamento, un backup recente.",
      ],
      rule: "Non dare all’agente la password di root né l’accesso al database di produzione. L’agente scrive file e comandi nel repository, e sei tu a eseguirli sul server dopo aver letto che cosa fanno.",
      example:
        "La piattaforma Proto AI per un’università funziona secondo questo percorso senza modificare il codice: la stessa build Node.js e un database SQLite in un unico file su un server in Kazakistan.",
    },
    {
      h: "Passo 3. Sappi che cosa fare se qualcosa va storto",
      figure: {
        kind: "chain",
        title: "Se una chiave è trapelata",
        start: "La chiave è trapelata",
        end: "Annotarlo nel registro",
        items: [
          "Revocare la chiave presso il fornitore",
          "Emetterne una nuova e aggiornare le variabili",
          "Controllare le spese e il registro delle richieste",
        ],
      },
      p: [
        "Perché: nel momento di un guasto non c’è tempo per pensare. Un piano scritto in anticipo trasforma il panico in un elenco di azioni.",
      ],
      table: {
        head: ["Che cosa è successo", "Che cosa fare"],
        rows: [
          [
            "Una chiave è trapelata",
            "Revocare la chiave, controllare le spese, emetterne una nuova, annotare l’incidente",
          ],
          [
            "La nuova versione si è rotta",
            "Revert, controllare l’indirizzo, poi cercare la causa",
          ],
          [
            "Le spese sono schizzate in alto",
            "Disattivare le richieste al modello, trovare la causa nel registro, abbassare il limite",
          ],
          [
            "Dati reali sono entrati nel sistema",
            "Fermare il servizio, cancellare i dati, avvisare il docente, annotare l’incidente",
          ],
          [
            "Sono trapelati dati personali",
            "Chiudere l’accesso, comunicarlo all’organo competente entro un giorno lavorativo, avvisare le persone coinvolte, annotare l’incidente",
          ],
        ],
      },
    },
    {
      h: "Passo 4. Percorri la checklist prima del rilascio",
      figure: {
        kind: "venn",
        title: "Si può pubblicare quando valgono tre condizioni",
        center: "Pronto da pubblicare",
        items: [
          {
            title: "Segreti",
            text: "Chiavi e dati personali tolti da tutta la cronologia",
          },
          { title: "Limiti", text: "La spesa per l’API ha un tetto" },
          { title: "Onestà", text: "L’utente sa che risponde l’IA" },
        ],
      },
      p: [
        "Perché: la checklist coglie ciò che si dimentica facilmente nella fretta prima di una scadenza. Ogni voce è l’incidente reale di qualcuno.",
      ],
      table: {
        head: ["Voce", "Perché"],
        rows: [
          [
            "Chiavi e dati personali tolti da tutta la cronologia di Git",
            "Cancellare un file non lo elimina dalla cronologia",
          ],
          [
            "I tetti di spesa per l’API sono impostati",
            "Un errore o un attacco non brucerà il budget",
          ],
          [
            "È indicata una licenza",
            "Senza di essa gli altri non hanno il diritto di usare il tuo codice",
          ],
          [
            "L’utente è avvisato che le risposte sono generate dall’IA",
            "Un obbligo dell’art. 21 della legge sull’IA e una protezione dalla fiducia eccessiva",
          ],
          ["Dominio e HTTPS", "I dati vengono trasmessi cifrati"],
          [
            "Monitoraggio degli errori e backup",
            "Vieni a sapere del guasto prima dell’utente",
          ],
        ],
      },
      rule: "Se una chiave è finita nella cronologia, la si revoca e se ne emette una nuova. Cancellarla dal file non serve.",
      example:
        "Nel caso, sopra la tabella di analisi c’è una nota: «L’analisi è stata preparata dall’IA con la mappa degli errori. Verificare le cause prima di inviare un esercizio all’alunno.» Il tetto di spesa presso il fornitore è di 100 $ al mese.",
    },
    {
      h: "Passo 5. Scrivi il README e la tabella delle licenze",
      figure: {
        kind: "formula",
        title: "Le sezioni del README del prototipo finale",
        parts: [
          { label: "Scopo", value: "Che cosa e per chi" },
          { label: "Installazione e avvio", value: "Passo per passo" },
          { label: "Esempi", value: "Che cosa inserire" },
          { label: "Limiti", value: "Che cosa non sa fare" },
          { label: "Autori e IA", value: "Chi e come" },
        ],
      },
      p: [
        "Perché: senza licenze non sai se hai il diritto di pubblicare il prototipo. Senza README nessuno tranne te riesce ad avviarlo.",
        "README: scopo, installazione, avvio, esempi, limiti, autori, uso dell’IA. La tabella delle licenze elenca tutto ciò che viene da terzi: librerie, modelli, dati e le loro condizioni d’uso.",
      ],
      table: {
        head: ["Componente", "Licenza o condizioni", "Che cosa richiede"],
        rows: [
          ["React (libreria)", "MIT", "Conservare l’avviso di copyright"],
          [
            "Modello tramite API",
            "Le condizioni del fornitore",
            "Verificare se i dati vengono usati per l’addestramento",
          ],
          ["Set di soluzioni", "Nostro, sintetico", "Indicare che i dati sono inventati"],
        ],
      },
    },
    {
      h: "Passo 5. Metti insieme il pacchetto finale",
      figure: {
        kind: "route",
        title: "Il pacchetto finale: 25 punti",
        items: [
          {
            title: "Prototipo e repository",
            result: "Si aprono da un link",
            tag: "Lezione 11",
          },
          {
            title: "README, PASSPORT.md, AGENTS.md",
            result: "Come è fatto il progetto",
            tag: "Lezioni 7–9",
          },
          { title: "Registro delle deleghe", result: "Il tuo contributo", tag: "Lezione 8" },
          { title: "Rapporto di verifica", result: "La prova della qualità", tag: "Lezione 10" },
          {
            title: "Licenze e video demo",
            result: "Il diritto e una demo di riserva",
            tag: "Lezione 11",
          },
        ],
      },
      p: [
        "Perché: il pacchetto finale riunisce tutto ciò che hai fatto nel modulo M2. Chi valuta giudica ciò che è riuscito ad aprire da sé.",
        "Il risultato di questa fase è un prototipo pubblicato e un pacchetto di materiali che lo accompagna. Chi valuta deve poter aprire tutto dai link, senza il tuo aiuto.",
      ],
      table: {
        head: ["Che cosa comprende", "Da dove viene"],
        rows: [
          ["Il prototipo a un indirizzo e il repository", "Lezioni 7 e 9"],
          ["README, PASSPORT.md, AGENTS.md", "Lezioni 7–9"],
          ["Registro delle deleghe", "Lezione 8"],
          ["Rapporto di verifica", "Lezione 10"],
          ["Tabella delle licenze e video demo", "Questa lezione"],
        ],
      },
    },
  ],
  terms: [
    ["Staging", "Un ambiente di prova prima della produzione"],
    ["Produzione", "La versione che vedono gli utenti"],
    ["HTTPS", "Una connessione protetta tra il browser e il sito"],
    ["Tabella delle licenze", "I componenti e le loro condizioni d’uso"],
    ["Tetto di spesa", "Un limite massimo di spesa per l’API nel pannello del fornitore"],
    ["Monitoraggio", "Il controllo di errori e aggiornamenti, i backup"],
    [
      "Localizzazione dei dati",
      "La conservazione dei dati personali dei cittadini del Kazakistan in un database situato in Kazakistan",
    ],
    [
      "Trasferimento transfrontaliero",
      "Il trasferimento di dati personali fuori dal paese, anche in una richiesta a un modello estero",
    ],
    ["OWASP Top 10", "Un elenco delle vulnerabilità più comuni delle applicazioni web"],
    ["CI/CD", "La verifica e il rilascio automatici di ogni modifica"],
    ["Wrangler", "La riga di comando di Cloudflare: accesso, database D1, segreti e deploy"],
    ["Cloudflare D1", "Un database SQLite nel cloud di Cloudflare, collegato a un Worker"],
    [
      "Supabase",
      "Un PostgreSQL nel cloud con accesso, storage di file e un pannello delle tabelle",
    ],
    [
      "RLS",
      "Row Level Security: regole nel database su quali righe vede ciascun utente",
    ],
    ["Caddy", "Un server web che ottiene e rinnova da solo il certificato HTTPS"],
    ["Health check", "Un indirizzo a cui un servizio comunica che funziona"],
    ["Rollback", "Un ritorno rapido alla versione funzionante precedente"],
  ],
  templates: [
    {
      name: "Avviso sull’IA",
      body: "Le risposte sono prodotte da un’intelligenza artificiale e possono contenere errori. Verificare il risultato prima di usarlo. Non inserire dati personali o riservati.",
    },
    {
      name: "Tabella delle licenze",
      body: "Componente | Versione | Licenza o condizioni | Che cosa richiede | Link",
    },
    {
      name: "Prompt: verifica prima del rilascio",
      body: "Controlla il progetto prima della pubblicazione: chiavi, password e dati personali in tutta la cronologia di Git; dove si usa la chiave API e se è visibile nel browser; limiti alla dimensione degli input; se ci sono una licenza e un avviso sull’IA. Mostra dove hai trovato che cosa. Non modificare nulla senza la mia conferma.",
    },
    {
      name: "Passaporto di hosting e sicurezza",
      body: "Dove si conservano i dati: [paese, fornitore, data center]\nCi sono dati personali: [quali]\nAnonimizzazione prima della richiesta al modello: [come]\nBackup: [dove, con che frequenza, data dell’ultima prova di ripristino]\nSegreti: [solo in variabili d’ambiente: sì/no]\nAccesso al database: [un utente separato con permessi minimi: sì/no]\nHTTPS: [sì/no]\nMonitoraggio e avvisi: [che cosa si controlla]\nIn caso di fuga: [chi lo comunica all’organo competente entro un giorno lavorativo]",
    },
    {
      name: "Prompt: audit di sicurezza",
      body: "Controlla il progetto secondo l’OWASP Top 10: dove si verificano i permessi di accesso, se ci sono iniezioni SQL o query costruite da stringhe, come si conservano le password, dove sono i segreti, quali dipendenze sono vulnerabili. A parte, mostra dove vanno i dati personali e se vengono inviati a servizi esterni. Indica file e righe; non modificare nulla senza la mia conferma.",
    },
    {
      name: "Prompt per Codex: demo su Cloudflare",
      body: 'Prepara il progetto per la pubblicazione su Cloudflare Workers con un database D1. I dati della demo sono solo sintetici.\n- Aggiungi wrangler.jsonc: il nome del progetto, compatibility_flags nodejs_compat, un collegamento al database D1 con binding "DB", database_name [nome del database], database_id [ID ottenuto da wrangler d1 create].\n- Sposta lo schema del database nella cartella migrations come file SQL numerati per wrangler d1 migrations.\n- Configura la build in modo che il server legga il database da env.DB e le chiavi da env, senza valori nel codice.\n- Usa la chiave del modello di IA solo sul server; non deve stare nel codice delle pagine.\n- Aggiungi al README una sezione «Deploy»: i comandi wrangler login, d1 create, d1 migrations apply --remote, secret put, deploy, in ordine.\nNon eseguire comandi che accedono al mio account o pubblicano il progetto: mostrameli e li eseguirò io.',
    },
    {
      name: "Prompt per Codex: demo su Supabase",
      body: "Collega il progetto a Supabase. I dati della demo sono solo sintetici.\n- Descrivi le tabelle con migrazioni SQL in supabase/migrations.\n- Attiva Row Level Security per ogni tabella e scrivi regole: un utente legge e modifica solo le proprie righe, un insegnante le righe dei suoi gruppi.\n- Nel codice delle pagine usa solo il Project URL e la chiave pubblica presi da variabili d’ambiente. La chiave segreta, solo nelle funzioni server.\n- Accesso: e-mail e Google tramite Supabase Auth.\n- Aggiungi al README: come applicare le migrazioni (supabase link, db push), quali variabili impostare sull’hosting dell’interfaccia, come verificare l’RLS con due account.\nNon pubblicare nulla e non inserire chiavi da solo: mostra i comandi e i punti in cui le metterò io.",
    },
    {
      name: "Prompt per Codex: server in Kazakistan",
      body: "Prepara il progetto per funzionare su un server Ubuntu 24.04 in Kazakistan. Conterrà dati personali di cittadini del Kazakistan.\n- Un Dockerfile per l’app e un docker-compose.yml: l’app, PostgreSQL con un volume per i dati, Caddy per l’HTTPS.\n- Un Caddyfile per il dominio [il-tuo-dominio.kz] con un certificato automatico.\n- Tutte le password e le chiavi in .env; aggiungi .env.example senza valori e .env a .gitignore.\n- Non esporre PostgreSQL: solo la rete interna di compose.\n- Uno script di backup: un pg_dump giornaliero con la data nel nome, con la cancellazione delle copie più vecchie di 30 giorni.\n- README: installazione di Docker, primo avvio, aggiornamento (git pull, docker compose up -d --build), ripristino da un backup.\nNon collegarti al server e non chiedere password: solo file nel repository e comandi che eseguirò io.",
    },
    {
      name: "Prompt: i dati restano in Kazakistan",
      body: "Dividi il progetto in due parti in modo che i dati personali siano conservati solo in Kazakistan. Non modificare la logica dell’app.\n- L’interfaccia resta su Vercel e non conserva dati personali.\n- Distribuisci il server (API) e PostgreSQL su un server Ubuntu in Kazakistan con Docker e docker-compose.\n- L’interfaccia chiama l’API via HTTPS; prendi l’indirizzo dell’API dalla variabile d’ambiente API_URL.\n- In CORS consenti solo le richieste dal dominio dell’interfaccia.\n- Tieni tutti i segreti (la password del database, la chiave API del modello) in .env sul server; aggiungi .env a .gitignore.\n- Invia al modello esterno solo il testo del compito, senza nomi né ID degli alunni, e registra ogni richiesta di questo tipo senza dati personali.\nScrivi un README: come configurare il server, attivare l’HTTPS e collegarlo all’interfaccia. Disegna uno schema: dove si conserva ciascun tipo di dati e dove viene inviato.",
    },
  ],
  practice: {
    title: "Rilascio",
    minutes: 70,
    steps: [
      "Passo 1. Compila il passaporto di hosting e sicurezza: dove si conservano i dati, HTTPS, segreti, backup. (10 min)",
      "Passo 2. Controlla la cronologia di Git in cerca di segreti (cerca «key», «token», «password») ed esegui il prompt di audit di sicurezza. Esamina tu il risultato. (15 min)",
      "Passo 3. Imposta un tetto di spesa nel pannello del fornitore del modello. (5 min)",
      "Passo 4. Percorri la checklist prima del rilascio e aggiungi un avviso sull’IA nell’interfaccia. (10 min)",
      "Passo 5. Aggiorna il README e compila la tabella delle licenze. (20 min)",
      "Passo 5. Registra una video demo di 2 minuti: è la tua demo di riserva. (10 min)",
    ],
    deliverable: "Un link al prototipo + README + tabella delle licenze + video demo.",
  },
  homework: [
    "Passo 5. Chiedi a una persona esterna al corso di aprire l’indirizzo e percorrere lo scenario senza il tuo aiuto. Correggi ciò su cui si è bloccata.",
    "Passo 1. Se il prototipo lavorerà con dati personali di cittadini del Kazakistan, scegli un fornitore kazako e sposta lì il database prima di aprirlo alle persone.",
    "Passo 3. Pubblica la demo secondo il percorso A (Cloudflare) o B (Supabase): dai a Codex il prompt dai modelli della lezione, ed esegui tu i comandi di accesso, le chiavi e il deploy. Consegna l’indirizzo e annota nel passaporto di hosting dove sono conservati i dati.",
  ],
  checklist: [
    "Il prototipo si apre a un indirizzo pubblico in modalità in incognito.",
    "La chiave non c’è né nel repository, né nella cronologia di Git, né nel codice delle pagine.",
    "È impostato un tetto di spesa, e ne hai la conferma.",
    "L’avviso sull’IA è visibile prima di iniziare il lavoro.",
    "Il README contiene i limiti e una sezione sull’uso dell’IA.",
    "La tabella delle licenze elenca librerie, modelli e dati.",
    "La video demo è registrata e si apre.",
    "Il pacchetto finale è completo, e tutti i link si aprono senza il tuo aiuto.",
    "Si sa dove sono conservati i dati: i dati personali dei cittadini del Kazakistan stanno in un database situato in Kazakistan.",
    "È stato fatto un audit secondo l’OWASP Top 10, e non restano problemi critici.",
    "Con lo schema del README sai rispondere: dove sono i nomi degli alunni, che cosa va alla piattaforma dell’interfaccia e che cosa al modello.",
    "Il percorso di pubblicazione è stato scelto consapevolmente: A o B per una demo su dati sintetici, C appena compaiono utenti reali.",
  ],
  mistakes: [
    "Cancellare la chiave dal file e considerare risolto il problema. È rimasta nella cronologia.",
    "Chiamare il modello direttamente dal codice della pagina: qualsiasi visitatore vedrà la chiave.",
    "Pubblicare senza un tetto di spesa.",
    "Non verificare una nuova versione prima del rilascio.",
    "Avere prima della discussione solo una demo dal vivo, senza registrazione.",
    "Conservare dati personali di cittadini del Kazakistan in un cloud estero.",
    "Inviare dati personali a un modello estero senza anonimizzarli.",
  ],
  quiz: [
    {
      q: "Una chiave era in un commit un mese fa e ora è stata cancellata. È sicuro?",
      options: [
        "Sì",
        "Sì, se il repository è privato",
        "No: è nella cronologia; la chiave va revocata e ne va emessa una nuova",
      ],
      correct: 2,
      why: "La cronologia di Git conserva tutto, quindi una chiave compromessa si revoca.",
    },
    {
      q: "Dove deve essere eseguita la richiesta al modello con la chiave?",
      options: ["Nel codice della pagina, nel browser", "Lato server", "Nel file README"],
      correct: 1,
      why: "Il codice nel browser è visibile al visitatore, mentre sul server la chiave è nascosta.",
    },
    {
      q: "A che cosa serve un tetto di spesa?",
      options: [
        "Perché un errore o un attacco non bruci il budget",
        "Perché il modello lavori più in fretta",
        "Perché le risposte siano più precise",
      ],
      correct: 0,
      why: "Un ciclo che non si ferma o un grande flusso di richieste spendono soldi in fretta.",
    },
    {
      q: "Dove verifichi per prima una nuova versione?",
      options: [
        "Direttamente in produzione",
        "Nell’ambiente di prova (staging)",
        "Basta leggere il diff",
      ],
      correct: 1,
      why: "Così l’errore lo vedi tu, non gli utenti.",
    },
    {
      q: "Che cosa va mostrato all’utente del prototipo prima che cominci?",
      options: [
        "Un avviso che le risposte sono generate dall’IA e vanno verificate",
        "Il nome del fornitore e il prezzo di una richiesta",
        "Niente: è un dettaglio interno",
      ],
      correct: 0,
      why: "Lo richiede l’articolo 21 della legge sull’IA, e riduce il rischio di fiducia eccessiva.",
    },
    {
      q: "Che cosa deve contenere la tabella delle licenze?",
      options: [
        "Solo il tuo codice",
        "Solo i servizi a pagamento",
        "Librerie, modelli e dati con le loro condizioni d’uso",
      ],
      correct: 2,
      why: "Conta tutto ciò che il progetto usa da terzi, anche le cose gratuite.",
    },
    {
      q: "Un servizio raccoglie nomi e cognomi e IIN degli alunni. Dove deve stare il database secondo la legge del Kazakistan?",
      options: [
        "In qualsiasi cloud con HTTPS",
        "Sul territorio della Repubblica del Kazakistan",
        "Solo sul computer dello sviluppatore",
      ],
      correct: 1,
      why: "Il comma 2 dell’articolo 12 della legge del Kazakistan «Sui dati personali e sulla loro protezione» richiede che il database con dati personali sia tenuto in Kazakistan.",
    },
    {
      q: "Invii tramite API a un modello estero un testo con nome e cognome di un cliente. Che cos’è?",
      options: [
        "Una richiesta ordinaria che la legge non riguarda",
        "Un trasferimento di dati personali all’estero: anonimizza prima della richiesta",
        "Solo una questione di costo dei token",
      ],
      correct: 1,
      why: "La richiesta porta dati fuori dal paese. Anonimizzarli prima di chiamare il modello elimina questo rischio.",
    },
    {
      q: "Come ci si protegge da un’iniezione SQL?",
      options: [
        "Con query parametrizzate",
        "Nascondendo il campo di inserimento",
        "Limitando la lunghezza della stringa",
      ],
      correct: 0,
      why: "I parametri vengono passati separatamente dal testo della query e non possono modificarlo.",
    },
  ],
};
