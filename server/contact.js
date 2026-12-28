// The contact form's server side. `send` is passed in, so tests run without a mail server.

export const LIMITS = { name: 100, email: 254, message: 5000 };
const MAX_BODY = 32_000;
const PER_ADDRESS = 5;
const WINDOW = 10 * 60_000;
const EMAIL = /^[^\s@<>()",;:\\[\]]+@[^\s@<>()",;:\\[\]]+\.[^\s@<>()",;:\\[\]]{2,}$/;
const clean = (v, multiline) =>
  // eslint-disable-next-line no-control-regex
  (typeof v === 'string' ? v : '').replace(multiline ? /[\u0000-\u0008\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]+/g, multiline ? '' : ' ').trim();

export const validate = (body) => {
  const data = { name: clean(body.name), email: clean(body.email), message: clean(body.message, true) };
  const errors = {};
  if (!data.name) errors.name = 'Enter your name';
  else if (data.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters`;
  if (!EMAIL.test(data.email) || data.email.length > LIMITS.email) errors.email = 'Enter an email address like name@company.com';
  if (!data.message) errors.message = 'Enter your message';
  else if (data.message.length > LIMITS.message) errors.message = `Keep your message under ${LIMITS.message.toLocaleString('en-US')} characters`;
  return { data, errors };
};

const page = (title, text) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${title}</title>
<body style="margin:0;padding:15vh 24px;background:#FFC21A;color:#16130C;font:500 22px/1.4 sans-serif"><h1 style="margin:0 0 16px;font-size:clamp(48px,10vw,120px);line-height:1;letter-spacing:-.04em">${title}</h1><p>${text}</p><p><a href="/" style="color:inherit">Back to the site</a></p>`;

export const createHandler = ({ send, contact, log = console.error }) => {
  const recent = new Map(); // id of a draft -> its send, so a retry or double click does not mail twice

  // Counted per running copy of this function, which a small site rarely has more than one of.
  const hits = new Map(); // address -> times of its recent messages
  const tooMany = (ip) => {
    const now = Date.now();
    for (const [k, times] of hits) if (now - times.at(-1) > WINDOW) hits.delete(k);
    const times = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
    if (times.length >= PER_ADDRESS) return true;
    hits.set(ip, [...times, now]);
    return false;
  };

  const sendOnce = (id, data) => {
    if (!id) return send(data);
    if (!recent.has(id)) {
      recent.set(id, send(data).catch((e) => { recent.delete(id); throw e; }));
      if (recent.size > 200) recent.delete(recent.keys().next().value);
    }
    return recent.get(id);
  };

  return async (request) => {
    const type = (request.headers.get('content-type') || '').split(';')[0].trim();
    const plainForm = type === 'application/x-www-form-urlencoded'; // the form without JavaScript
    const reply = (status, body = {}) => {
      const headers = { 'cache-control': 'no-store' };
      if (!plainForm) return Response.json(body, { status, headers });
      const [title, text] = status === 200
        ? ['Sent.', 'Thanks, I’ll reply to your email.']
        : ['That didn’t send.', `${Object.values(body.errors || {}).map((e) => `${e}.`).join(' ')} You can also email me at <a href="mailto:${contact}" style="color:inherit">${contact}</a>.`];
      return new Response(page(title, text), { status, headers: { ...headers, 'content-type': 'text/html; charset=utf-8' } });
    };

    // Only this site's own pages may post here.
    let from;
    try { from = new URL(request.headers.get('origin')).host; } catch { /* missing or "null" */ }
    if (!from || from !== (request.headers.get('x-forwarded-host') || request.headers.get('host') || new URL(request.url).host)) return reply(403);
    if (!plainForm && type !== 'application/json') return reply(415);
    if (Number(request.headers.get('content-length')) > MAX_BODY) return reply(413);

    let body;
    try {
      const text = await request.text();
      if (text.length > MAX_BODY) return reply(413);
      body = plainForm ? Object.fromEntries(new URLSearchParams(text)) : JSON.parse(text);
    } catch { return reply(400); }
    if (!body || typeof body !== 'object') return reply(400);

    // A field people cannot see. Refused openly, so a person whose browser filled it still gets the email address.
    if (body.leave_empty) return reply(400);

    const { data, errors } = validate(body);
    if (Object.keys(errors).length) return reply(422, { errors });

    const id = typeof body.id === 'string' && /^[\w-]{8,64}$/.test(body.id) ? body.id : null;
    const ip = request.headers.get('x-real-ip');
    if (ip && !recent.has(id) && tooMany(ip)) return reply(429);
    try {
      await sendOnce(id, data);
      return reply(200);
    } catch (e) {
      log('contact: not sent', e?.code || e?.name); // never the visitor's details
      return reply(502);
    }
  };
};
