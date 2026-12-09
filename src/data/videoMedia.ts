/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MediaLibraryItem, VideoCaseStudy } from '../types';

/**
 * Public Google Drive Archive (zacharyongeri121@gmail.com · Anyone with the link: Reader)
 * Every full-HD 1080p master is previewable directly in Google Drive and embedded in the Media Library.
 */
export const PUBLIC_DRIVE_ARCHIVE = {
  rootFolderId: '1KZs6A5XWb2BAf1qPDvS9UGhDIFq__jP2',
  rootFolderUrl: 'https://drive.google.com/drive/folders/1KZs6A5XWb2BAf1qPDvS9UGhDIFq__jP2?usp=sharing',
  totalRuntime: '28+ min',
  folders: {
    commercials: {
      id: '1-znuihN4TzRL-05w9qfVChib447ixZE8',
      label: '01 · Brand TV Commercials',
      url: 'https://drive.google.com/drive/folders/1-znuihN4TzRL-05w9qfVChib447ixZE8?usp=sharing',
    },
    explainers: {
      id: '1xXtvQi-pBq1b8XyCZ85kz2jsGl09Baxc',
      label: '02 · Narrative & Explainer Films (16:9)',
      url: 'https://drive.google.com/drive/folders/1xXtvQi-pBq1b8XyCZ85kz2jsGl09Baxc?usp=sharing',
    },
    shorts: {
      id: '1fhadLrclC5nZMqN8yLddyHT00Ra92nAb',
      label: '03 · Vertical Shorts & Reels (9:16)',
      url: 'https://drive.google.com/drive/folders/1fhadLrclC5nZMqN8yLddyHT00Ra92nAb?usp=sharing',
    },
  },
};

/**
 * Flagship Deep-Dive Case Studies rendered in the Commercial Studio showcase.
 */
