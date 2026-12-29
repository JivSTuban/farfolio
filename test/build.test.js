// Run after `npm run build`.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

test('the home page is complete before any JavaScript', () => {
  const html = read('dist/index.html');
  assert.equal(html.match(/<h1/g).length, 1);
  for (const id of ['home', 'about', 'work', 'contact']) assert.ok(html.includes(`id="${id}"`), id);
  assert.match(html, /<a href="\/resume"[^>]*>View My CV/);
  assert.match(html, /<form[^>]*action="\/api\/contact"[^>]*method="post"/);
});

test('the site is the 3D one: every scene and its model is there', () => {
  for (const s of ['Hero', 'Midoriya', 'Globe', 'Project', 'Pikachu']) assert.ok(fs.existsSync(new URL(`../src/components/scenes/${s}Scene.jsx`, import.meta.url)), s);
  const code = fs.readdirSync(new URL('../src/components/', import.meta.url)).filter((f) => f.endsWith('.jsx')).map((f) => read(`src/components/${f}`)).join('');
  const models = [...code.matchAll(/useGLTF\('(\/models\/[^']+)'\)/g)].map((m) => m[1]);
  assert.equal(new Set(models).size, 8);
  for (const url of [...models, '/draco/draco_decoder.wasm', '/draco/draco_wasm_wrapper.js']) assert.ok(fs.existsSync(new URL(`../dist${url}`, import.meta.url)), url);
  assert.doesNotMatch(code, /import \{[^}]*useGLTF[^}]*\} from '@react-three\/drei'/); // import it from ./gltf.js, which sets the decoder path
});

test('a 3D scene draws only while it is on the screen', () => {
  for (const s of ['Hero', 'Midoriya', 'Project', 'Pikachu']) assert.match(read(`src/components/scenes/${s}Scene.jsx`), /frameloop=\{active \? 'always' : 'never'\}/, s);
  assert.match(read('src/components/scenes/GlobeScene.jsx'), /pauseAnimation\(\)/);
});

test('/resume is his own CV, open, with its own sections, all in the HTML', () => {
  const html = read('dist/resume.html');
  assert.match(html, /role="dialog"[^>]*aria-label="Curriculum vitae"/);
  const words = text(html);
  for (const w of ['JIV TUBAN', 'Contact', 'Hobbies', 'Skills', 'About Me', 'Experience', 'Awards &amp; Competitions', 'Relevant coursework', 'Certifications', 'Download PDF']) assert.ok(words.includes(w), w);
});

test('the PDF is one page', () => {
  const pdf = fs.readFileSync(new URL('../public/resume/Jiv_Tuban_Resume.pdf', import.meta.url), 'latin1');
  assert.equal(pdf.match(/\/Type\s*\/Page\b/g).length, 1);
});

test('on a phone the CV puts experience before hobbies and skills', () => {
  assert.match(read('src/components/CV.jsx'), /order-last[^"]*">\s*<div>\s*<h2 className=\{sideHeading\}><Bike/);
});

test('no project claims what its own page does not show', () => {
  assert.doesNotMatch(read('src/constants/index.js'), /MLS|live listings|Published as/i);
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

test('Pikachu is fetched before the visitor reaches the form, and stands large in the message box', () => {
  const read = (f) => fs.readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
  assert.match(read('components/Pikachu.jsx'), /useGLTF\.preload\('\/models\/pikachu\.glb'\)/);
  assert.match(read('sections/Contact.jsx'), /addEventListener\('load', fetchSoon/);
  assert.ok(Number(/scale=\{([\d.]+)\}/.exec(read('components/scenes/PikachuScene.jsx'))[1]) >= 3);
});

test('on a phone the CV is the approved design, with certifications closed and no close button over it', () => {
  const html = read('dist/resume.html');
  const phone = html.slice(html.indexOf('md:hidden'), html.indexOf('data-cv'));
  assert.deepEqual([...phone.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1]), ['about', 'work experience', 'awards', 'education', 'skills', 'certifications']);
  assert.match(phone, /<details(?![^>]*\bopen)[^>]*>/);
  assert.match(phone, /class="hidden md:contents"><button[^>]*aria-label="Close CV"/);
});

test('the phone resume uses the company name Cinematography for Actors', async () => {
  const { phone } = await import('../src/data/profile.js');
  const names = JSON.stringify(phone);
  assert.ok(names.includes('"Cinematography for Actors"'));
  assert.ok(!names.includes('Cinema for Actors'));
});

test('the first 3D scene loads before the ones further down, from light models', () => {
  const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
  assert.match(read('src/sections/Hero.jsx'), /<LazyScene first /);
  assert.match(read('src/components/LazyScene.jsx'), /near && turn/);
  assert.match(read('src/components/scenes/HeroScene.jsx'), /<Arrived \/>\s*<\/Suspense>/);
  const kb = (m) => fs.statSync(new URL(`../public/models/${m}.glb`, import.meta.url)).size / 1000;
  assert.ok(['smol', 'labubu', 'autumn_sword', 'lazer', 'react'].map(kb).reduce((a, b) => a + b) < 1050);
  assert.match(read('dist/index.html'), /rel="canonical" href="https:\/\/jivtuban\.com\/"/);
});

test('every project has its recording, its still and its pictures, and links go to https', async () => {
  const { myProjects } = await import('../src/constants/index.js');
  assert.ok(myProjects.length >= 10);
  const has = (f) => assert.ok(fs.existsSync(new URL(`../public${f}`, import.meta.url)), f);
  for (const p of myProjects) {
    for (const f of [p.texture, p.texture.replace('.mp4', '.jpg'), p.spotlight, ...p.tags.map((t) => t.path), ...(p.logo ? [p.logo] : [])]) has(f);
    assert.ok(p.logo || p.monogram, p.title);
    if (p.href) assert.match(p.href, /^https:\/\//, p.title);
  }
});
