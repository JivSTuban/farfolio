// Serves the built site outside Vercel (deploy/README.md): the files in dist/, the rewrites and headers of
// vercel.json, and the contact form.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', txt: 'text/plain; charset=utf-8', xml: 'application/xml', json: 'application/json', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', ico: 'image/x-icon', woff2: 'font/woff2', mp4: 'video/mp4', pdf: 'application/pdf', glb: 'model/gltf-binary', wasm: 'application/wasm' };
const MAX_BODY = 64_000;

export const createHost = ({ dir, config, contact, domain }) => {
  // Read once: only these exact files can ever be served.
  const files = new Map();
  for (const f of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!f.isFile()) continue;
    const full = path.join(f.parentPath, f.name);
    const body = fs.readFileSync(full);
    files.set(`/${path.relative(dir, full).split(path.sep).join('/')}`, { body, type: TYPES[path.extname(f.name).slice(1).toLowerCase()] || 'application/octet-stream', etag: `"${crypto.createHash('sha1').update(body).digest('base64url')}"` });
  }
  const rewrites = new Map(config.rewrites.map((r) => [r.source, r.destination]));
  const rules = config.headers.map((h) => [new RegExp(`^${h.source}$`), h.headers]);

  return http.createServer(async (req, res) => {
    let url;
    try { url = decodeURIComponent(req.url.split('?')[0]); } catch { url = '/404'; }
    for (const [re, list] of rules) if (re.test(url)) for (const { key, value } of list) res.setHeader(key, value);
    res.setHeader('Strict-Transport-Security', 'max-age=63072000');
    const end = (status, headers = {}, body) => { res.writeHead(status, headers); res.end(req.method === 'HEAD' ? undefined : body); };

    // One address: https, without www.
    const host = (req.headers.host || '').toLowerCase();
    if (domain && (host === `www.${domain}` || (host === domain && req.headers['x-forwarded-proto'] === 'http'))) {
      return end(308, { Location: `https://${domain}${req.url.startsWith('/') ? req.url : '/'}` });
    }

    if (url === '/api/contact') {
      if (req.method !== 'POST') return end(405, { Allow: 'POST' });
      const parts = [];
      let size = 0;
      try {
        for await (const c of req) {
          size += c.length;
          if (size > MAX_BODY) return end(413, { Connection: 'close' });
          parts.push(c);
        }
        const headers = new Headers({ host, 'content-type': req.headers['content-type'] || '', origin: req.headers.origin || '', 'content-length': String(size) });
        if (req.headers['cf-connecting-ip']) headers.set('x-real-ip', req.headers['cf-connecting-ip']);
        const out = await contact(new Request(`https://${domain || 'localhost'}/api/contact`, { method: 'POST', headers, body: Buffer.concat(parts) }));
        return end(out.status, Object.fromEntries(out.headers), Buffer.from(await out.arrayBuffer()));
      } catch {
        return res.headersSent ? res.destroy() : end(500);
      }
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') return end(405, { Allow: 'GET, HEAD' });
    const file = files.get(rewrites.get(url) || (url === '/' ? '/index.html' : url));
    if (!file) {
      const missing = files.get('/404.html');
      return end(404, { 'Content-Type': missing.type, 'Cache-Control': 'no-store', 'Content-Length': missing.body.length }, missing.body);
    }
    if (!res.hasHeader('Cache-Control')) res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('ETag', file.etag);
    if ((req.headers['if-none-match'] || '').replaceAll('W/', '').split(/,\s*/).includes(file.etag)) return end(304);
    res.setHeader('Content-Type', file.type);
    res.setHeader('Accept-Ranges', 'bytes');
    const total = file.body.length;
    // Safari plays a video only when it can ask for a part of it.
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, total - Number(range[2]));
      const stop = range[1] && range[2] ? Math.min(Number(range[2]), total - 1) : total - 1;
      if (start > stop || start >= total) return end(416, { 'Content-Range': `bytes */${total}` });
      return end(206, { 'Content-Range': `bytes ${start}-${stop}/${total}`, 'Content-Length': stop - start + 1 }, file.body.subarray(start, stop + 1));
    }
    return end(200, { 'Content-Length': total }, file.body);
  });
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
  const { createHandler } = await import('./contact.js');
  const { send } = await import('./mail.js');
  const host = createHost({
    dir: path.join(root, 'dist'),
    config: JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8')),
    contact: createHandler({ send, contact: process.env.CONTACT_TO }),
    domain: process.env.DOMAIN,
  });
  host.requestTimeout = 20_000;
  host.listen(8080, () => console.log('site up'));
  for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { host.close(() => process.exit(0)); host.closeIdleConnections(); });
}
