import React, { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';

import { API_BASE, getImageUrl } from '../../config/api';
import { caseStudyPath, findCaseStudyBySlug, portfolioCaseStudies } from '../../config/portfolioCaseStudies';

export default function PortfolioCaseStudy() {
  const { slug } = useParams();
  const project = findCaseStudyBySlug(slug);
  const heading = useRef(null);
  const { data: portfolios, isPending, isError, refetch } = useQuery({
    queryKey: ['portfolios'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/portfolios`);
      if (!response.ok) throw new Error('Unable to load portfolio.');
      const records = await response.json();
      if (!Array.isArray(records)) throw new Error('Unable to load portfolio.');
      return records;
    },
    enabled: Boolean(project),
  });
  const item = project && Array.isArray(portfolios)
    ? portfolios.find(record => record.title === project.title && record.type === 'Case Study')
    : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [item?.title]);

  const back = (
    <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:underline">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All case studies
    </Link>
  );
  const wrap = 'max-w-5xl mx-auto px-6 lg:px-8 pt-32 pb-24';
  if (!project || (!isPending && !isError && !item)) {
    return <section className={wrap}>{back}<h1 className="mt-6 text-3xl font-bold">Case study not found</h1></section>;
  }
  if (isError) {
    return (
      <section className={wrap}>
        {back}
        <h1 className="mt-6 text-3xl font-bold">Couldn’t load this case study</h1>
        <button type="button" onClick={() => refetch()} className="mt-4 font-semibold text-teal-700 underline">Try again</button>
      </section>
    );
  }
  if (isPending) return <section className={wrap} aria-busy="true">{back}<p role="status" className="mt-6">Loading case study…</p></section>;

  const cover = getImageUrl(item.image);
  const related = portfolioCaseStudies.filter(other => other.slug !== project.slug
    && portfolios.some(record => record.title === other.title && record.type === 'Case Study'));
  return (
    <article className={wrap}>
      {back}
      <header className="mt-7 mb-8 max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-wider text-teal-700">Case study {item.category && `· ${item.category}`}</p>
        <h1 ref={heading} tabIndex={-1} className="mt-3 text-4xl font-extrabold text-slate-900 sm:text-5xl">{item.title}</h1>
        <p className="mt-5 text-lg text-slate-600 leading-relaxed">{item.description}</p>
      </header>
      {cover && (
        <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 mb-10">
          <img
            src={cover}
            alt={`${item.title} case study cover`}
            className="h-full w-full object-cover"
            onError={event => { event.currentTarget.parentElement.hidden = true; }}
          />
        </div>
      )}
      <div className="space-y-8 max-w-3xl">
        <section>
          <h2 className="text-xl font-bold text-slate-900">Problem</h2>
          <p className="mt-2 text-slate-700 leading-relaxed">{project.problem}</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-slate-900">What HeavixTech delivered</h2>
          <p className="mt-2 text-slate-700 leading-relaxed">{project.delivery}</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-slate-900">Project highlight</h2>
          <p className="mt-2 text-slate-700 leading-relaxed">{project.highlight}</p>
        </section>
      </div>
      <div className="mt-10 flex flex-wrap gap-5">
        <Link to="/contact" className="inline-flex items-center rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800">Discuss a similar project</Link>
        {project.officialUrl && (
          <a href={project.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:underline">
            Visit official project site <ExternalLink className="h-4 w-4" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
      {related.length > 0 && (
        <nav aria-label="More HeavixTech case studies" className="mt-12 border-t border-slate-200 pt-7">
          <h2 className="text-xl font-bold text-slate-900">More HeavixTech case studies</h2>
          <ul className="mt-3 space-y-2">
            {related.map(other => (
              <li key={other.slug}>
                <Link to={caseStudyPath(other)} className="font-semibold text-teal-700 hover:underline">{other.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
