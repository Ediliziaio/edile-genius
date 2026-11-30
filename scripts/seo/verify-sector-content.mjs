import fs from 'node:fs';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const sectorPaths = [...fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/edilizia.io(\/per-chi-e\/[^<]+)<\/loc>/g)].map(match => match[1]);
const enriched = ['serramentisti-infissi', 'cartongessisti-finiture', 'grandi-aziende-general-contractor', 'piccole-imprese', 'imprese-edili-generali', 'progettisti-studi-tecnici', 'impianti-elettrici'];
for (const path of sectorPaths) {
  const dom = new JSDOM(fs.readFileSync('dist' + path + '.html', 'utf8')).window.document;
  assert.equal(dom.querySelectorAll('h1').length, 1, path);
  assert.notEqual(dom.querySelector('h1').style.opacity, '0', path + ': hidden initial heading');
  if (!enriched.includes(path.split('/').at(-1))) continue;
  const workflow = dom.querySelector('[data-sector-workflow]');
  assert.ok(workflow, path + ': missing practical workflow');
  assert.equal(workflow.querySelectorAll('details').length, 2, path + ': missing visible FAQs');
  const graphs = [...dom.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => { const value = JSON.parse(script.textContent); return value['@graph'] || [value]; });
  const faq = graphs.find(graph => graph['@type'] === 'FAQPage');
  assert.ok(faq, path + ': missing FAQ schema');
  assert.deepEqual(faq.mainEntity.map(item => item.name), [...workflow.querySelectorAll('summary h3')].map(el => el.textContent));
  for (const element of [workflow, ...workflow.querySelectorAll('h2,h3,p,li')]) {
    for (let ancestor = element; ancestor; ancestor = ancestor.parentElement) assert.notEqual(ancestor.style.opacity, '0', path + ': hidden practical content');
  }
}
const article = new JSDOM(fs.readFileSync('dist/blog/ridurre-costi-operativi-impresa-edile.html', 'utf8')).window.document;
assert.equal(article.querySelectorAll('h1').length, 1);
assert.ok(article.querySelector('article').textContent.includes('2027'));
assert.doesNotMatch(article.querySelector('article').textContent, /€45\.000|risparmio medio|Edil Costruzioni|Edil Service Napoli/);
const markdown = fs.readFileSync('src/content/blog/ridurre-costi-operativi-impresa-edile.md', 'utf8').replace(/^## .*$/gm, '');
const words = markdown.split(/\s+/).filter(Boolean).length;
assert.ok(words >= 2000, `Article body: ${words} words`);
console.log(JSON.stringify({sectorPages:sectorPaths.length,enriched:enriched.length,articleBodyWords:words,result:'PASS'}));