export const VIDEO_CASE_STUDIES: VideoCaseStudy[] = [
  {
    id: 'cerave-hydrating-cleanser',
    slug: 'cerave-hydrating-cleanser-commercial',
    eyebrow: 'Brand TV Commercial · Dermatologist Skincare',
    title: 'CeraVe: Hydrating Facial Cleanser',
    subtitle:
      'A 36-second broadcast skincare commercial engineered with 100% bottle & non-foaming emulsion lock, ambitious Omni 1.2 camera choreography, consistent clean-shaven creator continuity, custom orchestral scoring, and a kinetic logo zoom to a pure-white CTA end-card.',
    category: 'Brand TV Commercial / Skincare',
    formatLabel: '36s Broadcast Master · 16:9 · 1080p',
    durationLabel: '00:37 · Broadcast Cut 02',
    aspectRatio: '16/9',
    videoSrc: '/media/cerave/cerave-hydrating-cleanser-36s.mp4',
    posterSrc: '/media/cerave/water-veil.jpg',
    driveUrl: 'https://drive.google.com/file/d/1J4ldIMVQ8Le1i6HXQSy60gjZq8txWrH3/view?usp=sharing',
    challenge:
      'Direct a luxury dermatologist skincare TV commercial that respects real clinical constraints, zero soap bubbles (strictly non-foaming milky lotion), exact CeraVe 12 FL OZ navy-and-leaf-green packaging fidelity, authentic rich dark skin pores under daylight, and seamless talent continuity from sunlit bathroom application to a high-rise penthouse balcony.',
    directionAndPipeline: [
      'Locked exact 2025/2026 CeraVe packaging geometry (smooth fresh leaf-green collar, white angled nozzle, diagonal green label wedge, navy CeraVe wordmark) and anchored a clean-shaven dark-skinned male creator across every lifestyle and macro scene.',
      'Choreographed ambitious motion-control camera moves on Omni 1.2 Flash: dark basalt chiaroscuro steam orbit, Bolt crash-dive into a silky milky lotion pour, 140-degree Dutch-roll crystal water vortex, probe-lens nozzle press, and a penthouse balcony walk accelerating into a direct macro skin crash-zoom.',
      'Composed a strictly instrumental 48 kHz orchestral score (solo cello & felt piano → orchestral tom/harp drop → hushed ASMR piano break → sweeping golden strings → organic final chord) layered with a custom 4-bus studio SFX mix of Doppler whip-whooshes, sub-booms, water rush, tactile pump click, and closing Fmaj9 glass-harp bloom.',
      'Finished with kinetic camera-matched transitions (smooth directional sweeps, optical hblur lens-whips), an accelerating kinetic zoom directly into the bottle logo resolving onto a pure-white vector-sharp CTA screen, and -13.8 LUFS broadcast mastering.',
    ],
    deliverables: [
      '36s 16:9 Full HD Broadcast Master (-13.8 LUFS)',
      'Product & Talent Consistency Studio Suite (8 Stills)',
      'Custom Strictly-Instrumental Orchestral Score + 4-Bus SFX',
      'Pure-White Vector CTA End-Card Lockup',
    ],
    standards: ['100% Packaging & Texture Lock', 'Zero Soap-Foam Physics', 'Clean-Shaven Continuity', '-13.8 LUFS Broadcast Master'],
    stills: [
      {
        src: '/media/cerave/product-lock.jpg',
        alt: 'Studio front packshot of CeraVe Hydrating Facial Cleanser 12 FL OZ bottle on alabaster plinth',
        caption: 'Master product lock verifying exact leaf-green collar, nozzle, and front label spelling',
        stage: '01 · Product Lock',
      },
      {
        src: '/media/cerave/water-veil.jpg',
        alt: 'High-speed crystal-clear water ribbon arcing behind CeraVe Hydrating Facial Cleanser bottle',
        caption: 'Optically clear water veil & natural caustics (zero blue dye, zero soap foam)',
        stage: '02 · Fluid Proof',
      },
      {
        src: '/media/cerave/macro-asmr.jpg',
        alt: '105mm macro close-up of dark-skinned male fingertips pressing the white CeraVe cleanser pump',
        caption: '105mm macro nozzle press synced to weighted mechanical click & milky ribbon',
        stage: '03 · Macro ASMR',
      },
      {
        src: '/media/cerave/balcony-talent.jpg',
        alt: 'Locked clean-shaven dark-skinned male skincare creator stepping onto a sunlit travertine penthouse balcony',
        caption: 'Locked clean-shaven creator stepping onto penthouse balcony before direct skin crash-zoom',
        stage: '04 · Balcony Payoff',
      },
      {
        src: '/media/cerave/white-cta.jpg',
        alt: 'Pure-white broadcast closing CTA screen featuring CeraVe logo and Hydrating Facial Cleanser call to action',
        caption: 'Kinetic bottle-logo zoom resolving onto pure-white editorial CTA lockup',
        stage: '05 · White CTA Close',
      },
    ],
  },
  {
    id: 'mau-koffee',
    slug: 'mau-koffee-commercial',
    eyebrow: 'Brand Commercial · CPG Beverage',
    title: 'Mau Koffee: Cold Crafted Latte',
    subtitle:
      'A 30 second sunlit craft beverage commercial engineered with exact matte can product lock, studio packshots, and tactile ASMR sound design, shipped without a physical studio shoot.',
    category: 'Brand Commercial / CPG Beverage',
    formatLabel: '30s Broadcast Master · 16:9 · 1080p',
    durationLabel: '00:30 · Broadcast Cut 06',
    aspectRatio: '16/9',
    videoSrc: '/media/mau-koffee/mau-koffee-30s.mp4',
    posterSrc: '/media/mau-koffee/packshot-overhead.webp',
    driveUrl: 'https://drive.google.com/file/d/1pFVG2E0aOKMHbaxneNqs1saFUj7lyIYC/view?usp=sharing',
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
        src: '/media/mau-koffee/packshot-travertine.webp',
        alt: 'Mau Koffee studio packshot on natural travertine slab with condensation droplets',
        caption: 'Studio packshot on travertine with calibrated condensation',
        stage: '02 · Studio Packshot',
      },
      {
        src: '/media/mau-koffee/packshot-craft-splash.webp',
        alt: 'Mau Koffee torn kraft paper key visual revealing roasted beans and latte splash',
        caption: 'Torn paper craft key visual with latte splash physics',
        stage: '03 · Key Visual',
      },
      {
        src: '/media/mau-koffee/packshot-overhead.webp',
        alt: 'Mau Koffee overhead editorial flatlay with handmade paper, crema espresso cup, and beans',
        caption: 'Sunlit editorial flatlay for print, PDP & paid social',
        stage: '04 · Editorial Still',
      },
      {
        src: '/media/mau-koffee/frame-pulltab.webp',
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
    posterSrc: '/media/explainers/cinematic-ink-signal.webp',
    driveUrl: 'https://drive.google.com/drive/folders/1xXtvQi-pBq1b8XyCZ85kz2jsGl09Baxc?usp=sharing',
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
        src: '/media/explainers/cinematic-ink-signal.webp',
        alt: 'Atmospheric cinematic ink frame of a stick figure character holding a warm lantern at a rainy railway station',
        caption: 'Cinematic ink atmosphere with crisp focal storytelling',
        stage: 'Style · Cinematic Ink',
      },
      {
        src: '/media/explainers/illustrated-history.webp',
        alt: 'Archival editorial courtroom illustration with wax sealed legal document',
        caption: 'Editorial courtroom illustration for legal & historical narratives',
        stage: 'Style · Editorial Ink',
      },
      {
        src: '/media/explainers/invention-diagram.webp',
        alt: 'Minimalist line art patent explainer diagram showing windshield wiper mechanism',
        caption: 'Clean minimalist explainer frame for product & invention clarity',
        stage: 'Style · Minimalist Diagram',
      },
    ],
  },
];

