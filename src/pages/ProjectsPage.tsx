/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink, Film, ShieldCheck, Layers } from 'lucide-react';
import { PROJECTS, CASE_STUDIES } from '../data';
import { useUI } from '../context/UIContext';

type DisciplineFilter = 'all' | 'studio' | 'systems' | 'commerce';

const FILTERS: { id: DisciplineFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'studio', label: 'Film' },
  { id: 'systems', label: 'Systems' },
  { id: 'commerce', label: 'Commerce' },
];

export default function ProjectsPage() {
  const { openCaseStudy, openContact } = useUI();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<DisciplineFilter>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.discipline === filter);

  const handleProjectInspect = (projectId: string, discipline: string) => {
    if (discipline === 'studio') {
      navigate('/');
      setTimeout(() => {
        const targetId =
          projectId === 'mau-koffee-commercial'
            ? 'video-case-mau-koffee'
            : 'video-case-narrative-explainers';
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      return;
    }

    const mapped = projectId
      .replace('-platform', '')
      .replace('-migration', '')
      .replace('-brand', '');
    const found = CASE_STUDIES.find((c) => c.id === mapped);
    if (found) {
      openCaseStudy(found.id);
    }
  };

  return (
    <section
      className="pt-28 md:pt-36 pb-24 px-6 md:px-10 w-full max-w-6xl mx-auto"
      id="projects"
    >
      {/* Minimal Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-brand-line mb-12">
        <div className="space-y-3 max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
            Archive · {visibleProjects.length} Shipped
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-[56px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.04]">
            Selected <em className="italic">work</em>.
          </h1>
          <p className="text-sm text-brand-muted leading-relaxed">
            Production AI systems, headless web infrastructure, and broadcast grade brand films.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-brand-line bg-brand-surface p-1 self-start md:self-auto">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                filter === f.id
                  ? 'bg-brand-dark text-brand-bg'
                  : 'text-brand-muted hover:text-brand-dark'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial 2-Column Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            onClick={() => handleProjectInspect(project.id, project.discipline)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleProjectInspect(project.id, project.discipline);
              }
            }}
            tabIndex={0}
            role="button"
            className="group flex flex-col justify-between space-y-4 cursor-pointer"
          >
            <div className="space-y-4">
              {/* Visual Frame */}
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-brand-line bg-brand-subtle relative flex items-center justify-center">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-brand-muted/50">
                    {project.discipline === 'studio' ? (
                      <Film size={32} strokeWidth={1.3} />
                    ) : project.discipline === 'systems' ? (
                      <ShieldCheck size={32} strokeWidth={1.3} />
                    ) : (
                      <Layers size={32} strokeWidth={1.3} />
                    )}
                    <span className="font-mono text-[10px] uppercase tracking-widest">
                      {project.category}
                    </span>
                  </div>
                )}

                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white font-mono text-[10px] tracking-[0.06em]">
                  {project.status}
                </span>
              </div>

              {/* Tight Editorial Metadata */}
              <div className="space-y-1.5 px-0.5">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-[10.5px] uppercase tracking-[0.1em] font-medium ${
                      project.discipline === 'studio' ? 'text-brand-craft' : 'text-brand-accent'
                    }`}
                  >
                    {project.category}
                  </span>
                  <span className="font-mono text-[10.5px] text-brand-muted">
                    {project.technologies.slice(0, 2).join(' · ')}
                  </span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-[28px] font-normal text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                  {project.title}
                </h2>

                <p className="text-sm text-brand-muted leading-relaxed">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Minimal Action Line */}
            <div className="pt-3 border-t border-brand-line flex items-center justify-between px-0.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-dark group-hover:text-brand-accent transition-colors">
                <span>{project.discipline === 'studio' ? 'Watch Master' : 'Read Case Study'}</span>
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </span>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-brand-muted hover:text-brand-dark transition-colors"
                >
                  <span>Visit Live</span>
                  <ExternalLink size={11} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Direct Closing Line */}
      <div className="mt-20 pt-10 border-t border-brand-line flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <p className="font-editorial text-2xl sm:text-3xl text-brand-dark">
          Want to see your product through this pipeline?
        </p>
        <button
          type="button"
          onClick={() => openContact('Brand Commercial / Product Ad')}
          className="inline-flex items-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-6 py-3 text-xs font-medium transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <span>Request a 10s Spec Concept</span>
          <ArrowUpRight size={14} />
        </button>
      </div>
    </section>
  );
}
