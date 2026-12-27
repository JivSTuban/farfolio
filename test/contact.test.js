import test from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from '../server/contact.js';

const good = { name: 'Ana', email: 'ana@example.com', message: 'Hello\nthere' };
const setup = (send = async () => {}) => {
  const sent = [], logs = [];
  const handle = createHandler({ contact: 'me@example.com', log: (...a) => logs.push(a.join(' ')), send: async (d) => { sent.push(d); return send(d, sent.length); } });
  const post = (body, headers = {}) => handle(new Request('https://site.test/api/contact', {
    method: 'POST',
    headers: { origin: 'https://site.test', 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  }));
  return { post, sent, logs };
};

test('sends a good message', async () => {
  const { post, sent } = setup();
  assert.equal((await post(good)).status, 200);
  assert.deepEqual(sent, [good]);
});

test('names every bad field and sends nothing', async () => {
  const { post, sent } = setup();
  const res = await post({ name: '  ', email: 'nope', message: 'x'.repeat(5001) });
  assert.equal(res.status, 422);
  assert.deepEqual(Object.keys((await res.json()).errors), ['name', 'email', 'message']);
  assert.equal((await post({ name: {}, email: ['a@b.co'], message: 4 })).status, 422);
  assert.equal(sent.length, 0);
});

test('line breaks in the name or address cannot reach the mail headers', async () => {
  const { post, sent } = setup();
  await post({ ...good, name: 'Ana\r\nBcc: all@example.com' });
  assert.equal(sent[0].name, 'Ana Bcc: all@example.com');
  assert.equal((await post({ ...good, email: 'ana@example.com\r\nBcc: x@y.zz' })).status, 422);
  assert.equal((await post({ ...good, email: 'ana@example.com,x@y.zz' })).status, 422);
});

test('refuses other sites, bad types, broken and huge bodies, and bots', async () => {
  const { post, sent } = setup();
  assert.equal((await post(good, { origin: 'https://evil.test' })).status, 403);
  assert.equal((await post(good, { origin: 'null' })).status, 403);
  assert.equal((await post(good, { 'content-type': 'text/plain' })).status, 415);
  assert.equal((await post('{')).status, 400);
  assert.equal((await post('null')).status, 400);
  assert.equal((await post({ ...good, message: 'x'.repeat(40_000) })).status, 413);
  assert.equal((await post({ ...good, leave_empty: 'spam' })).status, 400);
  assert.equal(sent.length, 0);
});

test('one draft is mailed once, but a failed one can be tried again', async () => {
  const { post, sent, logs } = setup(async (_, n) => { if (n === 1) throw Object.assign(new Error('for ana@example.com'), { code: 'ECONNECTION' }); });
  const draft = { ...good, id: 'draft-0001' };
  assert.equal((await post(draft)).status, 502);
  const both = await Promise.all([post(draft), post(draft)]);
  assert.deepEqual(both.map((r) => r.status), [200, 200]);
  assert.equal(sent.length, 2);
  assert.deepEqual(logs, ['contact: not sent ECONNECTION']);
});

test('works as a plain form, without JavaScript', async () => {
  const { post, sent } = setup();
  const form = { 'content-type': 'application/x-www-form-urlencoded' };
  const ok = await post(new URLSearchParams(good).toString(), form);
  assert.match(await ok.text(), /Sent\./);
  const bad = await post('name=%3Cb%3E&email=x&message=hi', form);
  assert.equal(bad.status, 422);
  const html = await bad.text();
  assert.match(html, /me@example\.com/);
  assert.doesNotMatch(html, /<b>/);
  assert.equal(sent.length, 1);
});

test('one address gets 5 messages in 10 minutes, others are not held up', async (t) => {
  t.mock.timers.enable({ apis: ['Date'] });
  const { post, sent } = setup();
  const from = (ip) => post(good, { 'x-real-ip': ip });
  for (let i = 0; i < 5; i++) assert.equal((await from('1.1.1.1')).status, 200);
  assert.equal((await from('1.1.1.1')).status, 429);
  assert.equal((await from('2.2.2.2')).status, 200);
  t.mock.timers.tick(10 * 60_000 + 1);
  assert.equal((await from('1.1.1.1')).status, 200);
  assert.equal(sent.length, 7);
});
