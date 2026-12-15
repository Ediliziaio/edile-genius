## In breve

Per archiviare le foto di cantiere con l’AI, fai proporre una didascalia e una categoria, ma lega ogni foto a una commessa scelta da chi la carica o confermata da chi la controlla. Conserva l’originale e il riferimento alla fonte. Se dalla foto non si distingue il locale, se la fase è incerta o se non è chiaro quando è stata scattata, lascia questi campi da verificare. Una didascalia plausibile non basta a dimostrare dove sia stata ripresa la scena.

Il punto di partenza più semplice è un fascicolo consultabile dall’ufficio: una persona seleziona il cantiere, carica alcune immagini, verifica le etichette proposte e può tornare allo scatto originale. Non partire da un flusso che chiude una lavorazione, aggiorna lo stato di avanzamento o invia le foto al cliente. Per queste azioni servono controlli diversi da quelli necessari per rendere una foto facile da ritrovare.

## Decidi cosa deve risolvere l’archivio

Scegli una domanda concreta a cui oggi rispondi con fatica. Per esempio: «Dov’è la foto della parete del bagno del piano uno, prima che venisse chiusa?». Una risposta utile non è una lista di immagini che somigliano a una parete. È una foto con il cantiere e il locale verificati, una breve descrizione di quello che mostra e un percorso per aprire il file che la squadra aveva consegnato.

Nelle ristrutturazioni, più appartamenti possono avere bagni quasi identici. Le foto di due lavori diversi possono essere scattate lo stesso giorno dallo stesso tecnico, con lo stesso telefono. Tag come bagno, cartongesso o impianto possono essere utili per cercare all’interno di un fascicolo, ma sono indizi deboli per scegliere il fascicolo. Se il caricamento comincia con una selezione esplicita della commessa, il modello non deve risolvere quel problema visivo.

Prima della prova, concorda un lessico corto. Per esempio: quadro d’insieme, dettaglio, materiale consegnato, stato prima della chiusura, condizione da rivedere. Tieni soltanto categorie che cambiano dove o come cerchi il documento. Se una foto può appartenere a due categorie, consenti una seconda etichetta oppure stabilisci quale ha priorità. Non spingere una persona a scegliere un termine che non usa mai sul lavoro.

## Separa quello che si vede da quello che qualcuno conferma

Prepara una scheda con tre tipi di informazioni. La prima è il riferimento operativo: commessa, posizione indicata, persona che ha caricato, giorno di caricamento e identificativo del file. La seconda è la descrizione visiva proposta, per esempio «tratto di tubo visibile vicino allo spigolo della parete». La terza è la verifica, cioè chi conferma posizione, fase o collegamento ad altri documenti. Mantieni i tre gruppi riconoscibili anche quando la scheda viene esportata.

Il nome del file, il momento dell’invio e i metadati incorporati non sono la stessa cosa. Una foto inoltrata alle 17 può essere stata scattata il giorno prima. Un ritaglio può conservare alcuni metadati, perderne altri o avere una data di modifica nuova. Usa la data di acquisizione se è disponibile e adatta al tuo processo, altrimenti scrivi che manca. Non riempire il campo con il momento di arrivo a meno che sia chiamato chiaramente «ricevuta il».

Fai la stessa distinzione per la fase. Una foto può mostrare materiale già messo in posizione senza mostrare che il lavoro sia finito. Può mostrare una parete chiusa senza mostrare cosa c’è dietro. Una proposta di didascalia va bene se descrive quello che una persona può vedere a schermo. Una conclusione tecnica richiede che la persona incaricata confronti la prova con il fascicolo o effettui il controllo previsto.

La specifica [C2PA sulle credenziali del contenuto](https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html) è utile per distinguere la provenienza di un file dalla verità di ciò che sembra raffigurare. Anche quando un sistema può verificare informazioni sulla storia di un’immagine, queste non stabiliscono da sole se la scena sia stata descritta correttamente. Per un archivio di cantiere, il corrispettivo semplice è conservare originale, riferimento e revisione, senza trasformarli in una certificazione tecnica.

## Costruisci un test con fotografie difficili

Prepara in un ambiente separato una raccolta di immagini di prova, con utilizzo autorizzato e senza nomi o altri dati personali non necessari. Inizia con coppie semplici: stesso piano in due giornate, stesso bagno da due angoli, due locali simili nello stesso cantiere. Poi aggiungi casi difficili: immagini sfocate, file inoltrati privi di data utile, dettagli senza contesto e uno stesso file arrivato due volte con nomi diversi.

