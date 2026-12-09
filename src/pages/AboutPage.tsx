/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText, BookOpen } from 'lucide-react';
import { PROFILE, CREDENTIALS, EXPERIENCES } from '../data';
import zacharyPortrait from '../assets/images/zachary-portrait.webp';
import { useUI } from '../context/UIContext';

const BIO_STORIES = [
  "I am MNL Advocates LLP's AI & Digital Transformation Associate. I design and build the firm's AI applications, retrieval systems, and digital infrastructure, including RegWatch (covering Central Bank of Kenya and ODPC filings with role based access controls) and the firm's migration to a headless web architecture with stronger search discovery.",
  'Outside institutional software, I run an independent commercial production studio. Powered by a custom agentic pipeline, I direct product locked brand commercials and high retention narrative explainer films, bringing broadcast grade taste and label accuracy without traditional shoot timelines.',
  'I hold a B.Sc. in Economics and Statistics from the University of Nairobi, finished top of my cohort in the Power Learn Project Software Engineering programme, and hold Google Agentic Professional Architect, Google AI, and Microsoft executive AI certifications. My work with leaders stays anchored to practical frameworks: build vs buy decisions, workflow optimization, data privacy, and measurable ROI.',
];

const CORE_PRINCIPLES = [
  {
    number: '01',
    title: 'Brand safety is engineered, not prompted.',
    detail: 'Exact packaging locks, 1fps contact sheet audits, and server side publishing gates keep both film and software reliable under scrutiny.',
  },
  {
    number: '02',
    title: 'Privacy belongs in the database.',
    detail: 'Multi tenant isolation lives in Postgres Row Level Security so queries fail closed regardless of application code.',
  },
  {
    number: '03',
    title: 'Humans approve consequential actions.',
    detail: 'Agents handle triage, drafting, and retrieval; people hold final authority before anything touches a client or live channel.',
  },
  {
    number: '04',
    title: 'One architect beats four handoffs.',
    detail: 'Holding story, design, data modelling, and deployment together removes the seams where quality usually dies.',
  },
];

export default function AboutPage() {
  const { openContact } = useUI();

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-10 max-w-6xl mx-auto">
      {/* SECTION 1: EDITORIAL MONOGRAPH OPENING */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-brand-line items-start" id="about">
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl overflow-hidden border border-brand-line bg-brand-surface p-2 shadow-sm">
            <div className="aspect-[4/4.4] w-full rounded-xl overflow-hidden bg-brand-subtle">
              <img
                src={zacharyPortrait}
                alt="Portrait of Zachary Ongeri"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-3 px-0.5">
            <div>
              <p className="text-sm font-semibold text-brand-dark">{PROFILE.role}</p>
              <p className="text-xs text-brand-muted">
                {PROFILE.organization} · {PROFILE.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => openContact('Executive AI Advisory')}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-4 py-2 text-xs font-medium transition-colors cursor-pointer"
              >
                <span>Book a Call</span>
                <ArrowUpRight size={13} />
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-line-strong text-brand-dark hover:bg-brand-surface px-4 py-2 text-xs font-medium transition-colors"
              >
                <FileText size={13} />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
              About
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.05]">
              Zachary Ongeri
            </h1>
            <p className="font-editorial italic text-xl text-brand-muted">
              {PROFILE.umbrellaTitle}
            </p>
          </div>

          <div className="space-y-5 text-[15px] sm:text-base text-brand-dark/85 leading-[1.76]">
            {BIO_STORIES.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: TRACK RECORD & CREDENTIALS LEDGER */}
      <section className="py-16 border-b border-brand-line grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Roles */}
        <div className="lg:col-span-7 space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
            Track Record
          </p>
          <div className="divide-y divide-brand-line border-t border-brand-line">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="py-5 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-editorial text-xl text-brand-dark">{exp.role}</h2>
                  <span className="font-mono text-[10.5px] text-brand-accent font-medium">
                    {exp.company} · {exp.period}
                  </span>
                </div>
                <p className="text-sm text-brand-muted leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials */}
        <div className="lg:col-span-5 space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
            Education &amp; Certifications
          </p>
          <div className="divide-y divide-brand-line border-t border-brand-line">
            {CREDENTIALS.map((cred) => (
              <div key={cred.id} className="py-4 space-y-1">
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                  <span className="text-brand-accent font-medium uppercase tracking-[0.08em]">
                    {cred.issuer}
                  </span>
                  <span className="text-brand-muted">{cred.kind}</span>
                </div>
                <p className="text-sm font-medium text-brand-dark">{cred.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: OPERATING PRINCIPLES */}
      <section className="pt-16 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
              Principles
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-dark">
              How decisions get made.
            </h2>
          </div>

          <Link
            to="/books"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted hover:text-brand-dark transition-colors"
          >
            <BookOpen size={14} className="text-brand-craft" />
            <span>The Reading Room (12 texts)</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_PRINCIPLES.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-brand-line bg-brand-surface p-6 space-y-2.5"
            >
              <span className="font-mono text-[11px] text-brand-accent font-medium block">
                {item.number}
              </span>
              <h3 className="font-editorial text-xl text-brand-dark leading-snug">{item.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
