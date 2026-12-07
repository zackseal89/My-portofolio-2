/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileText,
  Award,
  BookOpen,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  PROFILE,
  CASE_STUDIES,
  AGENTIC_PRODUCTION_ENGINE,
  ENGAGEMENT_SHAPES,
  BUYER_FAQS,
  CREDENTIALS,
} from '../data';
import { useUI } from '../context/UIContext';
import zacharyPortrait from '../assets/images/zachary-portrait.jpg';
import VideoShowcase from '../components/VideoShowcase';
import { loadWritingPieces } from '../lib/writing';

interface HomePageProps {
  anchor?: string;
}

const CAPABILITY_SIGNALS = [
  'Brand Commercial Direction',
  'Product Locked AI Cinematography',
  'Narrative Explainer Films',
  'Regulatory RAG & Postgres RLS',
  'Human Gated AI Agents',
  'Executive AI Strategy',
];

export default function HomePage({ anchor }: HomePageProps) {
  const { openContact, openCaseStudy } = useUI();
  const navigate = useNavigate();
  const writingPieces = loadWritingPieces();

  const [packageTrack, setPackageTrack] = useState<'studio' | 'systems'>('studio');

  useEffect(() => {
    if (anchor) {
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, [anchor]);

  const activePackages = ENGAGEMENT_SHAPES.filter((s) => s.track === packageTrack);
  const featuredSystems = CASE_STUDIES.slice(0, 2);
  const indexSystems = CASE_STUDIES.slice(2);

  return (
    <div className="w-full flex flex-col items-center">
      {/* ACT I — HERO: EDITORIAL THESIS & PORTRAIT */}
      <section
        className="pt-28 md:pt-36 pb-20 md:pb-28 px-6 md:px-10 w-full max-w-6xl mx-auto"
        id="hero"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-brand-line bg-brand-surface px-3.5 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
              <span className="font-mono text-[11px] tracking-[0.04em] text-brand-dark/85">
                {PROFILE.role} · {PROFILE.organization}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 }}
              className="font-editorial text-[42px] sm:text-[54px] md:text-[64px] font-normal text-brand-dark leading-[1.04] tracking-[-0.03em]"
              id="hero-headline"
            >
              Systems engineered to hold under scrutiny.{' '}
              <em className="italic text-brand-accent">Stories directed</em> to move people.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="text-base sm:text-[17px] text-brand-muted leading-[1.68] max-w-2xl"
              id="hero-subtitle"
            >
              I’m <strong className="font-semibold text-brand-dark">Zachary Ongeri</strong>, a full stack
              systems architect, AI strategist, and AI native commercial director. At{' '}
              <strong className="font-semibold text-brand-dark">MNL Advocates LLP</strong> I build
              regulatory intelligence platforms and headless digital infrastructure; through my
              commercial studio I direct product locked brand films and narrative explainers with
              agency grade taste and deterministic control.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() =>
                  document.getElementById('film-studio')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-5 py-3 text-[13.5px] font-medium transition-colors cursor-pointer"
                id="hero-work-btn"
              >
                <span>View Film &amp; Systems</span>
                <ArrowRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => openContact('Brand Commercial / Product Ad')}
                className="inline-flex items-center gap-2 rounded-full border border-brand-line-strong text-brand-dark hover:border-brand-dark hover:bg-brand-surface px-5 py-3 text-[13.5px] font-medium transition-colors cursor-pointer"
                id="hero-spec-btn"
              >
                <span>Request a 10s Spec Concept</span>
                <ArrowUpRight size={14} />
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-mono text-brand-muted hover:text-brand-dark transition-colors"
              >
                <FileText size={13} />
                <span>Resume</span>
              </a>
            </motion.div>

            {/* Subtle Capability Signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-4 border-t border-brand-line flex flex-wrap gap-x-5 gap-y-2"
            >
              {CAPABILITY_SIGNALS.map((cap) => (
                <span key={cap} className="font-mono text-[11px] text-brand-muted">
                  {cap}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Portrait Gallery Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <figure className="w-full max-w-[390px] space-y-4">
              <div className="rounded-2xl overflow-hidden border border-brand-line bg-brand-surface p-2.5 shadow-sm">
                <div className="aspect-[4/4.4] w-full rounded-xl overflow-hidden bg-brand-subtle">
                  <img
                    src={zacharyPortrait}
                    alt="Zachary Ongeri, AI & Digital Transformation Associate, Systems Architect and Commercial Director"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="px-1 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-medium text-brand-dark">Zachary Ongeri</p>
                  <p className="text-brand-muted">Google Certified Agentic Professional Architect</p>
                </div>
                <span className="font-mono text-[10.5px] text-brand-muted shrink-0">
                  Nairobi · UTC+3
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </section>

      {/* ACT II — EDITORIAL MANIFESTO: ONE OPERATING STANDARD */}
      <section className="py-16 md:py-24 px-6 md:px-10 w-full max-w-6xl mx-auto border-t border-brand-line">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
              The Operating Thesis
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-brand-dark leading-snug">
              Why one practice spans enterprise AI and commercial film.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-[15px] text-brand-muted leading-[1.72]">
            <p>
              Most AI output fails for the exact same reason, whether it’s a legal chatbot or a
              consumer brand ad: <span className="text-brand-dark font-medium">lack of control</span>.
              Uncanny visuals, warped packaging labels, hallucinated citations, and leaky databases
              all happen when teams mistake raw generation for craft.
            </p>
            <p>
              My work operates at the intersection of{' '}
              <span className="text-brand-dark font-medium">editorial taste and deterministic architecture</span>.
              In law and service businesses, that means Postgres row level security, verified
              retrieval, and human approval gates. In commercial production, it means locked product
              geometry, 1fps artifact audits, and broadcast mastered storytelling, shipping agency
              caliber in days instead of months.
            </p>
          </div>
        </div>
      </section>

      {/* ACT III — COMMERCIAL DIRECTION & NARRATIVE FILM SHOWCASE */}
      <VideoShowcase />

      {/* ACT IV — ENGINEERING, LEGALTECH & PRODUCT SYSTEMS DOSSIER */}
      <section
        className="py-20 md:py-28 px-6 md:px-10 w-full max-w-6xl mx-auto border-t border-brand-line"
        id="builds"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
              Systems Architecture &amp; LegalTech
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-[48px] font-normal tracking-[-0.025em] text-brand-dark leading-[1.08]">
              Software built to carry <em className="italic">real</em> operational weight.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-dark hover:text-brand-accent transition-colors"
            >
              <span>View full archive</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Two Flagship Engineering Case Studies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {featuredSystems.map((study) => (
            <article
              key={study.id}
              onClick={() => openCaseStudy(study.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openCaseStudy(study.id);
                }
              }}
              tabIndex={0}
              role="button"
              className="group rounded-2xl border border-brand-line hover:border-brand-line-strong bg-brand-surface overflow-hidden flex flex-col justify-between transition-all cursor-pointer"
            >
              <div>
                {study.imageUrl && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-brand-line bg-brand-subtle">
                    <img
                      src={study.imageUrl}
                      alt={study.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-brand-accent font-medium">
                      {study.category}
                    </span>
                    <span className="font-mono text-[11px] text-brand-muted">
                      {study.clientOrContext}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-[28px] font-normal tracking-[-0.02em] text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                    {study.title}
                  </h3>

                  <p className="font-editorial italic text-[15px] text-brand-dark/80 leading-relaxed border-l-2 border-brand-accent/40 pl-3.5">
                    “{study.storyHook}”
                  </p>

                  <p className="text-sm text-brand-muted leading-relaxed">{study.description}</p>
                </div>
              </div>

              <div className="px-6 md:px-8 py-4 border-t border-brand-line bg-brand-subtle/40 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-brand-accent shrink-0" />
                  <span className="font-mono text-[11px] text-brand-dark font-medium">
                    {study.metricValue}
                  </span>
                  <span className="hidden sm:inline text-xs text-brand-muted">
                    · {study.metricLabel}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-accent shrink-0">
                  <span>Inspect</span>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Architectural Index for Remaining Systems */}
        <div className="rounded-2xl border border-brand-line bg-brand-surface divide-y divide-brand-line overflow-hidden">
          {indexSystems.map((study) => (
            <div
              key={study.id}
              onClick={() => openCaseStudy(study.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openCaseStudy(study.id);
                }
              }}
              tabIndex={0}
              role="button"
              className="group p-6 md:px-8 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-brand-subtle/50 transition-colors cursor-pointer"
            >
              <div className="md:col-span-4 space-y-1">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted block">
                  {study.category}
                </span>
                <h3 className="font-editorial text-xl md:text-2xl text-brand-dark group-hover:text-brand-accent transition-colors">
                  {study.title}
                </h3>
              </div>

              <p className="md:col-span-5 text-sm text-brand-muted leading-relaxed">
                {study.subtitle}
              </p>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-brand-subtle border border-brand-line text-brand-dark/85">
                  {study.metricValue}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-accent">
                  <span>Case Study</span>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACT V — THE AGENTIC PRODUCTION ENGINE (TRUE 5-STEP PROCESS) */}
      <section
        className="py-20 md:py-28 px-6 md:px-10 w-full max-w-6xl mx-auto border-t border-brand-line"
        id="engine"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
              The Agentic Production Engine
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-[46px] font-normal tracking-[-0.025em] text-brand-dark leading-[1.08]">
              How inconsistency and slop get engineered <em className="italic">out</em> of the pipeline.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-brand-muted leading-relaxed">
              Brands and executives hesitate on AI for two valid reasons: inconsistency and sloppy execution. This five stage discipline removes guesswork before anything ships.
            </p>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {AGENTIC_PRODUCTION_ENGINE.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-brand-line bg-brand-surface p-5 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-brand-accent">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 mx-3 bg-brand-line" />
                </div>
                <h3 className="font-editorial text-lg font-medium text-brand-dark leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.description}</p>
              </div>
              <div className="pt-3 border-t border-brand-line">
                <span className="font-mono text-[10.5px] text-brand-craft font-medium">
                  {item.standard}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ACT VI — ENGAGEMENT PACKAGES (FIXED OUTCOMES) & BUYER FAQ */}
      <section
        className="py-20 md:py-28 px-6 md:px-10 w-full max-w-6xl mx-auto border-t border-brand-line"
        id="services-preview"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
              Fixed Outcome Engagements
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-[46px] font-normal tracking-[-0.025em] text-brand-dark leading-[1.08]">
              Clear scopes, fixed outcomes. <em className="italic">No</em> hourly bloat.
            </h2>
          </div>

          {/* Track Switcher */}
          <div className="inline-flex rounded-full border border-brand-line bg-brand-surface p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setPackageTrack('studio')}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                packageTrack === 'studio'
                  ? 'bg-brand-dark text-brand-bg'
                  : 'text-brand-muted hover:text-brand-dark'
              }`}
            >
              Commercial &amp; Film Studio
            </button>
            <button
              type="button"
              onClick={() => setPackageTrack('systems')}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                packageTrack === 'systems'
                  ? 'bg-brand-dark text-brand-bg'
                  : 'text-brand-muted hover:text-brand-dark'
              }`}
            >
              AI Systems &amp; Advisory
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {activePackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-brand-craft font-medium">
                    {pkg.badge}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-editorial text-2xl font-normal text-brand-dark leading-snug">
                    {pkg.title}
                  </h3>
                  <p className="text-xs font-medium text-brand-dark/80">{pkg.subtitle}</p>
                </div>
                <p className="text-xs text-brand-muted leading-relaxed">
                  <strong className="text-brand-dark">Best for:</strong> {pkg.bestFor}
                </p>

                <ul className="space-y-2 pt-3 border-t border-brand-line">
                  {pkg.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-brand-muted leading-relaxed">
                      <Check size={13} className="text-brand-accent shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-brand-line space-y-3">
                <p className="font-mono text-[10.5px] text-brand-muted">{pkg.turnaround}</p>
                <button
                  type="button"
                  onClick={() =>
                    openContact(
                      pkg.id === 'studio-commercials'
                        ? 'Brand Commercial / Product Ad'
                        : pkg.id === 'studio-explainers'
                        ? 'Explainer / Stick Figure Series'
                        : pkg.id === 'studio-retainer'
                        ? 'Monthly Creative Retainer'
                        : pkg.id === 'systems-advisory'
                        ? 'Executive AI Advisory'
                        : 'AI Systems & RAG Build'
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-line-strong text-brand-dark hover:bg-brand-dark hover:text-brand-bg hover:border-brand-dark py-2.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Inquire on this track</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Brand & Enterprise Buyer FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-brand-line">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
              Buyer Questions
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-brand-dark leading-snug">
              Straight answers on fidelity, turnaround, and safety.
            </h3>
            <p className="text-xs text-brand-muted leading-relaxed">
              Need specifics for your brand or legal team? Send a brief and I will respond directly.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-brand-line border-y border-brand-line">
            {BUYER_FAQS.map((faq, idx) => (
              <details key={faq.id} open={idx === 0} className="group py-5">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer select-none">
                  <span className="text-sm sm:text-[15px] font-medium text-brand-dark group-hover:text-brand-accent transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={16}
                    className="text-brand-muted shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="pt-3 pr-8 text-sm text-brand-muted leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ACT VII — CREDENTIALS, LINEAGE & FIELD NOTES */}
      <section
        className="py-20 md:py-28 px-6 md:px-10 w-full max-w-6xl mx-auto border-t border-brand-line"
        id="credentials"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Credentials Ledger */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
                Credentials &amp; Lineage
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-dark leading-tight">
                Grounded in economics, engineering, and certified AI architecture.
              </h2>
            </div>

            <div className="divide-y divide-brand-line border-t border-brand-line">
              {CREDENTIALS.map((cred) => (
                <div key={cred.id} className="py-4 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-accent font-medium">
                      {cred.issuer}
                    </span>
                    <span className="font-mono text-[10px] text-brand-muted">{cred.kind}</span>
                  </div>
                  <p className="text-sm font-semibold text-brand-dark">{cred.title}</p>
                  <p className="text-xs text-brand-muted leading-relaxed">{cred.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-dark hover:text-brand-accent transition-colors"
              >
                <Award size={14} className="text-brand-accent" />
                <span>Full biography &amp; advisory philosophy</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Field Notes / Technical Writing */}
          <div className="lg:col-span-7 space-y-6" id="writing">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
                  Field Notes &amp; Essays
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-dark">
                  Writing from production
                </h2>
              </div>
              <Link
                to="/writing"
                className="text-xs font-medium text-brand-accent hover:text-brand-dark transition-colors shrink-0"
              >
                All {writingPieces.length} pieces &rarr;
              </Link>
            </div>

            <div className="divide-y divide-brand-line border-y border-brand-line">
              {writingPieces.slice(0, 5).map((piece) => (
                <div
                  key={piece.slug}
                  onClick={() => navigate(`/writing/${piece.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/writing/${piece.slug}`);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  className="group py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 font-mono text-[10.5px] text-brand-muted">
                      <span className="text-brand-accent">{piece.category || piece.type}</span>
                      <span>·</span>
                      <span>{piece.readTime || '4 min read'}</span>
                    </div>
                    <h3 className="font-editorial text-xl text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                      {piece.title}
                    </h3>
                    <p className="text-xs text-brand-muted line-clamp-2 max-w-xl leading-relaxed">
                      {piece.blurb}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pt-1 sm:pt-0">
                    {piece.url && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(piece.url, '_blank', 'noopener,noreferrer');
                        }}
                        className="inline-flex items-center gap-1 font-mono text-[10.5px] text-brand-muted hover:text-brand-dark transition-colors cursor-pointer"
                        title="Open original publication"
                      >
                        <ExternalLink size={11} />
                      </button>
                    )}
                    <ArrowRight
                      size={15}
                      className="text-brand-muted group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Quiet Reading Room Link */}
            <div className="rounded-xl border border-brand-line bg-brand-surface px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BookOpen size={16} className="text-brand-craft shrink-0" />
                <p className="text-xs text-brand-muted">
                  <strong className="text-brand-dark">The Reading Room</strong> · 12 foundational books on systems, cybernetics, and risk that shape how I design.
                </p>
              </div>
              <Link
                to="/books"
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-dark hover:text-brand-accent transition-colors shrink-0"
              >
                <span>Browse canon</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ACT VIII — CLOSING CONVERSION CTA */}
      <section className="py-20 md:py-28 px-6 md:px-10 w-full max-w-6xl mx-auto border-t border-brand-line">
        <div className="rounded-3xl bg-brand-dark text-brand-bg p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-bg/70">
              <Sparkles size={13} />
              <span>Direct Collaboration · Brands, Agencies &amp; Leadership Teams</span>
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-[46px] font-normal tracking-[-0.025em] leading-[1.08]">
              Want to see your product or idea through this pipeline <em className="italic">before</em> committing?
            </h2>
            <p className="text-sm sm:text-base text-brand-bg/75 leading-relaxed max-w-2xl">
              Book a 25 minute creative or strategy call, or send your product link to request a custom 10 second spec concept built with exact packaging fidelity.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              type="button"
              onClick={() => openContact('Brand Commercial / Product Ad')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-bg text-brand-dark hover:opacity-90 px-6 py-3.5 text-sm font-medium transition-opacity cursor-pointer"
            >
              <span>Request a 10s Spec Concept</span>
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => openContact('Executive AI Advisory')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-bg/25 text-brand-bg hover:bg-brand-bg/10 px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Book a Strategy / Systems Call</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
