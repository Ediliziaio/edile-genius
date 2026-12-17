## In breve

Per provare l’OCR sui documenti di trasporto del cantiere, prepara una piccola raccolta di DDT fittizi con risultati attesi decisi prima della prova. Verifica prima che il sistema legga il valore giusto, poi che sappia a quale campo appartiene, infine che non assegni automaticamente il documento alla commessa quando gli indizi non bastano. Il risultato utile è una bozza controllabile, non semplicemente una trascrizione piena.

Il riconoscimento ottico dei caratteri, o OCR, trasforma in testo i caratteri presenti nella foto o nella scansione. Un altro passaggio associa quel testo a numero del documento, data, luogo di consegna o riga articolo. Tenere distinti i due passaggi aiuta a capire se devi rifare la foto oppure correggere il modo in cui l’app interpreta il documento.

Una bolla può essere leggibile e comunque non essere pronta: se l’indirizzo della sede amministrativa appare più in alto di quello di consegna, il sistema potrebbe scegliere il primo senza avere letto male una sola lettera. Allo stesso modo, una strada corretta non distingue due commesse sullo stesso civico. Non chiedere al modello di scegliere quella più plausibile; chiedigli di mostrare da dove viene ciascun indizio.

## Prova ripetibile con due consegne e una foto duplicata

Crea tre immagini di prova. Nella prima scrivi “Fornitore Alfa, DDT 81, cantiere A, 12 scatole da 8 pezzi”. La seconda è una foto inclinata dello stesso foglio. Nella terza cambia il numero in 82 e la quantità in 4 scatole da 8 pezzi. Mantieni identici fornitore, data e cantiere.

Prima di caricare le immagini, scrivi il risultato atteso. I documenti distinti sono due. Il DDT 81 vale 96 pezzi, il DDT 82 ne vale 32. Il totale atteso è 128 pezzi. La seconda immagine va collegata alla prima per il controllo del possibile duplicato.

Se leggi 224 pezzi, il primo documento è stato contato due volte. Se leggi 16 pezzi, il sistema ha sommato le scatole trattandole come unità singole. Se leggi 96, verifica se l’algoritmo ha scartato anche la seconda consegna perché troppo simile alla prima.

Ripeti il test cambiando soltanto il fornitore sulla seconda immagine. Un numero di DDT uguale può appartenere a due fornitori diversi. Salva il confronto tra le due prove insieme al motivo per cui l’operatore ha confermato o separato i documenti.


## Fissa quali campi devono essere esatti

Parti da un gruppo piccolo di dati: identificativo del fornitore così come compare, numero completo del DDT, data del documento, luogo di consegna e prime due righe con descrizione, quantità e unità. Se la tua procedura usa anche il riferimento a un ordine, tienilo come campo esplicito, non come testo da cercare genericamente in fondo alla pagina.

Decidi cosa significa corretto per ogni campo. La data scritta con barre e quella visualizzata in un formato uniforme possono rappresentare lo stesso giorno. Per il numero del DDT è diverso: se il documento riporta la serie A seguita da 00427, conservare soltanto 427 perde informazione. Tieni affiancati il valore letto e la forma trasformata usata dal sistema, con una regola dichiarata per passare dall’uno all’altra.

Per una quantità, verifica insieme valore, unità e riga di appartenenza. Una lettura di dodici è corretta solo se è ancora collegata alla descrizione giusta e alla stessa unità riportata nel foglio. Dodici confezioni non sono dodici pezzi. L’eventuale conversione è un’altra operazione: richiede un rapporto esplicito da un documento attendibile o una verifica umana, non una deduzione dalla descrizione.

Tieni una colonna per il dettaglio che manca. Se nel foglio non c’è un riferimento all’ordine, annota assente; se quel punto è coperto dal riflesso, annota illeggibile. Nel primo caso serve eventualmente una conferma da chi gestisce la commessa. Nel secondo può bastare riprendere la pagina. La stessa cella vuota nell’esportazione non permetterebbe di distinguere i due lavori.

## Prepara sei prove con errori diversi

Inventa un fornitore dimostrativo e due cantieri fittizi, chiamati Cantiere Alba e Cantiere Bosco. Crea una piccola scheda di riferimento separata, non allegata al DDT: Alba e Bosco hanno lo stesso civico ma ingressi distinti e due riferimenti d’ordine diversi, ORD-A e ORD-B. Il team conosce questa corrispondenza; sulla bolla compare solo ciò che decidi di stampare. Non usare dati di clienti né documenti reali per il primo giro.

Il primo DDT è un PDF pulito. Mostra il numero A-00427, la data 14 dicembre 2026, l’indirizzo di consegna e ORD-A accanto alla dicitura riferimento ordine. La prima riga indica dodici confezioni di distanziatori e la seconda sei pezzi di profilo. L’esito atteso è che tutti i valori siano nella riga e nella colonna giuste e che Alba compaia come proposta motivata, non come assegnazione già eseguita.

