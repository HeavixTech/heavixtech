import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Users, Target, Shield, Zap, Sparkles } from 'lucide-react';
import { COMPANY_POSITIONING } from '../../config/pageSeo';

const About = () => {
  const location = useLocation();
  const memberRefs = useRef({});
  const [highlightedMember, setHighlightedMember] = useState(null);

  const teamMembers = [
    {
      name: 'Faheem Zafar',
      role: 'Founder & CEO',
      initials: 'FZ',
      image: '/faheem-zafar-headshot.webp',
      imagePosition: '50% 22%',
      bio: 'Faheem Zafar is the Founder & CEO of HeavixTech.',
      facebook: 'https://www.facebook.com/faheem.zafar.52',
    },
    {
      name: 'Alex Rivera',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=450',
      bio: 'Alex steers the technical vision, managing core engineering strategies and bleeding-edge frameworks across our AI and web divisions.',
      tags: ['Next.js', 'Kubernetes', 'Scalability'],
    },
    {
      name: 'Elena Rostova',
      role: 'VP of Engineering',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=450',
      bio: 'Elena coordinates our cross-functional engineering teams, ensuring rapid agile sprints and secure continuous integration standards.',
      tags: ['Agile', 'Team Leadership', 'CI/CD'],
    },
    {
      name: 'Marcus Chen',
      role: 'Principal AI Research Scientist',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=450',
      bio: 'Marcus leads our Generative AI integrations, optimizing custom LLMs and deep machine learning networks for automation operations.',
      tags: ['OpenAI', 'Python', 'Machine Learning'],
    },
    {
      name: 'Sofia Martinez',
      role: 'Head of Product Design',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=450',
      bio: 'Sofia oversees wireframes, prototypes, and user interfaces. She crafts conversion-oriented, pixel-perfect visual design languages.',
      tags: ['UI/UX Design', 'Figma', 'Prototyping'],
    },
    {
      name: 'David Vance',
      role: 'Senior Cloud Architect',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=450',
      bio: 'David constructs secure, reliable AWS and GCP cloud solutions. Specialized in multi-region failovers and auto-scaling configurations.',
      tags: ['AWS', 'Terraform', 'Docker'],
    },
  ];

  const values = [
    {
      icon: <Target className="h-6 w-6 text-teal-600" />,
      title: "Visionary Engineering",
      description: "We think beyond current tech limits, designing durable architectures that scale elegantly with your long-term roadmap."
    },
    {
      icon: <Shield className="h-6 w-6 text-blue-600" />,
      title: "Security by Design",
      description: "Cybersecurity isn't a wrapper; it's the core. We integrate strict auditing and encryption standards into every codebase."
    },
    {
      icon: <Zap className="h-6 w-6 text-amber-500" />,
      title: "High Performance",
      description: "Milliseconds translate to millions. We design ultra-optimized systems delivering exceptional user experiences under load."
    }
  ];

  useEffect(() => {
    if (location.state && location.state.highlightMember) {
      const name = location.state.highlightMember;
      setHighlightedMember(name);

      const scrollTimer = setTimeout(() => {
        const targetElement = memberRefs.current[name];
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);

      const resetTimer = setTimeout(() => {
        setHighlightedMember(null);
      }, 3500);

      return () => {
        clearTimeout(scrollTimer);
        clearTimeout(resetTimer);
      };
    }
  }, [location.state]);

  return (
    <div className="pt-32 pb-24 bg-transparent font-sans text-gray-900 relative z-10">
      
      {/* Bio / History Block */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="animate-fadeInSlide">
          <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-teal-500" /> WHO WE ARE
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mt-2 sm:text-5xl max-w-3xl leading-[1.1] tracking-tight">
            We engineer elite digital systems for global enterprises.
          </h1>
          <p className="text-lg text-gray-500 mt-6 max-w-3xl leading-relaxed">
            HeavixTech was founded with the mission of delivering high-performance, secure, and visually stunning digital systems. Our teams combine expert programming standards with creative interface designs to build enterprise-grade software that helps businesses scale dynamically.
          </p>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl leading-relaxed">{COMPANY_POSITIONING}</p>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-24 border-t border-gray-150 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, idx) => (
            <div key={idx} className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="p-3 bg-slate-50 border border-gray-100 rounded-xl w-fit mb-5">
                {val.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{val.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Grid of Team Profiles */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 border-t border-gray-150 pt-20" id="team">
        
        {/* Section Title */}
        <div className="flex items-center gap-3 mb-16">
          <div className="p-2 rounded-lg bg-teal-50 text-teal-600 border border-teal-100">
            <Users className="h-5 w-5" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Our Elite Technical Team
          </h2>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => {
            const isHighlighted = highlightedMember === member.name;
            return (
              <div
                key={index}
                ref={(el) => (memberRefs.current[member.name] = el)}
                className={`flex flex-col bg-white border rounded-3xl overflow-hidden transition-all duration-500 ${
                  isHighlighted
                    ? 'border-teal-500 ring-4 ring-teal-500/20 shadow-2xl scale-[1.03] translate-y-[-4px]'
                    : 'border-gray-150 shadow-sm hover:shadow-xl hover:border-teal-150 hover:-translate-y-1.5'
                } group`}
              >
                {/* Picture Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined}
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div aria-hidden="true" className="flex h-full items-center justify-center bg-teal-50 text-5xl font-bold tracking-tight text-teal-800">
                      {member.initials}
                    </div>
                  )}
                  {isHighlighted && (
                    <div className="absolute inset-0 bg-teal-500/5 animate-pulse pointer-events-none" />
                  )}
                </div>

                {/* Details card body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold text-teal-600 mt-1">
                      {member.role}
                    </p>
                    <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  {member.facebook ? (
                    <a
                      href={member.facebook}
                      className="mt-6 w-fit border-t border-gray-100 pt-6 text-sm font-semibold text-teal-700 hover:underline"
                    >
                      {member.name} on Facebook
                    </a>
                  ) : null}

                  {!member.facebook && <div className="mt-6 pt-6 border-t border-gray-100">
                    {/* Skill tags */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {member.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-semibold text-gray-600 bg-slate-50 border border-gray-100 px-2.5 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Social mock links */}
                    <div className="flex items-center gap-4 mt-2">
                      <a
                        href="#"
                        className="text-gray-400 hover:text-blue-600 transition-colors p-1"
                        aria-label="LinkedIn Profile"
                      >
                        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-blue-400 transition-colors p-1"
                        aria-label="Twitter Profile"
                      >
                        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                        aria-label="Email Member"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </div>
                  </div>}

                </div>

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};

export default About;
