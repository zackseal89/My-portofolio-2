/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { X, Play, RefreshCw, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { CaseStudy } from '../types';
import { useUI } from '../context/UIContext';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { openContact } = useUI();

  const [traceState, setTraceState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setTraceState('idle');
      setActiveStep(0);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Light-dismiss fallback for browsers without native `closedby="any"` (Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const sheet = dialog.querySelector('[data-dialog-sheet]');
      if (!sheet) return false;
      const r = sheet.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const runWalkthrough = () => {
    if (!project) return;
    setTraceState('running');
    setActiveStep(1);
    let current = 1;
    const total = project.workflowSteps.length;
    const timer = window.setInterval(() => {
      current += 1;
      if (current > total) {
        window.clearInterval(timer);
        setTraceState('completed');
      } else {
        setActiveStep(current);
      }
    }, 650);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="case-study-dialog-title"
      onClose={onClose}
      className="fixed inset-0 w-full h-full"
    >
      {project && (
        <div className="min-h-full w-full flex justify-end">
          <div
            data-dialog-sheet
            className="w-full max-w-3xl min-h-screen bg-brand-bg border-l border-brand-line text-brand-dark flex flex-col shadow-2xl"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 bg-brand-bg/92 backdrop-blur-md px-6 md:px-10 py-5 border-b border-brand-line flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-brand-accent font-medium">
                  {project.category}
                </span>
                <span className="text-brand-line-strong">·</span>
                <span className="font-mono text-[11px] text-brand-muted">{project.clientOrContext}</span>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close case study"
                className="h-9 w-9 rounded-full border border-brand-line hover:border-brand-line-strong text-brand-muted hover:text-brand-dark flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 md:p-10 space-y-10 flex-1">
              {/* Header */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <h1
                    id="case-study-dialog-title"
                    className="font-editorial text-3xl md:text-[42px] font-normal tracking-[-0.025em] leading-[1.1] text-brand-dark"
                  >
                    {project.title}
                  </h1>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-4 py-2 text-xs font-medium transition-colors"
                    >
                      <span>Visit Live</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
                <p className="font-editorial italic text-lg md:text-xl text-brand-muted leading-relaxed">
                  “{project.storyHook}”
                </p>
              </div>

              {/* Optional Architecture Visual */}
              {project.imageUrl && (
                <div className="rounded-xl overflow-hidden border border-brand-line bg-brand-surface">
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Metadata Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 py-5 border-y border-brand-line">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                    Proof / Invariant
                  </p>
                  <p className="font-editorial text-2xl text-brand-accent mt-1">{project.metricValue}</p>
                  <p className="text-xs text-brand-muted mt-0.5">{project.metricLabel}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                    Role
                  </p>
                  <p className="text-sm font-semibold text-brand-dark mt-1.5">{project.role}</p>
                  <p className="text-xs text-brand-muted mt-0.5">{project.duration}</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                    Core Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {project.technologies.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-brand-subtle border border-brand-line font-mono text-[10px] text-brand-dark/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Story Arc: Tension -> Architecture -> Outcome */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-muted">
                    01 · The Tension
                  </h2>
                  <p className="text-sm md:text-[15px] text-brand-dark/90 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="space-y-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-muted">
                    02 · The Architectural Decision
                  </h2>
                  <p className="text-sm md:text-[15px] text-brand-dark/90 leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-brand-accent-soft border border-brand-accent/20 space-y-1.5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-accent font-medium">
                    03 · Verified Outcome
                  </p>
                  <p className="text-sm text-brand-dark leading-relaxed font-medium">
                    {project.outcome}
                  </p>
                </div>
              </div>

              {/* Interactive System Walkthrough */}
              <div className="rounded-2xl border border-brand-line bg-brand-surface p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">
                      System Architecture Walkthrough
                    </p>
                    <h3 className="font-editorial text-xl text-brand-dark mt-0.5">
                      Trace how requests &amp; guardrails execute
                    </h3>
                  </div>

                  {traceState === 'idle' ? (
                    <button
                      type="button"
                      onClick={runWalkthrough}
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-4 py-2 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <Play size={12} className="fill-current" />
                      <span>Run Trace</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setTraceState('idle');
                        setActiveStep(0);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-brand-line-strong text-brand-dark hover:bg-brand-subtle px-4 py-2 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <RefreshCw size={12} />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                <ol className="space-y-3">
                  {project.workflowSteps.map((step, idx) => {
                    const stepNum = idx + 1;
                    const reached = traceState !== 'idle' && activeStep >= stepNum;
                    const isCurrent = traceState === 'running' && activeStep === stepNum;
                    return (
                      <li
                        key={step.title}
                        className={`p-4 rounded-xl border transition-all ${
                          reached
                            ? 'border-brand-accent/40 bg-brand-accent-soft/60'
                            : 'border-brand-line bg-brand-bg/50'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`h-6 w-6 rounded-full font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5 ${
                              reached
                                ? 'bg-brand-accent text-white'
                                : 'bg-brand-subtle text-brand-muted border border-brand-line'
                            }`}
                          >
                            {reached && !isCurrent ? <CheckCircle2 size={13} /> : `0${stepNum}`}
                          </span>
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-brand-dark">{step.title}</p>
                            <p className="text-xs text-brand-muted leading-relaxed">{step.description}</p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                {traceState === 'completed' && (
                  <div className="flex items-center gap-2 text-xs text-brand-accent font-medium pt-1">
                    <ShieldCheck size={15} />
                    <span>All boundaries verified. Data privacy &amp; human approval invariants intact.</span>
                  </div>
                )}
              </div>

              {/* Bottom CTA */}
              <div className="pt-6 border-t border-brand-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-brand-muted">
                  Building a similar platform or governance layer?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    dialogRef.current?.close();
                    openContact('AI Systems & RAG Build');
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-5 py-2.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  Discuss a similar build
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
