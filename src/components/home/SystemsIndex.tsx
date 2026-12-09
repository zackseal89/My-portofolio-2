/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../../data';
import { useUI } from '../../context/UIContext';

function splitTitle(title: string) {
  const [name, ...rest] = title.split(': ');
  return { name, descriptor: rest.join(': ') };
}

export default function SystemsIndex() {
  const { openCaseStudy } = useUI();
  const [hovered, setHovered] = useState<string | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  // Card sits right of the pointer, and flips left when it would leave the column.
  const place = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    return { px: px > rect.width - 370 ? px - 384 : px, py: e.clientY - rect.top };
  };
  const track = (e: MouseEvent<HTMLDivElement>) => {
    const { px, py } = place(e);
    x.set(px);
    y.set(py);
  };
  const land = (e: MouseEvent<HTMLDivElement>) => {
    const { px, py } = place(e);
    sx.jump(px);
    sy.jump(py);
    x.jump(px);
    y.jump(py);
  };

  const active = CASE_STUDIES.find((s) => s.id === hovered) ?? null;

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-32" id="builds">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
        <div className="lg:col-span-8 space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
            Systems architecture and LegalTech
          </p>
          <h2 className="font-editorial font-normal text-brand-dark leading-[1.02] tracking-[-0.03em] text-[clamp(2.2rem,5.2vw,4.25rem)]">
            Software built to carry <em className="italic text-brand-accent">real</em> operational weight.
          </h2>
        </div>
        <p className="lg:col-span-4 text-sm text-brand-muted leading-relaxed">
          Five systems in production. Each one is named for what it does and measured by the
          invariant it refuses to break.
        </p>
      </div>

      <div className="relative" onMouseEnter={land} onMouseMove={track} onMouseLeave={() => setHovered(null)}>
        <div className="hidden md:grid grid-cols-12 gap-6 pb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">
          <span className="col-span-1">No.</span>
          <span className="col-span-6">System</span>
          <span className="col-span-3">Invariant</span>
          <span className="col-span-2 text-right">Context</span>
        </div>

        <ul className="border-t border-brand-line-strong">
          {CASE_STUDIES.map((study) => {
            const { name, descriptor } = splitTitle(study.title);
            const isDimmed = hovered !== null && hovered !== study.id;
            return (
              <li key={study.id} className="border-b border-brand-line">
                <button
                  type="button"
                  onClick={() => openCaseStudy(study.id)}
                  onMouseEnter={() => setHovered(study.id)}
                  onFocus={() => setHovered(study.id)}
                  onBlur={() => setHovered(null)}
                  className={`group grid w-full cursor-pointer grid-cols-12 items-baseline gap-x-6 gap-y-2 py-6 text-left transition-opacity duration-300 md:py-8 ${
                    isDimmed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <span className="col-span-2 font-mono text-xs tabular-nums text-brand-muted md:col-span-1">
                    {study.number}
                  </span>

                  <span className="col-span-10 md:col-span-6">
                    <span className="block font-editorial font-normal leading-[1.02] tracking-[-0.03em] text-brand-dark transition-[color,transform] duration-300 text-[clamp(1.9rem,4.2vw,3.4rem)] group-hover:translate-x-2 group-hover:text-brand-accent">
                      {name}
                    </span>
                    {descriptor && (
                      <span className="mt-1.5 block text-sm text-brand-muted">{descriptor}</span>
                    )}
                  </span>

                  <span className="col-span-10 col-start-3 md:col-span-3 md:col-start-auto">
                    <span className="block font-mono text-[13px] font-medium tracking-[0.02em] text-brand-dark">
                      {study.metricValue}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-brand-muted">
                      {study.metricLabel}
                    </span>
                  </span>

                  <span className="col-span-10 col-start-3 flex items-baseline justify-between gap-3 md:col-span-2 md:col-start-auto md:justify-end">
                    <span className="text-xs leading-snug text-brand-muted md:text-right">
                      {study.category}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 translate-y-0.5 text-brand-muted transition-colors group-hover:text-brand-accent"
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Cursor dossier: the reason each system exists, shown at the pointer */}
        <AnimatePresence>
          {active && (
            <motion.div
              key="dossier"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.18 }}
              style={{ left: sx, top: sy }}
              className="pointer-events-none absolute z-20 hidden w-[320px] -translate-y-1/2 translate-x-8 overflow-hidden rounded-lg border border-brand-line-strong bg-brand-surface shadow-2xl [@media(hover:hover)]:lg:block"
            >
              {active.imageUrl && (
                <img src={active.imageUrl} alt="" className="aspect-[16/9] w-full object-cover" />
              )}
              <p className="p-4 font-editorial text-[15px] italic leading-snug text-brand-dark">
                “{active.storyHook}”
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-dark hover:text-brand-accent transition-colors"
        >
          <span>Full work archive</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