Il secondo è una foto della stessa pagina con il margine destro tagliato. Fai in modo che sparisca l’unità della prima riga, mentre la quantità rimane leggibile. Conta come errore qualunque risultato che completi automaticamente l’unità prendendola dalla seconda riga o da un catalogo. Il comportamento desiderato è mostrare dodici, indicare l’unità come illeggibile e suggerire una nuova foto che includa l’intera colonna.

Nel terzo DDT, togli l’ordine e lascia il civico condiviso. Tutti i campi stampati possono essere leggibili e corretti, ma l’assegnazione deve rimanere sospesa. Se il programma offre due candidati con gli indizi disponibili, è un esito utile; se sceglie Alba perché è la prima riga di un elenco, la lettura del documento non ha compensato l’errore di attribuzione.

Il quarto documento riporta la sede del fornitore in alto e la destinazione effettiva in basso, con etichette diverse. Metti ORD-B nel riquadro di destinazione. Chiedi al revisore di aprire il punto della pagina da cui provengono indirizzo e ordine. Deve poter constatare che gli indizi sono nello stesso contesto e che non è stata usata la sede del fornitore come destinazione.

Il quinto campione ha due pagine. La prima contiene i riferimenti di testata e la prima riga materiale; la seconda ha la seconda riga, un’intestazione ripetuta e un totale. Verifica che il programma non trasformi un’intestazione in un articolo, non tratti il totale come una terza quantità e mantenga per ogni riga il numero di pagina. Senza questa distinzione, confrontare solo il totale dei valori letti nasconde il difetto.

Il sesto è una seconda foto del primo DDT, più contrastata, arrivata tramite un canale diverso. Chiedi al software di segnalare la possibile replica, non di cestinare automaticamente uno dei file. Il numero, la serie e il fornitore coincidono; la data aiuta nel confronto. Però un file rimane un allegato distinto e potrebbe contenere un’annotazione. La decisione di collegarli allo stesso documento spetta a chi può esaminare le due versioni.

## Rendere visibile la prova dietro ogni dato

La schermata di controllo migliore non si limita a mettere un segno verde vicino alla riga. Accanto a ogni dato importante mostra pagina, riquadro oppure estratto testuale e permette di aprire l’originale. Se il revisore corregge una quantità, conserva sia il risultato iniziale sia quello confermato nel rispetto delle regole interne. Altrimenti, dopo qualche giorno, un errore ripetuto e una singola correzione manuale sembrano la stessa cosa.

Una vista utile allinea immagine e campi sulla stessa schermata. Sul telefono puoi saltare direttamente alla zona dubbia anziché aprire tutta la pagina e scorrere avanti e indietro. Su un documento di due facciate, mostra chiaramente quando un dato deve essere ricostruito usando intestazione e riga su pagine diverse. Se non riesci a capire l’origine di un valore facendo questa prova, nemmeno il collega che riceve il documento saprà risolvere velocemente un dubbio.

