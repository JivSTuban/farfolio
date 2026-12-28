// Prints the CV exactly as the desktop dialog shows it to public/resume/Jiv_Tuban_Resume.pdf, on one long page.
// Run after `npm run build`. Playwright is not a dependency of the site: point PLAYWRIGHT_FROM at any project that has it.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { preview } from 'vite';
import { resumeHash } from './resume-hash.mjs';

const WIDTH = 1000;
const from = process.env.PLAYWRIGHT_FROM || `${process.env.HOME}/agent-work/applyswarm-jiv/package.json`;
const { chromium } = createRequire(from)('playwright');
const server = await preview({ preview: { port: 4179 } });
const browser = await chromium.launch();
try {
  // The built HTML already holds the open CV; the site's script would close it on this address.
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: WIDTH, height: 1400 } });
  await page.emulateMedia({ media: 'screen' });
  await page.goto('http://localhost:4179/resume.html', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const height = await page.evaluate((width) => {
    const cv = document.querySelector('[role="dialog"] .overflow-y-auto > div');
    cv.querySelector('[data-print="off"]').remove(); // the reader already has the file
    document.body.replaceChildren(cv);
    for (const el of [document.documentElement, document.body]) el.style.cssText = `margin:0;padding:0;width:${width}px;height:auto;min-height:0;overflow:visible;background:none`;
    cv.style.minHeight = '0';
    return Math.floor(cv.getBoundingClientRect().height) - 2; // no light hairline under the last row
  }, WIDTH);
  const pdf = await page.pdf({ width: `${WIDTH}px`, height: `${height}px`, printBackground: true, tagged: true, pageRanges: '1' });
  for (const dir of ['public', 'dist']) fs.writeFileSync(`${dir}/resume/Jiv_Tuban_Resume.pdf`, pdf);
  fs.writeFileSync('scripts/resume-pdf.hash', `${resumeHash(fs.readFileSync('dist/resume.html', 'utf8'))}\n`);
} finally {
  await browser.close();
  await server.close();
}
