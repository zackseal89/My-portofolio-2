/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, PenLine } from 'lucide-react';
import { loadWritingPieces } from '../lib/writing';

export default function WritingPage() {
  const pieces = loadWritingPieces();

  return (
    <section
      className="pt-28 md:pt-36 pb-24 px-6 md:px-10 w-full max-w-6xl mx-auto"
      id="writing"
    >
      <div className="space-y-4 pb-12 border-b border-brand-line mb-10 max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
          Field Notes &amp; Essays
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.06]">
          Writing from <em className="italic">production</em>.
        </h1>
        <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
          Notes on multi tenant database isolation, narrow agents, AI video economics, embeddings, sovereign compute, and orchestrating autonomous software engineering harnesses.
        </p>
      </div>

      {pieces.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-brand-line-strong bg-brand-surface p-12 text-center space-y-3">
          <PenLine className="mx-auto text-brand-accent" size={22} />
          <p className="font-editorial text-xl text-brand-dark">No essays published yet.</p>
        </div>
      ) : (
        <div className="divide-y divide-brand-line border-b border-brand-line">
          {pieces.map((piece) => (
            <Link
              key={piece.slug}
              to={`/writing/${piece.slug}`}
              className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start hover:bg-brand-surface/60 px-3 -mx-3 rounded-xl transition-colors"
              id={`writing-card-${piece.slug}`}
            >
              <div className="lg:col-span-3 space-y-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-brand-accent font-medium block">
                  {piece.category || piece.type}
                </span>
                <p className="font-mono text-[11px] text-brand-muted">
                  {[piece.date, piece.readTime].filter(Boolean).join(' · ')}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-2">
                <h2 className="font-editorial text-2xl sm:text-[28px] font-normal text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                  {piece.title}
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">{piece.blurb}</p>
              </div>

              <div className="lg:col-span-2 flex items-center lg:justify-end gap-3 pt-1">
                {piece.url && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.open(piece.url, '_blank', 'noopener,noreferrer');
                    }}
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] text-brand-muted hover:text-brand-dark px-2.5 py-1 rounded-full border border-brand-line cursor-pointer"
                    title="Open original publication"
                  >
                    <span>{piece.venue?.includes('LinkedIn') ? 'LinkedIn' : 'Link'}</span>
                    <ExternalLink size={10} />
                  </button>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-accent">
                  <span>Read</span>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
