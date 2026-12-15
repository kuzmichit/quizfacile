Algoritmo del quiz per la patente

## 1. Preparazione delle domande

Crea un archivio di domande. Ogni domanda deve contenere:

ID della domanda.

Testo della domanda.

Percorso dell'immagine, se presente.

Risposta corretta.

## 2. Inizializzazione del quiz

Quando l'utente avvia il quiz:

Selezionare le domande da utilizzare.

Mescolare l'ordine delle domande (se previsto).

Impostare il contatore della domanda a 0.

Impostare il punteggio a 0.

Impostare il tempo iniziale.

Visualizzare la prima domanda.

 # 3. Visualizzazione della domanda

Creare una funzione che:

Recupera la domanda corrente dall'array.

Visualizza il testo.

Controlla se è presente un'immagine.

Se presente, visualizza l'immagine.

Genera le risposte Vero/Falso.

Aggiorna il numero della domanda.

# 4. Selezione della risposta

Quando l'utente seleziona Vero o Falso:

Recuperare la risposta selezionata.

Confrontarla con la risposta corretta.

Se corretta, incrementare il punteggio.

Se errata, registrare l'errore.

Impedire che l'utente possa rispondere nuovamente alla stessa domanda.

Passare alla domanda successiva.

# 5. Fine del quiz

Quando non ci sono più domande:

Fermare il timer.

Calcolare il risultato.

Contare le risposte corrette.

Contare le risposte errate.

Visualizzare il risultato finale.

Stabilire se il quiz è superato oppure non superato.

# 6. Possibilità di ripetere il quiz

Quando l'utente clicca su Riprova:

Azzerare il punteggio.

Azzerare il contatore.

Resettare il timer.

Rimescolare le domande.

Avviare un nuovo quiz.