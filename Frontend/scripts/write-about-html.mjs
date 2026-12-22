import { readFile, writeFile } from 'node:fs/promises';
import { getPageSeo } from '../src/config/pageSeo.js';

const { title, canonical } = getPageSeo('/about');
const dist = new URL('../dist/', import.meta.url);
const home = await readFile(new URL('index.html', dist), 'utf8');
const safeTitle = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const replacements = [
  [/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`],
  [/<link rel="canonical" href="[^"]*"[^>]*>/, `<link rel="canonical" href="${canonical}" />`],
  ...['og', 'twitter'].flatMap((platform) => [
    [new RegExp(`<meta property="${platform}:title" content="[^"]*"[^>]*>`), `<meta property="${platform}:title" content="${safeTitle}" />`],
    [new RegExp(`<meta property="${platform}:url" content="[^"]*"[^>]*>`), `<meta property="${platform}:url" content="${canonical}" />`],
  ]),
];

const about = replacements.reduce((html, [matcher, replacement]) => {
  if (!matcher.test(html)) throw new Error(`Missing About metadata template: ${matcher}`);
  return html.replace(matcher, replacement);
}, home);
await writeFile(new URL('about.html', dist), about);
