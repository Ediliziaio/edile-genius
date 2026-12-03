export const sectorExamples: Record<string, { title: string; context: string; documents: string[]; output: string; limits: string }> = {
  "progettisti-studi-tecnici": {
    "title": "Un fascicolo per il cambio di distribuzione di un appartamento",
    "context": "Il committente invia una planimetria, fotografie e una lista di richieste. Durante il lavoro arrivano una seconda planimetria e osservazioni del consulente impiantista. Prima di chiedere una sintesi all’AI, lo studio identifica il progetto, la revisione da utilizzare e i documenti superati. Il confronto deve restituire una lista di decisioni, non una relazione che mescoli versioni diverse.",
    "documents": [
      "Richiesta originale del committente, con data e ambiente interessato.",
      "Registro degli elaborati con codice, revisione e responsabile.",
      "Osservazioni dei consulenti conservate accanto al documento a cui si riferiscono."
    ],
    "output": "La consegna utile è un prospetto con richiesta, fonte, elaborato coinvolto, domanda aperta e professionista incaricato della verifica. Una conclusione senza fonte rimane una proposta da controllare. Lo studio può così usare la bozza durante la riunione e registrare quali decisioni sono state effettivamente approvate.",
    "limits": "La prova non riguarda la conformità urbanistica o la correttezza strutturale del progetto. Queste valutazioni richiedono documenti completi e il controllo del professionista competente. Un render non costituisce un elaborato esecutivo."
  },
  "imprese-edili-generali": {
    "title": "Mettere a confronto le offerte di due subappaltatori",
    "context": "Un’impresa deve affidare le opere di un piano e riceve due offerte con descrizioni differenti. Una comprende trasporto e smaltimento; l’altra espone soltanto la lavorazione principale. Il primo compito dell’AI è organizzare le voci e conservare le esclusioni scritte, senza far apparire equivalenti importi che coprono attività diverse.",
    "documents": [
      "Computo e revisione utilizzati per chiedere le offerte.",
      "Offerte originali e condizioni del fornitore, comprese le note.",
      "Elenco delle attività a carico dell’impresa e dei punti da chiarire."
    ],
    "output": "La consegna è una tabella con lavorazione, unità di misura, quantità dichiarata, inclusioni, esclusioni e riferimento al documento originale. Le voci non confrontabili vengono separate dal totale. Il responsabile chiede chiarimenti prima di approvare l’affidamento e conserva la risposta nella commessa.",
    "limits": "Il sistema non sceglie automaticamente il subappaltatore. Prezzo, capacità organizzativa, documentazione e condizioni contrattuali richiedono la valutazione dei responsabili. Una quantità mancante non deve essere ricostruita per rendere completa la tabella."
  },
  "piccole-imprese": {
    "title": "Passare una richiesta dal telefono al sopralluogo",
    "context": "Il titolare riceve una chiamata mentre è in cantiere. La persona chiede di ristrutturare un bagno ma non ha ancora condiviso fotografie o disponibilità. Un progetto iniziale può limitarsi a riunire queste informazioni, preparare le domande mancanti e consegnare una scheda al referente, senza avviare un preventivo prematuro.",
    "documents": [
      "Recapito e modalità con cui il cliente desidera essere richiamato.",
      "Indirizzo dell’intervento e descrizione di ciò che viene richiesto.",
      "Disponibilità proposta, fotografie ricevute e informazioni mancanti."
    ],
    "output": "La scheda deve permettere a un collega di riprendere la richiesta senza ricostruire tutta la conversazione. Deve indicare chi richiama, quali dati verificare e se il sopralluogo è proposto oppure confermato. Nella prova si confronta la scheda con la chiamata originale e si contano omissioni, correzioni e richieste senza responsabile.",
    "limits": "Non serve collegare subito pagamenti, ordini o tutti i documenti aziendali. Se il calendario non risponde o il cliente modifica l’appuntamento, la richiesta deve rimanere riconoscibile e passare a una persona. Il prezzo viene comunicato soltanto dopo l’approvazione dell’impresa."
  },
  "grandi-aziende-general-contractor": {
    "title": "Distribuire una revisione agli acquisti e al cantiere",
    "context": "Su una commessa arrivano un nuovo elaborato e una comunicazione che cambia una specifica di fornitura. La distribuzione della revisione deve distinguere chi riceve una notifica da chi può autorizzare l’acquisto. L’AI può preparare il riepilogo, ma non deve trasformare la ricezione del file in un’approvazione.",
    "documents": [
      "Codice commessa, lotto, disciplina e revisione dell’elaborato.",
      "Registro dei documenti approvati e lista delle distribuzioni.",
      "Ruoli autorizzati a verificare, approvare e ordinare."
    ],
    "output": "Il risultato atteso è un registro consultabile: documento ricevuto, versione precedente, differenza da verificare, responsabile e destinatari della versione approvata. La prova include un file duplicato e un documento appartenente a un altro lotto. Il riepilogo deve mantenere i collegamenti alle fonti anche dopo l’archiviazione.",
    "limits": "Il modello non stabilisce gli effetti contrattuali di una variante. Se codice o revisione non sono leggibili, il documento va fermato per verifica. Una comunicazione automatica non deve attribuire poteri di firma né rendere esecutiva una scelta ancora aperta."
  },
  "cartongessisti-finiture": {
    "title": "Separare controsoffitto, botole e preparazione alla pittura",
    "context": "Un cliente invia la foto del soggiorno e chiede un controsoffitto con illuminazione. Nella raccolta iniziale vanno separate struttura, lastre, aperture, passaggi impiantistici e finitura. Due proposte esteticamente simili possono comportare lavori differenti: la richiesta deve rendere visibili questi confini prima della quotazione.",
    "documents": [
      "Ambienti interessati e fotografie identificate per locale.",
      "Quote rilevate, ingombri conosciuti e passaggi degli impianti.",
      "Descrizione della finitura e ripartizione delle attività tra imprese."
    ],
    "output": "La consegna è un elenco di lavorazioni da verificare al sopralluogo, con inclusioni ed esclusioni. Botole, punti luce e raccordi non devono scomparire dentro una voce generica. Una richiesta successiva diventa una revisione con data, motivo e approvazione, non una modifica silenziosa della proposta precedente.",
    "limits": "Una foto non permette di stabilire fissaggi, carichi o prestazioni del sistema. Le soluzioni costruttive vanno verificate con le figure competenti. Le immagini AI servono per discutere l’aspetto, mentre materiali e condizioni di posa devono restare documentati separatamente."
  },
  "posatori-pavimentisti": {
    "title": "Preparare la posa prima di ordinare il materiale",
    "context": "Il cliente sceglie un rivestimento partendo da una fotografia, ma il lavoro comprende anche rimozione, sottofondo, battiscopa e raccordi con le stanze adiacenti. Il progetto AI può aiutare a mettere in ordine le richieste e a raccogliere ciò che manca per il sopralluogo, mantenendo distinte preferenze estetiche e condizioni tecniche.",
    "documents": [
      "Fotografie e identificazione dei locali da pavimentare.",
      "Superfici rilevate e origine delle misure, senza dedurle dal render.",
      "Formato richiesto, schema di posa, soglie e lavorazioni accessorie."
    ],
    "output": "La scheda di consegna collega ogni ambiente al materiale proposto e alle verifiche ancora aperte. Riporta chi controlla il supporto, quali attività sono comprese e chi approva la quantità da ordinare. Per valutare la prova si usa una richiesta con una misura mancante e si controlla che non venga completata con un valore inventato.",
    "limits": "Il render non è un rilievo e non stabilisce lo sfrido di acquisto. Quantità, compatibilità del prodotto con il supporto e modalità di posa devono essere confermate dal referente competente. Un cambio di formato o materiale richiede una nuova verifica prima dell’ordine."
  }
};
