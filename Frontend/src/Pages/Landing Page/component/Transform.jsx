import React, { useState, useEffect } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

const resolveImage = (img) => {
  if (!img) return '';
  if (img.startsWith('http') || img.startsWith('blob:')) return img;
  return `http://localhost:5000${img}`;
};

const Transform = () => {
  const [showAll, setShowAll] = useState(false);
  const [services, setServices] = useState([]);
  const [headings, setHeadings] = useState({ servicesSubtitle: '', servicesTitle: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE}/settings`).then((r) => r.json()).catch(() => ({})),
      fetch(`${API_BASE}/services`).then((r) => r.json()).catch(() => []),
    ]).then(([settings, servicesData]) => {
      setHeadings({
        servicesSubtitle: settings.servicesSubtitle || '',
        servicesTitle: settings.servicesTitle || '',
      });
      setServices(Array.isArray(servicesData) ? servicesData : []);
      setLoading(false);
    });
  }, []);

  const visibleServices = showAll ? services : services.slice(0, 4);

  if (loading || services.length === 0) return null;

  return (
    <section className="bg-transparent py-24 px-6 lg:px-8 max-w-7xl mx-auto font-sans relative z-10">
      {/* Header */}
      <div className="mb-12">
        {headings.servicesSubtitle && (
          <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">
            {headings.servicesSubtitle}
          </span>
        )}
        {headings.servicesTitle && (
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mt-2 sm:text-5xl">
            {headings.servicesTitle}
          </h2>
        )}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleServices.map((service, index) => (
          <a
            key={service._id}
            href={service.link || '#'}
            className={`group relative overflow-hidden rounded-2xl aspect-[4/3] w-full bg-slate-900 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 focus:outline-none ${
              index >= 4 ? 'animate-fadeInSlide' : ''
            }`}
          >
            <img
              src={resolveImage(service.image)}
              alt={service.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out opacity-85"
              onError={(e) => { e.target.style.opacity = '0'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent z-10" />
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
              <h3 className="text-xl font-bold text-white leading-snug group-hover:text-teal-300 transition-colors duration-300">
                {service.title}
              </h3>
            </div>
          </a>
        ))}
      </div>

      {/* Expand Button — only show if > 4 services */}
      {services.length > 4 && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-teal-500 text-gray-800 text-sm font-semibold rounded-full hover:bg-teal-50/40 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            {showAll ? (
              <>View Fewer Services <ArrowUp className="h-4 w-4 text-teal-600 animate-bounce" /></>
            ) : (
              <>View More Services <ArrowDown className="h-4 w-4 text-teal-600 animate-bounce" /></>
            )}
          </button>
        </div>
      )}
    </section>
  );
};

export default Transform;
