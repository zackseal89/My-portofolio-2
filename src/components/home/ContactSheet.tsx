/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { MEDIA_LIBRARY_ITEMS } from '../../data/videoMedia';

interface SheetFilm {
  id: string;
  tab: string;
  title: string;
  kind: string;
  line: string;
  src: string;
  poster: string;
  sheet: string;
  frames: number;
  duration: number;
  standards: string[];
  contactType: string;
  gridCols: string;
}

// Sheets are 6 column sprites captured from the masters, one frame per interval.
const SPRITE_COLS = 6;

const FILMS: SheetFilm[] = [
  {
    id: 'cerave',
    tab: 'CeraVe',
    title: 'CeraVe: Hydrating Facial Cleanser',
    kind: 'Brand TV commercial · 16:9 · 1080p',
    line: 'Bottle, label and non foaming texture held across every shot, from steam orbit to white end card.',
    src: '/media/cerave/cerave-hydrating-cleanser-36s.mp4',
    poster: '/media/cerave/water-veil.jpg',
    sheet: '/media/sheets/cerave.jpg',
    frames: 36,
    duration: 36.63,
    standards: ['Packaging and texture lock', 'Zero soap foam physics', 'Talent continuity', '-13.8 LUFS broadcast master'],
    contactType: 'Brand Commercial / Product Ad',
    gridCols: 'grid-cols-6 md:grid-cols-9 lg:grid-cols-12',
  },
  {
    id: 'mau-koffee',
    tab: 'Mau Koffee',
    title: 'Mau Koffee: Cold Crafted Latte',
    kind: 'Brand commercial · 16:9 · 1080p',
    line: 'A sunlit craft beverage spot with an exact matte can lock, shipped without a physical studio shoot.',
    src: '/media/mau-koffee/mau-koffee-30s.mp4',
    poster: '/media/mau-koffee/packshot-overhead.webp',
    sheet: '/media/sheets/mau-koffee.jpg',
    frames: 30,
    duration: 30.25,
    standards: ['Label lock', '1fps artifact QA', 'ASMR breath pocket', 'Broadcast loudness master'],
    contactType: 'Brand Commercial / Product Ad',
    gridCols: 'grid-cols-6 md:grid-cols-10',
  },
  {
    id: 'windy-day',
    tab: 'Windy Day',
    title: 'Windy Day: A Little Stick Figure Film',
    kind: 'Animated narrative short · 16:9 · 1080p',
    line: 'Expressive stick figure timing, environmental motion and custom music cues in a style locked world.',
    src: '/media/explainers/narrative-film-16x9.mp4',
    poster: '/media/library/windy-day.jpg',
    sheet: '/media/sheets/windy-day.jpg',
    frames: 30,
    duration: 50,
    standards: ['Style continuity lock', 'Expressive motion timing', 'Original score', '16:9 master'],
    contactType: 'Explainer / Stick Figure Series',
    gridCols: 'grid-cols-6 md:grid-cols-10',
  },
];

const pad = (n: number) => n.toString().padStart(2, '0');
const clock = (t: number) => `${Math.floor(t / 60)}:${pad(Math.floor(t % 60))}`;

