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
      className="pt-28 md:pt-36 pb-24 px-6 md:px-10 w-full max-w-5xl mx-auto"
      id="writing"
    >
      <div className="pb-10 border-b border-brand-line mb-2">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
            Writing · {pieces.length} Essays
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.05]">
            Field notes from <em className="italic">production</em>.
          </h1>
          <p className="text-sm text-brand-muted leading-relaxed">
            Architecture, multi tenant security, narrow agents, embeddings, and AI video economics.
          </p>
        </div>
      </div>

      {pieces.length === 0 ? (
        <div className="py-16 text-center space-y-3">
          <PenLine className="mx-auto text-brand-accent" size={20} />
          <p className="font-editorial text-xl text-brand-dark">No essays published yet.</p>
        </div>
      ) : (
        <div className="divide-y divide-brand-line border-b border-brand-line">
          {pieces.map((piece) => (
            <Link
              key={piece.slug}
              to={`/writing/${piece.slug}`}
              className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-brand-surface/60 px-3 -mx-3 rounded-xl transition-colors"
              id={`writing-card-${piece.slug}`}
            >
              <div className="md:col-span-3 flex md:flex-col gap-2 md:gap-0.5 font-mono text-[10.5px]">
                <span className="text-brand-accent font-medium uppercase tracking-[0.08em]">
                  {piece.category || piece.type}
                </span>
                <span className="text-brand-muted">{piece.readTime || '4 min read'}</span>
              </div>

              <div className="md:col-span-7 space-y-1">
                <h2 className="font-editorial text-xl sm:text-2xl font-normal text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                  {piece.title}
                </h2>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed line-clamp-2">
                  {piece.blurb}
                </p>
              </div>

              <div className="md:col-span-2 flex items-center md:justify-end gap-3 pt-1 md:pt-0">
                {piece.url && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.open(piece.url, '_blank', 'noopener,noreferrer');
                    }}
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] text-brand-muted hover:text-brand-dark transition-colors cursor-pointer"
                    title="Open original publication"
                  >
                    <ExternalLink size={12} />
                  </button>
                )}
                <ArrowRight
                  size={15}
                  className="text-brand-muted group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all"
                />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
