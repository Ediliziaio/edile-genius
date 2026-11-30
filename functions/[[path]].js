import { publicContentPaths } from './_lib/public-content-paths.js';
const published = new Set(publicContentPaths);
const publicHosts = new Set(['edilizia.io', 'www.edilizia.io']);

// Only these three public content families are checked. Authentication,
// application, shared documents, API and subdomain routing remain untouched.
export function onRequest({ request, next }) {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, '');
  // Existing article covers are static files, not article slugs.
  if (pathname.startsWith('/blog/covers/')) return next();
  if (!publicHosts.has(url.hostname) || !['GET', 'HEAD'].includes(request.method) || !/^\/(?:per-chi-e|blog|servizi)\/.+/.test(pathname)) return next();
  const prettyPath = pathname.endsWith('.html') ? pathname.slice(0, -5) : pathname;
  if (published.has(prettyPath)) return next();
  return new Response(request.method === 'HEAD' ? null : '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Pagina non trovata | Edilizia.io</title></head><body style="margin:0;font-family:system-ui,sans-serif;color:#172a25;background:#f7faf8"><main style="max-width:680px;margin:12vh auto;padding:24px"><a href="/" style="color:#17633b">Edilizia.io</a><p>Errore 404</p><h1>Questa pagina non è disponibile</h1><p>Il collegamento potrebbe essere incompleto oppure la pagina potrebbe essere stata spostata. Puoi trovare i contenuti pubblicati nelle sezioni del sito.</p><nav aria-label="Sezioni del sito"><a href="/servizi">Servizi AI</a> · <a href="/per-chi-e">Per chi è</a> · <a href="/blog">Guide e articoli</a></nav></main></body></html>', {
    status: 404,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, follow', 'Cache-Control': 'no-store' },
  });
}
