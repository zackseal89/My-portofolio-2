/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Fragment, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { PROFILE } from '../../data';
import zacharyPortrait from '../../assets/images/zachary-portrait.webp';

const STATEMENT =
  'Most AI output fails for one reason, whether it is a legal chatbot or a brand film: nobody stayed in control. So I build the control in. Tenant isolation lives in the database. Agents wait for a human. Every frame is inspected before it ships.';

const FACTS = [
  { term: 'Role', detail: `${PROFILE.role}, ${PROFILE.organization}` },
  { term: 'Studio', detail: 'Brand commercials and narrative explainer films' },
  { term: 'Certified', detail: 'Google Agentic Professional Architect' },
  { term: 'Based', detail: 'Nairobi, working across EU, US and APAC hours' },
];

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity: reduce ? 1 : opacity }}>{children} </motion.span>;
}

export default function Thesis() {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = STATEMENT.split(' ');

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-36" id="thesis">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium mb-7">
            The operating thesis
          </p>
          <p
            ref={ref}
            className="font-editorial font-normal text-brand-dark leading-[1.14] tracking-[-0.025em] text-[clamp(1.9rem,4.3vw,3.5rem)]"
          >
            {words.map((word, i) => (
                  <Fragment key={`${word}-${i}`}>
                    <Word
                      progress={scrollYProgress}
                      range={[i / words.length, (i + 1) / words.length]}
                    >
                      {word}
                    </Word>
                  </Fragment>
            ))}
          </p>
        </div>

        <aside className="lg:col-span-4 lg:pt-12">
          <div className="lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={zacharyPortrait}
                alt="Zachary Ongeri"
                className="h-20 w-20 rounded-full object-cover object-top border border-brand-line"
              />
              <div>
                <p className="font-editorial text-xl text-brand-dark leading-tight">{PROFILE.name}</p>
                <p className="text-xs text-brand-muted mt-0.5">Systems architect · Commercial director</p>
              </div>
            </div>

            <dl className="border-t border-brand-line">
              {FACTS.map((fact) => (
                <div key={fact.term} className="grid grid-cols-[84px_1fr] gap-3 py-3 border-b border-brand-line">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted pt-0.5">
                    {fact.term}
                  </dt>
                  <dd className="text-[13px] text-brand-dark leading-snug">{fact.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center gap-5 text-[13px] font-medium">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-brand-dark hover:text-brand-accent transition-colors"
              >
                <span>Story and credentials</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-brand-muted hover:text-brand-dark transition-colors"
              >
                <FileText size={13} />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
