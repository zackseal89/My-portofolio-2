/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, ArrowUpRight, ChevronDown, Clock } from 'lucide-react';
import {
  ENGAGEMENT_SHAPES,
  SPRINT_WEEKS,
  AGENTIC_PRODUCTION_ENGINE,
  BUYER_FAQS,
} from '../data';
import { useUI } from '../context/UIContext';

export default function ServicesPage() {
  const { openContact } = useUI();

  const studioPackages = ENGAGEMENT_SHAPES.filter((s) => s.track === 'studio');
  const systemsPackages = ENGAGEMENT_SHAPES.filter((s) => s.track === 'systems');

  return (
    <div className="w-full pt-28 md:pt-36 pb-24">
      {/* Header */}
      <section className="px-6 md:px-10 max-w-6xl mx-auto pb-16 border-b border-brand-line space-y-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
          Services &amp; Engagement Models
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-[58px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.06] max-w-4xl">
          Fixed outcomes built for <em className="italic">brand velocity</em> and{' '}
          <em className="italic">operational trust</em>.
        </h1>
        <p className="text-base text-brand-muted leading-relaxed max-w-2xl">
          Agentic workflows compress turnaround without lowering taste, so I never bill hourly.
          Every engagement is scoped to a concrete deliverable: a broadcast commercial suite, a
          narrative explainer series, a deployed AI system, or an executive governance roadmap.
        </p>
      </section>

      {/* Track 1: Brand & Commercial Video Studio */}
      <section className="py-20 px-6 md:px-10 max-w-6xl mx-auto border-b border-brand-line space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
            Track 01 · Commercial Direction &amp; Video Production
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-brand-dark">
            For DTC Brands, SaaS Teams &amp; Agencies
          </h2>
          <p className="text-sm text-brand-muted leading-relaxed">
            Product locked commercials, studio packshots, and narrative explainer films built through my agentic production engine with zero generic AI artifacts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studioPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-brand-craft font-medium block">
                  {pkg.badge}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-editorial text-2xl text-brand-dark leading-snug">{pkg.title}</h3>
                  <p className="text-xs font-medium text-brand-dark/80">{pkg.subtitle}</p>
                </div>
                <p className="text-xs text-brand-muted leading-relaxed">
                  <strong className="text-brand-dark">Best for:</strong> {pkg.bestFor}
                </p>
                <ul className="space-y-2 pt-3 border-t border-brand-line">
                  {pkg.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-brand-muted leading-relaxed">
                      <Check size={13} className="text-brand-craft shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-brand-line space-y-3">
                <p className="font-mono text-[10.5px] text-brand-muted">{pkg.turnaround}</p>
                <button
                  type="button"
                  onClick={() =>
                    openContact(
                      pkg.id === 'studio-commercials'
                        ? 'Brand Commercial / Product Ad'
                        : pkg.id === 'studio-explainers'
                        ? 'Explainer / Stick Figure Series'
                        : 'Monthly Creative Retainer'
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white py-2.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Book a Creative Call</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Track 2: AI Systems & Executive Advisory */}
      <section className="py-20 px-6 md:px-10 max-w-6xl mx-auto border-b border-brand-line space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
            Track 02 · AI Systems, Infrastructure &amp; Executive Advisory
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-brand-dark">
            For Law Firms, Service Businesses &amp; Founders
          </h2>
          <p className="text-sm text-brand-muted leading-relaxed">
            Safe, compliant AI adoption: build vs buy decisions, regulatory retrieval platforms, human gated conversational agents, and headless web architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {systemsPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-brand-accent font-medium block">
                  {pkg.badge}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-editorial text-2xl text-brand-dark leading-snug">{pkg.title}</h3>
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

              <div className="pt-4 border-t border-brand-line space-y-3">
                <p className="font-mono text-[10.5px] text-brand-muted">{pkg.turnaround}</p>
                <button
                  type="button"
                  onClick={() =>
                    openContact(
                      pkg.id === 'systems-advisory'
                        ? 'Executive AI Advisory'
                        : 'AI Systems & RAG Build'
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-line-strong text-brand-dark hover:bg-brand-dark hover:text-brand-bg hover:border-brand-dark py-2.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Discuss This Engagement</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 6-Week Build Sprint Cadence */}
        <div className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-10 space-y-6">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-accent font-medium">
              Sprint Cadence
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-brand-dark">
              How a 6 Week Systems Build Sprint Runs
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SPRINT_WEEKS.map((w) => (
              <div
                key={w.phase}
                className="rounded-xl border border-brand-line bg-brand-bg/60 p-5 space-y-2.5"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-brand-accent font-medium">
                  <Clock size={12} />
                  <span>{w.phase}</span>
                </span>
                <h4 className="font-editorial text-lg text-brand-dark">{w.title}</h4>
                <p className="text-xs text-brand-muted leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Production Engine */}
      <section className="py-20 px-6 md:px-10 max-w-6xl mx-auto border-b border-brand-line space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
            Quality Assurance Architecture
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-brand-dark">
            The 5 Step Agentic Production Engine
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {AGENTIC_PRODUCTION_ENGINE.map((step) => (
            <li
              key={step.step}
              className="rounded-2xl border border-brand-line bg-brand-surface p-5 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2.5">
                <span className="font-mono text-xs font-semibold text-brand-accent">
                  {step.step}
                </span>
                <h3 className="font-editorial text-lg text-brand-dark leading-snug">{step.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{step.description}</p>
              </div>
              <span className="font-mono text-[10.5px] text-brand-craft font-medium pt-3 border-t border-brand-line">
                {step.standard}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="pt-20 px-6 md:px-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
              Common Questions
            </p>
            <h2 className="font-editorial text-3xl text-brand-dark">
              Clarity before kickoff
            </h2>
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
                <p className="pt-3 pr-8 text-sm text-brand-muted leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
