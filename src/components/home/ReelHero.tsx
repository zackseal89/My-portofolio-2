/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import SystemsConsole from './SystemsConsole';

const FILMS = [
  { src: '/media/cerave/cerave-hydrating-cleanser-36s.mp4', poster: '/media/cerave/water-veil.jpg' },
  { src: '/media/mau-koffee/mau-koffee-30s.mp4', poster: '/media/mau-koffee/frame-pulltab.webp' },
];

// Four shots cut live from the two commercial masters (seconds into each film).
const SHOTS = [
  { film: 0, start: 0.4, end: 5.2, brand: 'CeraVe', label: 'Steam orbit' },
  { film: 1, start: 11.0, end: 15.2, brand: 'Mau Koffee', label: 'Latte splash' },
  { film: 0, start: 11.4, end: 16.2, brand: 'CeraVe', label: 'Water veil' },
  { film: 1, start: 15.5, end: 19.6, brand: 'Mau Koffee', label: 'Pull tab' },
];

const pad = (n: number) => n.toString().padStart(2, '0');
const timecode = (t: number) =>
  `00:${pad(Math.floor(t / 60))}:${pad(Math.floor(t % 60))}:${pad(Math.floor((t % 1) * 24))}`;

function prefersStill() {
  if (typeof window === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(conn?.saveData);
}

export default function ReelHero() {
  const { openContact } = useUI();
  const [shot, setShot] = useState(0);
  const [visible, setVisible] = useState(SHOTS[0].film);
  // The shot actually on screen; trails `shot` by the few ms a seek takes.
  const [liveShot, setLiveShot] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);

  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tcRef = useRef<HTMLSpanElement | null>(null);
  const cuedShot = useRef(-1);

  useEffect(() => {
    if (prefersStill()) setPaused(true);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const s = SHOTS[shot];
    const v = videoRefs.current[s.film];
    const other = videoRefs.current[1 - s.film];
    if (!v) return;
    const running = !paused && inView;

    const onSeeked = () => {
      setVisible(s.film);
      setLiveShot(shot);
      if (other) {
        // Park the off screen film on its next shot so the following cut is instant.
        other.pause();
        const upcoming = SHOTS[(shot + 1) % SHOTS.length];
        if (upcoming.film !== s.film && other.readyState >= 1) other.currentTime = upcoming.start;
      }
    };
    const cue = () => {
      if (cuedShot.current !== shot) {
        cuedShot.current = shot;
        v.addEventListener('seeked', onSeeked, { once: true });
        v.currentTime = s.start;
      }
      if (running) v.play().catch(() => undefined);
      else v.pause();
    };
    if (v.readyState >= 1) cue();
    else v.addEventListener('loadedmetadata', cue, { once: true });

    barRefs.current.forEach((bar, i) => {
      if (bar) bar.style.transform = `scaleX(${i < shot ? 1 : 0})`;
    });

    let raf = 0;
    const tick = () => {
      const t = v.currentTime;
      if (cuedShot.current === shot) {
        const p = Math.min(1, Math.max(0, (t - s.start) / (s.end - s.start)));
        const bar = barRefs.current[shot];
        if (bar) bar.style.transform = `scaleX(${p})`;
        if (tcRef.current) tcRef.current.textContent = timecode(t);
        if (t >= s.end || v.ended) {
          setShot((shot + 1) % SHOTS.length);
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    if (running) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener('loadedmetadata', cue);
    };
  }, [shot, paused, inView]);

  const current = SHOTS[liveShot];
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="on-film relative w-full overflow-hidden bg-brand-bg"
    >
      {FILMS.map((film, i) => (
        <video
          key={film.src}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          src={film.src}
          poster={film.poster}
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            visible === i ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Grade: keeps type legible over bright product frames */}
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/40" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-between gap-10 px-6 pb-7 pt-24 md:px-10 md:pt-28">
        {/* Slate */}
        <div className="flex items-start justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
          <span>Reel A film · Reel B systems</span>
          <span className="text-right">
            <span ref={tcRef} className="tabular-nums text-white">
              00:00:00:00
            </span>
            <span className="mt-1 block text-white/60">
              {current.brand} · {current.label}
            </span>
          </span>
        </div>

        <div className="space-y-8 md:space-y-10">
          <div className="space-y-7">
            <h1
              id="hero-headline"
              className="font-editorial font-normal leading-[0.98] tracking-[-0.035em] text-balance text-white max-w-5xl text-[clamp(2.6rem,6.6vw,5.6rem)]"
            >
              Systems that hold under scrutiny.{' '}
              <em className="italic text-brand-craft">Stories that move people.</em>
            </h1>

            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-6 lg:col-span-6">
              <p id="hero-subtitle" className="max-w-md text-[15px] leading-[1.65] text-white/80 sm:text-base">
                I’m <strong className="font-semibold text-white">Zachary Ongeri</strong>. I architect
                AI systems and regulatory intelligence platforms at MNL Advocates LLP, and I direct
                product locked brand films. One rule runs through both: nothing ships uninspected.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  id="hero-work-btn"
                  onClick={() => scrollTo('film-studio')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-3 text-[13.5px] font-medium text-[#0B0C0E] transition-colors hover:bg-brand-craft"
                >
                  <span>Scrub the films</span>
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('builds')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/35 px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Inspect the systems
                </button>
                <button
                  type="button"
                  id="hero-spec-btn"
                  onClick={() => openContact('Brand Commercial / Product Ad')}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-2 py-3 text-[13px] font-medium text-white/80 transition-colors hover:text-white"
                >
                  <span>Request a 10s spec</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
              </div>

              <div className="lg:col-span-6">
                <SystemsConsole running={!paused && inView} />
              </div>
            </div>
          </div>

          {/* Shot rail */}
          <div className="flex items-end gap-3">
            <ol className="grid flex-1 grid-cols-4 gap-2 sm:gap-3">
              {SHOTS.map((s, i) => (
                <li key={`${s.brand}-${s.label}`}>
                  <button
                    type="button"
                    onClick={() => setShot(i)}
                    aria-label={`Shot ${i + 1}: ${s.brand}, ${s.label}`}
                    aria-current={i === liveShot}
                    className="group block w-full cursor-pointer pt-2 text-left"
                  >
                    <span className="block h-[2px] w-full overflow-hidden bg-white/25">
                      <span
                        ref={(el) => {
                          barRefs.current[i] = el;
                        }}
                        className="block h-full w-full origin-left scale-x-0 bg-white"
                      />
                    </span>
                    <span
                      className={`mt-2.5 block font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
                        i === liveShot ? 'text-white' : 'text-white/55 group-hover:text-white/85'
                      }`}
                    >
                      <span className="tabular-nums">{pad(i + 1)}</span>
                      <span className="hidden sm:inline"> · {s.brand}</span>
                      <span className="hidden text-white/55 lg:inline"> · {s.label}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play showreel' : 'Pause showreel'}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {paused ? <Play size={13} className="ml-0.5 fill-current" /> : <Pause size={13} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
