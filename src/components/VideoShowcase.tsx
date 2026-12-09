/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Fragment, useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Check,
  Film,
  Sparkles,
} from 'lucide-react';
import { VIDEO_CASE_STUDIES } from '../data/videoMedia';
import { VideoCaseStudy } from '../types';
import { useUI } from '../context/UIContext';
import MediaLibraryGallery from './MediaLibraryGallery';

interface CinemaPlayerProps {
  src: string;
  poster: string;
  aspectRatio: '16/9' | '9/16';
  title: string;
  badge: string;
}

function CinemaPlayer({ src, poster, aspectRatio, title, badge }: CinemaPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
  }, [src]);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      try {
        await v.play();
        setIsPlaying(true);
      } catch {
        v.muted = true;
        setIsMuted(true);
        await v.play();
        setIsPlaying(true);
      }
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen();
    }
  };

  const formatTime = (sec: number) => {
    if (!sec || Number.isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const isVertical = aspectRatio === '9/16';

  return (
    <div
      className={`relative rounded-xl overflow-hidden bg-[#0A0B0D] border border-brand-line shadow-sm group ${
        isVertical ? 'aspect-[9/16] max-w-[330px] mx-auto w-full' : 'aspect-video w-full'
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          setCurrentTime(v.currentTime);
          setProgress(v.duration ? (v.currentTime / v.duration) * 100 : 0);
        }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onClick={togglePlay}
        className="w-full h-full object-cover cursor-pointer"
        aria-label={title}
      />

      {/* Top Subtle Spec Badge */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/90 font-mono text-[10px] tracking-[0.06em] uppercase border border-white/15">
          {badge}
        </span>
      </div>

      {/* Center Play Overlay when paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title}`}
          className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer"
        >
          <span className="h-16 w-16 rounded-full bg-white/95 text-[#111315] flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
            <Play size={22} className="ml-1 fill-current" />
          </span>
        </button>
      )}

      {/* Bottom Minimalist Control Bar */}
      <div className="absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-black/80 via-black/45 to-transparent flex items-center gap-3 text-white">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          className="h-8 w-8 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} className="ml-0.5 fill-current" />}
        </button>

        {/* Scrub Bar */}
        <div
          className="flex-1 h-1.5 bg-white/25 rounded-full overflow-hidden cursor-pointer"
          onClick={(e) => {
            const v = videoRef.current;
            if (!v || !v.duration) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
            v.currentTime = ratio * v.duration;
          }}
          role="presentation"
        >
          <div
            className="h-full bg-white rounded-full transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="font-mono text-[10px] text-white/80 tabular-nums shrink-0">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          className="h-8 w-8 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Enter fullscreen"
          className="h-8 w-8 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <Maximize2 size={13} />
        </button>
      </div>
    </div>
  );
}

