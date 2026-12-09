/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  ExternalLink,
  FolderOpen,
  X,
  ChevronLeft,
  ChevronRight,
  Film,
  Sparkles,
  ArrowUpRight,
  HardDrive,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { MEDIA_LIBRARY_ITEMS, PUBLIC_DRIVE_ARCHIVE } from '../data/videoMedia';
import { MediaCategory, MediaLibraryItem } from '../types';
import { useUI } from '../context/UIContext';

type FilterTab = 'all' | MediaCategory;

interface MediaLibraryGalleryProps {
  compactHeader?: boolean;
}

function ScreeningModal({
  item,
  items,
  onClose,
  onSelect,
}: {
  item: MediaLibraryItem;
  items: MediaLibraryItem[];
  onClose: () => void;
  onSelect: (next: MediaLibraryItem) => void;
}) {
  const { openContact } = useUI();
  const [sourceMode, setSourceMode] = useState<'local' | 'drive'>(
    item.localVideoSrc ? 'local' : 'drive'
  );

  useEffect(() => {
    setSourceMode(item.localVideoSrc ? 'local' : 'drive');
  }, [item.id, item.localVideoSrc]);

  const currentIndex = items.findIndex((x) => x.id === item.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < items.length - 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onSelect(items[currentIndex - 1]);
      if (e.key === 'ArrowRight' && hasNext) onSelect(items[currentIndex + 1]);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, hasNext, hasPrev, items, onClose, onSelect]);

  const isVertical = item.aspectRatio === '9/16';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`Screening: ${item.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/12 bg-[#111214] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Screening Bar */}
        <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/60">
              <span className="text-[#D4A373]">{item.categoryLabel}</span>
              <span>·</span>
              <span>{item.duration}</span>
              <span>·</span>
              <span>{item.resolution}</span>
              <span>·</span>
              <span>{item.productionMethod}</span>
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl text-white truncate mt-0.5">
              {item.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {item.localVideoSrc && item.drivePreviewUrl && (
              <div className="hidden sm:inline-flex rounded-full bg-white/8 p-0.5 border border-white/10">
                <button
                  type="button"
                  onClick={() => setSourceMode('local')}
                  className={`px-3 py-1 rounded-full font-mono text-[10.5px] transition-colors cursor-pointer ${
                    sourceMode === 'local'
                      ? 'bg-white text-[#111214] font-semibold'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Instant Stream
                </button>
                <button
                  type="button"
                  onClick={() => setSourceMode('drive')}
                  className={`px-3 py-1 rounded-full font-mono text-[10.5px] transition-colors cursor-pointer ${
                    sourceMode === 'drive'
                      ? 'bg-white text-[#111214] font-semibold'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Drive Master
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => hasPrev && onSelect(items[currentIndex - 1])}
              disabled={!hasPrev}
              aria-label="Previous video"
              className="h-9 w-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/12 disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => hasNext && onSelect(items[currentIndex + 1])}
              disabled={!hasNext}
              aria-label="Next video"
              className="h-9 w-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/12 disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screening modal"
              className="h-9 w-9 rounded-full border border-white/15 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Cinema Video Stage */}
        <div className="bg-black flex items-center justify-center p-3 sm:p-5">
          <div
            className={`relative overflow-hidden rounded-xl bg-black border border-white/10 ${
              isVertical ? 'aspect-[9/16] h-[60vh] max-h-[620px]' : 'aspect-video w-full'
            }`}
          >
            {sourceMode === 'local' && item.localVideoSrc ? (
              <video
                key={item.localVideoSrc}
                src={item.localVideoSrc}
                poster={item.posterSrc}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <iframe
                key={item.drivePreviewUrl}
                src={item.drivePreviewUrl}
                title={item.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-full border-0"
              />
            )}
          </div>
        </div>

        {/* Screening Footer Metadata & Actions */}
        <div className="px-5 sm:px-7 py-5 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm text-white/80 leading-relaxed">{item.subtitle}</p>
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-white/8 border border-white/10 font-mono text-[10px] text-white/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={item.driveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/8 hover:bg-white/15 px-4 py-2 text-xs font-medium text-white transition-colors"
            >
              <HardDrive size={13} />
              <span>Open Master in Drive</span>
              <ExternalLink size={12} />
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                openContact(
                  item.category === 'commercial'
                    ? 'Brand Commercial / Product Ad'
                    : 'Explainer / Stick Figure Series'
                );
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#111214] hover:opacity-90 px-4 py-2 text-xs font-medium transition-opacity cursor-pointer"
            >
              <span>Request Similar Cut</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MediaLibraryGallery({ compactHeader = false }: MediaLibraryGalleryProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [selectedItem, setSelectedItem] = useState<MediaLibraryItem | null>(null);

  const counts = useMemo(
    () => ({
      all: MEDIA_LIBRARY_ITEMS.length,
      commercial: MEDIA_LIBRARY_ITEMS.filter((i) => i.category === 'commercial').length,
      explainer: MEDIA_LIBRARY_ITEMS.filter((i) => i.category === 'explainer').length,
      short: MEDIA_LIBRARY_ITEMS.filter((i) => i.category === 'short').length,
    }),
    []
  );

  const filteredItems = useMemo(
    () =>
      activeTab === 'all'
        ? MEDIA_LIBRARY_ITEMS
        : MEDIA_LIBRARY_ITEMS.filter((item) => item.category === activeTab),
    [activeTab]
  );

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All Productions', count: counts.all },
    { id: 'commercial', label: 'Brand Commercials', count: counts.commercial },
    { id: 'explainer', label: 'Narrative Films · 16:9', count: counts.explainer },
    { id: 'short', label: 'Vertical Shorts · 9:16', count: counts.short },
  ];

  // The full header is the Media Library page title; the compact one sits under another page's heading.
  const Heading = compactHeader ? 'h3' : 'h1';

  return (
    <div className="space-y-8" id="media-library">
      {/* Header + Public Drive Vault Banner */}
      <div className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
            <Film size={13} />
            <span>Complete Directed Media Library &amp; Public Vault</span>
          </div>
          <Heading
            className={`font-editorial font-normal tracking-[-0.025em] text-brand-dark leading-[1.1] ${
              compactHeader ? 'text-2xl sm:text-3xl md:text-[36px]' : 'text-3xl sm:text-4xl md:text-[46px]'
            }`}
          >
            Every film, commercial, and vertical cut in one screening room.
          </Heading>
          <p className="text-sm text-brand-muted leading-relaxed">
            Browse all {counts.all} mastered productions across broadcast grade brand commercials,
            longform history &amp; psychology films, and 9:16 companion shorts. Every full bitrate master
            is mirrored in a public Google Drive archive for instant agency or client review.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          <a
            href={PUBLIC_DRIVE_ARCHIVE.rootFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-5 py-3 text-xs font-medium transition-colors"
            id="open-public-drive-btn"
          >
            <FolderOpen size={14} />
            <span>Open Public Google Drive ({counts.all} Masters)</span>
            <ExternalLink size={12} />
          </a>
          <div className="flex items-center justify-center lg:justify-end gap-3 font-mono text-[10.5px] text-brand-muted">
            <span>{PUBLIC_DRIVE_ARCHIVE.totalRuntime} total runtime</span>
            <span>·</span>
            <span>Public Reader Access</span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter media library by category"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl sm:rounded-full border border-brand-line bg-brand-surface p-1.5"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand-dark text-brand-bg'
                    : 'text-brand-muted hover:text-brand-dark hover:bg-brand-subtle/70'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? 'text-brand-bg/75' : 'text-brand-muted/80'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[11px] text-brand-muted">
          Showing {filteredItems.length} of {counts.all} mastered cuts · Click any card to screen
        </p>
      </div>

      {/* Responsive Editorial Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item) => {
          const isVertical = item.aspectRatio === '9/16';
          return (
            <article
              key={item.id}
              onClick={() => setSelectedItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Screen ${item.title}`}
              className="group rounded-2xl border border-brand-line hover:border-brand-line-strong bg-brand-surface overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-accent"
            >
              <div>
                {/* Thumbnail Cinema Stage */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0E10] border-b border-brand-line">
                  {isVertical ? (
                    <>
                      {/* Soft ambient blurred fill so 9:16 frames look editorial inside 16:10 grid */}
                      <img
                        src={item.posterSrc}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-35"
                      />
                      <div className="relative h-full w-full flex items-center justify-center p-2.5">
                        <div className="h-full aspect-[9/16] rounded-lg overflow-hidden border border-white/15 shadow-lg bg-black">
                          <img
                            src={item.posterSrc}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <img
                      src={item.posterSrc}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  )}

                  {/* Subtle dark gradient for crisp badges */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25 opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Top Badges */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-[0.06em] text-white/95">
                      {item.featured && <Sparkles size={10} className="text-[#E3B587]" />}
                      <span>{item.categoryLabel}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 font-mono text-[10px] text-white/90 tabular-nums">
                      {isVertical ? <Smartphone size={10} /> : <Monitor size={10} />}
                      <span>{item.duration}</span>
                    </span>
                  </div>

                  {/* Center Play Reveal */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="h-12 w-12 rounded-full bg-white/92 text-[#111315] flex items-center justify-center shadow-lg opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all">
                      <Play size={17} className="ml-0.5 fill-current" />
                    </span>
                  </div>

                  {/* Bottom Resolution Pill */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white/75">
                    <span>{item.productionMethod}</span>
                    <span>{item.aspectRatio}</span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-5 space-y-2.5">
                  <h4 className="font-editorial text-xl font-normal text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-brand-muted leading-relaxed line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 py-3.5 border-t border-brand-line bg-brand-subtle/35 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-dark group-hover:text-brand-accent transition-colors">
                  <Play size={11} className="fill-current" />
                  <span>Screen Cut</span>
                </span>
                <a
                  href={item.driveViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-[10.5px] text-brand-muted hover:text-brand-dark transition-colors"
                  title="Open full bitrate master in Google Drive"
                >
                  <span>Drive Master</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {/* Screening Modal */}
      {selectedItem && (
        <ScreeningModal
          item={selectedItem}
          items={filteredItems}
          onClose={() => setSelectedItem(null)}
          onSelect={setSelectedItem}
        />
      )}
    </div>
  );
}
