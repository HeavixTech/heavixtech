import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

const resolveImage = (img) => {
  if (!img) return '';
  if (img.startsWith('http') || img.startsWith('blob:')) return img;
  return `http://localhost:5000${img}`;
};

const Team = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [headings, setHeadings] = useState({ teamSubtitle: '', teamTitle: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE}/settings`).then((r) => r.json()).catch(() => ({})),
      fetch(`${API_BASE}/team`).then((r) => r.json()).catch(() => []),
    ]).then(([settings, teamData]) => {
      setHeadings({
        teamSubtitle: settings.teamSubtitle || '',
        teamTitle: settings.teamTitle || '',
      });
      setTeamMembers(Array.isArray(teamData) ? teamData : []);
      setLoading(false);
    });
  }, []);

  if (loading || teamMembers.length === 0) return null;

  return (
    <section className="bg-transparent py-24 border-t border-b border-gray-150 font-sans overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          {headings.teamSubtitle && (
            <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">
              {headings.teamSubtitle}
            </span>
          )}
          {headings.teamTitle && (
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mt-2 sm:text-5xl">
              {headings.teamTitle}
            </h2>
          )}
        </div>
        <div className="mt-6 md:mt-0">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 group transition-colors"
          >
            Learn More About Our Team
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      <div className="relative w-full flex overflow-hidden py-4">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50/50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50/50 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 whitespace-nowrap animate-marquee-left">
          {[...teamMembers, ...teamMembers, ...teamMembers].map((member, idx) => (
            <Link
              key={idx}
              to="/about"
              state={{ highlightMember: member.name }}
              className="group flex flex-col bg-white border border-gray-150 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:border-teal-150 hover:-translate-y-1.5 transition-all duration-300 w-[240px] shrink-0 cursor-pointer whitespace-normal"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100 mb-4">
                <img
                  src={resolveImage(member.image)}
                  alt={member.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {member.name}
                </h4>
                <p className="text-xs text-gray-500 font-medium mt-1">{member.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
