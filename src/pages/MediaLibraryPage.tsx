/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';
import MediaLibraryGallery from '../components/MediaLibraryGallery';
import { VideoCaseStudies } from '../components/VideoShowcase';
import { useUI } from '../context/UIContext';

export default function MediaLibraryPage() {
  const { openContact } = useUI();

  return (
    <div className="pt-28 md:pt-36 pb-24 px-6 md:px-10 w-full max-w-6xl mx-auto space-y-14">
      <MediaLibraryGallery />

      <section className="pt-12 border-t border-brand-line space-y-10 scroll-mt-24" id="breakdowns">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
            Director’s notes
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-brand-dark leading-[1.08]">
            Three flagship productions, broken down shot by shot.
          </h2>
        </div>
        <VideoCaseStudies />
      </section>

      <section className="pt-10 border-t border-brand-line flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-brand-dark leading-tight">
            Want a commercial or narrative series built with this pipeline?
          </h2>
          <p className="text-sm text-brand-muted leading-relaxed">
            Send a product link for a 10 second spec concept before committing to a full sprint.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openContact('Brand Commercial / Product Ad')}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-6 py-3 text-xs font-medium transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <span>Request a 10s Spec Concept</span>
          <ArrowUpRight size={14} />
        </button>
      </section>
    </div>
  );
}
