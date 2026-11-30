export interface SectorWorkflow {
  title: string;
  introduction: string;
  inputs: string[];
  steps: { title: string; detail: string }[];
  checks: string[];
  faqs: { q: string; a: string }[];
}

/** Practical, sector-specific examples. No customer cases or promised results. */
export const sectorWorkflows: Record<string, SectorWorkflow> = {
  'serramentisti-infissi': {
    title: 'Dalla richiesta di infissi a una scheda pronta per lo showroom',
    introduction: 'Il primo progetto può partire dalle richieste di sostituzione finestre. L’obiettivo è consegnare allo showroom una scheda leggibile, con ciò che il cliente ha comunicato e ciò che il tecnico deve ancora verificare. L’AI organizza le informazioni; rilievo, configurazione e ordine restano responsabilità del team.',
    inputs: ['Comune, piano e condizioni di accesso all’immobile.', 'Numero delle aperture, foto associate a ogni vano e misure dichiarate dal cliente.', 'Materiale richiesto, finitura, apertura e accessori da discutere.', 'Presenza di cassonetti, oscuranti, opere murarie e smaltimento.', 'Catalogo, listino identificato e condizioni di posa approvati dall’azienda.'],
    steps: [
      { title: 'Raccolta', detail: 'Una richiesta per tre finestre diventa una pratica con tre aperture identificabili. Una fotografia del soggiorno non viene attribuita automaticamente alla camera. I dati mancanti restano vuoti e alimentano le domande per il richiamo.' },
      { title: 'Preparazione del sopralluogo', detail: 'Lo showroom riceve foto, preferenze e punti aperti. Le misure comunicate dal cliente sono marcate come indicative. Il calendario distingue una disponibilità proposta da un appuntamento effettivamente confermato dal referente.' },
      { title: 'Bozza e passaggio alla posa', detail: 'Dopo il rilievo verificato si prepara la bozza usando i prodotti ammessi e le regole di prezzo definite. Il responsabile controlla inclusioni, esclusioni e versione del documento. Solo la configurazione approvata può essere usata per l’ordine.' },
    ],
    checks: ['Nessuna misura ricavata da una foto diventa una quota per la produzione.', 'Il render è una proposta visiva, affiancata ai riferimenti reali di prodotto.', 'Le prestazioni dichiarate provengono dai documenti della configurazione scelta.', 'Offerta e ordine riportano gli stessi riferimenti alle aperture e alla revisione approvata.'],
    faqs: [{ q: 'Una fotografia è sufficiente per ordinare i nuovi infissi?', a: 'Serve per preparare la richiesta, ma non sostituisce il rilievo e i controlli tecnici. La scheda deve rendere riconoscibili misure indicative, dati verificati e configurazione confermata.' }, { q: 'Come provare l’AI prima di collegarla agli ordini?', a: 'Con richieste di esempio che includano foto mancanti, misure discordanti e accessori non presenti a catalogo. Il team verifica che i dubbi vengano segnalati prima di usare il sistema su una commessa.' }],
  },
  'cartongessisti-finiture': {
    title: 'Preparare una richiesta di pareti, controsoffitti e finiture',
    introduction: 'Per le finiture il rischio è descrivere due lavorazioni diverse con la stessa voce generica. Una parete, un controsoffitto e una veletta richiedono informazioni differenti. Un flusso AI utile raccoglie il perimetro, conserva le richieste del cliente e prepara i punti da chiarire prima della quotazione.',
    inputs: ['Foto e riferimenti degli ambienti coinvolti.', 'Superfici e altezze indicate, con origine e stato di verifica.', 'Tipo di lavorazione: parete, controparete, controsoffitto o elemento decorativo.', 'Richieste relative a impianti, botole, illuminazione e finitura finale.', 'Schede dei sistemi ammessi e voci del listino aziendale.'],
    steps: [
      { title: 'Separare le lavorazioni', detail: 'La richiesta “rifare il soggiorno” viene divisa in attività riconoscibili: eventuale demolizione, nuova struttura, lastre, punti luce e finitura. L’AI non completa automaticamente con materiali o prestazioni non indicati.' },
      { title: 'Preparare il confronto', detail: 'Una bozza può presentare alternative estetiche e riepilogare le differenze. Il render aiuta a discutere forme e proporzioni; non dimostra l’idoneità tecnica del sistema né risolve le interferenze con gli impianti.' },
      { title: 'Confermare la proposta', detail: 'Il referente verifica quantità, condizioni del supporto, accessi e confini tra le squadre. Le richieste arrivate dopo il sopralluogo diventano revisioni riconoscibili, evitando che una foto inviata in chat sostituisca silenziosamente una voce approvata.' },
    ],
    checks: ['Distinguere superfici indicate dal cliente e quantità rilevate.', 'Collegare eventuali requisiti prestazionali al sistema verificato dal tecnico.', 'Specificare chi esegue impianti, rasatura, pittura e smaltimento.', 'Conservare le alternative scartate e la versione scelta dal committente.'],
    faqs: [{ q: 'Il render AI definisce come costruire il controsoffitto?', a: 'È una rappresentazione illustrativa. Struttura, fissaggi, materiali e compatibilità con gli impianti devono essere definiti e verificati dalle figure competenti.' }, { q: 'Qual è un primo processo adatto a una squadra di finiture?', a: 'La raccolta delle richieste prima del sopralluogo: ambienti, foto, lavorazioni e informazioni mancanti. Si può valutarne la completezza senza autorizzare acquisti o lavorazioni automatiche.' }],
  },
  'grandi-aziende-general-contractor': {
    title: 'Portare una revisione dal documento alla commessa corretta',
    introduction: 'Per un general contractor l’AI diventa utile quando riduce i passaggi ambigui tra documenti, acquisti e squadre. Il progetto iniziale può riguardare un solo flusso: classificare i documenti ricevuti, riconoscere la revisione e preparare il confronto con quanto era stato approvato.',
    inputs: ['Codice commessa, lotto e ambito della lavorazione.', 'Elenco dei documenti attesi e archivio delle revisioni approvate.', 'Referenti di progettazione, acquisti, cantiere e subappaltatori.', 'Stati ammessi: ricevuto, da verificare, approvato, superato.', 'Regole di accesso e destinatari delle comunicazioni.'],
    steps: [
      { title: 'Identificare il documento', detail: 'Un nuovo elaborato viene associato alla commessa e confrontato con il registro. Se mancano codice o revisione, il sistema apre una verifica. Il nome del file non è una prova sufficiente che il documento sia quello definitivo.' },
      { title: 'Preparare le differenze', detail: 'L’AI può evidenziare parti cambiate e predisporre un riepilogo con i riferimenti alle fonti. Le differenze rilevate devono essere ricontrollabili nel documento originale, soprattutto quando toccano quantità, specifiche e condizioni di fornitura.' },
      { title: 'Distribuire dopo l’approvazione', detail: 'La versione approvata viene resa disponibile ai destinatari previsti. Un riepilogo automatico non costituisce autorizzazione a ordinare, lavorare o modificare un contratto. Il registro conserva chi ha approvato e quali documenti sono diventati superati.' },
    ],
    checks: ['Conservare il collegamento tra ogni sintesi e il documento di origine.', 'Impedire che una revisione superata torni in uso con un caricamento successivo.', 'Definire chi può approvare e chi può soltanto consultare.', 'Provare errori di commessa, file duplicati e interruzioni nella consegna ai destinatari.'],
    faqs: [{ q: 'L’AI può approvare una variante contrattuale?', a: 'Il flusso descritto prepara documenti e confronti. Valutazione degli effetti e approvazione spettano ai responsabili designati; l’automazione non attribuisce poteri di firma.' }, { q: 'Come misurare la prova iniziale?', a: 'Usando un insieme di documenti rappresentativo e registrando associazioni corrette, verifiche necessarie, tempo di revisione e consegne completate. Il numero di sintesi generate, da solo, non misura l’affidabilità del processo.' }],
  },
  'piccole-imprese': {
    title: 'Un registro unico per le richieste che arrivano in ufficio',
    introduction: 'Una piccola impresa può iniziare da telefonate e messaggi che oggi finiscono in appunti diversi. Il risultato da cercare è una richiesta assegnata a una persona, con dati sufficienti e un passo successivo chiaro. Non serve automatizzare contemporaneamente tutta l’azienda.',
    inputs: ['Servizi e zone effettivamente coperti dall’impresa.', 'Campi minimi per classificare una nuova richiesta.', 'Referente dell’ufficio e modalità di passaggio al tecnico.', 'Regole del calendario e tempi di richiamo concordati internamente.', 'Elenco dei casi che richiedono subito un intervento umano.'],
    steps: [
      { title: 'Raccogliere senza perdere il contesto', detail: 'La chiamata per un bagno viene registrata con indirizzo, disponibilità e descrizione dell’intervento. Foto e messaggi successivi restano nella stessa pratica. Il sistema verifica i possibili duplicati senza unire automaticamente clienti che hanno soltanto un nome simile.' },
      { title: 'Assegnare il lavoro', detail: 'L’ufficio riceve la scheda e vede chi deve ricontattare il cliente. Una richiesta incompleta resta riconoscibile. Urgenze, reclami e domande tecniche seguono le regole di passaggio alla persona competente, senza promesse automatiche sui tempi di intervento.' },
      { title: 'Chiudere il passaggio', detail: 'Il processo termina con un esito verificabile: richiamo eseguito, appuntamento confermato o richiesta fuori ambito. “Messaggio inviato” e “cliente contattato” sono stati differenti. Questa distinzione permette di capire dove si accumula il lavoro.' },
    ],
    checks: ['Assegnare ogni richiesta e definire chi controlla la coda.', 'Prevedere un’alternativa quando calendario o notifiche non rispondono.', 'Non inviare prezzi e condizioni non approvati.', 'Contare richieste complete e correzioni, includendo il tempo dell’ufficio.'],
    faqs: [{ q: 'Da dove partire se l’impresa usa ancora fogli e WhatsApp?', a: 'Da un unico passaggio, come le nuove richieste. Si concordano campi, responsabile e stati del lavoro; poi si prova il flusso prima di collegarlo agli altri strumenti.' }, { q: 'L’agente AI sostituisce la valutazione del titolare?', a: 'Può preparare e organizzare le informazioni. Scelta dei lavori, priorità, prezzi e condizioni restano decisioni dell’impresa secondo le responsabilità definite nel progetto.' }],
  },
  'imprese-edili-generali': {
    title: 'Dalla richiesta di lavori al perimetro del preventivo',
    introduction: 'Per un’impresa edile generale una buona raccolta iniziale evita di confrontare offerte che comprendono lavorazioni diverse. L’AI può ordinare documenti, richieste e dubbi per preparare il sopralluogo e una bozza di perimetro da verificare con il responsabile della commessa.',
    inputs: ['Immobile, locali e parti dell’intervento interessate.', 'Descrizione delle opere richieste e documenti già disponibili.', 'Foto associate agli ambienti e vincoli di accesso conosciuti.', 'Attività comprese, escluse o affidate ad altre imprese.', 'Listini approvati e riferimenti delle versioni di computo.'],
    steps: [
      { title: 'Organizzare le fonti', detail: 'Richieste verbali, planimetrie e foto vengono mantenute distinguibili. Il sistema segnala quando un dato del cliente contraddice un documento o quando manca una misura. Non trasforma un’ipotesi in una quantità approvata per colmare una voce vuota.' },
      { title: 'Preparare la bozza', detail: 'Le lavorazioni vengono collegate alle fonti di prezzo ammesse. Importi, quantità e unità di misura devono poter essere verificati con formule e riferimenti leggibili. Le voci senza corrispondenza restano aperte per il tecnico.' },
      { title: 'Gestire i cambiamenti', detail: 'Una nuova richiesta dopo il sopralluogo viene confrontata con la versione precedente. La bozza evidenzia variazioni di perimetro, documenti coinvolti e decisioni necessarie. L’impresa approva prima di inviare la proposta al committente o fare un ordine.' },
    ],
    checks: ['Separare stima indicativa, computo e offerta commerciale.', 'Controllare demolizioni, smaltimento e ripristini senza considerarli inclusi per default.', 'Indicare i lavori affidati ad altri e i punti di coordinamento.', 'Tenere riconoscibili offerte approvate, varianti e dati ancora da rilevare.'],
    faqs: [{ q: 'L’AI può creare un computo da documenti incompleti?', a: 'Può organizzare una bozza e indicare le informazioni mancanti. Non deve inventare quantità o prezzi per presentare un documento apparentemente completo.' }, { q: 'Come evitare che una variante si perda nei messaggi?', a: 'Associandola alla commessa e alla revisione precedente, con una descrizione di ciò che cambia e un responsabile dell’approvazione prima dell’invio.' }],
  },
  'progettisti-studi-tecnici': {
    title: 'Preparare confronti documentali senza perdere le fonti',
    introduction: 'Uno studio tecnico può partire da documenti già approvati e da un’attività ripetitiva, come preparare un riepilogo delle richieste del committente. Il sistema deve aiutare a ritrovare il passaggio originale, distinguendo ciò che è scritto da una proposta generata dal modello.',
    inputs: ['Elenco dei documenti utilizzabili e relative revisioni.', 'Richieste del committente con data e riferimento al progetto.', 'Modelli di relazione e convenzioni di nomenclatura dello studio.', 'Criteri per associare fonti, elaborati e punti aperti.', 'Responsabili della revisione e regole di accesso ai fascicoli.'],
    steps: [
      { title: 'Definire il perimetro', detail: 'Una relazione non viene costruita indistintamente su tutti i file disponibili. Lo studio seleziona fonti e revisione di riferimento. Documenti superati o di un altro incarico devono essere riconosciuti prima dell’elaborazione.' },
      { title: 'Preparare una bozza controllabile', detail: 'Le sintesi riportano i riferimenti ai documenti di origine. Il modello deve segnalare le domande senza risposta. Quando si confrontano revisioni, il testo prodotto è un supporto alla lettura, non la prova che tutte le differenze siano state individuate.' },
      { title: 'Revisionare e archiviare', detail: 'Il professionista controlla i passaggi rilevanti e approva il documento. L’archivio conserva fonti, osservazioni e revisione consegnata. Un render illustrativo viene tenuto distinto dagli elaborati tecnici che descrivono il progetto.' },
    ],
    checks: ['Verificare ogni riferimento prima di usarlo in una relazione.', 'Lasciare esplicite incertezze e informazioni mancanti.', 'Non attribuire al modello verifiche tecniche o normative non svolte.', 'Separare immagini illustrative, bozze e documenti approvati.'],
    faqs: [{ q: 'L’AI può verificare da sola la conformità di un progetto?', a: 'Questo servizio non trasferisce al modello la responsabilità del professionista. L’AI può predisporre materiali e controlli preparatori; la verifica deve seguire il metodo e le competenze richiesti per l’incarico.' }, { q: 'Quale risultato chiedere alla prima prova?', a: 'Una bozza con riferimenti verificabili, casi senza risposta chiaramente segnalati e un tempo di revisione misurato. La qualità va valutata sul fascicolo reale dello studio.' }],
  },
  'impianti-elettrici': {
    title: 'Dalla chiamata alla scheda di intervento dell’elettricista',
    introduction: 'Per un’impresa di impianti elettrici l’AI può raccogliere le richieste e consegnarle al referente con il contesto necessario. Il flusso deve distinguere una domanda commerciale, un’assistenza e una situazione da passare subito a una persona, senza fornire diagnosi o istruzioni operative automatiche.',
    inputs: ['Indirizzo, recapito e disponibilità della persona da contattare.', 'Tipo di richiesta: nuovo impianto, modifica, assistenza o manutenzione.', 'Descrizione del problema riportata dal cliente, conservata come dichiarazione.', 'Documenti dell’intervento precedente, se già disponibili e pertinenti.', 'Regole di priorità, reperibilità e passaggio al tecnico.'],
    steps: [
      { title: 'Classificare la richiesta', detail: 'Il sistema raccoglie cosa chiede il cliente e apre una scheda. Non deduce la causa tecnica di un guasto da una conversazione o da una fotografia. Le segnalazioni fuori ambito vengono inoltrate secondo le procedure definite dall’impresa.' },
      { title: 'Preparare il tecnico', detail: 'La scheda riunisce recapito, indirizzo, descrizione e documenti disponibili. L’AI può predisporre un elenco di informazioni da confermare. Disponibilità proposta, presa in carico e appuntamento confermato restano stati separati.' },
      { title: 'Raccogliere il consuntivo', detail: 'Dopo l’intervento una nota del tecnico può diventare una bozza di rapportino. Materiali, ore e attività vengono verificati dall’operatore prima della conferma. Eventuali documenti tecnici seguono il processo di redazione e controllo dell’impresa.' },
    ],
    checks: ['Non trasformare le parole del cliente in una diagnosi certificata.', 'Non fornire indicazioni automatiche per operare su un impianto.', 'Verificare destinatario e priorità delle richieste inoltrate.', 'Conservare autore, data e revisione del rapportino confermato.'],
    faqs: [{ q: 'L’agente AI può diagnosticare un guasto elettrico?', a: 'Nel flusso descritto raccoglie la segnalazione e la passa al referente. Diagnosi e indicazioni operative sono affidate al personale competente secondo le procedure dell’impresa.' }, { q: 'Come evitare rapportini compilati con dati inventati?', a: 'Usando le informazioni fornite dal tecnico, lasciando aperti i campi mancanti e chiedendo la verifica di ore, materiali e lavorazioni prima della conferma.' }],
  },
};
