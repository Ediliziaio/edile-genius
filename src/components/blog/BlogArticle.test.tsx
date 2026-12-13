import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BlogArticle from "./BlogArticle";
import { markdownSections } from "@/lib/blogContent";

describe("Edilizia.io editorial article rendering", () => {
  it("renders Markdown and existing HTML links in static HTML", () => {
    const html = renderToStaticMarkup(<BlogArticle sections={[{ heading: "Fonti", content: '[Computo](/blog/computo) e <a href="https://example.com/guide?a=1&amp;b=2" target="_blank" rel="noopener noreferrer">Fonte</a>\n\n**Verifica**' }]} />);
    expect(html).toContain('href="/blog/computo"');
    expect(html).toContain('href="https://example.com/guide?a=1&amp;b=2"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('<strong');
    expect(html).not.toContain('[Computo]');
    expect(html).not.toContain('&lt;a');
  });

  it("keeps a non-web link readable without turning it into an anchor", () => {
    const html = renderToStaticMarkup(<BlogArticle sections={[{ heading: "Collegamenti", content: '[File](file:///archivio.pdf)' }]} />);
    expect(html).toContain('File</p>');
    expect(html).not.toContain('href=');
  });

  it("renders a local figure with meaningful alternative text and a caption", () => {
    const sections = markdownSections("## Esempio\n\n![Da dodici a dieci unità](/blog/covers/esempio.svg)\n_Caso fittizio._\n\nTesto del paragrafo.");
    const html = renderToStaticMarkup(<BlogArticle sections={sections} />);
    expect(html).toContain('src="/blog/covers/esempio.svg"');
    expect(html).toContain('alt="Da dodici a dieci unità"');
    expect(html).toContain('<figcaption');
    expect(html).toContain('Caso fittizio.');
    expect(html).toContain('Testo del paragrafo.');
    expect(html).not.toContain('![');
  });
});
