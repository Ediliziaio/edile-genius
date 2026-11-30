import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { onRequest } from '../functions/[[path]].js';
import { publicContentPaths } from '../functions/_lib/public-content-paths.js';

const canonical = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname).filter(path => /^\/(?:per-chi-e|blog|servizi)\/.+/.test(path));
assert.deepEqual([...publicContentPaths].sort(), canonical.sort());
const routes = JSON.parse(readFileSync('public/_routes.json', 'utf8'));
assert.ok(routes.exclude.includes('/blog/covers/*'));
for (const filename of readdirSync('public/blog/covers')) {
  const original = new Response('Existing article image', { headers: { 'content-type': 'image/png' } });
  assert.equal(await onRequest({ request: new Request('https://edilizia.io/blog/covers/' + filename), next: () => original }), original, filename);
}
for (const pathname of publicContentPaths) {
  for (const suffix of ['', '/', '.html']) {
    const original = new Response('Published content', { status: 200 });
    assert.equal(await onRequest({ request: new Request('https://edilizia.io' + pathname + suffix), next: () => original }), original, pathname + suffix);
  }
}
for (const path of ['/blog/does-not-exist', '/per-chi-e/does-not-exist', '/servizi/does-not-exist']) {
  for (const method of ['GET', 'HEAD']) {
    const response = await onRequest({ request: new Request('https://edilizia.io' + path, { method }), next: () => { throw Error('Incorrect homepage fallback'); } });
    assert.equal(response.status, 404);
    assert.match(response.headers.get('x-robots-tag'), /noindex/);
    const body = await response.text();
    if (method === 'HEAD') assert.equal(body, '');
    else { assert.match(body, /<h1>Questa pagina non è disponibile<\/h1>/); assert.ok(!body.includes('<script')); }
  }
}
for (const pathname of ['/', '/per-chi-e', '/blog', '/servizi', '/app/cantieri', '/superadmin', '/api/example', '/login', '/signup', '/reset-password', '/accetta-invito/token', '/s/token', '/offerta/render-ai', '/tariffe', '/assets/app.js']) {
  const original = new Response('Existing handler', { status: 200 });
  assert.equal(await onRequest({ request: new Request('https://edilizia.io' + pathname), next: () => original }), original, pathname);
}
for (const host of ['app.edilizia.io', 'admin.edilizia.io']) {
  const original = new Response('Existing subdomain handler');
  assert.equal(await onRequest({ request: new Request(`https://${host}/blog/does-not-exist`), next: () => original }), original);
}
const methodHandler = new Response('Existing method handler', { status: 405 });
assert.equal(await onRequest({ request: new Request('https://edilizia.io/blog/does-not-exist', { method: 'POST' }), next: () => methodHandler }), methodHandler);
console.log(`Public content routing verified: ${canonical.length} published paths, missing content 404, HEAD, aliases, private routes, subdomains and POST.`);
