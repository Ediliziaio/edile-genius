import type { BlogPost } from "./blogPosts";
import { markdownSections as sections } from "@/lib/blogContent";
import offers from "../content/blog/confrontare-offerte-fornitori-ai-edilizia.md?raw";
import reports from "../content/blog/rapportini-cantiere-voce-ai.md?raw";
import quantities from "../content/blog/computo-metrico-ai-prezzari-controlli.md?raw";
import renders from "../content/blog/render-ai-ristrutturazione-foto-progetto.md?raw";

import revisions from "../content/blog/confrontare-revisioni-capitolato-ai.md?raw";

import ddt from "../content/blog/ocr-ddt-cantiere-controlli.md?raw";

import photos from "../content/blog/archiviare-foto-cantiere-ai.md?raw";

import booking from "../content/blog/agente-vocale-ai-conferma-sopralluogo.md?raw";

import ifcDoors from "../content/blog/elenco-porte-da-ifc-verifica-ai.md?raw";

import bcfIssues from "../content/blog/segnalazioni-bim-bcf-ai-verifica.md?raw";

import finishSchedule from "../content/blog/abaco-finiture-pdf-ai-celle-verifica.md?raw";

import planScale from "../content/blog/scala-planimetria-pdf-ai-quote-verifica.md?raw";

import meetingMinutes from "../content/blog/verbale-riunione-cantiere-ai-decisioni.md?raw";

import serialTags from "../content/blog/matricole-targhette-cantiere-ocr-ai-verifica.md?raw";

import doorSchedulePlan from "../content/blog/abaco-porte-planimetria-aggiornata-ai-verifica.md?raw";

import paintCoverage from "../content/blog/computo-tinteggiatura-locali-planimetria-ai.md?raw";

import sheetRequirements from "../content/blog/scheda-tecnica-capitolato-ai-verifica-prestazioni.md?raw";

import excelFormulas from "../content/blog/formule-computo-excel-verifica-ai.md?raw";

import schedulePdf from "../content/blog/cronoprogramma-cantiere-pdf-ai-dipendenze-verifica.md?raw";

