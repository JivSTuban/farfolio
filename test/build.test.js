// Run after `npm run build`.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

test('the home page is complete before any JavaScript', () => {
  const html = read('dist/index.html');
  assert.equal(html.match(/<h1/g).length, 1);
  for (const id of ['home', 'win', 'work', 'results', 'sales', 'experience', 'certificates', 'about', 'contact']) assert.ok(html.includes(`id="${id}"`), id);
  assert.match(text(html), /11 11 vehicle sales/); // the real number, not the 0 the count starts from
  assert.match(html, /<form[^>]*action="\/api\/contact"[^>]*method="post"/);
});

test("the resume is Jiv's own CV: his sections in his order", () => {
  const html = read('dist/resume.html');
  const headings = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => text(m[1]).trim());
  assert.deepEqual(headings.slice(0, 6), ['about', 'work experience', 'awards', 'education', 'skills', 'certifications']); // phone, as in the approved design
  assert.match(html, /<details(?![^>]*\bopen)[^>]*>/); // certifications start closed
  assert.deepEqual(headings.slice(6), ['Contact', 'Hobbies', 'Skills', 'About Me', 'Experience', 'Awards &amp; Competitions', 'Education', 'Certifications']);
  assert.equal(html.match(/<h1/g).length, 2); // one per layout, only one is ever shown
  assert.match(html, /<a href="\/"[^>]*aria-label="Close CV"/); // the way back works without JavaScript
});

test('the resume PDF is one page', () => {
  const pdf = fs.readFileSync(new URL('../public/resume/Jiv_Tuban_Resume.pdf', import.meta.url), 'latin1');
  assert.equal(pdf.match(/\/Type\s*\/Page\b/g).length, 1);
});

test('scripts wait behind the first picture', () => {
  for (const f of ['index', 'resume']) for (const [tag] of read(`dist/${f}.html`).matchAll(/<(?:script type="module"|link rel="modulepreload")[^>]*>/g)) assert.match(tag, /fetchpriority="low"/, tag);
});

test('every page: no inline code, no separate stylesheet, valid structured data', () => {
  for (const f of ['index', 'resume', '404']) {
    const html = read(`dist/${f}.html`);
    for (const [tag, body] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) assert.ok(!body || tag.includes('application/ld+json'), `${f}: inline script`);
    assert.doesNotMatch(html, /rel="stylesheet"|\son\w+="/);
    if (f !== '404') assert.equal(JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1])['@graph'].length, 3);
  }
});

test('the inlined stylesheet is not fetched again by a script', () => {
  const dir = new URL('../dist/build/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.js'))) assert.doesNotMatch(fs.readFileSync(new URL(f, dir), 'utf8'), /build\/[\w-]+\.css/, f);
});

test('every local file a page names exists', () => {
  for (const f of ['index', 'resume', '404']) {
    for (const [, url] of read(`dist/${f}.html`).matchAll(/(?:(?:src|href|poster)="|srcset="|, )(\/[\w./-]+\.\w+)/gi)) assert.ok(fs.existsSync(new URL(`../dist${url}`, import.meta.url)), `${f}: ${url}`);
  }
});

test('no cache rule can pin a missing file', () => {
  // vercel.json headers also go on a 404, which a visitor can get for a new file while a deploy is switching over.
  assert.doesNotMatch(read('vercel.json'), /immutable|max-age=\d{6,}/);
});

test('the phone resume uses the company name Cinematography for Actors', async () => {
  const { phone } = await import('../src/data/cv.js');
  const names = JSON.stringify(phone);
  assert.ok(names.includes('"Cinematography for Actors"'));
  assert.ok(!names.includes('Cinema for Actors'));
});

test('the moving part of the receipt carries no filter or mask, which a phone would redraw on every frame', () => {
  const css = read('dist/index.html').match(/<style>([\s\S]*?)<\/style>/)[1];
  const rules = (name) => [...css.matchAll(new RegExp(`\\.${name}\\{([^}]*)\\}`, 'g'))].map((m) => m[1]).join(';');
  assert.match(rules('feed'), /animation:print/);
  assert.doesNotMatch(rules('feed'), /filter|mask/);
  assert.match(rules('receipt'), /filter:drop-shadow/);
  assert.doesNotMatch(rules('receipt'), /animation/);
});
