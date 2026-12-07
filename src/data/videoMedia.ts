/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VideoCaseStudy } from '../types';

/**
 * Centralized media configuration for Brand Commercials & Narrative Explainer Films.
 *
 * All local assets live under `public/media/`.
 * Replace `videoSrc` or `posterSrc` paths below to swap final renders or cloud URLs.
 */
export const VIDEO_CASE_STUDIES: VideoCaseStudy[] = [
  {
    id: 'mau-koffee',
    slug: 'mau-koffee-commercial',
    eyebrow: 'Brand Commercial · CPG Beverage',
    title: 'Mau Koffee: Cold Crafted Latte',
    subtitle:
      'A 30 second sunlit craft beverage commercial engineered with exact matte can product lock, studio packshots, and tactile ASMR sound design, shipped without a physical studio shoot.',
    category: 'Brand Commercial / CPG Beverage',
    formatLabel: '30s Broadcast Master · 16:9',
    durationLabel: '00:30 · Broadcast Master',
    aspectRatio: '16/9',
    videoSrc: '/media/mau-koffee/mau-koffee-30s.mp4',
    posterSrc: '/media/mau-koffee/packshot-overhead.jpg',
    challenge:
      'Deliver a grounded, sunlit, tactile luxury commercial for a cold crafted iced latte brand while preserving exact matte oat cream packaging geometry, MAU KOFFEE serif typography, and real condensation physics without a $40k+ physical studio shoot.',
    directionAndPipeline: [
      'Locked exact brand and packaging identity from real product references so the MAU KOFFEE wordmark, matte finish, and droplet physics held intact across every camera angle.',
      'Directed a cohesive studio packshot suite: torn kraft paper craft key visuals, low angle hero silhouette, travertine surface studies, macro pull tab condensation, and pour choreography.',
      'Assembled through an agentic editorial pipeline: 1fps contact sheet artifact inspection, surgical trim cuts, cinema dissolves, and a custom score with an engineered ASMR breath pocket over the can crack and pour peak.',
      'Finished with voiceover ducking, clean editorial end card lockup, and broadcast loudness mastering ready for TV, YouTube, and paid social cutdowns.',
    ],
    deliverables: [
      '30s 16:9 Broadcast Master',
      'Multi Angle Studio Packshot Suite (10 stills)',
      'Paid Social Aspect Cutdowns (9:16 & 1:1)',
      'Custom Score + Tactile ASMR Stem Mix',
    ],
    standards: ['100% Label Lock', '1fps Artifact QA', 'ASMR Breath Pocket', 'Broadcast Loudness Master'],
    stills: [
      {
        src: '/media/mau-koffee/reference-can.jpg',
        alt: 'Original Mau Koffee reference product photograph used to anchor packaging fidelity',
        caption: 'Source reference photo anchoring typography & matte coat',
        stage: '01 · Reference Lock',
      },
      {
        src: '/media/mau-koffee/packshot-travertine.jpg',
        alt: 'Mau Koffee studio packshot on natural travertine slab with condensation droplets',
        caption: 'Studio packshot on travertine with calibrated condensation',
        stage: '02 · Studio Packshot',
      },
      {
        src: '/media/mau-koffee/packshot-craft-splash.jpg',
        alt: 'Mau Koffee torn kraft paper key visual revealing roasted beans and latte splash',
        caption: 'Torn paper craft key visual with latte splash physics',
        stage: '03 · Key Visual',
      },
      {
        src: '/media/mau-koffee/packshot-overhead.jpg',
        alt: 'Mau Koffee overhead editorial flatlay with handmade paper, crema espresso cup, and beans',
        caption: 'Sunlit editorial flatlay for print, PDP & paid social',
        stage: '04 · Editorial Still',
      },
      {
        src: '/media/mau-koffee/frame-pulltab.jpg',
        alt: 'Macro golden hour frame of finger opening chilled Mau Koffee can pull tab',
        caption: 'Macro pull tab hero frame synced to ASMR audio pocket',
        stage: '05 · Motion Peak',
      },
    ],
  },
  {
    id: 'narrative-explainers',
    slug: 'narrative-explainer-series',
    eyebrow: 'Narrative Explainers · Editorial Documentary & Shorts',
    title: 'Cinematic Ink & Illustrated Retention Films',
    subtitle:
      'Turning dense history, product mechanics, and analytical ideas into unmistakable visual stories by pairing voice first pacing with consistent illustrated worlds and companion vertical shorts.',
    category: 'Narrative Explainer / Editorial Documentary',
    formatLabel: '16:9 Longform + 9:16 Companion Short',
    durationLabel: 'Voice First Pacing',
    aspectRatio: '16/9',
    videoSrc: '/media/explainers/narrative-film-16x9.mp4',
    posterSrc: '/media/explainers/cinematic-ink-signal.png',
    companionVideo: {
      label: '9:16 Companion Vertical Short',
      aspectRatio: '9/16',
      videoSrc: '/media/explainers/companion-short-9x16.mp4',
      posterSrc: '/media/explainers/short-poster.jpg',
      caption: 'Elizabeth Key · Historical Legal Narrative (9:16 Vertical Retention Cut)',
    },
    challenge:
      'Complex research, historical narratives, and B2B or SaaS product mechanics lose audiences within ten seconds when presented as talking head decks or generic stock footage. Producing consistent custom illustration traditionally requires weeks of manual animation per minute.',
    directionAndPipeline: [
      'Research backed scriptwriting engineered around a tight Hook, Tension, Mechanism, and Takeaway retention arc.',
      'Voice first narration recorded and timed before scene assembly so visual beats land on exact cadence shifts rather than filler motion.',
      'Style locked illustrated worlds spanning minimalist stick figure diagrams, atmospheric cinematic ink, and archival editorial linework, maintained via frame chained continuity anchors.',
      'Code assisted agentic production tooling handles storyboard inspection, caption and audio synchronization, and multi format rendering for simultaneous 16:9 flagship films and 9:16 vertical shorts.',
    ],
    deliverables: [
      '60 to 90s Product Explainer or 5 Min Narrative Episode (16:9)',
      'Companion Vertical Shorts (9:16) for Reels, Shorts & TikTok',
      'Custom Locked Visual World & Style Bible',
      'High CTR Packaging Stills & Thumbnails',
    ],
    standards: ['Source Backed Script', 'Voice First Timing', 'Style Continuity Lock', 'Multi Aspect Render'],
    stills: [
      {
        src: '/media/explainers/cinematic-ink-signal.png',
        alt: 'Atmospheric cinematic ink frame of a stick figure character holding a warm lantern at a rainy railway station',
        caption: 'Cinematic ink atmosphere with crisp focal storytelling',
        stage: 'Style · Cinematic Ink',
      },
      {
        src: '/media/explainers/illustrated-history.png',
        alt: 'Archival editorial courtroom illustration with wax sealed legal document',
        caption: 'Editorial courtroom illustration for legal & historical narratives',
        stage: 'Style · Editorial Ink',
      },
      {
        src: '/media/explainers/invention-diagram.png',
        alt: 'Minimalist line art patent explainer diagram showing windshield wiper mechanism',
        caption: 'Clean minimalist explainer frame for product & invention clarity',
        stage: 'Style · Minimalist Diagram',
      },
    ],
  },
];
