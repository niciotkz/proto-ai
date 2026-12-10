import type { QuizItem } from "../types";

// Versione italiana di src/content/m5-checks.ts: una domanda rapida per ogni passo di una lezione.
export const m5Checks: Record<string, QuizItem[]> = {
  "m5-l1": [
    {
      q: "Gli insegnanti sono entusiasti del prototipo. Significa che la scuola lo comprerà?",
      options: [
        "Sì: se all’utente piace, comprerà",
        "No: paga il dirigente scolastico, che ha una sua domanda: si ripagherà?",
        "Sì, se gli insegnanti sono più di tre",
      ],
      correct: 1,
      why: "L’utente e l’acquirente sono persone diverse. All’acquirente interessano il ritorno e i rischi, non la comodità.",
    },
    {
      q: "Le reti di scuole hanno budget grandi, ma un acquisto richiede un anno. Da chi cominci?",
      options: [
        "Dalle reti: lì ci sono più soldi",
        "Da tutti insieme, per non perdere niente",
        "Dalle scuole private: lì c’è il bisogno, c’è il budget e sono facili da raggiungere",
      ],
      correct: 2,
      why: "Il primo segmento si sceglie secondo tutti e tre i segni insieme. Un budget grande senza accesso significa vendite lunghe e niente soldi.",
    },
    {
      q: "Il beneficio è di 65.000 ₸ al mese e il prezzo di 25.000 ₸. Come segni il blocco «Ricavi» del Canvas se nessuno ha ancora pagato?",
      options: [
        "Come confermato: dopotutto c’è un calcolo",
        "Come ipotesi: lo confermerà solo un pagamento o una lettera d’intenti",
        "Togliere il blocco fino alle prime vendite",
      ],
      correct: 1,
      why: "Il calcolo del beneficio giustifica il prezzo, ma non dimostra che qualcuno pagherà. Il Canvas mostra onestamente che cosa è ancora un’ipotesi.",
    },
    {
      q: "Il mercato dell’IA nell’istruzione vale 10 miliardi di dollari. «Ci basterà l’1%.» Che cosa non va?",
      options: [
        "Non è un calcolo: non sono indicati il numero di clienti, il prezzo e la frequenza",
        "L’1% è troppo modesto",
        "Il mercato va indicato in tenge",
      ],
      correct: 0,
      why: "Una percentuale di un numero grande si piega per dare qualsiasi cifra. Una stima bottom-up si può verificare.",
    },
    {
      q: "Quale domanda porterà l’acquirente a dire la verità sul budget?",
      options: [
        "Quanto paghereste per un servizio così?",
        "Quale strumento simile avete comprato per ultimo, e con quale budget?",
        "Vi piace il nostro prototipo?",
      ],
      correct: 1,
      why: "Gli acquisti passati mostrano il budget e il processo reali. Le promesse sul futuro non valgono niente.",
    },
  ],
  "m5-l2": [
    {
      q: "Una serie richiede 0,08 $ di richieste al modello. Da dove prendi questo prezzo?",
      options: [
        "Dal listino attuale del fornitore, con la data",
        "Da un articolo dell’anno scorso",
        "Supporre che presto i modelli costeranno meno",
      ],
      correct: 0,
      why: "I prezzi dei modelli cambiano. Un calcolo basato sul listino di oggi, con la data, si può verificare e aggiornare.",
    },
    {
      q: "Il margine medio è dell’88%, ma per un cliente con 500 serie è del 16%. Che cosa significa?",
      options: [
        "Niente: conta la media",
        "Senza limiti, i clienti attivi si mangeranno il profitto",
        "Il prezzo va quintuplicato per tutti",
      ],
      correct: 1,
      why: "In un prodotto di IA i costi crescono con il carico di lavoro del cliente. I limiti nel piano proteggono il margine.",
    },
    {
      q: "30 persone hanno lasciato i recapiti, e 1 scuola ha pagato un pilota. Che cosa pesa di più?",
      options: ["I 30 contatti", "Si equivalgono", "Il pilota a pagamento"],
      correct: 2,
      why: "Conta ciò che le persone hanno fatto e pagato. Un pagamento è un segnale di un gradino più in alto di una lista d’attesa.",
    },
    {
      q: "Che cosa deve sentire alla fine chi ascolta un pitch?",
      options: [
        "Grazie per l’attenzione",
        "La richiesta: quanto serve, e per che cosa",
        "L’elenco di tutte le funzioni",
      ],
      correct: 1,
      why: "Senza una richiesta il pitch non porta a niente: chi ascolta non sa come può aiutare.",
    },
    {
      q: "Alla prova, chi ascoltava ha ricordato solo il design. Che cosa fai?",
      options: [
        "Sposto l’accento: il problema, i numeri e la richiesta devono risaltare di più",
        "Niente: l’importante è che sia piaciuto",
        "Aggiungo altre slide",
      ],
      correct: 0,
      why: "Un pitch si collauda ad alta voce: se hanno ricordato le cose sbagliate, il punto principale è arrivato debole.",
    },
  ],
  "m5-l3": [
    {
      q: "La prima scuola è pronta a pagare un pilota. Che cosa serve adesso?",
      options: [
        "Lo status di partecipante di Astana Hub",
        "Registrarsi come impresa individuale (IP) o come TOO per firmare un contratto",
        "Niente: i soldi si possono ricevere su una carta",
      ],
      correct: 1,
      why: "Un pilota a pagamento fa scattare la registrazione. Lo status e i programmi sono decisioni separate.",
    },
    {
      q: "Il prototipo funziona solo sui tuoi dati sintetici. Quale TRL puoi indicare onestamente?",
      options: [
        "Non più alto di quello i cui criteri sono soddisfatti per intero",
        "TRL 7: il prototipo funziona, dopotutto",
        "TRL 9, per superare il bando",
      ],
      correct: 0,
      why: "Un livello conta come raggiunto solo se i suoi criteri sono soddisfatti per intero. Un livello gonfiato emerge durante la valutazione.",
    },
    {
      q: "Il punteggio più basso dell’autovalutazione è «Cofinanziamento: 1». Che cosa ne consegue?",
      options: [
        "Nascondere quel criterio",
        "Niente: è un criterio poco importante",
        "Cominciare il piano a 90 giorni cercando un partner e lettere d’intenti",
      ],
      correct: 2,
      why: "I criteri deboli mostrano che cosa fare dopo. Il piano colma per primo il punto più debole.",
    },
    {
      q: "Usi una libreria con licenza MIT. Che cosa annoti nel registro dei diritti?",
      options: [
        "Niente: è gratuita",
        "Il titolare, la licenza MIT come base e l’obbligo di mantenere l’avviso di copyright",
        "Che ora il codice è tuo",
      ],
      correct: 1,
      why: "Puoi usare ciò che appartiene ad altri se c’è una base. Il registro lo mostra a un partner e a un programma.",
    },
    {
      q: "Dopo 30 giorni non c’è nemmeno una lettera d’intenti. Che cosa dice il piano?",
      options: [
        "Andare avanti come prima: magari andrà bene",
        "Chiedere subito un finanziamento statale",
        "È scattato il criterio di stop: rivedere il segmento",
      ],
      correct: 2,
      why: "Il criterio di stop si scrive in anticipo per non passare mesi su qualcosa che non funziona.",
    },
  ],
};