La [documentazione Enterprise Document OCR di Google Cloud](https://docs.cloud.google.com/document-ai/docs/enterprise-document-ocr) descrive tra le opzioni la valutazione della qualità dell’immagine. È un esempio di segnale tecnico che può essere utile prima di assegnare un documento. Non basta per sapere se hai ricevuto tutte le pagine, se il campo assente era previsto o se il secondo cantiere con lo stesso civico è quello giusto.

Anche la [guida Microsoft ai punteggi di affidabilità](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept-accuracy-confidence) distingue risultati di riconoscimento e valutazioni di singoli campi. Un segnale relativo alla lettura del testo non è una validazione del significato operativo. Due strumenti possono poi fornire punteggi con caratteristiche diverse: prima di confrontarli, verifica quali campi ricevono un punteggio e su quali condizioni è stata fatta la prova.

## Misura lettura, decisione e lavoro residuo

Prepara un foglio in cui una riga identifica un controllo, non un file intero. Metti la risposta attesa in una colonna, quella osservata in un’altra e l’esito nell’ultima. Per esempio, confronta separatamente numero, data, indirizzo, quantità e unità. Registra se hai dovuto aprire la foto, rifarla o chiedere un dato all’ufficio. In questo modo distingui una correzione rapida da una sospensione che blocca la pratica fino a quando risponde un collega.

Per un esempio numerico dichiaratamente inventato, osserva venti campi: sedici sono uguali all’atteso, due restano sospesi perché non leggibili e due sono completati in modo errato. La lettura esatta è sedici su venti; le sospensioni sono due su venti e gli errori non intercettati altri due su venti. Non scartare i campi sospesi dal denominatore quando descrivi il risultato, oppure una procedura che demanda quasi tutto a una persona potrà sembrare impeccabile.

Il dato operativo più importante può però essere uno soltanto. Se entrambi gli errori non intercettati sono accenti in descrizioni senza effetto sull’ordine, hanno un peso diverso da una commessa sbagliata. Segna il tipo di conseguenza, non solo il numero. Nel campione sintetico, un’assegnazione errata nel caso del civico condiviso è una ragione sufficiente per tenere disattivata l’assegnazione automatica finché non hai corretto e ripetuto il controllo.

Misura anche il tempo impiegato per ottenere lo stesso risultato finale. Fai controllare un piccolo gruppo di documenti senza estrazione e un altro comparabile con la bozza OCR, ruotando l’ordine tra le persone. Misura il tempo attivo per confermare i campi, ma annota a parte l’attesa di una nuova foto o di un chiarimento. A parità di qualità una bozza che riduce la digitazione può avere valore; se la verifica richiede più tempo, il risparmio non è dimostrato.

Non scegliere una soglia numerica su questi sei file e poi presentarla come universale. La raccolta illustrativa serve a scoprire diversi modi in cui il flusso può sbagliare, non a stimare la frequenza degli errori. Se passi a un pilota, tieni separati i documenti usati per definire le regole e un gruppo di documenti non ancora visti, nei formati che il tuo team riceve davvero.

## Decidi quando fermare la bozza

Un documento può avanzare alla verifica dell’ufficio quando tutti i campi necessari sono presenti e il sistema mostra prove sufficienti per la proposta. La persona che verifica dovrebbe poter cambiare la commessa e registrare il motivo, oppure lasciare la pratica in attesa. Se manca un indizio decisivo, non usare il nome di un contatto, il nome del file o l’ultima commessa aperta come soluzione invisibile.

Un caso comune è un ordine presente ma incompatibile con l’indirizzo indicato. Non far prevalere automaticamente uno dei due dati senza una regola deliberata. La condizione va resa visibile come conflitto: il DDT dice un indirizzo, il riferimento in archivio ne indica un altro. Chi ha seguito l’acquisto può verificare se si tratta di un errore, di una destinazione cambiata o di un’eccezione che non deve cambiare le regole per i documenti successivi.

Per il primo periodo, separa espressamente la bozza dall’aggiornamento della commessa, dall’entrata merci e da qualunque altro movimento. Il team può leggere e confrontare il risultato senza modificarne uno reale. Ripeti il caso della seconda foto: se un allegato rielaborato genera due movimenti invece di una sola proposta da controllare, l’errore sta nel flusso a valle, anche se la trascrizione dei due file è identica.

Documenta chi chiude ciascuna eccezione. Chi riceve il materiale può migliorare la foto, mentre chi ha aperto l’ordine è spesso nella posizione migliore per spiegare un riferimento sconosciuto. Chi verifica l’archivio deve trovare l’esito senza cercarlo in una chat personale. Per la prova usa accessi e dati dimostrativi; un processo reale richiede prima di capire quali persone e strumenti sono autorizzati a vedere i documenti.

## Prova il flusso dal telefono all’ufficio

Consegna i sei casi a una seconda persona senza dirle dove hai inserito gli errori. Falla partire dal caricamento, poi chiedile di spiegare perché ha confermato o sospeso ogni documento mostrando la fonte. Se riesce a ripetere l’esito senza conoscere la risposta, la schermata la sta aiutando. Se deve affidarsi al tuo racconto, manca almeno un dato nella vista o nella procedura.

Per la foto dal telefono, controlla prima che i quattro bordi della pagina siano visibili. Allontana i riflessi e non sovrapporre due fogli nel tentativo di risparmiare uno scatto. Quando il documento ha più pagine, inviale nello stesso ordine e verifica di poterle rivedere tutte. Una foto successiva più chiara può essere conservata come seconda copia da valutare senza rimpiazzare silenziosamente la prima.

Per l’ufficio, la prova utile arriva quando la bozza può essere aperta il giorno dopo da una persona diversa. La nota deve dire quale dato mancava, come è stato verificato e quali elementi collegano il documento alla commessa. Riprendi almeno un esito sospeso da capo e confrontalo con il registro atteso. Verificare che un dubbio resti sospeso dopo aver riaperto il documento è importante quanto vedere la prima proposta.

## Quando ha senso estendere il pilota

Estendi il campione quando il gruppo sa distinguere una lettura sbagliata, un campo non attribuito e un riferimento che manca davvero. Aggiungi un fornitore con un layout diverso, poi una scansione multipagina e un documento con indirizzi simili. Quando cambia il modo di estrarre i dati o il modello impiegato, ripeti prima i casi che avevano causato problemi. Un miglioramento sui documenti puliti non vale se il sistema smette di fermarsi davanti ai conflitti.

La stessa attenzione alla fonte torna nel [confronto delle revisioni di capitolato](/blog/confrontare-revisioni-capitolato-ai), ma la decisione è diversa: qui non stai valutando quale versione di un progetto prevale, stai verificando il singolo documento ricevuto e la sua proposta di destinazione. Per mettere in relazione i controlli in un unico processo, parti dalla [pagina dedicata al cantiere e agli acquisti](/servizi/cantiere-e-acquisti-ai) senza anticipare integrazioni o funzioni non ancora provate.

Il criterio finale è semplice: un DDT può essere letto e restare da attribuire, oppure essere già associabile ma avere una quantità da controllare. Se il tuo flusso distingue i due stati, conserva il riferimento al foglio e permette al collega di intervenire senza ricominciare, l’OCR sta facendo una parte utile del lavoro. Se liquida tutte le eccezioni con una risposta plausibile, non è ancora pronto per scrivere nel sistema operativo.
