import { mkdir, readFile, writeFile } from 'node:fs/promises';
import {
  adminPageSeo, COMPANY_LINKEDIN, COMPANY_POSITIONING, FOUNDER_FACEBOOK, FOUNDER_NAME, FOUNDER_ROLE, publicPageSeo,
} from '../src/config/pageSeo.js';

const dist = new URL('../dist/', import.meta.url);
const source = await readFile(new URL('index.html', dist), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${escape(value)}" />`;
const managed = /<title>[^<]*<\/title>|<link\s+rel="canonical"[^>]*>|<meta\s+(?:name="(?:description|robots)"|property="(?:og|twitter):[^"]+")[^>]*>/g;
const stripped = source.replace(managed, '');

function pageHtml(page) {
  const tags = [`<title>${escape(page.title)}</title>`, meta('name', 'description', page.description), meta('name', 'robots', page.robots)];
  if (page.canonical) tags.push(
    `<link rel="canonical" href="${escape(page.canonical)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'HeavixTech'),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', page.canonical),
    meta('property', 'og:image', page.image),
    meta('property', 'og:image:alt', page.imageAlt),
    meta('name', 'twitter:card', 'summary'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', page.image),
    meta('name', 'twitter:image:alt', page.imageAlt),
  );
  if (page.structuredData) tags.push(
    `<script id="page-structured-data" type="application/ld+json">${JSON.stringify(page.structuredData).replaceAll('<', '\\u003c')}</script>`,
  );
  let html = stripped.replace('</head>', () => `  ${tags.join('\n  ')}\n</head>`);
  if (page.path === '/about') {
    const fallback = `<div id="root"><main class="max-w-7xl mx-auto px-6 pt-32 pb-24"><h1>About HeavixTech</h1><p>${escape(FOUNDER_NAME)} is the ${escape(FOUNDER_ROLE)} of HeavixTech.</p><p>${escape(COMPANY_POSITIONING)}</p><p><a href="${FOUNDER_FACEBOOK}">Faheem Zafar on Facebook</a> · <a href="${COMPANY_LINKEDIN}">HeavixTech on LinkedIn</a></p></main></div>`;
    if (!html.includes('<div id="root"></div>')) throw new Error('Missing React fallback root.');
    html = html.replace('<div id="root"></div>', () => fallback);
  }
  return html;
}

if (!stripped.includes('</head>') || stripped === source) throw new Error('Missing SEO template.');
await mkdir(new URL('portfolio/', dist), { recursive: true });
await Promise.all([
  ...publicPageSeo.map(page => {
    const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`;
    return writeFile(new URL(file, dist), pageHtml(page));
  }),
  writeFile(new URL('admin.html', dist), pageHtml(adminPageSeo)),
]);
