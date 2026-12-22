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
    const { title, canonical } = getPageSeo(pathname);
    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    for (const platform of ['og', 'twitter']) {
      document.querySelector(`meta[property="${platform}:title"]`)?.setAttribute('content', title);
      document.querySelector(`meta[property="${platform}:url"]`)?.setAttribute('content', canonical);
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
