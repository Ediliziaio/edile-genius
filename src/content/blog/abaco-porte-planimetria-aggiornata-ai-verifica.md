## Come capire se abaco porte e tavola aggiornata coincidono

Testo preparato con il supporto di strumenti di intelligenza artificiale. L'esempio e i codici di porta sono fittizi.

Per verificare se l’abaco porte coincide con una planimetria aggiornata, confronta le singole porte nei due sensi, non il totale delle righe. Parti da un abaco per singola occorrenza e da una tavola della stessa emissione. Per ogni sigla registra piano, posizione e riferimento al documento. Una porta è riconciliata solo quando ha una riga e un simbolo compatibili e senza alternative. L’IA può leggere e ordinare le evidenze; il confronto va fatto con regole verificabili e il tecnico decide come risolvere i casi aperti.

Il problema tipico non è trovare una porta in più. È vedere lo stesso totale sui due documenti e concludere che tutto torna. Se una porta è stata rinominata, una seconda è uscita dalla fase e una terza compare due volte, il totale può rimanere invariato. Il foglio continua a sembrare ordinato. L’errore emerge quando si cerca l’ubicazione di un pezzo o si inoltra al fornitore una voce non più associata a una posizione.

Questa verifica serve a chi riceve un nuovo PDF e deve capire se l’elenco operativo è ancora utilizzabile per il coordinamento. Non ricava misure dal disegno, non attribuisce prestazioni e non autorizza un ordine. Il risultato utile è un elenco breve di porte che tornano, porte da verificare e decisioni da far registrare nei documenti. Se devi invece controllare larghezze o altezze, c’è un metodo distinto per [verificare le misure di un elenco porte da IFC](https://edilizia.io/blog/elenco-porte-da-ifc-verifica-ai).

## Prima del confronto: stessa emissione, stesso perimetro

Metti da parte i due originali e registra data, revisione, tavola e perimetro. Ad esempio: abaco AP-02 revisione C, tavola A-13 revisione C, piano primo, sole porte nuove del lotto est. La lettera uguale è un indizio, non una conferma: due discipline possono usare progressivi diversi. In quel caso serve il riferimento alla consegna o alla trasmissione che associa gli elaborati. Se hai un abaco non datato e una pianta aggiornata arrivata via messaggio, la prima eccezione riguarda la coppia di file, non le singole porte.

Scrivi cosa escludi. Una porta esistente disegnata in grigio, un elemento da demolire o un richiamo riportato in un dettaglio non equivalgono a una nuova occorrenza da ordinare. Se l’abaco comprende più piani, non togliere le righe solo perché non le vedi nella tavola del primo: produci un sottoinsieme dichiarato e conserva la traccia del filtro. Lo stesso vale se in un PDF trovi sia la pianta generale sia un ingrandimento: l’ingrandimento può fornire evidenza aggiuntiva, ma non crea un secondo elemento.

Controlla poi come è costruito l’abaco. Una riga «T03, quantità 4» dice che esistono quattro esemplari di un tipo; non dice dove sono. Chiedi o esporta un elenco per occorrenza prima di tentare un abbinamento uno a uno. La [documentazione Autodesk sugli abachi Revit](https://www.autodesk.com/learn/ondemand/module/work-with-schedules-and-data/unit/2xKM8VfBJao0ZiS62j33Fo) mostra esplicitamente come il raggruppamento e l’opzione che elenca le singole istanze cambino la granularità. Non è un motivo per modificare l’abaco ufficiale: puoi creare un export di controllo con la granularità che ti serve.

## Sigla in pianta, tipo e identificativo non sono la stessa cosa

Tieni almeno tre concetti distinti: la sigla che leggi sulla tavola, il tipo che descrive un gruppo di porte e l’identificativo dell’oggetto, se hai un modello che lo espone. Un tipo può comparire più volte; la sigla può essere riutilizzata per piano o secondo una convenzione di studio. Prima di scegliere la chiave, verifica la legenda e la regola del progetto. Nel nostro esempio piano e sigla bastano per i casi ordinari, ma il settore e la posizione servono come riscontro e per le eccezioni.

Nel formato IFC, ad esempio, la [specifica buildingSMART di IfcDoor](https://standards.buildingsmart.org/IFC/RELEASE/IFC4_3/HTML/lexical/IfcDoor.htm) distingue **GlobalId** dall’attributo opzionale **Tag**, che è un’etichetta dell’istanza. Non trattare il Tag come un GlobalId, e non inventare un GlobalId quando hai soltanto due PDF. Se hai due esportazioni IFC, prima di usare gli identificativi in un confronto verifica su un campione se il flusso di esportazione li conserva fra le versioni. Anche un identificativo persistente non dimostra da solo che tutti i campi del fornitore siano invariati.

Conserva nella stessa riga la sigla grezza e un valore normalizzato separato. Puoi uniformare gli spazi se la convenzione lo permette; non sostituire automaticamente zero e lettera O, I e uno, oppure trattini che cambiano il significato. Se due sigle grezze diventano uguali dopo una pulizia, registra una collisione: significa che la regola ha perso informazione. Se il simbolo è visibile ma il codice non lo è, registra piano, zona e ritaglio, e lascia il codice non leggibile. Una cella vuota e uno zero non hanno lo stesso significato.

## Cosa far leggere all’IA e come confrontare i dati

Se puoi estrarre il testo dal PDF, parti dal testo nativo. Una sigla letta dal livello testuale va comunque collegata alla posizione grafica: un riferimento vago alla pagina non basta quando ne contiene trenta. Se la tavola è una scansione, usa OCR su ritagli che conservino il simbolo, il contesto vicino e una griglia o un asse riconoscibile. L’obiettivo non è far indovinare all’IA la pianta, ma produrre osservazioni che un collega possa rivedere senza rifare il lavoro dall’inizio.

Per ogni documento, estrai separatamente queste colonne: fonte e pagina; revisione; piano e settore; sigla grezza; sigla normalizzata; riferimento al ritaglio; nota sul contesto; stato di leggibilità. Dove possibile conserva anche l’ID di riga sorgente e l’ID del ritaglio. Non dare subito al modello il compito di fondere i documenti: se vede la corrispondenza che ci si aspetta, può colmare un campo ambiguo con il dato dell’altro file. Una proposta apparentemente ragionevole diventa così impossibile da controllare.

Solo dopo l’estrazione confronta con una regola semplice, anche in un foglio di calcolo. Raggruppa per chiave concordata, verifica quante righe e quante osservazioni hai per ogni chiave e accoppia solo i casi con una corrispondenza per lato e posizione compatibile. Elenca separatamente le chiavi solo in abaco, solo in tavola e quelle con più candidati. Le coppie esatte si verificano in pochi secondi se hai conservato i riferimenti; quelle non esatte richiedono un’azione, non una percentuale di fiducia.

Un’istruzione utile per la sola estrazione è: «Riporta la sigla come appare, con pagina, posizione e riferimento all’immagine; indica non leggibile se non puoi distinguere i caratteri; non ricavare informazioni dall’altro documento». Una seconda richiesta può riassumere le anomalie, senza cambiare i campi. Tieni prima una copia dell’output grezzo. Se usi un servizio esterno, lavora solo su elaborati che puoi caricare e limita i ritagli ai dati necessari, secondo le regole del progetto. Il collaudo si può fare interamente con disegni simulati.

## Prova ripetibile: sei righe da entrambe le parti

Prendi questo esempio inventato. L’abaco AP-02 C riporta sei occorrenze: P-11, P-12, P-13, P-14, P-15 e P-16. La tavola A-13 C mostra P-11 vicino all’asse B2, P-12 vicino al vano scala, P-14 in C2, un secondo P-14 in C5, P-17 in D3 e una porta vicino all’archivio con la sigla coperta da una nuvola di revisione. Conta sei simboli e sei righe. Non annotare «tutto confermato»: per ora non sai attribuire quattro righe.

P-11 e P-12 si riconciliano: la chiave è univoca su entrambi i documenti e la posizione coincide con quella attesa. P-14 resta con due candidati. Se la riga dell’abaco indica C2, hai un ottimo riscontro, ma finché il doppio simbolo non è chiarito non assegnare d’ufficio P-14 al primo e una nuova sigla al secondo. P-17 è una sigla aggiuntiva in tavola. Anche se si trova vicino al punto in cui qualcuno ricorda P-16, la vicinanza non autorizza una rinumerazione.

P-13, P-15 e P-16 risultano non ritrovate per codice nella tavola letta. Quella accanto all’archivio resta un’osservazione senza codice. Scrivi «non trovata nella vista analizzata», non «eliminata»: una porta potrebbe stare fuori dal ritaglio oppure essere nascosta da un filtro o da una simbologia. Nella verifica iniziale hai **2 coppie confermate su 6 righe**, **4 righe d’abaco da chiarire** e **4 osservazioni di pianta non riconciliate**. Gli ultimi due numeri non vanno sommati come se fossero otto porte distinte: possono riferirsi alle stesse occorrenze.

Supponi poi che, nel caso inventato, il progettista emetta una tavola D e un abaco D: chiarisce che C5 è P-15, documenta che P-16 è diventata P-17 e che la porta dell’archivio è P-13. A quel punto non sovrascrivere semplicemente la tabella C. Conserva il registro preliminare e verifica da capo gli originali D. Se anche P-14 ora compare unicamente in C2 e le altre sigle sono coerenti, puoi chiudere il confronto D motivando ogni eccezione. Senza quei nuovi riscontri, nessuna di queste correzioni sarebbe dimostrata.

## Quando fermarsi e cosa chiedere a chi firma l’elaborato

Fermati se il set degli elaborati non è identificabile, se l’abaco è per tipo e non per occorrenza o se le tavole non coprono l’area considerata. In questi casi una nuova estrazione produce più righe, ma non più evidenza. Risolvi prima il problema alla fonte. Se invece l’incertezza è circoscritta, prosegui sulle coppie univoche e tieni separate le occorrenze sospese. La differenza aiuta l’ufficio a non rallentare tutto, senza trasformare una lista parziale in una lista pronta per l’ordine.

A chi ha emesso il disegno manda una domanda che si possa risolvere. Invece di «Non torna l’abaco», scrivi: «Nella tavola A-13 C, piano primo, P-14 compare ai riferimenti C2 e C5; l’abaco AP-02 C ne indica una. Quale sigla va associata a C5 e in quale emissione risulterà la correzione?». Allega solo i ritagli necessari, con assi o riferimenti leggibili. Se la risposta è informale, riportala come indicazione ricevuta, non come tavola revisionata. Il registro deve dire chi conferma la fonte, non solo chi ha trascritto.

Una conferma valida per la riconciliazione non scioglie automaticamente le questioni d’ordine. La distinta può richiedere verso di apertura, mano, passaggio, tipo di telaio, accessori, classificazioni o verifiche in cantiere che qui non abbiamo fatto. Se un campo ricade su una verifica specialistica, mantieni il suo processo separato. Puoi vedere una P-11 in entrambe le fonti e avere comunque un conflitto fra le quote in due dettagli. Per quel caso serve un controllo delle quote documentate, non una lettura a scala della tavola senza prima aver verificato [come controllare la scala di un PDF](https://edilizia.io/blog/scala-planimetria-pdf-ai-quote-verifica).

## Come valutare la prova senza confondere lettura e approvazione

Per il primo test tieni una piccola tabella di esiti noti: una coppia esatta, un duplicato, una sigla presente da un solo lato e una sigla illeggibile. Aggiungi un simbolo riportato anche in un dettaglio per vedere se il flusso lo conta due volte. Fai eseguire il confronto una prima volta senza IA e salva gli esiti attesi. Poi prova l’estrazione assistita sugli stessi file; annota corrispondenze confermate correttamente, falsi positivi e anomalie lasciate aperte. Misura il tempo totale includendo i controlli manuali, se l’obiettivo è capire se ne vale la pena.

Un flusso che chiude sei righe in un minuto non va bene se accoppia P-17 alla P-16 senza prova. Uno che restituisce due coppie, segnala il doppio P-14 e rimanda la porta dell’archivio alla lettura manuale ha lasciato una traccia verificabile. Prova anche una scansione più scura o una sigla con un carattere ambiguo: il risultato atteso non è che l’IA indovini meglio, ma che si fermi proprio dove la fonte non basta. Non trasformare il risultato del caso simulato in una promessa di precisione valida su ogni progetto.

Il registro finale può stare in un foglio: emissione, piano, sigla, riferimenti ai due documenti, esito, motivo e prossimo passo. Chi riceve il foglio deve poter ricostruire una coppia e vedere perché una seconda è ancora sospesa. Se deve scrivere al progettista, avrà il punto esatto da chiedere; se deve preparare la fase successiva con il fornitore, saprà quali verifiche restano separate. La qualità del controllo non sta nella lista più lunga, ma nella possibilità di ripetere l’abbinamento e ottenere lo stesso risultato dalla stessa emissione.

## Come riaprire il controllo alla revisione successiva

Quando arriva una nuova emissione, separa ciò che è cambiato da ciò che è solo stato ristampato. Registra le coppie che avevi verificato, ma non portarle nella nuova tabella come conferme già acquisite. Se la porta prima in C2 ora compare in una pianta di un altro lotto, controlla il perimetro e il riferimento alla revisione: non basta che la sigla sia rimasta P-14. Per confronti ricorrenti conserva una colonna «esito precedente» che evidenzi i cambi, distinta dallo stato verificato oggi.

Scegli inoltre come consegnare l’elenco ai destinatari. Chi deve aggiornare l’abaco ha bisogno dei riferimenti originali e del motivo dell’anomalia. Chi organizza il sopralluogo può usare un estratto delle posizioni da controllare, purché non perda la revisione e lo stato. Chi prepara l’ordine non dovrebbe ricevere in automatico tutta la tabella di lavoro come distinta definitiva. Se ne condividi una copia, esplicita quali righe sono fuori dal confronto e quali sono ancora in verifica. In questo modo chi apre il foglio in un secondo momento non scambia una riga compilata per un dato già approvato.

## Domande frequenti sul confronto tra abaco porte e pianta

**Basta verificare l’abaco nel modello BIM?** No, se l’obiettivo è controllare ciò che è stato effettivamente trasmesso in tavola. Il modello è una fonte preziosa, ma vista, filtri ed export possono differire. Verifica sia la lista di controllo sia la tavola dell’emissione che sarà usata da chi deve coordinare il lavoro.

**Se le sigle coincidono, posso considerarle pronte per l’ordine?** No. Una corrispondenza conferma il legame fra riga e posizione nel perimetro verificato. L’ordine richiede i documenti e le approvazioni di progetto applicabili, oltre ai dati del prodotto e ai controlli dimensionali che il confronto delle sigle non svolge.

**Serve sempre un IFC?** No. Due PDF leggibili e correttamente abbinati possono bastare per la riconciliazione delle sigle. Un export strutturato è utile per distinguere istanze e tipi o per ridurre la trascrizione. Se l’unica fonte è una pianta senza codici leggibili, l’IA non può sostituire un elaborato che li riporti.
