# Jiv Tuban's portfolio

Live at [farfolio.vercel.app](https://farfolio.vercel.app). React, Vite and Tailwind CSS, with one Vercel function for the contact form.

## Run it

```bash
npm install
npm run dev      # the page, without the contact endpoint
vercel dev       # the page and /api/contact
npm run build && npm test && npm run lint
```

Merging to `main` deploys.

## How it fits together

- `src/sections/` is the page, top to bottom. Copy and numbers come from `src/data/profile.js` and `src/constants/index.js`.
- `scripts/prerender.mjs` writes the finished page into `index.html` and `resume.html` at build time, so the text, links and form work before (and without) JavaScript. It also adds the structured data and the sitemap.
- `/resume` is his CV (`src/Resume.jsx`, words in `src/data/cv.js`). Its PDF is his one-page resume, copied to `public/resume/`. `404.html` is the page for a wrong address.
- `server/contact.js` checks a contact message and `server/mail.js` sends it. Both run behind `api/contact.js`.
- `vercel.json` holds the security headers and cache times. A new script, font or image host has to be allowed there first.

## Contact form settings

Set on Vercel as sensitive variables: `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_FROM`, `CONTACT_TO`. One address can send 5 messages in 10 minutes (`server/contact.js`).

Design notes: `docs/design/DIRECTION.md`. Font and picture credits: `public/credits.txt`.