function VideoCaseStudyBlock({ study, index }: { study: VideoCaseStudy; index: number }) {
  const { openContact } = useUI();
  const [activeMode, setActiveMode] = useState<'primary' | 'companion'>('primary');
  const [activeStillIdx, setActiveStillIdx] = useState<number>(0);
  const [expandedNotes, setExpandedNotes] = useState<boolean>(index === 0);

  const showingCompanion = activeMode === 'companion' && study.companionVideo;
  const activeStill = study.stills[activeStillIdx] ?? study.stills[0];

  return (
    <article
      className="rounded-2xl border border-brand-line bg-brand-surface overflow-hidden transition-colors"
      id={`video-case-${study.id}`}
    >
      {/* Top Editorial Header */}
      <div className="p-6 md:p-10 border-b border-brand-line flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-brand-craft font-medium">
              <Film size={12} />
              <span>{study.eyebrow}</span>
            </span>
            <span className="text-brand-line-strong">·</span>
            <span className="font-mono text-[11px] text-brand-muted">{study.durationLabel}</span>
          </div>

          <h3 className="font-editorial text-2xl sm:text-3xl md:text-[38px] font-normal tracking-[-0.025em] text-brand-dark leading-[1.12]">
            {study.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-brand-muted leading-relaxed">
            {study.subtitle}
          </p>
        </div>

        {/* Format switcher if companion 9:16 video exists */}
        {study.companionVideo && (
          <div className="inline-flex rounded-full border border-brand-line bg-brand-subtle p-1 shrink-0">
            <button
              type="button"
              onClick={() => setActiveMode('primary')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeMode === 'primary'
                  ? 'bg-brand-dark text-brand-bg'
                  : 'text-brand-muted hover:text-brand-dark'
              }`}
            >
              16:9 Flagship Film
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('companion')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeMode === 'companion'
                  ? 'bg-brand-dark text-brand-bg'
                  : 'text-brand-muted hover:text-brand-dark'
              }`}
            >
              9:16 Vertical Short
            </button>
          </div>
        )}
      </div>

      {/* Main Media Stage */}
      <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Playable Master Video */}
        <div className="lg:col-span-7 space-y-4">
          {showingCompanion && study.companionVideo ? (
            <div className="rounded-xl bg-brand-subtle/70 border border-brand-line p-5 md:p-7">
              <CinemaPlayer
                src={study.companionVideo.videoSrc}
                poster={study.companionVideo.posterSrc}
                aspectRatio="9/16"
                title={study.companionVideo.caption}
                badge="9:16 Companion Short"
              />
              <p className="text-center font-mono text-[11px] text-brand-muted mt-3">
                {study.companionVideo.caption}
              </p>
            </div>
          ) : (
            <CinemaPlayer
              src={study.videoSrc}
              poster={study.posterSrc}
              aspectRatio={study.aspectRatio}
              title={study.title}
              badge={study.formatLabel}
            />
          )}

          {/* Proof Standards Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-2">
              {study.standards.map((std) => (
                <span
                  key={std}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-brand-muted"
                >
                  <span className="h-1 w-1 rounded-full bg-brand-craft" />
                  {std}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                openContact(
                  study.id === 'mau-koffee' || study.id === 'cerave-hydrating-cleanser'
                    ? 'Brand Commercial / Product Ad'
                    : 'Explainer / Stick Figure Series'
                )
              }
              className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-accent hover:text-brand-dark transition-colors cursor-pointer"
            >
              <span>Request a 10 second spec concept</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>

        {/* Right: Product-Lock / Style Gallery Proof Inspector */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">
              {study.id === 'mau-koffee' || study.id === 'cerave-hydrating-cleanser'
                ? 'Product Lock Studio Proof'
                : 'Visual World & Style Study'}
            </span>
            <span className="font-mono text-[10.5px] text-brand-craft font-medium">
              {activeStill?.stage}
            </span>
          </div>

          {activeStill && (
            <figure className="space-y-2.5">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-brand-line bg-brand-subtle">
                <img
                  src={activeStill.src}
                  alt={activeStill.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-brand-muted leading-relaxed">
                {activeStill.caption}
              </figcaption>
            </figure>
          )}

          {/* Thumbnail Selector Filmstrip */}
          <div className="grid grid-cols-5 gap-2">
            {study.stills.map((still, sIdx) => (
              <button
                key={still.src}
                type="button"
                onClick={() => setActiveStillIdx(sIdx)}
                aria-label={`Inspect ${still.stage}`}
                className={`relative aspect-video rounded-md overflow-hidden border transition-all cursor-pointer ${
                  sIdx === activeStillIdx
                    ? 'border-brand-dark ring-1 ring-brand-dark'
                    : 'border-brand-line opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={still.src}
                  alt={still.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Deliverables Snapshot */}
          <div className="pt-3 border-t border-brand-line space-y-2">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">
              Shipped Deliverables
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {study.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-brand-dark/90">
                  <Check size={13} className="text-brand-craft shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Expandable Director's Notes & Pipeline Breakdown */}
      <div className="border-t border-brand-line bg-brand-subtle/40">
        <button
          type="button"
          onClick={() => setExpandedNotes((prev) => !prev)}
          aria-expanded={expandedNotes}
          className="w-full px-6 md:px-10 py-4 flex items-center justify-between text-left hover:bg-brand-subtle/70 transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium text-brand-dark">
            <Sparkles size={13} className="text-brand-craft" />
            <span>Director’s Notes &amp; Agentic Pipeline Breakdown</span>
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-brand-muted">
            <span>{expandedNotes ? 'Hide notes' : 'Read breakdown'}</span>
            {expandedNotes ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </span>
        </button>

        {expandedNotes && (
          <div className="px-6 md:px-10 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-brand-line/60">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">
                The Brief &amp; Tension
              </p>
              <p className="text-sm text-brand-dark/90 leading-relaxed">{study.challenge}</p>
            </div>
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">
                Direction &amp; Pipeline Execution
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {study.directionAndPipeline.map((point, pIdx) => (
                  <li
                    key={pIdx}
                    className="p-4 rounded-xl bg-brand-surface border border-brand-line text-xs text-brand-muted leading-relaxed"
                  >
                    <span className="font-mono text-[10px] text-brand-craft font-semibold block mb-1.5">
                      STEP 0{pIdx + 1}
                    </span>
                    <span className="text-brand-dark/90">{point}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

/** The three flagship breakdowns on their own, for pages that already have a header. */
export function VideoCaseStudies() {
  return (
    <div className="space-y-10">
      {VIDEO_CASE_STUDIES.map((study, idx) => (
        <Fragment key={study.id}>
          <VideoCaseStudyBlock study={study} index={idx} />
        </Fragment>
      ))}
    </div>
  );
}

export default function VideoShowcase() {
  return (
    <section
      className="py-20 md:py-28 px-6 md:px-10 w-full max-w-6xl mx-auto border-t border-brand-line"
      id="film-studio"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
        <div className="lg:col-span-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
            Commercial Direction &amp; Narrative Film Studio
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-[48px] font-normal tracking-[-0.025em] text-brand-dark leading-[1.08]">
            Broadcast craft, <em className="italic">without</em> traditional shoot friction or generic AI artifacts.
          </h2>
        </div>
        <div className="lg:col-span-4">
          <p className="text-sm text-brand-muted leading-relaxed">
            Two revenue driving video formats, product locked brand commercials and high retention narrative explainers, both governed by the same deterministic agentic production engine.
          </p>
        </div>
      </div>

      <VideoCaseStudies />

      {/* Complete Directed Media Library & Public Google Drive Gallery */}
      <div className="mt-16 md:mt-20 pt-14 border-t border-brand-line">
        <MediaLibraryGallery compactHeader />
      </div>
    </section>
  );
}
