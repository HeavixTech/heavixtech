import { caseStudyPath, portfolioCaseStudies } from './portfolioCaseStudies.js';

const ORIGIN = 'https://www.heavixtech.com';
export const FOUNDER_NAME = 'Faheem Zafar';
export const FOUNDER_ROLE = 'Founder & CEO';
export const FOUNDER_FACEBOOK = 'https://www.facebook.com/faheem.zafar.52';
export const COMPANY_LINKEDIN = 'https://www.linkedin.com/company/heavixtech/';
export const COMPANY_INSTAGRAM = 'https://www.instagram.com/heavixtech/';
export const COMPANY_POSITIONING = 'HeavixTech is headquartered in New York, United States, with its core engineering and delivery team based in Pakistan.';
const LOGO = `${ORIGIN}/Logo1.png`;
const FOUNDER_PHOTO = `${ORIGIN}/faheem-zafar-headshot.webp`;
const ORGANIZATION_ID = `${ORIGIN}/#organization`;
const PERSON_ID = `${ORIGIN}/about#faheem-zafar`;
const context = 'https://schema.org';
const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'HeavixTech',
  url: `${ORIGIN}/`,
  logo: LOGO,
  sameAs: [COMPANY_LINKEDIN, COMPANY_INSTAGRAM],
};
const founder = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: FOUNDER_NAME,
  jobTitle: FOUNDER_ROLE,
  url: `${ORIGIN}/about`,
  image: FOUNDER_PHOTO,
  worksFor: { '@id': ORGANIZATION_ID },
  sameAs: [FOUNDER_FACEBOOK],
};

export const publicPageSeo = [
  {
    path: '/',
    title: 'HeavixTech | Premium Enterprise Systems & Custom Software Development',
    description: 'HeavixTech builds custom software, mobile apps, scalable web systems and generative AI integrations.',
    structuredData: { '@context': context, ...organization },
  },
  {
    path: '/about',
    title: 'About HeavixTech | Faheem Zafar, Founder & CEO',
    description: 'Faheem Zafar is the Founder & CEO of HeavixTech. Learn about the company and its software engineering team.',
    image: FOUNDER_PHOTO,
    imageAlt: 'Faheem Zafar',
    structuredData: {
      '@context': context,
      '@graph': [{ ...organization, founder: { '@id': PERSON_ID } }, founder],
    },
  },
  { path: '/services', title: 'Custom Software Development Services | HeavixTech', description: 'Explore HeavixTech’s custom software, web and mobile development, and AI integration services.' },
  { path: '/portfolio', title: 'Software Portfolio and Case Studies | HeavixTech', description: 'Explore HeavixTech’s software delivery work in AI contact centers, healthcare claims, regulatory reporting, and freight logistics.' },
  { path: '/careers', title: 'Careers | HeavixTech', description: 'Explore career opportunities and open roles at HeavixTech.' },
  { path: '/contact', title: 'Contact HeavixTech', description: 'Contact HeavixTech to discuss your custom software project, requirements, or support needs.' },
  ...portfolioCaseStudies.map(project => ({
    path: caseStudyPath(project),
    title: `${project.title} | HeavixTech Case Study`,
    description: project.delivery,
  })),
].map(page => ({
  image: LOGO,
  imageAlt: 'HeavixTech logo',
  robots: 'index, follow',
  canonical: ORIGIN + page.path,
  ...page,
}));

export const adminPageSeo = {
  title: 'HeavixTech Admin',
  description: 'HeavixTech administrator portal.',
  robots: 'noindex, nofollow',
};

export const notFoundSeo = {
  title: 'Page not found | HeavixTech',
  description: 'The requested page could not be found.',
  robots: 'noindex, follow',
};

export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (path === '/admin' || path.startsWith('/admin/')) return adminPageSeo;
  return publicPageSeo.find(page => page.path === path) ?? notFoundSeo;
}
