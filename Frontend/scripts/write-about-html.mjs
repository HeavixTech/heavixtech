import { mkdir, readFile, writeFile } from 'node:fs/promises';
import {
  adminPageSeo, COMPANY_LINKEDIN, COMPANY_POSITIONING, FOUNDER_FACEBOOK, FOUNDER_NAME, FOUNDER_ROLE, notFoundSeo, publicPageSeo,
} from '../src/config/pageSeo.js';
import { caseStudyPath, portfolioCaseStudies } from '../src/config/portfolioCaseStudies.js';

const dist = new URL('../dist/', import.meta.url);
const source = await readFile(new URL('index.html', dist), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${escape(value)}" />`;
const managed = /<title>[^<]*<\/title>|<link\s+rel="canonical"[^>]*>|<meta\s+(?:name="(?:description|robots)"|property="(?:og|twitter):[^"]+")[^>]*>/g;
const stripped = source.replace(managed, '');

const mainNavigation = [
  ['/', 'Home'], ['/services', 'Software development services'], ['/portfolio', 'Project case studies'],
  ['/about', 'About HeavixTech'], ['/careers', 'Careers'], ['/contact', 'Contact HeavixTech'],
];
const anchor = (path, label) => `<a class="text-teal-700 underline" href="${escape(path)}">${escape(label)}</a>`;
const linkList = entries => `<ul class="flex flex-wrap gap-4">${entries.map(([path, label]) => `<li>${anchor(path, label)}</li>`).join('')}</ul>`;

function fallbackHtml(page) {
  const navigation = `<nav aria-label="Main navigation" class="mb-8">${linkList(mainNavigation)}</nav>`;
  let heading = mainNavigation.find(([path]) => path === page.path)?.[1] ?? page.title.replace(/ \| HeavixTech.*$/, '');
  if (page.path === '/') heading = 'HeavixTech';
  let body = `<p>${escape(page.description)}</p>`;
  if (page.path === '/about') {
    body = `<p>${escape(FOUNDER_NAME)} is the ${escape(FOUNDER_ROLE)} of HeavixTech.</p><p>${escape(COMPANY_POSITIONING)}</p><p>${anchor(FOUNDER_FACEBOOK, 'Faheem Zafar on Facebook')} · ${anchor(COMPANY_LINKEDIN, 'HeavixTech on LinkedIn')}</p>`;
  } else if (page.path === '/portfolio') {
    body += `<section class="mt-6"><h2 class="font-bold">Browse HeavixTech case studies</h2>${linkList(portfolioCaseStudies.map(project => [caseStudyPath(project), project.title]))}</section>`;
  } else if (page.path?.startsWith('/portfolio/')) {
    body += `<p class="mt-4">${anchor('/portfolio', 'View all project case studies')} · ${anchor('/contact', 'Discuss a similar project')}</p>`;
  }
  return `<div id="root"><div class="max-w-7xl mx-auto px-6 pt-28 pb-20">${navigation}<main><h1 class="mb-4 text-3xl font-bold">${escape(heading)}</h1>${body}</main></div></div>`;
}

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
  if (page.path || page === notFoundSeo) {
    if (!html.includes('<div id="root"></div>')) throw new Error('Missing React fallback root.');
    html = html.replace('<div id="root"></div>', () => fallbackHtml(page));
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
  writeFile(new URL('404.html', dist), pageHtml(notFoundSeo)),
]);
