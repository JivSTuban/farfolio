// Run after `npm run build`: the site as served by server/host.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import { createHost } from '../server/host.js';
import { createHandler } from '../server/contact.js';

const sent = [];
const host = createHost({
  dir: new URL('../dist', import.meta.url).pathname,
  config: JSON.parse(fs.readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')),
  contact: createHandler({ send: async (d) => sent.push(d), contact: 'x@example.com' }),
  domain: 'example.com',
});
await new Promise((r) => host.listen(0, '127.0.0.1', r));
test.after(() => host.close());
const get = (path, { method = 'GET', body, ...headers } = {}) => new Promise((ok, no) => {
  const q = http.request({ port: host.address().port, path, method, headers: { host: 'example.com', 'x-forwarded-proto': 'https', ...headers } }, async (r) => {
    const parts = [];
    for await (const c of r) parts.push(c);
    ok({ status: r.statusCode, headers: r.headers, body: Buffer.concat(parts) });
  });
  q.on('error', no);
  q.end(body);
});

test('pages, the resume address and a missing page', async () => {
  const home = await get('/');
  assert.equal(home.status, 200);
  assert.deepEqual(home.body, fs.readFileSync(new URL('../dist/index.html', import.meta.url)));
  assert.match(home.headers['content-security-policy'], /default-src 'self'/);
  assert.equal(home.headers['x-frame-options'], 'DENY');
  assert.equal((await get('/resume')).status, 200);
  assert.equal((await get('/nope')).status, 404);
  assert.equal((await get('/', { 'if-none-match': home.headers.etag })).status, 304);
  assert.equal((await get('/assets/CIT.webp')).headers['cache-control'], 'public, max-age=86400, stale-while-revalidate=604800');
  assert.equal((await get('/resume/Jiv_Tuban_Resume.pdf')).headers['content-security-policy'], undefined);
});

test('nothing outside dist can be read', async () => {
  for (const p of ['/../package.json', '/%2e%2e/package.json', '/..%2fserver/mail.js', '/%', '//etc/passwd']) assert.equal((await get(p)).status, 404, p);
});

test('www and http go to the one https address', async () => {
  assert.equal((await get('/resume?a=1', { host: 'www.example.com' })).headers.location, 'https://example.com/resume?a=1');
  assert.equal((await get('/', { 'x-forwarded-proto': 'http' })).status, 308);
});

test('a video can be read in parts', async () => {
  const r = await get('/textures/project/gassure.mp4', { range: 'bytes=0-1' });
  assert.equal(r.status, 206);
  assert.equal(r.body.length, 2);
  assert.match(r.headers['content-range'], /^bytes 0-1\/\d+$/);
  assert.equal((await get('/textures/project/gassure.mp4', { range: 'bytes=99999999-' })).status, 416);
});

test('the contact form is delivered, checked and limited', async () => {
  const post = (data, h = {}) => get('/api/contact', { method: 'POST', 'content-type': 'application/json', origin: 'https://example.com', 'cf-connecting-ip': '203.0.113.9', body: JSON.stringify(data), ...h });
  const good = { name: 'Ann', email: 'ann@example.com', message: 'Hello' };
  assert.equal((await post(good)).status, 200);
  assert.deepEqual(sent, [good]);
  assert.equal((await post(good, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await post({ ...good, email: 'no' })).status, 422);
  assert.equal((await post({ ...good, message: 'x'.repeat(70_000) })).status, 413);
  for (let i = 0; i < 4; i++) await post(good);
  assert.equal((await post(good)).status, 429);
  assert.equal((await get('/api/contact')).status, 405);
});
