import type { QuizItem } from "../types";

// Versione italiana di src/content/m3-checks.ts: una domanda rapida per ogni passo di una lezione.
export const m3Checks: Record<string, QuizItem[]> = {
  "m3-l1": [
    {
      q: "L’ipotesi del modulo M1 ora ti sembra troppo audace. Che cosa fai prima della sperimentazione?",
      options: [
        "Ammorbidisco l’obiettivo perché sia di sicuro confermato",
        "Riprendo l’ipotesi e il criterio di fallimento senza modifiche, e annoto il dubbio nel rapporto",
        "Elimino il criterio di fallimento per non rischiare",
      ],
      correct: 1,
      why: "La sperimentazione verifica ciò che è stato scritto in anticipo. Un’ipotesi riscritta è un’altra ipotesi.",
    },
    {
      q: "Devi trovare 9 insegnanti. Dove conviene cercarli?",
      options: [
        "Nella chat del tuo gruppo: lì sono tutti pronti ad aiutare",
        "Tra le persone che hanno aiutato a costruire il prototipo",
        "Nelle scuole dove lavora il gruppo target, secondo i criteri scritti in anticipo",
      ],
      correct: 2,
      why: "Conoscenti e coautori vogliono aiutarti o conoscono già la risposta. La conclusione vale solo per persone simili ai futuri utenti.",
    },
    {
      q: "La serie svolta con l’assistente si è rivelata più facile di quella svolta senza. Che cosa ne risente?",
      options: [
        "Niente: l’importante è che il tempo sia sceso",
        "La conclusione: il miglioramento può venire dalla serie più facile, non dal prototipo",
        "Solo il voto di facilità d’uso",
      ],
      correct: 1,
      why: "I compiti devono essere equivalenti per lunghezza e numero di errori; altrimenti misuri la differenza tra le serie.",
    },
    {
      q: "Quale punto del modulo di consenso dice al partecipante che non viene valutato?",
      options: ["Scopo", "Contatto", "Dati"],
      correct: 0,
      why: "«Verifichiamo il prototipo, non te»: così la persona lavora come al solito invece di cercare di mettersi in mostra.",
    },
    {
      q: "La prova pilota con un insegnante è fatta e l’istruzione è stata corretta. Che cosa succede ai dati di quell’insegnante?",
      options: [
        "Li aggiungo ai risultati: è un partecipante in più",
        "Li uso per sostituire i dati del partecipante più lento",
        "Li lascio fuori: la prova pilota collaudava il protocollo, non il prototipo",
      ],
      correct: 2,
      why: "La prova pilota usava un’altra istruzione, quindi i suoi dati non si possono confrontare con gli altri.",
    },
  ],
  "m3-l2": [
    {
      q: "P5 ha lavorato più lentamente con l’assistente. Il protocollo non prevede una regola di esclusione per questo caso. Che cosa fai?",
      options: [
        "Lo tengo nella tabella e analizzo il caso a parte",
        "Lo cancello: rovina la media",
        "Sostituisco il suo tempo con la media del gruppo",
      ],
      correct: 0,
      why: "Si può escludere qualcuno solo secondo una regola del protocollo. Un caso di fallimento spesso spiega meglio il risultato.",
    },
    {
      q: "Prima servivano 43 minuti, ora 28. Qual è la variazione?",
      options: ["15%", "35%", "54%"],
      correct: 1,
      why: "(43 − 28) / 43 ≈ 35%. Si divide per il valore «prima».",
    },
    {
      q: "Il tempo ora è 28 minuti con un obiettivo di 26 e una soglia di 34, ma le sviste sono salite al 18%. Qual è il verdetto?",
      options: [
        "Effetto parziale: il tempo sta tra l’obiettivo e la soglia",
        "Confermata: il tempo è sceso",
        "Respinta: una metrica di salvaguardia supera la sua soglia del 13%",
      ],
      correct: 2,
      why: "Le metriche di salvaguardia si verificano alla pari di quella principale. Più veloce ma con più sviste non è un beneficio.",
    },
    {
      q: "9 su 12 lodano le citazioni, 3 non si fidano della tabella. Che cosa conta di più per il rapporto?",
      options: [
        "Le lodi: sono di più",
        "Entrambi i temi, con la sfiducia analizzata a parte: spiega lo scarto dall’obiettivo",
        "Solo la sfiducia: le lodi non significano niente",
      ],
      correct: 1,
      why: "Le interviste spiegano i numeri. La sfiducia mostra perché i 26 minuti non sono stati raggiunti e che cosa correggere.",
    },
    {
      q: "Due parti della dichiarazione di novità sono confermate e la terza solo in parte. Come lo scrivi?",
      options: [
        "«Novità confermata»",
        "«Novità non confermata»",
        "Dico quali parti sono confermate e quale lo è solo in parte",
      ],
      correct: 2,
      why: "La dichiarazione si verifica parte per parte, e la conclusione non può andare oltre ciò che è stato confermato.",
    },
  ],
};