export const newSeoPosts: BlogPost[] = [
  {
    "slug": "cronoprogramma-cantiere-pdf-ai-dipendenze-verifica",
    "title": "Cronoprogramma di cantiere in PDF: come estrarre attività e dipendenze con l’AI senza inventare date",
    "description": "Testo generato con IA. Dal cronoprogramma PDF a una bozza verificabile: cinque attività fittizie, date esplicite o simulate, dipendenze e revisione.",
    "date": "2027-01-02",
    "readTime": "12 min",
    "category": "Operativo",
    "tags": [
      "cronoprogramma cantiere AI",
      "estrarre attività da PDF Gantt",
      "verificare dipendenze cronoprogramma"
    ],
    "heroImage": "https://edilizia.io/blog/covers/cronoprogramma-cantiere-pdf-ai-dipendenze-verifica.webp",
    "heroImageAlt": "Foglio di pianificazione dei lavori, righello e disegno tecnico su una scrivania di ufficio cantiere.",
    "heroCaption": "Immagine illustrativa generata con IA; non documenta un cronoprogramma o un cantiere reale.",
    "relatedSlugs": [
      "verbale-riunione-cantiere-ai-decisioni",
      "confrontare-revisioni-capitolato-ai",
      "formule-computo-excel-verifica-ai"
    ],
    "summary": "Per estrarre un cronoprogramma PDF con l’AI, trascrivi ID, attività, durate e dipendenze con riferimenti alla fonte. Separa le date esplicite da quelle calcolate o mancanti e verifica le relazioni e il calendario prima di importare il piano.",
    "keyTakeaways": [
      "Una data scritta, una data calcolata e una data mancante devono restare distinte.",
      "Due barre consecutive non dimostrano una dipendenza esplicita.",
      "Convalida ogni campo e conserva le revisioni prima dell’importazione operativa."
    ],
    "faqs": [
      {
        "question": "L’AI può convertire un Gantt in PDF in un cronoprogramma modificabile?",
        "answer": "Può preparare una bozza di estrazione, se il documento è leggibile. Occorre verificare identificativi, durate, relazioni, calendario e date, mantenendo distinti i campi non leggibili prima di importare."
      },
      {
        "question": "Come tratto una data che non compare nel PDF?",
        "answer": "Mantieni il campo della fonte assente o illeggibile. Se simuli una data attraverso vincoli e calendario espliciti, registrala separatamente come ipotesi e non come trascrizione."
      },
      {
        "question": "Due attività successive nel diagramma sono sempre dipendenti?",
        "answer": "No. La collocazione delle barre non prova una relazione formale. Conserva le dipendenze esplicite e segnala quelle ambigue da verificare."
      },
      {
        "question": "Come verifico che il piano importato corrisponda al PDF?",
        "answer": "Confronta attività, codici, date, durate, calendari e relazioni su una copia di prova; documenta le differenze e chiedi convalida al responsabile prima di un aggiornamento operativo."
      }
    ],
    "sections": sections(schedulePdf)
  },
  {
    "slug": "formule-computo-excel-verifica-ai",
    "title": "Un computo Excel con una formula sovrascritta: come individuarla con l’AI e verificarla",
    "description": "Testo generato con IA. Controlla formule e riferimenti Excel nel computo metrico: quattro righe fittizie, anomalie di calcolo e importo a corpo da preservare.",
    "date": "2026-12-31",
    "readTime": "14 min",
    "category": "Operativo",
    "tags": [
      "controllo formule Excel computo metrico",
      "formula sovrascritta Excel",
      "AI verifica preventivi"
    ],
    "heroImage": "https://edilizia.io/blog/covers/formule-computo-excel-verifica-ai.webp",
    "heroImageAlt": "Un computer con un foglio di calcolo, un righello in scala e una planimetria su una scrivania tecnica.",
    "heroCaption": "Immagine illustrativa generata con IA; non documenta un computo o un intervento reale.",
    "relatedSlugs": [
      "computo-metrico-ai-prezzari-controlli",
      "confrontare-revisioni-capitolato-ai",
      "computo-tinteggiatura-locali-planimetria-ai"
    ],
    "summary": "Per individuare una formula sovrascritta in un computo Excel, confronta tipo di cella, formula effettiva e regola attesa. VAL.FORMULA rileva le costanti, ma non i riferimenti sbagliati. L’AI può organizzare le anomalie e le evidenze senza correggere automaticamente il file.",
    "keyTakeaways": [
      "VAL.FORMULA distingue valori fissi da formule, non giudica la correttezza dei calcoli.",
      "Separa importi a corpo autorizzati e riferimenti errati da sospetti di sovrascrittura.",
      "Riconcilia ogni riga e poi i subtotali; nel caso fittizio la differenza è di 205 euro."
    ],
    "faqs": [
      {
        "question": "Come capisco se una formula Excel è stata sovrascritta?",
        "answer": "Se una cella che avrebbe dovuto contenere una formula restituisce FALSO con VAL.FORMULA, verifica se contiene un valore fisso non autorizzato. Il confronto con la versione precedente e la regola del computo permette di confermare l’anomalia."
      },
      {
        "question": "VAL.FORMULA rileva anche i riferimenti errati?",
        "answer": "No. Una formula presente restituisce VERO anche se usa il prezzo o la quantità sbagliata. Usa TESTO.FORMULA o la barra delle formule e confronta i riferimenti con la regola attesa."
      },
      {
        "question": "Posso usare un PDF o CSV per ricostruire le formule?",
        "answer": "Puoi confrontare i valori esportati, ma non dimostrare la presenza o il contenuto della formula originale dalla sola visualizzazione dei risultati. Serve il file di lavoro o un estratto autorizzato delle formule."
      }
    ],
    "sections": sections(excelFormulas)
  },
  {
    "slug": "scheda-tecnica-capitolato-ai-verifica-prestazioni",
    "title": "AI in edilizia: confrontare la scheda tecnica di un prodotto con i requisiti del capitolato",
    "description": "Verifica requisiti, prestazioni dichiarate e variante offerta con una matrice di confronto: quattro criteri fittizi, NPD e dati conflittuali.",
    "date": "2026-12-23",
    "readTime": "12 min",
    "category": "Operativo",
    "tags": [
      "AI verifica scheda tecnica capitolato",
      "confronto dichiarazione prestazione",
      "verifica prodotto edilizia"
    ],
    "heroImage": "https://edilizia.io/blog/covers/scheda-tecnica-capitolato-ai-verifica-prestazioni.webp",
    "heroImageAlt": "Campione di pannello isolante e due schede tecniche su un banco di lavoro, con una mano che indica una riga.",
    "heroCaption": "Immagine illustrativa generata con IA; non documenta prodotti, schede tecniche o verifiche reali.",
    "relatedSlugs": [
      "confrontare-revisioni-capitolato-ai",
      "confrontare-offerte-fornitori-ai-edilizia",
      "abaco-finiture-pdf-ai-celle-verifica"
    ],
    "keyTakeaways": [
      "Collega il requisito alla prestazione dichiarata per la variante offerta, mantenendo le fonti separate.",
      "Distingui difformità, NPD, informazione illeggibile e conflitto documentale.",
      "Usa il confronto per preparare la verifica tecnica, non come approvazione automatica."
    ],
    "sections": sections(sheetRequirements)
  },
  {
    "slug": "computo-tinteggiatura-locali-planimetria-ai",
    "title": "Computo metrico e planimetria: come trovare con l’IA i locali senza voce di tinteggiatura",
    "description": "Confronta computo, planimetria e capitolato per verificare le coppie locale-superficie, distinguere coperture cumulative ed esclusioni senza stimare quantità.",
    "date": "2026-12-22",
    "readTime": "12 min",
    "category": "Operativo",
    "tags": [
      "computo metrico tinteggiatura",
      "verifica locali planimetria IA",
      "voci di computo mancanti"
    ],
    "heroImage": "https://edilizia.io/blog/covers/computo-tinteggiatura-locali-planimetria-ai.webp",
    "heroImageAlt": "Campioni di pittura, rullo e planimetria sul banco di un interno da ristrutturare.",
    "heroCaption": "Immagine illustrativa generata con IA; non documenta un cantiere reale.",
    "relatedSlugs": [
      "computo-metrico-ai-prezzari-controlli",
      "abaco-finiture-pdf-ai-celle-verifica",
      "scala-planimetria-pdf-ai-quote-verifica"
    ],
    "keyTakeaways": [
      "Verifica l’ambito del capitolato per ogni coppia locale-superficie.",
      "Mantieni le voci cumulative senza replicare quantità o importi.",
      "Riconcilia le coperture prima del controllo delle quantità."
    ],
    "sections": sections(paintCoverage)
  },
  {
    "slug": "abaco-porte-planimetria-aggiornata-ai-verifica",
    "title": "Abaco porte e planimetria aggiornata: come confrontarli con l’IA",
    "description": "Confronta l’abaco porte con la planimetria aggiornata: verifica le sigle nei due sensi, isola i duplicati e prova il metodo su sei porte fittizie.",
    "date": "2026-12-21",
    "readTime": "12 min",
    "category": "Operativo",
    "tags": [
      "abaco porte planimetria",
      "verifica sigle porte",
      "IA disegni di cantiere"
    ],
    "heroImage": "https://edilizia.io/blog/covers/abaco-porte-planimetria-aggiornata-ai-verifica.webp",
    "heroImageAlt": "Modellino bianco con tre vani porta, accanto a due piante e a un segno color terracotta.",
    "heroCaption": "Immagine illustrativa generata con IA; non rappresenta una tavola tecnica reale.",
    "relatedSlugs": [
      "elenco-porte-da-ifc-verifica-ai",
      "scala-planimetria-pdf-ai-quote-verifica",
      "confrontare-revisioni-capitolato-ai"
    ],
    "summary": "Per confrontare l’abaco porte con una pianta aggiornata, abbina le singole porte per sigla, piano e posizione in documenti della stessa emissione. Usa l’IA per estrarre le evidenze e lascia aperti i duplicati o i codici senza riscontro.",
    "keyTakeaways": [
      "Confronta le singole porte, non i totali o il numero di tipi.",
      "Abbina nei due sensi con sigla, piano e riferimento alla fonte.",
      "Due candidati, una sigla illeggibile o una revisione incerta richiedono un controllo umano."
    ],
    sections: sections(doorSchedulePlan)
  },
  {
    "slug": "matricole-targhette-cantiere-ocr-ai-verifica",
    "title": "Matricole dalle foto con l’IA: come verificare le targhette in cantiere",
    "description": "Leggi matricole e modelli con OCR senza scambiare due componenti. Prova con targhette fittizie, foto di contesto e controllo prima della consegna.",
    "date": "2026-12-20",
    "readTime": "12 min",
    "category": "Operativo",
    "tags": [
      "OCR targhette cantiere",
      "verifica matricole da foto",
      "registro componenti installati"
    ],
    "heroImage": "https://edilizia.io/blog/covers/matricole-targhette-cantiere-ocr-ai-verifica.webp",
    "heroImageAlt": "Due circolatori rossi in un locale tecnico, con la targhetta del primo in primo piano.",
    "heroCaption": "Immagine illustrativa generata con IA; non documenta un impianto reale e non contiene matricole reali.",
    "relatedSlugs": [
      "ocr-ddt-cantiere-controlli",
      "archiviare-foto-cantiere-ai",
      "scala-planimetria-pdf-ai-quote-verifica"
    ],
    "keyTakeaways": [
      "Abbina una foto di contesto a un dettaglio leggibile della targhetta.",
      "Conserva modello, matricola grezza e posizione in campi separati.",
      "Se la macchina o un carattere non sono verificabili, lascia la riga in sospeso."
    ],
    "sections": sections(serialTags)
  },
  {
    "slug": "verbale-riunione-cantiere-ai-decisioni",
    "title": "Verbale di riunione di cantiere con IA: decisioni e punti aperti",
    "description": "Prova con una trascrizione simulata: come distinguere decisioni, proposte e conferme in un verbale di cantiere senza inventare incarichi o date.",
    "date": "2026-12-20",
    "readTime": "12 min",
    "category": "Guide",
    "tags": [
      "verbale riunione di cantiere con IA",
      "verifica trascrizione",
      "decisioni e punti aperti"
    ],
    "heroImage": "https://edilizia.io/blog/covers/verbale-riunione-cantiere-ai-decisioni.webp",
    "heroImageAlt": "Una mano con guanto avvicina un telefono a un banco di cantiere, accanto a guanti da lavoro.",
    "heroCaption": "Immagine illustrativa generata con IA; non documenta una riunione reale.",
    "relatedSlugs": [
      "segnalazioni-bim-bcf-ai-verifica",
      "confrontare-revisioni-capitolato-ai"
    ],
    "keyTakeaways": [
      "Separa le verifiche confermate dalle proposte di consegna.",
      "Mantieni il riferimento alla frase e lascia non dichiarati i campi che la fonte non sostiene.",
      "Conferma la bozza prima di trasformare una riga in un impegno operativo."
    ],
    "sections": sections(meetingMinutes)
  },
  {
    "slug": "scala-planimetria-pdf-ai-quote-verifica",
    "title": "Scala di una planimetria PDF: come verificare le misure con l’AI",
    "description": "Come verificare la scala di una planimetria PDF ridimensionata: due quote indipendenti, tre esportazioni di prova e un criterio per fermare l’AI.",
    "date": "2026-12-19",
    "readTime": "12 min",
    "category": "Guide",
    "tags": [
      "scala planimetria PDF",
      "misurare planimetria PDF",
      "AI elaborati grafici"
    ],
    "heroImage": "https://edilizia.io/blog/covers/scala-planimetria-pdf-ai-quote-verifica.webp",
    "heroImageAlt": "Compasso a punte su due copie sovrapposte di una pianta, con contorni di dimensione diversa.",
    "heroCaption": "Immagine illustrativa generata con IA.",
    "relatedSlugs": [
      "confrontare-revisioni-capitolato-ai",
      "computo-metrico-ai-prezzari-controlli"
    ],
    "keyTakeaways": [
      "Distingui la quota stampata dalla scala effettiva della copia PDF.",
      "Calibra con una quota nota e verifica su una seconda indipendente nella stessa vista.",
      "Se i riferimenti non concordano, non esportare altre distanze come misure di progetto."
    ],
    "sections": sections(planScale)
  },
  {
    "slug": "abaco-finiture-pdf-ai-celle-verifica",
    "title": "Abaco delle finiture in PDF: come estrarre e verificare le celle con l’AI",
    "description": "Come estrarre un abaco finiture da PDF senza confondere locali e superfici: celle unite, codici mancanti e prova ripetibile su sei righe fittizie.",
    "date": "2026-12-18",
    "readTime": "11 min",
    "category": "Operativo",
    "tags": [
      "abaco finiture PDF",
      "AI documenti tecnici",
      "verifica celle"
    ],
    "heroImage": "https://edilizia.io/blog/covers/abaco-finiture-pdf-ai-celle-verifica.webp",
    "heroImageAlt": "Campioni di finitura e una tavola con una griglia su un banco di studio tecnico.",
    "heroCaption": "Immagine illustrativa generata con IA.",
    "relatedSlugs": [
      "confrontare-revisioni-capitolato-ai",
      "computo-metrico-ai-prezzari-controlli"
    ],
    "keyTakeaways": [
      "Conserva pagina, riga, colonna e struttura prima di interpretare i codici.",
      "Usa l’AI per proporre, senza riempire da sola le celle ambigue.",
      "Controlla la relazione tra locale, superficie, finitura e fonte prima di esportare."
    ],
    "sections": sections(finishSchedule)
  },
  {
    "slug": "segnalazioni-bim-bcf-ai-verifica",
    "title": "Segnalazioni BIM in BCF: come smistarle con l’AI senza chiuderle alla cieca",
    "description": "Un metodo per verificare riferimenti e revisioni, usare l’AI per riassumere i ticket BIM e controllare quando una segnalazione BCF può essere chiusa.",
    "date": "2026-12-17",
    "readTime": "10 min",
    "category": "Operativo",
    "tags": [
      "segnalazioni BIM",
      "BCF AI",
      "coordinamento BIM"
    ],
    "heroImage": "https://edilizia.io/blog/covers/segnalazioni-bim-bcf-ai-verifica.webp",
    "heroImageAlt": "Un portatile con una vista concettuale di un canale vicino a una trave, accanto a una planimetria.",
    "heroCaption": "Immagine illustrativa generata con IA.",
    "relatedSlugs": [
      "elenco-porte-da-ifc-verifica-ai",
      "confrontare-revisioni-capitolato-ai"
    ],
    "keyTakeaways": [
      "Collega il topic, la vista e gli oggetti alla revisione realmente verificata.",
      "Usa l’AI per riassumere fatti e carenze, non per promuovere o chiudere ticket.",
      "Una nota «risolto» non è una prova: controlla la richiesta originaria."
    ],
    "sections": sections(bcfIssues)
  },
  {
    "slug": "elenco-porte-da-ifc-verifica-ai",
    "title": "Elenco porte da IFC: come verificare le misure con l’AI",
    "description": "Estrai un elenco porte da IFC, riconosci le unità e distingui apertura, luce netta e misura d’ordine. Metodo e prova su quattro righe fittizie.",
    "date": "2026-12-16",
    "readTime": "10 min",
    "category": "Operativo",
    "tags": [
      "elenco porte IFC",
      "misure porte BIM",
      "controlli AI edilizia"
    ],
    "heroImage": "https://edilizia.io/blog/covers/elenco-porte-da-ifc-verifica-ai.webp",
    "heroImageAlt": "Modello concettuale di porte su un portatile accanto a planimetria, metro e campione di telaio.",
    "heroCaption": "Immagine illustrativa generata con IA.",
    "relatedSlugs": [
      "confrontare-revisioni-capitolato-ai",
      "computo-metrico-ai-prezzari-controlli"
    ],
    "keyTakeaways": [
      "L’AI può riassumere le eccezioni: i dati IFC e le conversioni si estraggono con regole verificabili.",
      "Tieni separati attributo di larghezza complessiva, misura ricavata dall’apertura e luce netta.",
      "Una lista di verifica non è un ordine: preserva fonte e stato di ogni valore."
    ],
    "sections": sections(ifcDoors)
  },
  {
    "slug": "agente-vocale-ai-conferma-sopralluogo",
    "title": "Agente vocale AI: come verificare che il sopralluogo sia davvero fissato",
    "description": "Un test in 12 chiamate per distinguere richiesta, disponibilità e conferma del sopralluogo. Prova doppie richieste, ritardi e passaggio all’ufficio.",
    "date": "2026-12-15",
    "readTime": "10 min",
    "category": "Vocale",
    "tags": [
      "agente vocale AI",
      "conferma sopralluogo",
      "calendario sopralluoghi"
    ],
    "heroImage": "https://edilizia.io/blog/covers/agente-vocale-ai-conferma-sopralluogo.webp",
    "heroImageAlt": "Telefono e agenda aperta su una scrivania con un metro e una planimetria.",
    "heroCaption": "Immagine illustrativa generata con IA.",
    "relatedSlugs": [
      "agenti-vocali-ai-edilizia",
      "sopralluoghi-virtuali-ai"
    ],
    "keyTakeaways": [
      "La richiesta, la disponibilità e la conferma non sono la stessa cosa.",
      "Prova due telefonate sulla stessa fascia: deve essere confermato un solo impegno.",
      "Se l’esito di salvataggio non è noto, comunica che la conferma è ancora in verifica."
    ],
    "sections": sections(booking)
  },
  {
    "slug": "archiviare-foto-cantiere-ai",
    "title": "Foto di cantiere con l’AI: come archiviarle senza perdere il contesto",
    "description": "Prova un archivio di foto di cantiere con l’AI: verifica commessa, posizione e didascalia, conserva gli originali e misura il tempo di ricerca.",
    "date": "2026-12-15",
    "readTime": "10 min",
    "category": "Operativo",
    "tags": [
      "foto di cantiere",
      "archivio fotografico AI",
      "documentazione di commessa"
    ],
    "heroImage": "https://edilizia.io/blog/covers/archiviare-foto-cantiere-ai.webp",
    "heroImageAlt": "Una mano guantata fotografa una parete in ristrutturazione con uno smartphone.",
    "heroCaption": "Immagine illustrativa generata con AI.",
    "relatedSlugs": [
      "rapportini-cantiere-voce-ai",
      "ocr-ddt-cantiere-controlli"
    ],
    "keyTakeaways": [
      "Usa l’AI per didascalie e categorie, non per assegnare d’ufficio immagini dubbie a un cantiere.",
      "Distingui i dettagli visibili da quelli verificati e conserva lo scatto originale.",
      "Misura il tempo fino alla foto corretta e gli errori di contesto, non la quantità di tag."
    ],
    "sections": sections(photos)
  },
  {
    "slug": "ocr-ddt-cantiere-controlli",
    "title": "OCR per i DDT di cantiere: sei prove prima di automatizzare",
    "description": "Testa l’OCR sui DDT di cantiere con sei documenti fittizi. Verifica quantità, unità e commessa e separa le bozze dai movimenti di magazzino.",
    "date": "2026-12-14",
    "readTime": "10 min",
    "category": "Operativo",
    "tags": [
      "OCR DDT cantiere",
      "documenti di trasporto",
      "controllo estrazione AI"
    ],
    "heroImage": "https://edilizia.io/blog/covers/ocr-ddt-cantiere-controlli.webp",
    "heroImageAlt": "Documento di trasporto illustrativo accanto a imballaggi e metro su un banco di cantiere",
    "heroCaption": "Immagine illustrativa generata con AI.",
    "relatedSlugs": [
      "confrontare-revisioni-capitolato-ai",
      "confrontare-offerte-fornitori-ai-edilizia"
    ],
    "keyTakeaways": [
      "Verifica lettura, significato del campo e commessa come tre passaggi separati.",
      "Se il civico non distingue due cantieri, lascia l’assegnazione in sospeso.",
      "Misura errori, eccezioni e tempo di controllo senza registrare movimenti reali nel pilota."
    ],
    "sections": sections(ddt),
  },
  {
    slug: "confrontare-revisioni-capitolato-ai",
    title: "Capitolato con l’AI: come confrontare due revisioni senza perdere la fonte",
    description: "Confronta due revisioni del capitolato con l’AI. Traccia pagina, quantità e unità; porta in preventivo solo le voci approvate da un tecnico.",
    date: "2026-12-13", readTime: "10 min", category: "Guide",
    tags: ["confronto revisioni capitolato", "AI per studi tecnici", "verifica quantità"],
    heroImage: "https://edilizia.io/blog/covers/confrontare-revisioni-capitolato-ai.webp",
    heroImageAlt: "Mani che confrontano due tavole tecniche sul tavolo di uno studio di progettazione",
    heroCaption: "Immagine illustrativa generata con AI.",
    relatedSlugs: ["computo-metrico-ai-prezzari-controlli"],
    keyTakeaways: [
      "Fissa l’identità delle due revisioni e conserva la pagina di origine per ogni variazione.",
      "Separa il confronto dall’approvazione: un accessorio ambiguo resta fuori dal preventivo.",
      "Con due revisioni sintetiche, verifica 12 → 10 unità, finitura invariata e maniglia da chiarire.",
    ],
    sections: sections(revisions),
  },
  {
    slug: "computo-metrico-ai-prezzari-controlli",
    title: "Computo metrico con AI: quantità, prezzari e controlli del tecnico",
    description: "Come usare l'AI nel computo metrico: misure con fonte, ricerca delle voci di prezzario, esempio di calcolo e approvazione del tecnico.",
    date: "2026-11-23", readTime: "12 min", category: "Guide",
    tags: ["computo metrico AI", "prezzari edilizia", "AI per studi tecnici"],
    heroImage: "https://edilizia.io/blog/covers/computo-metrico-ai-v2.jpg",
    heroImageAlt: "Illustrazione generata con AI: modello architettonico su una planimetria, con linee di misurazione verdi.",
    summary: "L'AI può organizzare lavorazioni, leggere dati e proporre voci di prezzario per una bozza di computo metrico. Ogni quantità e prezzo devono avere una fonte; misurazioni, corrispondenze e documento finale restano da verificare e approvare dal professionista incaricato.",
    keyTakeaways: ["Distingui stima preliminare, computo e offerta commerciale.", "Conserva formula, unità e documento di origine per ogni quantità.", "Usa il prezzario e l'edizione scelti dal tecnico, senza codici inventati.", "Controlla i calcoli con formule ripetibili e conserva le revisioni."],
    sections: sections(quantities),
    faqs: [
      { question: "L'AI può preparare un computo metrico da una foto?", answer: "Può aiutare a organizzare una bozza, ma una foto non sostituisce un rilievo. Misure, scala e criteri di misurazione devono essere confermati dal professionista." },
      { question: "Quale prezzario deve usare un sistema AI?", answer: "La fonte e l'edizione vengono scelte dal responsabile del lavoro. Il sistema deve riportare codici e riferimenti verificabili e segnalare i casi senza corrispondenza adeguata." },
      { question: "Come si controllano gli importi generati?", answer: "Con quantità e prezzi approvati, formule deterministiche, verifica di righe e subtotali e confronto tra le versioni. Una seconda risposta testuale del modello non sostituisce il controllo aritmetico." },
    ],
  },
  {
    slug: "render-ai-ristrutturazione-foto-progetto",
    title: "Render AI per ristrutturazioni: dalle foto a una proposta chiara",
    description: "Render AI per ristrutturazioni: foto, brief, varianti, controllo dei dettagli e collegamento al preventivo senza confondere immagini e progetto.",
    date: "2026-11-23", readTime: "12 min", category: "Guide",
    tags: ["render AI ristrutturazioni", "render da foto", "AI edilizia"],
    heroImage: "https://edilizia.io/blog/covers/render-ai-ristrutturazioni-v2.jpg",
    heroImageAlt: "Illustrazione generata con AI: un interno passa dal disegno architettonico a una proposta di ristrutturazione arredata.",
    summary: "Un render AI aiuta a discutere finiture e scelte estetiche di una ristrutturazione. Per usarlo correttamente servono foto di riferimento, vincoli espliciti e controllo della proposta: un'immagine realistica non dimostra misure, fattibilità o corrispondenza a un prodotto commerciale.",
    keyTakeaways: ["Parti da una decisione precisa e modifica poche variabili alla volta.", "Confronta la proposta con la foto originale e i vincoli del progetto.", "Distingui materiali illustrativi, prodotti identificati e lavorazioni comprese.", "Non presentare un render come fotografia di un lavoro realizzato."],
    sections: sections(renders),
    faqs: [
      { question: "Un render AI dimostra che una ristrutturazione è fattibile?", answer: "No. È una visualizzazione da collegare alle verifiche del progetto. Misure, fattibilità e requisiti tecnici richiedono i controlli dei professionisti incaricati." },
      { question: "Come si mantengono le dimensioni della stanza?", answer: "Si forniscono misure confermate e vincoli nel brief, poi si controlla ogni immagine rispetto all'originale. L'istruzione al modello non garantisce da sola che la geometria venga conservata." },
      { question: "Si possono scegliere i materiali direttamente dal render?", answer: "Il render aiuta a discutere l'effetto estetico. La scelta di un prodotto preciso richiede codice, scheda e campione verificati; una somiglianza visiva non prova la corrispondenza al catalogo." },
    ],
  },
  {
    slug: "confrontare-offerte-fornitori-ai-edilizia",
    title: "Confrontare offerte di fornitori edili con l'AI: metodo ed esempio",
    description: "Come confrontare offerte di fornitori edili con l'AI: quantità, costi inclusi, consegne, esempio numerico e controlli prima dell'ordine.",
    date: "2026-11-23", readTime: "12 min", category: "Operativo",
    tags: ["AI acquisti edilizia", "confronto offerte fornitori", "gestione acquisti cantiere"],
    heroImage: "https://edilizia.io/blog/covers/confronto-offerte-ai-v2.jpg",
    heroImageAlt: "Illustrazione generata con AI: offerte di fornitori, campioni di materiali e una tabella visiva di confronto.",
    summary: "L'AI può estrarre e ordinare le offerte dei fornitori edili in una tabella con quantità, unità, prezzi e condizioni. Il confronto parte da una richiesta uguale per tutti e termina con la verifica tecnica ed economica del responsabile: i valori assenti non vanno inventati.",
    keyTakeaways: ["Usa una richiesta e un perimetro uguali per tutti i fornitori.", "Mantieni il riferimento a documento e pagina per ogni dato estratto.", "Confronta il costo della fornitura completa, comprese le condizioni di consegna.", "Fai approvare il confronto prima di emettere un ordine."],
    sections: sections(offers),
    faqs: [
      { question: "L'AI può scegliere da sola il fornitore edile?", answer: "Può preparare un confronto e segnalare differenze. La scelta richiede la verifica di caratteristiche, costo complessivo e tempi da parte dei responsabili incaricati." },
      { question: "Come si confrontano offerte con unità diverse?", answer: "Si conserva l'unità originale e si usa un fattore di conversione documentato. Se manca il dato necessario, si chiede un chiarimento al fornitore senza stimarlo." },
      { question: "Quali documenti servono per un primo progetto?", answer: "Una richiesta di acquisto, alcune offerte relative allo stesso fabbisogno e il modello di approvazione già usato dall'impresa. Per le prove si possono usare documenti depurati dai dati non necessari." },
    ],
  },
  {
    slug: "rapportini-cantiere-voce-ai",
    title: "Rapportini di cantiere con voce e AI: guida al flusso di lavoro",
    description: "Rapportini di cantiere con voce e AI: modello, esempio di dettatura, controllo di ore e materiali, foto, approvazione e collegamento al gestionale.",
    date: "2026-11-23", readTime: "12 min", category: "Operativo",
    tags: ["rapportini cantiere AI", "rapportini vocali", "automazione cantiere"],
    heroImage: "https://edilizia.io/blog/covers/rapportini-voce-ai-v2.jpg",
    heroImageAlt: "Illustrazione generata con AI: un capocantiere detta un aggiornamento al telefono, con schede di lavoro illustrative.",
    summary: "Un sistema di rapportini vocali usa l'AI per trasformare un aggiornamento della squadra in una bozza con attività, ore dichiarate, materiali e impedimenti. L'autore controlla il contenuto e il responsabile approva il rapporto prima del suo utilizzo negli altri processi aziendali.",
    keyTakeaways: ["Seleziona commessa e data prima di registrare l'aggiornamento.", "Distingui lavori eseguiti, attività in corso e previsioni.", "Non ricavare ore o quantità che non sono state dichiarate.", "Prevedi correzioni, versioni, sincronizzazione e approvazione umana."],
    sections: sections(reports),
    faqs: [
      { question: "Un rapportino AI è già un documento approvato?", answer: "No. È una bozza da controllare e approvare secondo il processo dell'impresa. Non sostituisce automaticamente documenti tecnici o contrattuali richiesti dalla commessa." },
      { question: "L'AI può ricostruire le ore mancanti dalla descrizione?", answer: "Non dovrebbe stimarle. Le ore devono arrivare dalla rilevazione o dalla dichiarazione prevista dall'impresa; un valore assente resta da completare e verificare." },
      { question: "I rapportini vocali funzionano senza connessione?", answer: "Dipende dal sistema adottato. Prima di usarlo in cantiere occorre provare salvataggio locale, sincronizzazione, conferma di ricezione e gestione degli invii ripetuti." },
    ],
  },
];
