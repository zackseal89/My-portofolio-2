/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, ArrowUpRight, ChevronDown } from 'lucide-react';
import { ENGAGEMENT_SHAPES, BUYER_FAQS } from '../data';
import { useUI } from '../context/UIContext';

const PROCESS_BY_TRACK = {
  studio: [
    {
      step: '01',
      title: 'Brief & Product Lock',
      detail: 'Hook, script, and exact packaging fidelity anchored to your real reference photos before any frame renders.',
    },
    {
      step: '02',
      title: 'Directed Cuts & 1fps QA',
      detail: 'Grounded lighting, studio packshots, and frame by frame artifact audits eliminate generic AI drift.',
    },
    {
      step: '03',
      title: 'Score & Broadcast Delivery',
      detail: 'Original music, tactile ASMR sound design, broadcast loudness mastering, and 16:9, 9:16, and 1:1 cutdowns.',
    },
  ],
  systems: [
    {
      step: '01',
      title: 'Outcome & Data Model',
      detail: 'Commercial target, privacy boundaries, and build vs buy architecture agreed in writing during Week 1.',
    },
    {
      step: '02',
      title: 'Weekly Production Builds',
      detail: 'Working software reviewed every week on real filings, real catalogs, and automated regression checks.',
    },
    {
      step: '03',
      title: 'Edge Ship & Team Playbook',
      detail: 'Deployed with Postgres RLS, human approval gates, telemetry, and clear documentation your team owns.',
    },
  ],
};

export default function ServicesPage() {
  const { openContact } = useUI();
  const [track, setTrack] = useState<'studio' | 'systems'>('studio');

  const activePackages = ENGAGEMENT_SHAPES.filter((s) => s.track === track);
  const processSteps = PROCESS_BY_TRACK[track];

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-10 max-w-6xl mx-auto">
      {/* Focused Header + Track Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-brand-line">
        <div className="space-y-4 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
            Engagements
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-[56px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.04]">
            Fixed outcomes. <em className="italic">No</em> hourly bloat.
          </h1>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
            Pick your track. Every engagement ships a concrete commercial asset or production system on a clear timeline.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-brand-line bg-brand-surface p-1 self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setTrack('studio')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              track === 'studio'
                ? 'bg-brand-dark text-brand-bg'
                : 'text-brand-muted hover:text-brand-dark'
            }`}
          >
            Film &amp; Commercials
          </button>
          <button
            type="button"
            onClick={() => setTrack('systems')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              track === 'systems'
                ? 'bg-brand-dark text-brand-bg'
                : 'text-brand-muted hover:text-brand-dark'
            }`}
          >
            AI Systems &amp; Advisory
          </button>
        </div>
      </div>

      {/* Active Track Packages (3 Focused Cards) */}
      <section className="py-14 border-b border-brand-line">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activePackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <span
                  className={`font-mono text-[10.5px] uppercase tracking-[0.08em] font-medium block ${
                    track === 'studio' ? 'text-brand-craft' : 'text-brand-accent'
                  }`}
                >
                  {pkg.badge}
                </span>

                <div className="space-y-1.5">
                  <h2 className="font-editorial text-2xl text-brand-dark leading-snug">
                    {pkg.title}
                  </h2>
                  <p className="text-xs text-brand-muted leading-relaxed">{pkg.subtitle}</p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-brand-line">
                  {pkg.deliverables.slice(0, 4).map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-brand-dark/85 leading-relaxed">
                      <Check
                        size={13}
                        className={`shrink-0 mt-0.5 ${
                          track === 'studio' ? 'text-brand-craft' : 'text-brand-accent'
                        }`}
                      />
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
                        : pkg.id === 'studio-retainer'
                        ? 'Monthly Creative Retainer'
                        : pkg.id === 'systems-advisory'
                        ? 'Executive AI Advisory'
                        : 'AI Systems & RAG Build'
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white py-2.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>{track === 'studio' ? 'Book a Creative Call' : 'Discuss Scope'}</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Compact 3-Step Execution Cadence */}
      <section className="py-14 border-b border-brand-line">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
              How It Runs
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-brand-dark leading-tight">
              Three steps to shipped.
            </h2>
          </div>

          <ol className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {processSteps.map((item) => (
              <li key={item.step} className="space-y-2">
                <span className="font-mono text-xs font-semibold text-brand-accent block">
                  {item.step}
                </span>
                <h3 className="font-editorial text-xl text-brand-dark">{item.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tight Buyer FAQ */}
      <section className="pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
              FAQ
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-brand-dark">
              Direct answers.
            </h2>
          </div>

          <div className="lg:col-span-9 divide-y divide-brand-line border-y border-brand-line">
            {BUYER_FAQS.map((faq, idx) => (
              <details key={faq.id} open={idx === 0} className="group py-4">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer select-none">
                  <span className="text-sm font-medium text-brand-dark group-hover:text-brand-accent transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={15}
                    className="text-brand-muted shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="pt-2.5 pr-6 text-sm text-brand-muted leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
