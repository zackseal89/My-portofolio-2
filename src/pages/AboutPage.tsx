/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, FileText, MapPin, Award, BookOpen } from 'lucide-react';
import { PROFILE, CREDENTIALS, EXPERIENCES, SKILL_CATEGORIES } from '../data';
import zacharyPortrait from '../assets/images/zachary-portrait.jpg';
import BuildLog from '../components/BuildLog';
import { useUI } from '../context/UIContext';

const ADVISORY_PILLARS = [
  {
    title: 'Build vs Buy Clarity',
    body: 'Separating durable internal IP (proprietary retrieval, client scoped data models) from commodity tools so leadership never overbuilds or locks into fragile vendors.',
  },
  {
    title: 'Workflow Optimization',
    body: 'Mapping where senior legal, clinical, or commercial teams lose uncosted hours each week, and removing bottlenecks with narrow, auditable automation.',
  },
  {
    title: 'Data Privacy & Human Approval',
    body: 'Enforcing confidentiality at the database layer (Postgres RLS / RBAC) and requiring explicit human approval on irreversible agent actions.',
  },
  {
    title: 'Measurable ROI',
    body: 'Rooted in Economics and Statistics: every system or creative sprint is tied to response latency, conversion lift, watch time, or billable hour recovery.',
  },
];

export default function AboutPage() {
  const { openContact } = useUI();

  return (
    <div className="w-full">
      {/* STORY HERO */}
      <section
        className="pt-28 md:pt-36 pb-20 px-6 md:px-10 max-w-6xl mx-auto"
        id="about"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Portrait & Facts Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-brand-line bg-brand-surface p-2.5 shadow-sm">
              <div className="aspect-[4/4.5] w-full rounded-xl overflow-hidden bg-brand-subtle">
                <img
                  src={zacharyPortrait}
                  alt="Portrait of Zachary Ongeri"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-brand-line bg-brand-surface p-5 space-y-4 text-xs">
              <div className="flex items-start gap-2.5 pb-3 border-b border-brand-line">
                <MapPin size={14} className="text-brand-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-brand-muted block">
                    Current Role
                  </span>
                  <span className="font-semibold text-brand-dark block mt-0.5">
                    {PROFILE.role}
                  </span>
                  <span className="text-brand-muted">{PROFILE.organization} · {PROFILE.location}</span>
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-brand-line-strong text-brand-dark hover:bg-brand-subtle py-2.5 font-medium transition-colors"
                >
                  <FileText size={13} />
                  <span>Download Resume (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={() => openContact('Executive AI Advisory')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white py-2.5 font-medium transition-colors cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Narrative Biography Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
                Story &amp; Biography
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.06]">
                Zachary Ongeri
              </h1>
              <p className="font-editorial italic text-xl text-brand-muted">
                {PROFILE.role} at {PROFILE.organization} · {PROFILE.umbrellaTitle}
              </p>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-brand-dark/85 leading-[1.78]">
              {PROFILE.fullBioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Executive Advisory Frameworks */}
            <div className="pt-8 border-t border-brand-line space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
                Executive Advisory Frameworks
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ADVISORY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-brand-line bg-brand-surface p-5 space-y-1.5"
                  >
                    <h2 className="font-editorial text-lg font-medium text-brand-dark">
                      {pillar.title}
                    </h2>
                    <p className="text-xs text-brand-muted leading-relaxed">{pillar.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION & CERTIFICATIONS */}
      <section className="py-20 px-6 md:px-10 max-w-6xl mx-auto border-t border-brand-line">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
              Education &amp; Certifications
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-dark">
              Verified Credentials
            </h2>
            <p className="text-sm text-brand-muted leading-relaxed">
              Formal grounding in quantitative economics, cohort leading software engineering, and enterprise AI architecture from Google and Microsoft.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.id}
                className="rounded-2xl border border-brand-line bg-brand-surface p-6 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-accent font-medium">
                    <Award size={12} />
                    <span>{cred.issuer}</span>
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-brand-subtle text-brand-muted">
                    {cred.kind}
                  </span>
                </div>
                <h3 className="font-editorial text-xl text-brand-dark leading-snug">{cred.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{cred.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE TRACK RECORD */}
      <section className="py-20 px-6 md:px-10 max-w-6xl mx-auto border-t border-brand-line">
        <div className="space-y-3 mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
            Track Record
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-dark">
            Experience &amp; Shipped Practice
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-brand-accent font-medium">
                  {exp.period}
                </span>
                <span className="font-mono text-[11px] text-brand-muted">{exp.company}</span>
              </div>
              <h3 className="font-editorial text-2xl text-brand-dark leading-snug">{exp.role}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{exp.description}</p>
              <ul className="space-y-2 pt-3 border-t border-brand-line">
                {exp.bulletPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-brand-dark/85 leading-relaxed">
                    <Check size={13} className="text-brand-accent shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CAPABILITIES MATRIX */}
      <section className="py-20 px-6 md:px-10 max-w-6xl mx-auto border-t border-brand-line">
        <div className="space-y-3 mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
            Technical &amp; Creative Surface
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-dark">
            Core Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-brand-line bg-brand-surface p-6 space-y-4"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-brand-accent font-medium pb-3 border-b border-brand-line">
                {cat.category}
              </h3>
              <ul className="space-y-2 text-xs text-brand-dark/85">
                {cat.skills.map((skill) => (
                  <li key={skill} className="leading-relaxed">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Reading Room Callout */}
        <div className="mt-12 rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-craft font-medium">
              <BookOpen size={13} />
              <span>The Reading Room</span>
            </div>
            <h3 className="font-editorial text-2xl text-brand-dark">
              12 Foundational Texts Behind My Architecture
            </h3>
            <p className="text-xs text-brand-muted leading-relaxed">
              Meadows, Gall, Taleb, Ousterhout, Brooks, and Norman: unfiltered verdicts and exact ways each book shapes my code and direction.
            </p>
          </div>
          <Link
            to="/books"
            className="inline-flex items-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-5 py-2.5 text-xs font-medium transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Explore the Canon</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      <BuildLog />
    </div>
  );
}
