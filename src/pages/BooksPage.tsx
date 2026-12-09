/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, ArrowRight } from 'lucide-react';
import { BOOKS } from '../data';
import { Book } from '../types';

type BookCategoryFilter =
  | 'All'
  | 'Systems & Cybernetics'
  | 'Philosophy & Mind'
  | 'Risk & Markets'
  | 'Software Craft';

const CATEGORIES: BookCategoryFilter[] = [
  'All',
  'Systems & Cybernetics',
  'Philosophy & Mind',
  'Risk & Markets',
  'Software Craft',
];

export default function BooksPage() {
  const [selectedCategory, setSelectedCategory] = useState<BookCategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = BOOKS.filter((book: Book) => {
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.verdict.toLowerCase().includes(query) ||
      book.impactOnCode.toLowerCase().includes(query) ||
      book.keyAxiom.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-10 max-w-5xl mx-auto">
      {/* Compact Header */}
      <div className="space-y-4 pb-10 border-b border-brand-line">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
          The Reading Room · {BOOKS.length} Texts
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.05]">
          Mental models that <em className="italic">outlive</em> frameworks.
        </h1>
        <p className="text-sm text-brand-muted leading-relaxed max-w-xl">
          Twelve foundational books across systems, risk, philosophy, and craft. Click any title for the axiom and how it shapes my work.
        </p>

        {/* Filters */}
        <div className="pt-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-dark text-brand-bg border-brand-dark'
                    : 'bg-brand-surface text-brand-muted border-brand-line hover:border-brand-line-strong hover:text-brand-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative md:w-64">
            <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter books..."
              aria-label="Filter books"
              className="w-full pl-9 pr-3.5 py-1.5 rounded-full bg-brand-surface border border-brand-line focus:border-brand-accent focus:outline-none text-xs text-brand-dark"
            />
          </div>
        </div>
      </div>

      {/* Expandable Editorial Ledger */}
      <div className="pt-2">
        {filteredBooks.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <p className="font-editorial text-xl text-brand-dark">No matching titles.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="rounded-full border border-brand-line-strong px-4 py-1.5 text-xs font-medium text-brand-dark hover:bg-brand-subtle cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-brand-line border-b border-brand-line">
            {filteredBooks.map((book, idx) => (
              <details key={book.id} open={idx === 0} className="group py-5">
                <summary className="list-none grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline cursor-pointer select-none">
                  <div className="md:col-span-5">
                    <h2 className="font-editorial text-xl sm:text-2xl text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                      {book.title}
                    </h2>
                    <p className="text-xs text-brand-muted mt-0.5">
                      {book.author} · {book.year}
                    </p>
                  </div>

                  <p className="md:col-span-5 text-xs sm:text-sm text-brand-muted leading-relaxed line-clamp-2 md:line-clamp-none">
                    {book.verdict}
                  </p>

                  <div className="md:col-span-2 flex items-center md:justify-end gap-2 font-mono text-[10.5px] text-brand-craft">
                    <span className="truncate">{book.category.split(' & ')[0]}</span>
                    <ChevronDown
                      size={14}
                      className="text-brand-muted shrink-0 transition-transform duration-200 group-open:rotate-180"
                    />
                  </div>
                </summary>

                <div className="mt-4 pt-4 border-t border-brand-line/60 grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted mb-1.5">
                      Key Axiom
                    </p>
                    <blockquote className="font-editorial italic text-base text-brand-dark/90 border-l-2 border-brand-accent/50 pl-3.5 leading-relaxed">
                      “{book.keyAxiom}”
                    </blockquote>
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-accent font-medium mb-1.5">
                      Direct Impact on Practice
                    </p>
                    <p className="text-sm text-brand-dark/85 leading-relaxed">{book.impactOnCode}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        )}
      </div>

      {/* Quiet Footer Link */}
      <div className="mt-12 flex items-center justify-between text-xs text-brand-muted">
        <span>Updated as mental models survive real projects.</span>
        <Link
          to="/about"
          className="inline-flex items-center gap-1 font-medium text-brand-dark hover:text-brand-accent transition-colors"
        >
          <span>Back to About</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
