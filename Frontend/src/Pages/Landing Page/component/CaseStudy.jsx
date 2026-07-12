import React, { useState, useEffect } from 'react';
import { ArrowRight, BookOpen, Layers } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

const resolveImage = (img) => {
  if (!img) return '';
  if (img.startsWith('http') || img.startsWith('blob:')) return img;
  return `http://localhost:5000${img}`;
};

const CaseStudy = () => {
  const [headings, setHeadings] = useState({ caseStudySubtitle: '', caseStudyTitle: '', caseStudyDesc: '' });
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE}/settings`).then((r) => r.json()).catch(() => ({})),
      fetch(`${API_BASE}/case-studies`).then((r) => r.json()).catch(() => []),
    ]).then(([settings, casesData]) => {
      setHeadings({
        caseStudySubtitle: settings.caseStudySubtitle || '',
        caseStudyTitle: settings.caseStudyTitle || '',
        caseStudyDesc: settings.caseStudyDesc || '',
      });
      setCards(Array.isArray(casesData) ? casesData : []);
      setLoading(false);
    });
  }, []);

  if (loading || cards.length === 0) return null;

  // Distribute cards evenly across 3 columns
  const third = Math.ceil(cards.length / 3);
  const col1 = cards.slice(0, third);
  const col2 = cards.slice(third, third * 2);
  const col3 = cards.slice(third * 2);

  const renderCard = (card) => (
    <div
      key={card._id}
      className={`group relative overflow-hidden rounded-2xl w-full border border-gray-100 hover:border-teal-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
        card.bg ? `${card.bg} text-white` : 'bg-white text-gray-900'
      }`}
    >
      {/* Abstract bg for cards without images */}
      {card.bg && !card.image && (
        <div className="absolute inset-0 opacity-20 grid grid-cols-4 gap-2 p-6 z-0">
          {Array.from({ length: 16 }).map((_, idx) => (
            <div key={idx} className="bg-blue-400 rounded-md" />
          ))}
        </div>
      )}

      {card.image && (
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <img
            src={resolveImage(card.image)}
            alt={card.title}
            className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
        </div>
      )}

      <div className="p-6 relative z-20">
        <span className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider mb-3 ${
          card.type === 'Case Study' ? 'text-teal-500' : 'text-gray-400'
        }`}>
          {card.type === 'Case Study' ? <Layers className="h-3 w-3" /> : <BookOpen className="h-3 w-3" />}
          {card.type}
        </span>
        <h4 className="text-base font-bold leading-snug group-hover:text-teal-600 transition-colors duration-300">
          {card.title}
        </h4>
      </div>
    </div>
  );

  return (
    <section className="relative bg-transparent py-24 px-6 lg:px-8 overflow-hidden select-none font-sans z-10">
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left — Labels & CTA */}
        <div className="lg:col-span-4 flex flex-col items-start pt-6">
          {headings.caseStudySubtitle && (
            <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">
              {headings.caseStudySubtitle}
            </span>
          )}
          {headings.caseStudyTitle && (
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mt-3 sm:text-5xl leading-[1.15]">
              {headings.caseStudyTitle}
            </h2>
          )}
          {headings.caseStudyDesc && (
            <p className="text-base text-gray-500 mt-6 leading-relaxed">{headings.caseStudyDesc}</p>
          )}
          <a
            href="/portfolio"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-95 group"
          >
            Explore More
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Right — 3-column masonry */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col gap-6">{col1.map(renderCard)}</div>
          <div className="flex flex-col gap-6 sm:mt-10">{col2.map(renderCard)}</div>
          <div className="flex flex-col gap-6">{col3.map(renderCard)}</div>
        </div>

      </div>
    </section>
  );
};

export default CaseStudy;
