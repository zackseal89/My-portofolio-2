/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BOOKS, CREDENTIALS, ENGAGEMENT_SHAPES } from '../data';
import { useUI } from '../context/UIContext';
import { loadWritingPieces } from '../lib/writing';
import ReelHero from '../components/home/ReelHero';
import Thesis from '../components/home/Thesis';
import ContactSheet from '../components/home/ContactSheet';
import SystemsIndex from '../components/home/SystemsIndex';

interface HomePageProps {
  anchor?: string;
}

export default function HomePage({ anchor }: HomePageProps) {
  const { openContact } = useUI();
  const writingCount = loadWritingPieces().length;

  useEffect(() => {
    if (anchor) {
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, [anchor]);

  const doors = [
    { to: '/services', label: 'Services', detail: `${ENGAGEMENT_SHAPES.length} fixed scope engagements` },
    { to: '/writing', label: 'Writing', detail: `${writingCount} field notes from production` },
    { to: '/books', label: 'Reading Room', detail: `${BOOKS.length} books behind the method` },
    { to: '/about', label: 'About', detail: `${CREDENTIALS.length} credentials and the full story` },
  ];

  return (
    <div className="w-full flex flex-col">
      {/* I. Showreel: the work is the first thing on screen */}
      <ReelHero />

      {/* II. One statement instead of a manifesto */}
      <Thesis />

      {/* III. Film practice, proven on the contact sheet */}
      <ContactSheet />

      {/* IV. Systems practice, as an index */}
      <SystemsIndex />

      {/* V. Everything else has its own page */}
      <nav
        aria-label="More on this site"
        className="w-full max-w-6xl mx-auto px-6 md:px-10 pb-20 md:pb-24"
        id="services-preview"
      >
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-brand-line-strong">
          {doors.map((door) => (
            <li
              key={door.to}
              className="border-b border-brand-line sm:border-r sm:even:border-r-0 lg:even:border-r lg:last:border-r-0"
            >
              <Link to={door.to} className="group flex h-full flex-col justify-between gap-10 px-1 py-6 sm:px-5">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-editorial text-[28px] leading-none tracking-[-0.02em] text-brand-dark transition-colors group-hover:text-brand-accent">
                    {door.label}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-brand-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-accent"
                  />
                </span>
                <span className="text-[13px] text-brand-muted">{door.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* VI. Closing call */}
      <section className="on-film w-full bg-brand-bg">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-36 space-y-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
            Brands, agencies and leadership teams
          </p>
          <h2 className="max-w-5xl font-editorial font-normal text-brand-dark leading-[1] tracking-[-0.035em] text-[clamp(2.4rem,6.4vw,5.5rem)]">
            See your product through this pipeline <em className="italic text-brand-craft">before</em> you
            commit.
          </h2>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-xl text-sm sm:text-base text-brand-muted leading-relaxed">
              Send a product link for a custom 10 second spec concept with exact packaging fidelity,
              or book 25 minutes on systems and strategy.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openContact('Brand Commercial / Product Ad')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-dark px-6 py-3.5 text-sm font-medium text-brand-bg transition-colors hover:bg-brand-craft"
              >
                <span>Request a 10s spec concept</span>
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => openContact('Executive AI Advisory')}
                className="inline-flex cursor-pointer items-center rounded-full border border-brand-line-strong px-6 py-3.5 text-sm font-medium text-brand-dark transition-colors hover:border-brand-dark hover:bg-white/10"
              >
                Book a strategy or systems call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
