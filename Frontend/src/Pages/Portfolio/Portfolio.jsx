import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Layers, BookOpen, ArrowRight, ExternalLink, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';

import { API_BASE, getImageUrl } from '../../config/api';
import { caseStudyPath, findCaseStudyByTitle } from '../../config/portfolioCaseStudies';
import { PORTFOLIO_LINK_LABELS, projectLinkKind, publicProjectUrl } from '../../config/portfolioProjectLink';

const resolveImage = getImageUrl;

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('All');

  // TanStack Query to fetch portfolios
  const { data: portfolios = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['portfolios'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/portfolios`);
      if (!res.ok) {
        throw new Error('Failed to fetch portfolios');
      }
      return res.json();
    },
  });

  const tabs = ['All', 'Case Study', 'Insights'];

  const filteredItems = activeTab === 'All'
    ? portfolios
    : portfolios.filter(item => item.type === activeTab);

  return (
    <div className="pt-32 pb-24 bg-transparent font-sans text-gray-900 relative z-10">
      
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <div className="animate-fadeInSlide max-w-3xl">
          <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-teal-500" /> CLIENT PORTFOLIO
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mt-2 sm:text-5xl leading-[1.1] tracking-tight">
            Case Studies and Engineering Insights
          </h1>
          <p className="text-lg text-gray-500 mt-6 leading-relaxed">
            Discover how we apply software design standards, cloud automation architectures, and Generative AI pipelines to deliver real business outcomes.
          </p>
        </div>
      </div>

      {/* Tabs Filter Row */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="flex gap-2.5 border-b border-gray-150 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer focus:outline-none ${
                activeTab === tab
                  ? 'bg-teal-500 text-white shadow-md'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
              }`}
            >
              {tab === 'Case Study' ? 'Case Studies' : tab === 'Insights' ? 'Insights & Blogs' : 'Show All'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {isLoading ? (
          /* Loading Skeleton Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-white border border-gray-100 rounded-3xl overflow-hidden p-6 space-y-4 animate-pulse">
                <div className="aspect-[16/10] w-full rounded-2xl bg-gray-100" />
                <div className="h-4 w-1/4 rounded bg-gray-100" />
                <div className="h-6 w-3/4 rounded bg-gray-100" />
                <div className="h-4 w-5/6 rounded bg-gray-100" />
                <div className="flex gap-2 pt-2">
                  <div className="h-6 w-16 rounded-full bg-gray-100" />
                  <div className="h-6 w-16 rounded-full bg-gray-100" />
                  <div className="h-6 w-16 rounded-full bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          /* Error State Card */
          <div className="flex flex-col items-center justify-center p-12 bg-white border border-gray-100 rounded-3xl shadow-sm text-center">
            <div className="h-12 w-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 mb-4">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Unable to load portfolio</h3>
            <p className="text-gray-500 text-sm mt-1 max-w-sm">
              We couldn't connect to our database services. Please reload or check back shortly.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold rounded-xl shadow transition-all duration-200 cursor-pointer active:scale-95"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Try Again
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center p-16 bg-white border border-gray-100 rounded-3xl shadow-sm text-center text-gray-400">
            <Layers className="h-12 w-12 mb-3 opacity-20 text-gray-600" />
            <h3 className="text-base font-bold text-gray-900">No items found</h3>
            <p className="text-sm text-gray-500 mt-1">There are no showcase items in this category yet.</p>
          </div>
        ) : (
          /* Portfolio Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredItems.map((item) => {
              const caseStudy = item.type === 'Case Study' ? findCaseStudyByTitle(item.title) : undefined;
              const destination = publicProjectUrl(item.projectLink?.url);
              const kind = item.projectLink?.kind;
              const label = projectLinkKind(kind) ? PORTFOLIO_LINK_LABELS[kind] : null;
              return (
                <div 
                  key={item._id}
                  className="group relative bg-white border border-gray-150 rounded-3xl focus-within:ring-2 focus-within:ring-teal-600 overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-150 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Image and Stats Badge */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img 
                      src={resolveImage(item.image)} 
                      alt={item.title} 
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-102 transition-transform duration-500 ease-out"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />

                    {item.stats && (
                      <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-sm text-teal-300 border border-slate-700/50 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-sm z-10">
                        {item.stats}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-40" />
                  </div>

                  {/* Details */}
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <span className={`inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider mb-4 ${
                        item.type === 'Case Study' ? 'text-teal-600' : 'text-blue-600'
                      }`}>
                        {item.type === 'Case Study' ? <Layers className="h-3.5 w-3.5" /> : <BookOpen className="h-3.5 w-3.5" />}
                        {item.type} • {item.category}
                      </span>

                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-3 leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-500 leading-relaxed mb-6">
                        {item.description}
                      </p>
                    </div>

                    {/* Tech and CTA links */}
                    <div>
                      {item.tech && item.tech.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 mb-6">
                          {item.tech.map((t, idx) => (
                            <span 
                              key={idx}
                              className="text-[10px] font-bold text-gray-500 bg-slate-50 border border-gray-100 px-2.5 py-1 rounded-full"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      {caseStudy ? (
                        <Link
                          to={caseStudyPath(caseStudy)}
                          aria-label={`View case study: ${item.title}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline after:absolute after:inset-0 after:z-20"
                        >
                          View case study <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : destination && label ? (
                        <a
                          href={destination}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${label}: ${item.title} (opens in a new tab)`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline after:absolute after:inset-0 after:z-20"
                        >
                          {label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 group-hover:text-teal-700 hover:underline cursor-pointer"
                        >
                          Request Details <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};

export default Portfolio;
