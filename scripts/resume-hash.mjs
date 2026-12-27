import { createHash } from 'node:crypto';

// A hash of the words on the built resume page, to tell when the PDF is older than the page.
export const resumeHash = (html) => createHash('sha256')
  .update(html.slice(html.indexOf('<main'), html.indexOf('</main>')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).digest('hex');
