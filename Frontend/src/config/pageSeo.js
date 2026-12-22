import { caseStudyPath, findCaseStudyBySlug } from './portfolioCaseStudies.js';

const homepageSeo = {
  title: 'HeavixTech | Premium Enterprise Systems & Custom Software Development',
  canonical: 'https://www.heavixtech.com/',
};

const aboutSeo = {
  title: 'About HeavixTech | Faheem Zafar, Founder & CEO',
  canonical: 'https://www.heavixtech.com/about',
};

export function getPageSeo(pathname) {
  if (/^\/about\/?$/i.test(pathname)) return aboutSeo;
  const project = findCaseStudyBySlug(pathname.match(/^\/portfolio\/([a-z0-9-]+)\/?$/)?.[1]);
  if (project) return { title: `${project.title} | HeavixTech Case Study`, canonical: `https://www.heavixtech.com${caseStudyPath(project)}` };
  return homepageSeo;
}
