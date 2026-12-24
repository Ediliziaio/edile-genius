import { publicContentPaths, publicPages } from './_lib/public-content-paths.js';
const published = new Set([...publicContentPaths, ...publicPages]);
const publicHosts = new Set(['edilizia.io', 'www.edilizia.io']);

// Pages that exist but are not in the sitemap: authentication, thank-you page
// and old addresses redirected by public/_redirects.
const otherPages = new Set([
  '/grazie', '/login', '/signup', '/forgot-password', '/reset-password', '/accetta-invito',
  '/tariffe', '/offerta-unica', '/offerta/agente-vocale', '/offerta/render-ai',
  '/offerta/preventivatore-ai', '/offerta/pacchetto-completo',
]);
// Application, shared documents and API keep the application fallback.
const privateFamilies = /^\/(?:app|superadmin|s|accetta-invito|api|assets)(?:\/|$)/;

// The catch-all in public/_redirects serves the homepage with status 200 for
// every unknown address. The application needs it; on the public site it made
// Google see endless copies of the homepage, so unknown addresses get a 404.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, '');
  if (!publicHosts.has(url.hostname) || !['GET', 'HEAD'].includes(request.method)) return next();
  // Existing article covers are static files, not article slugs.
  if (pathname === '' || pathname === '/index.html' || pathname.startsWith('/blog/covers/') || privateFamilies.test(pathname)) return next();
  const prettyPath = pathname.endsWith('.html') ? pathname.slice(0, -5) : pathname;
  if (published.has(prettyPath) || otherPages.has(prettyPath)) return next();
  // Real static files (robots.txt, images…) pass; a missing one would come
  // back as the homepage in HTML.
  if (/\.[a-z0-9]+$/i.test(pathname) && !pathname.endsWith('.html')) {
    const response = await next();
    if (!(response.headers.get('content-type') || '').includes('text/html')) return response;
  }
  return new Response(request.method === 'HEAD' ? null : '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Pagina non trovata | Edilizia.io</title></head><body style="margin:0;font-family:system-ui,sans-serif;color:#172a25;background:#f7faf8"><main style="max-width:680px;margin:12vh auto;padding:24px"><a href="/" style="color:#17633b">Edilizia.io</a><p>Errore 404</p><h1>Questa pagina non è disponibile</h1><p>Il collegamento potrebbe essere incompleto oppure la pagina potrebbe essere stata spostata. Puoi trovare i contenuti pubblicati nelle sezioni del sito.</p><nav aria-label="Sezioni del sito"><a href="/servizi">Servizi AI</a> · <a href="/per-chi-e">Per chi è</a> · <a href="/blog">Guide e articoli</a></nav></main></body></html>', {
    status: 404,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, follow', 'Cache-Control': 'no-store' },
  });
}