export default function ContactSheet() {
  const { openContact } = useUI();
  const [filmIdx, setFilmIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [touched, setTouched] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [focusIdx, setFocusIdx] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const film = FILMS[filmIdx];
  const step = film.duration / film.frames;
  const rows = film.frames / SPRITE_COLS;
  const frame = Math.min(film.frames - 1, Math.floor(time / step));

  useEffect(() => {
    setPlaying(false);
    setTouched(false);
    setTime(0);
    setFocusIdx(0);
  }, [filmIdx]);

  const seek = (i: number) => {
    const v = videoRef.current;
    if (!v) return;
    const t = i * step + step / 2;
    v.currentTime = t;
    setTime(t);
    setTouched(true);
  };

  const preview = (i: number) => {
    if (!playing) seek(i);
  };

  const playFrom = (i: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = i * step;
    setTime(i * step);
    setTouched(true);
    v.play().catch(() => undefined);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    setTouched(true);
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const onCellKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = Math.min(film.frames - 1, Math.max(0, i + delta));
    setFocusIdx(next);
    cellRefs.current[next]?.focus();
  };

  return (
    <section className="on-film w-full bg-brand-bg" id="film-studio">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-14">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-craft font-medium">
              Commercial studio · The 1fps contact sheet
            </p>
            <h2 className="font-editorial font-normal text-brand-dark leading-[1.02] tracking-[-0.03em] text-[clamp(2.2rem,5.2vw,4.25rem)]">
              Every second gets looked at <em className="italic text-brand-craft">before</em> you see it.
            </h2>
          </div>
          <p className="lg:col-span-4 text-sm text-brand-muted leading-relaxed">
            This is the sheet I audit each cut on. Move across it to scrub the film, or pick any
            frame to play from that second.
          </p>
        </div>

        {/* Film tabs */}
        <div role="tablist" aria-label="Films" className="flex flex-wrap gap-x-7 gap-y-2 border-b border-brand-line mb-6">
          {FILMS.map((f, i) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={i === filmIdx}
              onClick={() => setFilmIdx(i)}
              className={`-mb-px cursor-pointer border-b-2 pb-3 text-left transition-colors ${
                i === filmIdx
                  ? 'border-brand-dark text-brand-dark'
                  : 'border-transparent text-brand-muted hover:text-brand-dark'
              }`}
            >
              <span className="font-editorial text-xl md:text-2xl tracking-[-0.01em]">{f.tab}</span>
              <span className="ml-2 font-mono text-[10.5px] tabular-nums">{clock(f.duration)}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Monitor */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-md bg-black">
              <video
                key={film.id}
                ref={videoRef}
                src={film.src}
                poster={film.poster}
                playsInline
                preload="metadata"
                aria-label={film.title}
                onClick={togglePlay}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                className="h-full w-full cursor-pointer object-cover"
              />
              {!playing && !touched && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={`Play ${film.title}`}
                  className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0B0C0E] transition-transform group-hover:scale-105">
                    <Play size={22} className="ml-1 fill-current" />
                  </span>
                </button>
              )}
            </div>

            <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-brand-muted">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? 'Pause film' : 'Play film'}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-brand-line-strong text-brand-dark transition-colors hover:bg-white/10"
              >
                {playing ? <Pause size={13} /> : <Play size={13} className="ml-0.5 fill-current" />}
              </button>
              <span className="tabular-nums text-brand-dark">
                {clock(time)} / {clock(film.duration)}
              </span>
              <span className="tabular-nums">
                Frame {pad(frame + 1)} of {film.frames}
              </span>
              <span className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute film' : 'Mute film'}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-brand-line text-brand-dark transition-colors hover:bg-white/10"
                >
                  {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                </button>
                <button
                  type="button"
                  onClick={() => videoRef.current?.requestFullscreen?.()}
                  aria-label="Enter fullscreen"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-brand-line text-brand-dark transition-colors hover:bg-white/10"
                >
                  <Maximize2 size={13} />
                </button>
              </span>
            </div>
          </div>

          {/* Slate */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">{film.kind}</p>
              <h3 className="font-editorial text-[26px] md:text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-brand-dark">
                {film.title}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">{film.line}</p>
            </div>

            <ul className="border-t border-brand-line">
              {film.standards.map((std, i) => (
                <li
                  key={std}
                  className="flex items-baseline gap-3 border-b border-brand-line py-2.5 text-[13px] text-brand-dark"
                >
                  <span className="font-mono text-[10.5px] tabular-nums text-brand-craft">{pad(i + 1)}</span>
                  <span>{std}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-start gap-3 text-[13px] font-medium">
              <button
                type="button"
                onClick={() => openContact(film.contactType)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-dark px-5 py-2.5 text-brand-bg transition-colors hover:bg-brand-craft"
              >
                <span>Request a 10 second spec</span>
                <ArrowUpRight size={14} />
              </button>
              <Link
                to="/media#breakdowns"
                className="inline-flex items-center gap-1.5 text-brand-muted transition-colors hover:text-brand-dark"
              >
                <span>Director’s notes and all {MEDIA_LIBRARY_ITEMS.length} films</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* The sheet */}
        <div className="mt-10">
          <div className="mb-2.5 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">
            <span>
              Contact sheet · {film.frames} frames · 1 every {step < 1.1 ? 'second' : `${step.toFixed(1)}s`}
            </span>
            <span className="hidden sm:inline">Hover to scrub · Click to play</span>
          </div>
          <div className={`grid gap-1 ${film.gridCols}`}>
            {Array.from({ length: film.frames }, (_, i) => {
              const isCurrent = touched && i === frame;
              const dim = playing && i > frame;
              return (
                <button
                  key={`${film.id}-${i}`}
                  ref={(el) => {
                    cellRefs.current[i] = el;
                  }}
                  type="button"
                  tabIndex={i === focusIdx ? 0 : -1}
                  aria-label={`Frame ${i + 1}, ${clock(i * step)}. Play from here`}
                  onMouseEnter={() => preview(i)}
                  onFocus={() => preview(i)}
                  onClick={() => playFrom(i)}
                  onKeyDown={(e) => onCellKey(e, i)}
                  className={`group relative aspect-video cursor-pointer overflow-hidden rounded-[2px] bg-brand-subtle outline-offset-2 transition-opacity duration-200 hover:opacity-100 ${
                    dim ? 'opacity-40' : 'opacity-100'
                  } ${isCurrent ? 'ring-2 ring-white' : ''}`}
                  style={{
                    backgroundImage: `url(${film.sheet})`,
                    backgroundSize: `${SPRITE_COLS * 100}% ${rows * 100}%`,
                    backgroundPosition: `${((i % SPRITE_COLS) / (SPRITE_COLS - 1)) * 100}% ${
                      (Math.floor(i / SPRITE_COLS) / (rows - 1)) * 100
                    }%`,
                  }}
                >
                  <span className="absolute bottom-0 left-0 bg-black/70 px-1 font-mono text-[9px] leading-[14px] tabular-nums text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    {clock(i * step)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
