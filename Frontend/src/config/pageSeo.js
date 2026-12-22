const homepageSeo = {
  title: 'HeavixTech | Premium Enterprise Systems & Custom Software Development',
  canonical: 'https://www.heavixtech.com/',
};

const aboutSeo = {
  title: 'About HeavixTech | Faheem Zafar, Founder & CEO',
  canonical: 'https://www.heavixtech.com/about',
};

export function getPageSeo(pathname) {
  return /^\/about\/?$/i.test(pathname) ? aboutSeo : homepageSeo;
}
