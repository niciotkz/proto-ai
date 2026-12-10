// Università Kümis: la guida «Non farti truffare», in italiano. Gli id, l’ordine e le risposte del
// quiz seguono src/content/kumis.ts (src/test/kumis.test.ts). L’ambientazione resta il Kazakistan:
// tenge, polizia 102, eGov.
import type { KumisContent } from "../kumis";
import { kazpostImages } from "../kumis-images";

export const kumisIt: KumisContent = {
  audiences: {
    seniors: "Pensionati",
    homemakers: "Chi si occupa della casa",
    everyone: "Tutti i cittadini",
  },
  rules: [
    "Non dire mai a nessuno un codice ricevuto via SMS",
    "Se ti mettono fretta e ti spaventano, riattacca",
    "Richiama tu al numero ufficiale",
    "Non consegnare soldi a corrieri o sconosciuti",
    "Parla con la famiglia prima di trasferire denaro",
  ],
  scams: [
    {
      id: "bank-call",
      title: "«Una chiamata dalla banca»",
      short:
        "Qualcuno chiama, presentandosi come il servizio di sicurezza della banca, e chiede il codice arrivato via SMS.",
      audience: ["seniors", "homemakers", "everyone"],
      how: "Il truffatore si presenta come un dipendente della banca, dice che «qualcuno sta cercando di prelevare soldi dalla tua carta» e ti chiede di leggere il codice dell’SMS o il numero della carta, oppure di trasferire i soldi su un «conto sicuro».",
      phrases: [
        "Qui è il servizio di sicurezza della banca, c’è un’operazione sospetta sulla tua carta",
        "Leggimi il codice per annullare il bonifico",
        "Trasferisci i soldi su un conto protetto",
      ],
      signs: [
        "Ti chiedono il codice dell’SMS o il CVV (le 3 cifre sul retro della carta)",
        "Ti mettono fretta e ti spaventano",
        "Ti chiedono di non dirlo a nessuno",
      ],
      protect: [
        "Una banca non chiede MAI il codice di un SMS",
        "Riattacca e richiama tu il numero scritto sul retro della carta",
        "Non installare app su richiesta di chi ti chiama",
      ],
      ifHappened: [
        "Chiama subito la banca e blocca la carta",
        "Chiama la polizia al 102",
        "Conserva il numero da cui ti hanno chiamato",
      ],
      author: "Saule",
    },
    {
      id: "relative",
      title: "«Un tuo parente è nei guai»",
      short: "Una chiamata di notte: «Mamma, ho avuto un incidente, mi servono soldi».",
      audience: ["seniors"],
      how: "La voce sembra quella di tuo figlio o di tuo nipote (a volte è imitata da una rete neurale). Poi un «investigatore» prende il telefono e pretende soldi per «insabbiare il caso». Un corriere passa a ritirare i soldi.",
      phrases: [
        "Mamma, sono nei guai, non fare domande",
        "Sono un investigatore, suo figlio ha investito una persona",
        "Dia i soldi all’autista, sta arrivando",
      ],
      signs: [
        "Una chiamata di notte o la mattina presto",
        "Vogliono contanti tramite un corriere",
        "Ti vietano di chiamare la famiglia",
      ],
      protect: [
        "Riattacca e chiama tu il tuo parente",
        "Concorda una «parola segreta» con la famiglia",
        "Non dare mai soldi a sconosciuti",
      ],
      ifHappened: [
        "Chiama subito il 102",
        "Ricorda l’aspetto del corriere e la targa dell’auto",
        "Avvisa la famiglia",
      ],
    },
    {
      id: "social",
      title: "«Servizi sociali, pensione, sussidi»",
      short:
        "Promettono un aumento della pensione, un rimborso o un controllo della tua carta della pensione.",
      audience: ["seniors"],
      how: "Dei «dipendenti della previdenza sociale» o persone «dell’ente pensionistico» chiamano o vengono a casa. Propongono di ricalcolare la pensione, ma per farlo servono i dati della tua carta o «una piccola somma per la pratica».",
      phrases: [
        "Hai diritto a un rimborso di 30.000 tenge",
        "Bisogna pagare la tassa statale per la pratica",
        "Dacci i dati della carta per il versamento",
      ],
      signs: [
        "Prima bisogna pagare per poi ricevere",
        "Vengono senza preavviso",
        "Non mostrano alcun documento",
      ],
      protect: [
        "Tutti i sussidi si chiedono di persona in un centro di servizi pubblici (TsON) o su eGov",
        "Non far entrare sconosciuti in casa",
        "Verifica chiamando tu il contact center 1414",
      ],
      ifHappened: ["Chiama il 102", "Avvisa la tua banca", "Avverti i vicini"],
    },
    {
      id: "online-shop",
      title: "Negozi online falsi",
      short: "Prodotti molto economici su Instagram, su Telegram o su siti copiati.",
      audience: ["homemakers", "everyone"],
      how: "Creano una pagina con belle foto e sconti del 70–90%. Chiedono il pagamento anticipato completo sulla carta di un privato. Dopo il pagamento il venditore sparisce.",
      phrases: [
        "Ne restano solo 2, l’offerta finisce stasera",
        "Solo con pagamento anticipato al 100%",
        "Fai il bonifico sulla carta del responsabile",
      ],
      signs: [
        "Il prezzo è molto più basso di quello di mercato",
        "La pagina è nuova e i commenti sono chiusi",
        "Pagamento solo con bonifico su una carta",
      ],
      protect: [
        "Compra su marketplace affidabili",
        "Paga alla consegna",
        "Cerca recensioni del negozio",
      ],
      ifHappened: [
        "Contatta la tua banca: a volte un bonifico si può contestare",
        "Sporgi denuncia alla polizia",
        "Segnala la pagina al social network",
      ],
      author: "Zibagul",
    },
    {
      id: "messenger",
      title: "WhatsApp e Telegram hackerati",
      short: "Un «amico» scrive: «Prestami dei soldi fino a domani» o «Vota per mia figlia».",
      audience: ["homemakers", "seniors", "everyone"],
      how: "L’account di un conoscente è stato violato. Il truffatore chiede un prestito o manda un link a una «votazione» che ruba il tuo account. Chiede anche un codice SMS che ti sarebbe stato «inviato per sbaglio».",
      phrases: [
        "Prestami 5.000 urgentemente, te li ridò domani",
        "Vota per mia nipote, per favore",
        "Ti ho mandato un codice per sbaglio, rimandamelo",
      ],
      signs: ["Un modo di scrivere insolito", "Una richiesta urgente di soldi", "Link e codici"],
      protect: [
        "Chiama il tuo amico e senti la sua voce prima di trasferire qualsiasi cosa",
        "Non inoltrare mai codici",
        "Attiva la verifica in due passaggi su WhatsApp",
      ],
      ifHappened: [
        "Recupera l’account tramite il tuo numero di telefono",
        "Avverti tutti i tuoi contatti",
        "Cambia le password",
      ],
    },
    {
      id: "investment",
      title: "«Soldi facili» e investimenti",
      short: "Promettono il 30% al mese, criptovalute o un «lavoro da casa» in cambio di like.",
      audience: ["homemakers", "everyone"],
      how: "Prima ti fanno guadagnare un po’ perché tu ci creda. Poi ti chiedono di investire una somma grande o di «pagare la tassa per il prelievo». I soldi spariscono.",
      phrases: [
        "Reddito garantito senza rischi",
        "Lavoro da casa: like ai post in cambio di soldi",
        "Paga una commissione per prelevare",
      ],
      signs: [
        "Un reddito alto garantito",
        "Bisogna portare amici",
        "Bisogna pagare per prelevare i propri soldi",
      ],
      protect: [
        "Un reddito alto garantito non esiste",
        "Verifica la licenza della società sul sito dell’Agenzia per la regolamentazione e lo sviluppo del mercato finanziario",
        "Non prendere prestiti per «investire»",
      ],
      ifHappened: [
        "Ferma i trasferimenti, subito",
        "Raccogli gli screenshot della chat",
        "Rivolgiti alla polizia al 102",
      ],
    },
    {
      id: "door",
      title: "Truffatori alla porta",
      short: "«Tecnici del gas», «controllo dei contatori», venditori di «apparecchi miracolosi».",
      audience: ["seniors", "homemakers"],
      how: "Si presentano come incaricati del servizio del gas, della compagnia elettrica o di una clinica. Vendono a prezzi gonfiati filtri inutili, integratori e apparecchi «curativi», oppure rubano mentre uno di loro ti distrae.",
      phrases: [
        "Controllo programmato del gas, la sostituzione è obbligatoria",
        "Un controllo della salute gratuito",
        "Uno sconto per i pensionati, solo oggi",
      ],
      signs: [
        "L’amministrazione del condominio non ha avvisato",
        "Pretendono il pagamento sul posto",
        "Sono venuti in due, e uno ti distrae",
      ],
      protect: [
        "Non aprire la porta agli sconosciuti",
        "Chiama il servizio e verifica",
        "Non comprare niente sulla soglia di casa",
      ],
      ifHappened: [
        "Chiama il 102",
        "Controlla che in casa sia tutto al suo posto",
        "Scrivi una rinuncia all’acquisto: hai il diritto di restituire la merce",
      ],
    },
    {
      id: "loan",
      title: "Un prestito a tuo nome",
      short: "Con i dati del tuo documento d’identità aprono un microprestito a tuo nome.",
      audience: ["everyone", "seniors"],
      how: "Ti chiedono una foto della carta d’identità «per una consegna», «per un premio» o «per un lavoro». Poi aprono prestiti online a tuo nome.",
      phrases: [
        "Hai vinto un premio, mandaci una foto della carta d’identità",
        "Per il lavoro ci serve un selfie con la tua carta d’identità",
      ],
      signs: [
        "Ti chiedono foto di documenti in una chat di messaggistica",
        "Ti chiedono un selfie con la carta d’identità",
      ],
      protect: [
        "Non mandare foto dei tuoi documenti a sconosciuti",
        "Controlla regolarmente la tua storia creditizia",
        "Non dare mai a nessuno la password di eGov o la tua firma elettronica",
      ],
      ifHappened: [
        "Contatta la banca o l’istituto di microfinanza, e la polizia",
        "Richiedi la tua storia creditizia",
        "Sporgi denuncia per truffa",
      ],
    },
    {
      id: "post",
      title: "«Kazpost»: un pacco aspetta il pagamento",
      short: "Un SMS o un messaggio: «Il tuo pacco è bloccato, paga la consegna al link».",
      audience: ["seniors", "homemakers", "everyone"],
      how: "I truffatori mandano SMS e messaggi WhatsApp o Telegram a nome di Kazpost o di un corriere: il pacco sarebbe bloccato per un indirizzo sbagliato o per un dazio non pagato. Il link porta a un sito falso che somiglia a quello vero, dove ti chiedono i dati della carta e il codice SMS. Poi i soldi vengono prelevati dalla carta.",
      phrases: [
        "Il tuo pacco è fermo in magazzino, conferma l’indirizzo al link",
        "Paga 150 tenge per la consegna, altrimenti il pacco tornerà al mittente",
        "Inserisci i dati della carta e il codice di conferma per riceverlo",
      ],
      signs: [
        "Non hai ordinato niente, eppure c’è un «pacco»",
        "Un link a un sito strano invece di quello ufficiale post.kz",
        "Ti chiedono i dati della carta e un codice SMS per una piccola somma",
        "Ti spaventano con una scadenza: «oggi è l’ultimo giorno»",
      ],
      protect: [
        "Non aprire i link negli SMS che parlano di pacchi",
        "Controlla un numero di tracciamento solo sul sito ufficiale o nell’app delle poste",
        "Chiama tu le poste al numero ufficiale",
        "Non inserire mai un codice SMS su siti arrivati con un messaggio",
      ],
      ifHappened: [
        "Chiama subito la banca e blocca la carta",
        "Segnalalo alla polizia al 102",
        "Conserva l’SMS e il link come prova",
        "Avverti familiari e amici",
      ],
      ...kazpostImages,
      author: "Gulium",
    },
    {
      id: "medicine",
      title: "Un «medico» al telefono e un «controllo gratuito»",
      short:
        "Chiamano «dalla clinica», ti spaventano con analisi cattive e vendono integratori a prezzi gonfiati.",
      audience: ["seniors", "homemakers", "everyone"],
      how: "Chiamano «dalla clinica», «dal laboratorio» o «da una fondazione per la salute»: dicono che le tue analisi sono «cattive» e che ti serve urgentemente un controllo gratuito. All’«appuntamento», a casa o in un ufficio in affitto, mostrano fogli con una «diagnosi», ti spaventano con una malattia e vendono integratori, apparecchi «curativi» o un ciclo di trattamento a prezzi gonfiati, annotando i dati della tua carta.",
      phrases: [
        "Le tue analisi sono cattive, ti serve urgentemente un controllo",
        "Il controllo è gratuito, ma paghi i materiali e il ciclo di trattamento",
        "Hai diritto a un trattamento gratuito dalla fondazione per la salute",
        "Non è un farmaco, è un integratore, ma aiuta tutti",
      ],
      signs: [
        "La chiamata sulle «analisi cattive» arriva all’improvviso, senza un appuntamento",
        "Il controllo si fa a casa o in un ufficio qualsiasi",
        "Pretendono il pagamento subito, «solo oggi»",
        "Non ci sono licenza, ricevuta né documenti del prodotto",
      ],
      protect: [
        "Contatta tu la tua clinica, al numero della tua cartella clinica o del sito ufficiale",
        "Non comprare «farmaci» e apparecchi da venditori privati o per telefono",
        "Chiedi una ricevuta e i documenti, e verifica la licenza della clinica",
        "Mostra il «prodotto» a un medico o a un farmacista prima di comprarlo",
      ],
      ifHappened: [
        "Non prendere i «farmaci» acquistati",
        "Conserva la ricevuta, la confezione e i messaggi con il venditore",
        "Chiama la polizia al 102",
        "Di’ al tuo medico che cosa hai comprato e preso",
      ],
      author: "Zhanna",
    },
    {
      id: "yandex",
      title: "«Yandex»: un abbonamento, un rimborso, il «supporto»",
      short:
        "Chiamano «da Yandex» per disdire un abbonamento, organizzare un rimborso o confermare un accesso.",
      audience: ["everyone", "homemakers", "seniors"],
      how: "Un messaggio o una chiamata «da Yandex»: «oggi ti verrà addebitato l’abbonamento Yandex Plus», «hai diritto a un rimborso per un ordine», «il tuo account è stato violato, conferma l’accesso». Il link porta a un sito copiato dove ti chiedono i dati della carta e il codice SMS. Allo stesso modo fanno ordini falsi su Yandex Taxi o Yandex Delivery e «organizzano un rimborso» dietro pagamento.",
      phrases: [
        "Yandex Plus: disdici l’abbonamento, o ti verranno addebitati i soldi",
        "Hai diritto a un rimborso per un ordine, inserisci la carta",
        "Il tuo account Yandex è stato violato, leggici il codice",
        "Richiama il supporto Yandex a questo numero",
      ],
      signs: [
        "Un link a un sito che somiglia a Yandex ma ha un altro indirizzo",
        "Ti chiedono il codice SMS o le tre cifre sul retro della carta",
        "I soldi servirebbero «per annullare un addebito» o «per un rimborso»",
        "Chiamano da un normale numero di cellulare, non dal numero del servizio",
      ],
      protect: [
        "Controlla e disdici gli abbonamenti solo nell’app Yandex, non tramite un link",
        "Non inserire mai un codice SMS su siti arrivati con un messaggio",
        "Cerca il numero del supporto nell’app, non nel messaggio",
        "Non installare app «perché uno specialista ti aiuti»",
      ],
      ifHappened: [
        "Blocca la carta e chiama la banca",
        "Cambia la password di Yandex ed esci da tutti i dispositivi",
        "Chiama la polizia al 102",
        "Conserva il messaggio, il link e il numero di chi ha chiamato",
      ],
      author: "Svetlana",
    },
    {
      id: "phone-number",
      title: "Truffe con il numero di telefono",
      short:
        "«Il tuo numero verrà disattivato», «trasferisci il numero», «scopri chi ti ha chiamato».",
      audience: ["everyone", "seniors"],
      how: "Una chiamata o un SMS «dal tuo operatore»: il numero «verrà disattivato oggi», «il contratto è scaduto», «devi confermare i tuoi dati al link» o «trasferire il numero a un altro operatore». Ti chiedono di leggere il codice SMS: è così che si impossessano del numero e, con esso, dell’accesso alla tua banca e alle app di messaggistica. Altri schemi: una «chiamata persa» a pagamento, «scopri chi ti ha chiamato» per 100 tenge, ondate di chiamate da numeri sconosciuti.",
      phrases: [
        "Il tuo numero verrà disattivato oggi, conferma i tuoi dati",
        "Leggi il codice SMS per trasferire il numero",
        "Hai una chiamata persa: scopri chi ti ha chiamato per 100 tenge",
        "Operatore: devi rinnovare il contratto, apri il link",
      ],
      signs: [
        "L’«operatore» ti chiama e chiede il codice SMS",
        "Un link a un sito che somiglia a quello dell’operatore ma ha un altro indirizzo",
        "Un numero sconosciuto che riattacca subito",
        "Un abbonamento a pagamento è stato attivato senza il tuo consenso",
      ],
      protect: [
        "Un operatore non chiede mai un codice SMS",
        "Controlla lo stato del tuo numero nell’app dell’operatore o in un suo punto vendita",
        "Non richiamare numeri sconosciuti e non comporre numeri brevi per «scoprire chi ha chiamato»",
        "Blocca i servizi a pagamento nella tua area personale",
        "Non aprire i link negli SMS «dell’operatore»",
      ],
      ifHappened: [
        "Chiama tu l’operatore e annulla il trasferimento del numero e gli abbonamenti a pagamento",
        "Blocca la carta e di’ alla banca che il tuo numero potrebbe essere stato rubato",
        "Ripristina l’accesso alla banca e alle app di messaggistica da un altro telefono",
        "Chiama la polizia al 102 e conserva gli SMS",
      ],
      author: "Galina",
    },
    {
      id: "vacancies",
      title: "Offerte di lavoro e annunci falsi",
      short:
        "«Lavoro da casa», «imballaggio», «corriere»: con una quota per la pratica o per la formazione.",
      audience: ["everyone", "homemakers", "seniors"],
      how: "Pubblicano un’offerta nelle chat e sui siti di annunci: lavoro facile e paga alta. Il «datore di lavoro» chiede di pagare la «registrazione», la «formazione», i «materiali», una «divisa» o un «curriculum», e sparisce dopo il bonifico. Un’altra variante: un «compito di prova» con pagamento anticipato o il «noleggio» a pagamento di una borsa da corriere. Negli annunci di appartamenti e di merce chiedono un anticipo per «prenotare».",
      phrases: [
        "Paga 2.000 tenge per la formazione e comincia subito a lavorare",
        "Il compito di prova è a pagamento, te lo rimborseremo con lo stipendio",
        "Prenota l’appartamento: manda una caparra e ti invieremo l’indirizzo",
        "Noleggio della borsa da corriere 3.000 tenge, rimborsati quando li avrai recuperati lavorando",
      ],
      signs: [
        "Ti chiedono di pagare prima di cominciare a lavorare",
        "Il colloquio è solo in chat, senza indirizzo e senza documenti",
        "Una paga sopra il mercato per «lavorare con il telefono»",
        "L’azienda non si trova online e non ha BIN (codice identificativo dell’impresa) né ufficio",
      ],
      protect: [
        "Non pagare mai per cominciare a lavorare",
        "Verifica l’azienda: BIN, sito, recensioni e indirizzo dell’ufficio",
        "Non mandare a sconosciuti foto della carta d’identità né l’accesso a eGov",
        "Prenota casa e merce solo dopo averle viste e aver firmato un contratto",
      ],
      ifHappened: [
        "Ferma i trasferimenti, subito",
        "Raccogli gli screenshot dell’offerta, dei messaggi e delle ricevute",
        "Chiama la polizia al 102",
        "Segnala l’annuncio sul sito dove l’hai trovato",
      ],
      author: "Irina",
    },
    {
      id: "social-media",
      title: "Truffe sui social network",
      short: "Pagine di amici violate, finti concorsi e «blogger» che chiedono un bonifico.",
      audience: ["everyone", "homemakers", "seniors"],
      how: "I truffatori violano la pagina di un conoscente su Instagram, WhatsApp, Telegram o Odnoklassniki e chiedono un prestito a suo nome. Un altro schema sono i finti concorsi: «Hai vinto un telefono, paga solo la spedizione». Creano anche pagine false di persone famose e di negozi, e i link «per votare» o «per vedere le foto» rubano l’accesso al tuo account.",
      phrases: [
        "Ciao! Prestami urgentemente 5.000 tenge fino a domani, poi ti spiego",
        "Congratulazioni! Hai vinto un iPhone, paga solo la spedizione",
        "Vota per mia nipote al link, per favore",
        "Mandami il codice che ti arriverà adesso, ho sbagliato numero",
      ],
      signs: [
        "Un conoscente scrive in modo insolito e chiede subito soldi",
        "Un concorso a cui non hai mai partecipato",
        "Il link porta a una pagina di accesso a un social network",
        "Ti chiedono un codice SMS o una password",
      ],
      protect: [
        "Chiama il tuo amico prima di trasferire qualsiasi cosa",
        "Attiva la verifica in due passaggi su ogni social network",
        "Non inserire la password su siti aperti da link arrivati nei messaggi",
        "Non dire mai a nessuno i tuoi codici SMS",
      ],
      ifHappened: [
        "Cambia la password ed esci da tutti i dispositivi",
        "Avverti gli amici che la tua pagina è stata violata",
        "Segnala la pagina del truffatore al social network",
        "Chiama la polizia al 102",
      ],
      author: "Tamara",
    },
  ],
  quiz: [
    {
      q: "La «banca» chiama e ti chiede di leggere il codice di un SMS. Che cosa fai?",
      options: ["Lo leggo per salvare i soldi", "Riattacco e chiamo io la banca"],
      correct: 1,
    },
    {
      q: "Tuo nipote scrive da un numero nuovo: «Mi servono soldi urgentemente». Che cosa fai?",
      options: ["Chiamo mio nipote al suo vecchio numero", "Trasferisco subito i soldi"],
      correct: 0,
    },
    {
      q: "Un negozio vende un telefono a un quinto del prezzo che ha altrove, solo con pagamento anticipato. È…",
      options: ["Una fortuna, da comprare", "Molto probabilmente una truffa"],
      correct: 1,
    },
    {
      q: "Un amico ti chiede di inoltrargli un codice «arrivato per sbaglio». Che cosa fai?",
      options: ["Non inoltro mai codici", "Lo inoltro: è un amico"],
      correct: 0,
    },
    {
      q: "Promettono il 30% al mese senza rischi. È…",
      options: ["Un buon investimento", "Un segnale di truffa"],
      correct: 1,
    },
  ],
  firstSteps: [
    "Chiama subito la tua banca e blocca la carta (il numero è sul retro della carta).",
    "Chiama la polizia al 102 o il numero unico di emergenza 112.",
    "Conserva il numero di telefono, i messaggi e le ricevute dei trasferimenti.",
    "Dillo alla famiglia: non c’è niente di cui vergognarsi, chiunque può essere ingannato.",
  ],
  incidents: {
    money: "Ho trasferito dei soldi",
    card: "Ho dato i dati della carta o un codice",
    account: "Ho perso l’accesso a un account",
    link: "Ho aperto un link o un file",
  },
  recovery: {
    money: [
      "Chiama subito la banca al numero sulla carta o nella sua app ufficiale. Segnala il trasferimento fraudolento e chiedi di verificare se si può fermare o recuperare. Il rimborso non è garantito.",
      "Non trasferire altri soldi per «sbloccare» o «rimborsare» qualcosa. Conserva la ricevuta, l’importo, l’ora e i dati del destinatario.",
    ],
    card: [
      "Blocca subito la carta nell’app ufficiale o tramite la banca al numero sulla carta. Di’ quali dati o codici hai comunicato.",
      "Valuta con la banca la riemissione della carta e controlla le operazioni. Contesta gli addebiti che non riconosci tramite la banca.",
    ],
    account: [
      "Da un altro dispositivo sicuro, ripristina l’accesso tramite il sito o l’app ufficiale. Proteggi prima l’e-mail collegata all’account.",
      "Cambia la password, chiudi le altre sessioni e attiva la verifica in due passaggi. Avverti i contatti che i messaggi a tuo nome possono essere fraudolenti.",
    ],
    link: [
      "Chiudi la pagina e non inserirci niente. Aprire un link di per sé non significa ancora che il tuo dispositivo sia stato violato.",
      "Se hai installato un’app sospetta, scollega il dispositivo da internet. Da un dispositivo sicuro, contatta la banca se hai inserito dati bancari, e fai vedere il telefono a uno specialista di cui ti fidi.",
    ],
  },
  recoveryCommon: [
    "Conserva i messaggi, gli screenshot, i link e i numeri di chi ha scritto. Non cancellare gli originali e non pubblicare dati personali.",
    "Rivolgiti alla polizia: 102. Se la tua vita o la tua sicurezza sono in pericolo, chiama il 112. Presenta una denuncia e chiedi come verrà registrata.",
  ],
};
