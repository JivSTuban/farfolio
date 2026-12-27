// Prints the built /resume page to public/resume/Jiv_Tuban_Resume.pdf, one Letter sheet.
// Run after `npm run build`. Playwright is not a dependency of the site: point PLAYWRIGHT_FROM at any project that has it.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { preview } from 'vite';
import { resumeHash } from './resume-hash.mjs';

const from = process.env.PLAYWRIGHT_FROM || `${process.env.HOME}/agent-work/applyswarm-jiv/package.json`;
const { chromium } = createRequire(from)('playwright');
const server = await preview({ preview: { port: 4179 } });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto('http://localhost:4179/resume.html');
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g).length;
  if (pages !== 1) throw new Error(`the resume takes ${pages} pages, not 1`);
  for (const dir of ['public', 'dist']) fs.writeFileSync(`${dir}/resume/Jiv_Tuban_Resume.pdf`, pdf);
  fs.writeFileSync('scripts/resume-pdf.hash', `${resumeHash(fs.readFileSync('dist/resume.html', 'utf8'))}\n`);
} finally {
  await browser.close();
  await server.close();
}
