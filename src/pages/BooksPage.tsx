/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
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
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="space-y-5 pb-10 border-b border-brand-line">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
          The Reading Room · {BOOKS.length} Selected Works
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.06]">
          Mental models that outlive frameworks.
        </h1>
        <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-2xl">
          A working notebook, not a trophy shelf. Unfiltered verdicts on foundational texts across systems thinking, risk asymmetry, philosophy of mind, and craft, and the exact decisions they shape in my software and direction.
        </p>

        {/* Filters */}
        <div className="pt-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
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

          <div className="relative md:w-72">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search titles, authors, axioms..."
              aria-label="Search books"
              className="w-full pl-9 pr-3.5 py-2 rounded-full bg-brand-surface border border-brand-line focus:border-brand-accent focus:outline-none text-xs text-brand-dark"
            />
          </div>
        </div>
      </div>

      {/* Books Grid */}
      <div className="pt-12">
        {filteredBooks.length === 0 ? (
          <div className="rounded-2xl border border-brand-line bg-brand-surface p-12 text-center space-y-3">
            <p className="font-editorial text-xl text-brand-dark">No works matched your filter.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="rounded-full border border-brand-line-strong px-4 py-2 text-xs font-medium text-brand-dark hover:bg-brand-subtle cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                    <span className="text-brand-craft font-medium">{book.category}</span>
                    <span className="text-brand-muted">
                      {book.year} · {book.status}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-editorial text-2xl text-brand-dark leading-snug">
                      {book.title}
                    </h2>
                    <p className="text-xs text-brand-muted mt-1">{book.author}</p>
                  </div>

                  <blockquote className="font-editorial italic text-base text-brand-dark/90 border-l-2 border-brand-accent/50 pl-4 py-0.5 leading-relaxed">
                    “{book.keyAxiom}”
                  </blockquote>

                  <p className="text-sm text-brand-muted leading-relaxed">{book.verdict}</p>
                </div>

                <div className="pt-4 border-t border-brand-line space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-accent font-medium">
                    Impact on Practice
                  </p>
                  <p className="text-xs text-brand-dark/85 leading-relaxed">{book.impactOnCode}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Footer note */}
      <div className="mt-16 rounded-2xl border border-brand-line bg-brand-surface p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-brand-muted max-w-2xl">
          Want to see how these mental models translate into LegalTech governance and commercial direction?
        </p>
        <Link
          to="/about"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-accent hover:text-brand-dark transition-colors shrink-0"
        >
          <span>Read Zachary’s biography</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
