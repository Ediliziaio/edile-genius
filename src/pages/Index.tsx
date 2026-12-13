import { lazy, Suspense } from "react";
import { usePageSEO } from "@/hooks/usePageSEO";
import { FAQ_HOME } from "@/data/faqHome";
import AnnouncementBar from "@/components/sections/AnnouncementBar";
import Navbar from "@/components/sections/Navbar";
import ScrollProgress from "@/components/custom/ScrollProgress";
import CustomCursor from "@/components/custom/CustomCursor";
import SyntraHero from "@/components/ui/syntra-hero";
import StickyMobileCTA from "@/components/sections/StickyMobileCTA";

// Lazy-load below-the-fold sections
const LogoBar = lazy(() => import("@/components/sections/LogoBar"));
const DuePercorsi = lazy(() => import("@/components/sections/DuePercorsi"));
const WorkflowSection = lazy(() => import("@/components/sections/WorkflowSection"));
const EicBand = lazy(() => import("@/components/sections/EicBand"));
const ServiziSection = lazy(() => import("@/components/sections/ServiziSection"));
const InkOrbitFeatures = lazy(() => import("@/components/ui/ink-orbit-features"));
const PainSection = lazy(() => import("@/components/sections/PainSection"));
const SolutionSection = lazy(() => import("@/components/sections/SolutionSection"));
const UseCasesGrid = lazy(() => import("@/components/sections/UseCasesGrid"));
const HowItWorks = lazy(() => import("@/components/sections/HowItWorks"));
const Results = lazy(() => import("@/components/sections/Results"));
const WhyUs = lazy(() => import("@/components/sections/WhyUs"));
const WhyDifferent = lazy(() => import("@/components/sections/WhyDifferent"));
const Guarantee = lazy(() => import("@/components/sections/Guarantee"));
const HomeFAQ = lazy(() => import("@/components/sections/HomeFAQ"));
const FinalCTA = lazy(() => import("@/components/sections/FinalCTA"));
const Footer = lazy(() => import("@/components/sections/Footer"));

const Index = () => {
  const seoTags = usePageSEO({
    title: "Edilizia.io — Intelligenza Artificiale per Imprese Edili e Progettisti",
    description: "AI per l’edilizia applicata a computi, preventivi, render e acquisti. Scopri cosa affidare al software e quali controlli tenere in mano al tecnico.",
    canonical: "/",
    jsonLd: [
      {
        "@type": "WebPage",
        "@id": "https://edilizia.io/#webpage",
        url: "https://edilizia.io/",
        name: "Edilizia.io — Intelligenza Artificiale per Imprese Edili e Progettisti",
        inLanguage: "it-IT",
        isPartOf: { "@id": "https://edilizia.io/#website" },
        about: { "@id": "https://edilizia.io/#organization" },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#domande-frequenti"] },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_HOME.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  });

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      {seoTags}
      <CustomCursor />
      <AnnouncementBar />
      <Navbar />
      <ScrollProgress />
      <main>
        <SyntraHero />
        <Suspense fallback={null}>
          <LogoBar />
          <DuePercorsi />
          <ServiziSection />
          <InkOrbitFeatures />
          <EicBand />
          <PainSection />
          <SolutionSection />
          <UseCasesGrid />
          <WorkflowSection />
          <HowItWorks />
          <Results />
          <WhyUs />
          <WhyDifferent />
          <Guarantee />
          <section className="mx-auto max-w-3xl px-6 py-10" aria-labelledby="esempio-operativo">
              <h2 id="esempio-operativo" className="text-2xl font-bold leading-tight">Come usare l’AI per confrontare due preventivi edili</h2>
              <p className="my-4 leading-relaxed">Una ditta offre 85 m² di pavimento a 42 €/m², posa compresa. Una seconda propone 35 €/m² per la sola fornitura. Se la posa costa altri 12 €/m², il secondo preventivo arriva a 3.995 €, contro 3.570 € del primo. La differenza a parità di superficie è di 425 €.</p><p className="my-4 leading-relaxed">Per ripetere il confronto chiedi all’AI una tabella con quantità, unità di misura, inclusioni e pagina del documento. Fai lasciare vuota ogni voce assente. Prima di scegliere, verifica con il tecnico se trasporto, sfrido e preparazione del fondo sono compresi in entrambe le offerte.</p>
              <a className="font-semibold underline underline-offset-4" href="/servizi/preventivazione-ai">Esplora la preventivazione con AI</a>
            </section>
            <HomeFAQ />
          <FinalCTA />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <StickyMobileCTA />
    </div>
  );
};

export default Index;