/**
 * Complete 14-Film Directed Media Library & Gallery.
 * Mirrors every master in the public Google Drive archive (zacharyongeri121@gmail.com).
 */
export const MEDIA_LIBRARY_ITEMS: MediaLibraryItem[] = [
  // ---- 01 · BRAND TV COMMERCIALS ----
  {
    id: 'cerave-hydrating-cleanser',
    title: 'CeraVe: Hydrating Facial Cleanser',
    subtitle:
      '36-second dermatologist skincare broadcast master with Bolt-arm camera sweeps, crystal water vortex, locked dark-skinned creator, orchestral Lyria 3.5 score, and logo zoom to white CTA.',
    category: 'commercial',
    categoryLabel: 'Brand Commercial',
    productionMethod: 'Omni 1.2 · Lyria 3.5 · 4-Bus Mix',
    duration: '0:37',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/cerave-hydrating-cleanser.jpg',
    localVideoSrc: '/media/cerave/cerave-hydrating-cleanser-36s.mp4',
    driveFileId: '1J4ldIMVQ8Le1i6HXQSy60gjZq8txWrH3',
    driveViewUrl: 'https://drive.google.com/file/d/1J4ldIMVQ8Le1i6HXQSy60gjZq8txWrH3/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1J4ldIMVQ8Le1i6HXQSy60gjZq8txWrH3/preview',
    featured: true,
    tags: ['Skincare TV Spot', 'Product & Talent Lock', '4-Bus SFX', '-13.8 LUFS'],
  },
  {
    id: 'mau-koffee',
    title: 'Mau Koffee: Cold Crafted Latte',
    subtitle:
      '30-second tactile craft beverage commercial with exact matte can lock, torn kraft paper key visuals, ASMR pull-tab breath pocket, and sunlit editorial end-card.',
    category: 'commercial',
    categoryLabel: 'Brand Commercial',
    productionMethod: 'Flow Veo · Lyria 3.5 · Cut 06',
    duration: '0:30',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/mau-koffee.jpg',
    localVideoSrc: '/media/mau-koffee/mau-koffee-30s.mp4',
    driveFileId: '1pFVG2E0aOKMHbaxneNqs1saFUj7lyIYC',
    driveViewUrl: 'https://drive.google.com/file/d/1pFVG2E0aOKMHbaxneNqs1saFUj7lyIYC/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1pFVG2E0aOKMHbaxneNqs1saFUj7lyIYC/preview',
    featured: true,
    tags: ['CPG Beverage', 'ASMR Breath Pocket', '100% Label Lock', '-14 LUFS'],
  },

  // ---- 02 · NARRATIVE & EXPLAINER FILMS (16:9) ----
  {
    id: 'bystander-smoke-room',
    title: 'The Smoke-Filled Room Experiment (1968)',
    subtitle:
      '11-minute flagship narrative documentary reconstructing Latané & Darley’s classic bystander apathy study from the archival paper trail.',
    category: 'explainer',
    categoryLabel: 'Flagship Film',
    productionMethod: 'Board + Flow Hybrid · Cut 04',
    duration: '11:31',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/bystander-smoke-room.jpg',
    driveFileId: '1el0StsTEUpJ505pnqeQF0EhOS-tl4jAS',
    driveViewUrl: 'https://drive.google.com/file/d/1el0StsTEUpJ505pnqeQF0EhOS-tl4jAS/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1el0StsTEUpJ505pnqeQF0EhOS-tl4jAS/preview',
    featured: true,
    tags: ['Psychology History', '11-Min Flagship', 'Voice-First Pacing'],
  },
  {
    id: 'spotlight-effect',
    title: 'The Spotlight Effect (2000)',
    subtitle:
      '5-minute illustrated behavioral psychology film unpacking Gilovich, Medvec & Savitsky’s Barry Manilow T-shirt experiment and why nobody is watching as closely as you think.',
    category: 'explainer',
    categoryLabel: 'Flagship Film',
    productionMethod: 'Illustrated B-Roll · Cut 04',
    duration: '5:02',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/spotlight-effect.jpg',
    driveFileId: '1CwWa_b9uP3v4VcH5QIT4qXBNNtjBm3bv',
    driveViewUrl: 'https://drive.google.com/file/d/1CwWa_b9uP3v4VcH5QIT4qXBNNtjBm3bv/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1CwWa_b9uP3v4VcH5QIT4qXBNNtjBm3bv/preview',
    featured: true,
    tags: ['Behavioral Science', '5-Min Longform', 'Archival Paper Trail'],
  },
  {
    id: 'elizabeth-key',
    title: 'Elizabeth Key: The 1656 Freedom Suit',
    subtitle:
      'Editorial ink board film tracing how Elizabeth Key used English common law and baptismal records in 1656 Virginia to win her freedom, and the statute written in response.',
    category: 'explainer',
    categoryLabel: 'History Film',
    productionMethod: 'HyperFrames Board Engine · Cut 01',
    duration: '2:45',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/elizabeth-key.jpg',
    localVideoSrc: '/media/explainers/narrative-film-16x9.mp4',
    driveFileId: '1ElwXsCrnkQJj0yesARze6aY45aXQjAXG',
    driveViewUrl: 'https://drive.google.com/file/d/1ElwXsCrnkQJj0yesARze6aY45aXQjAXG/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1ElwXsCrnkQJj0yesARze6aY45aXQjAXG/preview',
    tags: ['Legal History', 'Editorial Ink', 'Word-Keyed Camera'],
  },
  {
    id: 'bamboo-war',
    title: 'The Bamboo War',
    subtitle:
      'Atmospheric illustrated short narrative testing dramatic lighting, ink-line figure staging, and acoustic pacing.',
    category: 'explainer',
    categoryLabel: 'Short Film',
    productionMethod: 'Illustrated Narrative · Cut 02',
    duration: '0:52',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/bamboo-war.jpg',
    driveFileId: '1Qf7BkzqBIHxgVthmS8UDAcOaX14a0GQ2',
    driveViewUrl: 'https://drive.google.com/file/d/1Qf7BkzqBIHxgVthmS8UDAcOaX14a0GQ2/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1Qf7BkzqBIHxgVthmS8UDAcOaX14a0GQ2/preview',
    tags: ['Illustrated World', 'Cinematic Ink', '16:9'],
  },
  {
    id: 'windy-day',
    title: 'Windy Day',
    subtitle:
      'Playful animated narrative piece showcasing expressive minimalist stick-figure timing, environmental motion, and custom music cues.',
    category: 'explainer',
    categoryLabel: 'Animated Short',
    productionMethod: 'HyperFrames Animation · Cut 02',
    duration: '0:50',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/windy-day.jpg',
    driveFileId: '18yhXRekKaetIPdCszl4XH1IB6OY_j0iV',
    driveViewUrl: 'https://drive.google.com/file/d/18yhXRekKaetIPdCszl4XH1IB6OY_j0iV/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/18yhXRekKaetIPdCszl4XH1IB6OY_j0iV/preview',
    tags: ['Expressive Motion', 'Original Score', '16:9'],
  },
  {
    id: 'inventing-racism',
    title: 'Inventing Racism: Historical Pilot',
    subtitle:
      'Archival-styled historical documentary pilot mapping primary legal texts into visual storytelling beats.',
    category: 'explainer',
    categoryLabel: 'Documentary Pilot',
    productionMethod: 'Archival Linework · Pilot 01',
    duration: '0:30',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/inventing-racism.jpg',
    driveFileId: '1wFPU17s6rdfXV5P86OL8UVIW0QU-ukGA',
    driveViewUrl: 'https://drive.google.com/file/d/1wFPU17s6rdfXV5P86OL8UVIW0QU-ukGA/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1wFPU17s6rdfXV5P86OL8UVIW0QU-ukGA/preview',
    tags: ['Paper Trail History', 'Archival Style', 'Pilot'],
  },
  {
    id: 'corn-pilot',
    title: 'Corn Pilot: Illustrated Motion Study',
    subtitle:
      'Focused visual R&D test benchmarking illustrated history texture, figure continuity, and camera framing.',
    category: 'explainer',
    categoryLabel: 'Style Study',
    productionMethod: 'Illustrated History · R&D Study',
    duration: '0:12',
    aspectRatio: '16/9',
    resolution: '1920×1080',
    posterSrc: '/media/library/corn-pilot.jpg',
    driveFileId: '1ocAzG0jdFdmx7Q4xIZEuNhWs8tC10AUY',
    driveViewUrl: 'https://drive.google.com/file/d/1ocAzG0jdFdmx7Q4xIZEuNhWs8tC10AUY/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1ocAzG0jdFdmx7Q4xIZEuNhWs8tC10AUY/preview',
    tags: ['Visual R&D', 'Style Lock', '16:9'],
  },

  // ---- 03 · VERTICAL SHORTS & REELS (9:16) ----
  {
    id: 'bystander-smoke-room-short',
    title: 'The Smoke-Filled Room · Companion Short',
    subtitle:
      '70-second vertical retention cut engineered for YouTube Shorts, Reels, and TikTok opening directly on the startling 1968 outcome.',
    category: 'short',
    categoryLabel: 'Vertical Short',
    productionMethod: 'Companion Cut · 9:16',
    duration: '1:10',
    aspectRatio: '9/16',
    resolution: '1080×1920',
    posterSrc: '/media/library/bystander-smoke-room-short.jpg',
    driveFileId: '1lUmD7lfdwzMkstx-HuNvX8_66Bm7lOq0',
    driveViewUrl: 'https://drive.google.com/file/d/1lUmD7lfdwzMkstx-HuNvX8_66Bm7lOq0/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1lUmD7lfdwzMkstx-HuNvX8_66Bm7lOq0/preview',
    tags: ['9:16 Vertical', '8s Hook', 'Shorts & Reels'],
  },
  {
    id: 'elizabeth-key-short',
    title: 'Elizabeth Key · Companion Short',
    subtitle:
      '64-second frame-chained vertical short distilling the 1656 freedom suit with synchronized scene audio and tight retention pacing.',
    category: 'short',
    categoryLabel: 'Vertical Short',
    productionMethod: 'Frame Chain Pilot · 9:16',
    duration: '1:04',
    aspectRatio: '9/16',
    resolution: '1080×1920',
    posterSrc: '/media/library/elizabeth-key-short.jpg',
    localVideoSrc: '/media/explainers/companion-short-9x16.mp4',
    driveFileId: '1yowr1-pHlShpm5GpRaLUPgsUBE37iCmd',
    driveViewUrl: 'https://drive.google.com/file/d/1yowr1-pHlShpm5GpRaLUPgsUBE37iCmd/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1yowr1-pHlShpm5GpRaLUPgsUBE37iCmd/preview',
    tags: ['Frame-Chained', 'Legal History', '9:16 Vertical'],
  },
  {
    id: 'spotlight-effect-short',
    title: 'The Spotlight Effect · Companion Short',
    subtitle:
      '57-second punchy vertical explainer driving viewers from the rapid behavioral hook straight into the flagship longform episode.',
    category: 'short',
    categoryLabel: 'Vertical Short',
    productionMethod: 'Companion Cut · Cut 03',
    duration: '0:57',
    aspectRatio: '9/16',
    resolution: '1080×1920',
    posterSrc: '/media/library/spotlight-effect-short.jpg',
    driveFileId: '1YbEMgwSKtqZJt83jgWIqqRX8gWvVoheQ',
    driveViewUrl: 'https://drive.google.com/file/d/1YbEMgwSKtqZJt83jgWIqqRX8gWvVoheQ/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1YbEMgwSKtqZJt83jgWIqqRX8gWvVoheQ/preview',
    tags: ['Psychology Short', '9:16 Vertical', 'Retention Cut'],
  },
  {
    id: 'mary-anderson-wiper',
    title: 'Mary Anderson: Windshield Wiper (1903)',
    subtitle:
      '55-second vertical invention story built with minimalist diagram craft and frame-chained streetcar animation from the 1903 patent filing.',
    category: 'short',
    categoryLabel: 'Invention Short',
    productionMethod: 'Invention Diagram · Cut 04',
    duration: '0:55',
    aspectRatio: '9/16',
    resolution: '1080×1920',
    posterSrc: '/media/library/mary-anderson-wiper.jpg',
    driveFileId: '14dbpU8IjBXY4ApYQQWDHmtzEycVDAVvQ',
    driveViewUrl: 'https://drive.google.com/file/d/14dbpU8IjBXY4ApYQQWDHmtzEycVDAVvQ/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/14dbpU8IjBXY4ApYQQWDHmtzEycVDAVvQ/preview',
    tags: ['Patent History', 'Invention Diagram', '9:16 Vertical'],
  },
  {
    id: 'aec-news-jul-aug-26',
    title: 'AEC News Brief (Code-Drawn Rig)',
    subtitle:
      '56-second code-animated news explainer where stick-figure choreography and visual callouts are driven deterministically by word-level narration timestamps.',
    category: 'short',
    categoryLabel: 'Code-Drawn Rig',
    productionMethod: 'Deterministic Code Rig · Cut 02',
    duration: '0:56',
    aspectRatio: '9/16',
    resolution: '1080×1920',
    posterSrc: '/media/library/aec-news-jul-aug-26.jpg',
    driveFileId: '1j44RSz-y6bp_Bf2fTYJbN_Xr1LY2AL9x',
    driveViewUrl: 'https://drive.google.com/file/d/1j44RSz-y6bp_Bf2fTYJbN_Xr1LY2AL9x/view?usp=sharing',
    drivePreviewUrl: 'https://drive.google.com/file/d/1j44RSz-y6bp_Bf2fTYJbN_Xr1LY2AL9x/preview',
    tags: ['Code-Drawn Rig', 'Word-Synced', '9:16 Vertical'],
  },
];
