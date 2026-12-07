/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ExternalLink, Film, ShieldCheck, Layers } from 'lucide-react';
import { PROJECTS, CASE_STUDIES } from '../data';
import { useUI } from '../context/UIContext';

type DisciplineFilter = 'all' | 'studio' | 'systems' | 'commerce';

const FILTERS: { id: DisciplineFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'studio', label: 'Commercials & Film' },
  { id: 'systems', label: 'AI & Web Systems' },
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
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-brand-line mb-12">
        <div className="space-y-4 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
            Selected Archive
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.06]">
            Work across <em className="italic">cinema</em> and <em className="italic">code</em>.
          </h1>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
            Production regulatory platforms, human governed agents, headless web infrastructure, DTC storefronts, broadcast brand commercials, and narrative explainer films.
          </p>
        </div>

        {/* Discipline Filter */}
        <div className="inline-flex flex-wrap rounded-full border border-brand-line bg-brand-surface p-1 self-start lg:self-auto">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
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

      {/* Work Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group rounded-2xl border border-brand-line hover:border-brand-line-strong bg-brand-surface overflow-hidden flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-brand-line bg-brand-subtle relative flex items-center justify-center">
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
                      <Film size={36} strokeWidth={1.3} />
                    ) : project.discipline === 'systems' ? (
                      <ShieldCheck size={36} strokeWidth={1.3} />
                    ) : (
                      <Layers size={36} strokeWidth={1.3} />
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

              <div className="p-6 md:p-7 space-y-3">
                <p
                  className={`font-mono text-[10.5px] uppercase tracking-[0.1em] font-medium ${
                    project.discipline === 'studio' ? 'text-brand-craft' : 'text-brand-accent'
                  }`}
                >
                  {project.category}
                </p>
                <h2 className="font-editorial text-2xl sm:text-[26px] text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                  {project.title}
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-brand-subtle border border-brand-line font-mono text-[10px] text-brand-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 md:px-7 py-4 border-t border-brand-line bg-brand-subtle/40 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleProjectInspect(project.id, project.discipline)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-dark hover:text-brand-accent transition-colors cursor-pointer"
              >
                <span>
                  {project.discipline === 'studio' ? 'Watch Master & Breakdown' : 'Open Case Study'}
                </span>
                <ArrowRight size={13} />
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-brand-accent hover:text-brand-dark transition-colors"
                >
                  <span>Live</span>
                  <ExternalLink size={11} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Nudge */}
      <div className="mt-16 rounded-2xl border border-brand-line bg-brand-surface p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="font-editorial text-2xl text-brand-dark">
            Have a specific product or system in mind?
          </h3>
          <p className="text-sm text-brand-muted">
            Request a custom 10 second spec concept or book a technical architecture call.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openContact()}
          className="inline-flex items-center justify-center rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-6 py-3 text-xs font-medium transition-colors shrink-0 cursor-pointer"
        >
          Start a Conversation
        </button>
      </div>
    </section>
  );
}
