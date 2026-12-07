/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE } from '../data';
import { useUI } from '../context/UIContext';

export default function Footer() {
  const { openContact } = useUI();

  return (
    <footer className="w-full border-t border-brand-line bg-brand-bg" id="main-footer">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-brand-line">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="font-editorial text-2xl font-medium tracking-[-0.02em] text-brand-dark inline-block">
              Zachary Ongeri
            </Link>
            <p className="text-sm text-brand-muted leading-relaxed max-w-sm">
              {PROFILE.role} at {PROFILE.organization}. Designing production AI systems, digital infrastructure, and broadcast grade brand stories.
            </p>
            <p className="font-mono text-[11px] text-brand-muted">
              {PROFILE.location} · Available globally
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-muted">
              Index
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/projects" className="text-brand-dark/80 hover:text-brand-accent transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-brand-dark/80 hover:text-brand-accent transition-colors">
                  Services &amp; Retainers
                </Link>
              </li>
              <li>
                <Link to="/writing" className="text-brand-dark/80 hover:text-brand-accent transition-colors">
                  Field Notes &amp; Essays
                </Link>
              </li>
              <li>
                <Link to="/books" className="text-brand-dark/80 hover:text-brand-accent transition-colors">
                  The Reading Room
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-brand-dark/80 hover:text-brand-accent transition-colors">
                  Story &amp; Credentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-muted">
              Direct Channels
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-brand-dark font-medium hover:text-brand-accent transition-colors inline-flex items-center gap-1"
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-dark/80 hover:text-brand-accent transition-colors inline-flex items-center gap-1"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-dark/80 hover:text-brand-accent transition-colors inline-flex items-center gap-1"
                >
                  <span>GitHub (@zackseal89)</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li className="pt-1 flex flex-wrap gap-3">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-muted hover:text-brand-dark border border-brand-line hover:border-brand-line-strong rounded-full px-3 py-1.5 transition-colors"
                >
                  <FileText size={12} />
                  <span>Resume PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => openContact()}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-accent hover:text-brand-dark border border-brand-accent/30 hover:border-brand-dark rounded-full px-3 py-1.5 transition-colors cursor-pointer"
                >
                  <span>Start a Conversation</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-brand-muted">
          <p>© {new Date().getFullYear()} Zachary Ongeri. Engineered with restraint, zero trackers, and zero backend bloat.</p>
          <p className="font-mono text-[11px]">Newsreader · Plus Jakarta Sans · IBM Plex Mono</p>
        </div>
      </div>
    </footer>
  );
}
