import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { getPageSeo } from '../config/pageSeo.js';

// Layouts
import ClientLayout from '../Layouts/ClientLayout';
import AdminLayout from '../Layouts/AdminLayout';

// Client Pages
import Landing from '../Pages/Landing Page/Landing';
import About from '../Pages/About/About';
import Services from '../Pages/Services/Services';
import Portfolio from '../Pages/Portfolio/Portfolio';
import PortfolioCaseStudy from '../Pages/Portfolio/PortfolioCaseStudy';
import Contact from '../Pages/Contact Us/Contact';
import Careers from '../Pages/Careers/Careers';

// Admin Pages
import Dashboard from '../Pages/Admin/Dashboard';
import AdminPortfolio from '../Pages/Admin/AdminPortfolio';
import AdminEnquiries from '../Pages/Admin/AdminEnquiries';
import AdminSettings from '../Pages/Admin/AdminSettings';
import Login from '../Pages/Admin/Login';
import AdminCareers from '../Pages/Admin/AdminCareers';
import AdminApplications from '../Pages/Admin/AdminApplications';
import NotFound from '../Pages/NotFound';

const AppRoutes = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageSeo(pathname);
    document.title = page.title;
    const setTag = (tagName, attr, key, value, valueAttr = 'content') => {
      let tag = document.head.querySelector(`${tagName}[${attr}="${key}"]`);
      if (!value) {
        tag?.remove();
        return;
      }
      if (!tag) {
        tag = document.createElement(tagName);
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute(valueAttr, value);
    };
    setTag('link', 'rel', 'canonical', page.canonical, 'href');
    setTag('meta', 'name', 'description', page.description);
    setTag('meta', 'name', 'robots', page.robots);
    for (const [key, value] of Object.entries({
      type: 'website', site_name: 'HeavixTech', title: page.title,
      description: page.description, url: page.canonical, image: page.image, 'image:alt': page.imageAlt,
    })) setTag('meta', 'property', `og:${key}`, page.canonical ? value : undefined);
    for (const [key, value] of Object.entries({
      card: 'summary', title: page.title, description: page.description, image: page.image, 'image:alt': page.imageAlt,
    })) {
      document.head.querySelector(`meta[property="twitter:${key}"]`)?.remove();
      setTag('meta', 'name', `twitter:${key}`, page.canonical ? value : undefined);
    }
    document.head.querySelector('meta[property="twitter:url"]')?.remove();
    let schema = document.getElementById('page-structured-data');
    if (page.structuredData) {
      if (!schema) {
        schema = document.createElement('script');
        schema.id = 'page-structured-data';
        schema.type = 'application/ld+json';
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify(page.structuredData);
    } else {
      schema?.remove();
    }
  }, [pathname]);
  return (
    <Routes>
      {/* Client Pages wrapped under ClientLayout */}
      <Route path="/" element={<ClientLayout />}>
        <Route index element={<Landing />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="portfolio/:slug" element={<PortfolioCaseStudy />} />
        <Route path="contact" element={<Contact />} />
        <Route path="careers" element={<Careers />} />
      </Route>

      {/* Admin Pages wrapped under AdminLayout */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="login" element={<Login />} />
        <Route path="portfolio" element={<AdminPortfolio />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="careers" element={<AdminCareers />} />
        <Route path="applications" element={<AdminApplications />} />
      </Route>

      {/* 404 catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
