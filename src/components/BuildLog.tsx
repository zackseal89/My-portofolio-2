/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { BUILD_DECISIONS, AGENT_BUILD_STEPS } from '../data';
import { useUI } from '../context/UIContext';

export default function BuildLog() {
  const [expandedId, setExpandedId] = useState<string>(BUILD_DECISIONS[0].id);
  const { openContact } = useUI();

  return (
    <section
      className="py-20 md:py-24 px-6 md:px-10 w-full max-w-6xl mx-auto border-t border-brand-line space-y-16"
      id="decisions"
    >
      {/* Architectural Decisions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
            Design &amp; Engineering Invariants
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-dark leading-tight">
            Decisions that survive production.
          </h2>
          <p className="text-sm text-brand-muted leading-relaxed">
            Five nonnegotiable architectural stances forged across LegalTech platforms, consumer brands, and live agent deployments.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-3">
          {BUILD_DECISIONS.map((decision) => {
            const isOpen = expandedId === decision.id;
            return (
              <div
                key={decision.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-brand-line-strong bg-brand-surface'
                    : 'border-brand-line bg-brand-surface/60 hover:border-brand-line-strong'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : decision.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 md:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-brand-accent font-medium shrink-0">
                      {decision.number}
                    </span>
                    <h3 className="font-editorial text-xl text-brand-dark leading-snug">
                      {decision.title}
                    </h3>
                  </div>
                  <span className="text-brand-muted shrink-0">
                    {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 md:px-6 pb-6 pt-1 space-y-4 border-t border-brand-line/70">
                    <blockquote className="font-editorial italic text-[15px] md:text-base text-brand-dark/90 border-l-2 border-brand-accent pl-4 py-1 mt-4 leading-relaxed">
                      “{decision.quote}”
                    </blockquote>
                    <p className="text-sm text-brand-muted leading-relaxed">{decision.rationale}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5-Step Agent Delivery Discipline */}
      <div className="pt-14 border-t border-brand-line space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
              Agent Delivery Discipline
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-brand-dark">
              How narrow, human governed agents get built
            </h3>
          </div>
          <button
            type="button"
            onClick={() => openContact('AI Systems & RAG Build')}
            className="text-xs font-medium text-brand-accent hover:text-brand-dark transition-colors self-start md:self-auto cursor-pointer"
          >
            Discuss an agent workflow &rarr;
          </button>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {AGENT_BUILD_STEPS.map((step) => (
            <li
              key={step.stepNumber}
              className="rounded-2xl border border-brand-line bg-brand-surface p-5 space-y-2.5"
            >
              <span className="font-mono text-[11px] text-brand-accent font-medium block">
                0{step.stepNumber}
              </span>
              <h4 className="font-editorial text-base font-medium text-brand-dark leading-snug">
                {step.title}
              </h4>
              <p className="text-xs text-brand-muted leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