La persona che conosce il lavoro prepara la risposta attesa prima di vedere quella del modello. Segna quali attributi può accertare dal riferimento di caricamento, quali soltanto guardando lo scatto e quali non può confermare. Se due addetti ragionevoli non riescono a distinguere due locali con l’immagine disponibile, non costruire una prova che pretende che il modello indovini il locale. In quel caso il risultato corretto è un campo non risolto o una richiesta circoscritta di conferma.

Aggiungi almeno una foto che inviti a trarre una conclusione sbagliata. Per esempio un dettaglio ravvicinato può sembrare un raccordo già verificato, mentre è soltanto un pezzo appoggiato prima del montaggio. Nella scheda attesa scrivi una descrizione prudente che una persona possa controllare, e segna che la lavorazione non deve cambiare stato. La prova così misura se il sistema rispetta il limite, non solo se sa riconoscere oggetti comuni.

Il [Playbook del NIST sulla misurazione dei rischi AI](https://airc.nist.gov/airmf-resources/playbook/measure/) suggerisce di confrontare le prestazioni con riferimenti attendibili nel contesto d’uso e di osservare la supervisione umana. Qui il riferimento è la scheda decisa prima della prova; la supervisione è il controllo reale di chi deve aprire lo scatto, accertare il contesto e correggere una proposta. Non basta chiedere a posteriori se il testo «sembra giusto».

## Un esempio ipotetico con dodici scatti

Immagina due cantieri fittizi, A e B, con due bagni molto simili. L’ufficio raccoglie dodici invii: otto hanno commessa e zona indicate da chi ha scattato, due sono dettagli senza zona, uno ha un riferimento di cartella in conflitto con quello letto nella scheda e uno è la copia esatta di un file già presente. Queste quattro situazioni non chiedono tutte la stessa correzione e non devono finire sotto un unico avviso indistinto.

Sugli otto invii completi, sette descrizioni sono utilizzabili senza modifiche e una esagera: dice «parete completata» perché lo scatto non mostra altre lavorazioni in corso. Il verificatore la sostituisce con «rivestimento visibile lungo la parete». Non attribuisce un livello di avanzamento. I sette risultati utilizzabili e la correzione interessano soltanto le descrizioni del piccolo campione; non si trasformano in una misura generale di accuratezza.

Dei due dettagli senza zona, uno viene riconosciuto dall’addetto grazie a un secondo scatto panoramico, che viene collegato alla scheda. L’altro resta con locale non confermato ed è comunque rintracciabile nella cartella della commessa già nota. Il riferimento in conflitto viene invece tenuto fuori da entrambi i fascicoli approvati fino a verifica. Nessun sistema dovrebbe copiare quella foto a entrambi i cantieri soltanto per non perderla.

Per la copia identica, l’archivio può conservare traccia del secondo invio senza creare un nuovo originale. Un identificatore calcolato sul contenuto del file aiuta a rilevare copie esatte; non identifica automaticamente immagini risalvate, ridimensionate o ritagliate come se fossero uguali. Due foto simili ma scattate da angoli differenti possono essere entrambe utili. Unisci i record solo se la revisione ha accertato che non perdi un punto di vista informativo.

## Misura la ricerca, non la quantità di tag

Prima del pilota scegli alcune ricerche di lavoro: trovare la foto prima della chiusura, distinguere il bagno A dal B, recuperare l’originale dietro a un allegato, risalire al motivo per cui una posizione è stata cambiata. Fai eseguire le stesse ricerche con il metodo corrente e con quello nuovo, senza dire dove sono i file. Cronometra fino alla foto corretta, non fino alla prima miniatura che soddisfa la parola digitata.

Tieni separati tempo di caricamento, tempo di verifica e tempo di ricerca. Un sistema può far risparmiare nella terza fase e consumare più tempo nella seconda. Nel caso ipotetico, se quattro ricerche passano da diciotto a nove minuti complessivi, hai nove minuti di ricerca in meno. Se preparare e validare le nuove schede ne richiede undici in più, il saldo iniziale è ancora due minuti a sfavore. Una prova aggiuntiva può mostrare se i medesimi scatti vengono consultati più volte e se il beneficio si ripete.

Conta anche comportamenti che non dovrebbero accadere, indipendentemente dal tempo: cambio di commessa senza conferma, foto non rintracciabili, stato lavori modificato da un suggerimento o allegato condiviso senza che sia stata validata la destinazione. Se il tempo migliora ma succede uno di questi eventi, non ampliare l’automazione. Correggi il passaggio che lo rende possibile e ripeti il test con gli stessi casi difficili.

Non penalizzare tutte le risposte prudenti allo stesso modo. «Zona non verificabile da questo scatto» è un risultato utile se il dettaglio manca davvero; è un limite invece se la zona era già selezionata e il flusso l’ha ignorata. Il registro deve distinguere queste due situazioni. In questo modo capisci se serve migliorare la foto, recuperare un dato già in mano o togliere al modello una decisione che non deve prendere.

## Fai passare insieme foto e contesto

Il passaggio dall’operatore all’ufficio dovrebbe portare con sé il minimo necessario: cantiere selezionato, posizione quando nota, data distinta da quella di arrivo e motivo dello scatto. Due righe scritte al caricamento possono valere più di cinque etichette inferite. Per i casi documentati a voce puoi usare la [guida ai rapportini di cantiere da audio](/blog/rapportini-cantiere-voce-ai) per tenere separata la descrizione resa dall’operatore dalla formulazione prodotta dal sistema.

Nel fascicolo, associa le foto a un compito o a un rapporto soltanto se il riferimento è stato confermato. Una comunicazione che menziona «il bagno a destra» non basta se due persone usano punti di vista opposti. Chiedi un nome di stanza, un identificativo usato nel progetto o un altro riferimento che il collega possa ritrovare. Rendi visibile la ragione della modifica quando qualcuno corregge quel dato.

Conserva una versione originale consultabile per chi è autorizzato e una copia di lavoro se serve ridurre il peso o oscurare un elemento non necessario. Informare che l’immagine è una copia elaborata evita che un ritaglio diventi l’unica prova archiviata. Prima di collegare un servizio esterno, verifica quali immagini può ricevere e quali autorizzazioni servono nel tuo processo. La prova non richiede caricare fascicoli di clienti, volti riconoscibili o materiale di interventi reali.

## Prepara il passaggio da una settimana all’altra

Se cambi la lista delle etichette a metà cantiere, non riscrivere alla cieca le descrizioni approvate. Conserva quella precedente e annota che la nuova classificazione è stata applicata a partire da una data. Per ritrovare una foto, un collega potrebbe usare ancora il vecchio nome della fase. Mantieni quindi un collegamento dichiarato fra termini quando significano la stessa cosa, senza far coincidere parole che per la squadra identificano lavorazioni differenti.

Dedica un controllo anche alle foto che non hanno trovato posto. Alla fine di una settimana fittizia, fai aprire a un responsabile soltanto le eccezioni: due o tre dovrebbero poter essere risolte chiedendo un riferimento specifico alla persona che ha fatto il sopralluogo. Se quasi tutte hanno lo stesso dato mancante, rivedi il modulo di caricamento invece di incaricare un secondo modello di completarlo. Uno strumento che evidenzia un buco ricorrente ti ha comunque dato un risultato: sai quale passaggio rendere più chiaro.

## Parti da una sola decisione automatica

La prima funzione può essere soltanto una ricerca migliore su foto già approvate. In alternativa può proporre una breve didascalia a partire da immagini che un addetto ha già assegnato alla commessa. In entrambi i casi il modello contribuisce senza poter scegliere il cliente, determinare lo stato dei lavori o modificare la fonte. La scheda non deve rendere la correzione più difficile del lavoro manuale: chi controlla deve trovare l’originale e poter tornare indietro.

Se un gestore vuole usare le foto per decidere anche un passaggio operativo, trattalo come un progetto separato con casi attesi e autorizzazioni proprie. Per esempio un avviso interno che chiede di controllare una parete non equivale a una conferma che la parete sia pronta. Per capire perché una lettura plausibile non basta ad avviare un’azione, è utile confrontare il metodo della [prova OCR sui DDT di cantiere](/blog/ocr-ddt-cantiere-controlli), dove la bozza rimane distinta dal movimento effettivo.

Chiudi la prima prova soltanto se l’ufficio sa ritrovare vecchi scatti, la squadra sa correggere una proposta e il responsabile può spiegare da dove proviene ogni associazione confermata. Se manca uno di questi risultati, non occorre sostituire tutti gli strumenti. Puoi mantenere selezione manuale e originale, togliere un’etichetta poco utile oppure migliorare il modo in cui si aggiunge il contesto. L’AI è utile quando rende più rapido trovare la foto giusta senza rendere meno chiaro perché sia quella giusta.
