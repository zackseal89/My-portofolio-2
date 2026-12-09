/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  CaseStudy,
  Service,
  Project,
  Experience,
  Credential,
  SkillCategory,
  BuildDecision,
  AgentBuildStep,
  ProductionStep,
  EngagementShape,
  SprintWeek,
  FAQItem,
  Book,
} from './types';

export const PROFILE = {
  name: 'Zachary Ongeri',
  role: 'AI & Digital Transformation Associate',
  organization: 'MNL Advocates LLP',
  umbrellaTitle: 'Systems Architect, AI Strategist & Commercial Director',
  location: 'Nairobi, Kenya (UTC+3)',
  availability: 'Advisory, Systems & Commercial Production · Global (EU / US / APAC Overlap)',
  email: 'zacharyongeri121@gmail.com',
  githubUrl: 'https://github.com/zackseal89',
  linkedinUrl: 'https://linkedin.com/in/zachary-ongeri-253593231',
  resumeUrl: '/Zachary_Ongeri_AI_Developer_Resume.pdf',
  shortBio:
    "Zachary Ongeri is MNL Advocates LLP's AI & Digital Transformation Associate, a full stack developer, AI strategist, and AI native commercial director who builds retrieval systems, human governed agents, digital infrastructure, and broadcast grade visual campaigns.",
  fullBioParagraphs: [
    "Zachary Ongeri is MNL Advocates LLP's AI & Digital Transformation Associate, a full stack developer and AI strategist who designs and builds the firm's AI applications, retrieval systems, and digital infrastructure, helping service businesses and modern brands operate in the AI age safely and responsibly.",
    "At MNL Advocates LLP, he leads LegalTech innovation and digital transformation. He built the firm's regulatory intelligence platform, an end to end retrieval system covering Central Bank of Kenya (CBK) and Office of the Data Protection Commissioner (ODPC) filings with role based access controls, and led the migration of the firm's website to a headless architecture with stronger structured data and search discovery.",
    'His engineering work spans application architecture, data modelling, integrations, and deployment alongside retrieval augmented generation and AI agent tooling. Across clinics, vehicle dealerships, and short stay hospitality businesses, he has shipped conversational AI agents and operations automation built around a strict invariant: explicit human approval for agent actions.',
    'The same obsession with control, brand safety, and editorial precision drives his commercial production studio. Through a proprietary agentic production engine, he directs broadcast grade product commercials with exact packaging and label lock alongside high retention narrative explainer films, delivering agency caliber taste without traditional shoot timelines or generic AI artifacts.',
    "Zachary holds a Bachelor of Science in Economics and Statistics from the University of Nairobi and completed the Power Learn Project (PLP) Software Engineering programme, finishing top of his cohort. He is certified by Google as an Agentic Professional Architect and holds Google's AI Professional Certificate, alongside Microsoft's AI for Managers, AI for Leaders, and AI in Marketing & Sales programs. His guidance to business leaders is grounded in practical frameworks covering build vs buy decisions, workflow optimization, data privacy, and measurable ROI.",
  ],
};

export const CREDENTIALS: Credential[] = [
  {
    id: 'cred-google-architect',
    issuer: 'Google',
    title: 'Certified Agentic Professional Architect',
    kind: 'Certification',
    detail: 'Enterprise agentic system design, tool calling governance, evaluation harnesses, and production deployment.',
  },
  {
    id: 'cred-google-ai',
    issuer: 'Google',
    title: 'AI Professional Certificate',
    kind: 'Certification',
    detail: 'Applied machine learning systems, responsible AI implementation, and operational workflow automation.',
  },
  {
    id: 'cred-microsoft-exec',
    issuer: 'Microsoft',
    title: 'AI for Leaders, AI for Managers & AI in Marketing & Sales',
    kind: 'Certification',
    detail: 'Executive AI strategy, build vs buy frameworks, data privacy governance, and commercial ROI measurement.',
  },
  {
    id: 'cred-uon',
    issuer: 'University of Nairobi',
    title: 'B.Sc. in Economics & Statistics',
    kind: 'Education',
    detail: 'Quantitative foundation in econometrics, probability, decision theory, and balance sheet rigour.',
  },
  {
    id: 'cred-plp',
    issuer: 'Power Learn Project (PLP)',
    title: 'Software Engineering Programme · Top of Cohort',
    kind: 'Honour',
    detail: 'Finished first in cohort across full stack architecture, database design, and applied software engineering.',
  },
];

export const AGENTIC_PRODUCTION_ENGINE: ProductionStep[] = [
  {
    step: '01',
    title: 'Strategy, Script & Shot Architecture',
    subtitle: 'Commercial & Editorial Blueprint',
    description:
      'Every campaign or system begins with the commercial outcome, hook mechanics, and brand guardrails locked in writing before a single frame is generated or line of code is written.',
    standard: 'Zero prompt roulette',
  },
  {
    step: '02',
    title: 'Product, Brand & Data Lock',
    subtitle: 'Deterministic Anchor Layer',
    description:
      'Exact packaging geometry, serif typography, matte surface finish, lighting physics, and database RLS tenant boundaries are anchored upfront so identity never drifts across scenes or queries.',
    standard: '100% packaging & schema fidelity',
  },
  {
    step: '03',
    title: 'Directed Stills, Code & Motion',
    subtitle: 'Grounded Optics & Clean Architecture',
    description:
      'Multi angle studio packshots, real world lens choreography, illustrated worlds, and deep modular software components built for legibility rather than spectacle.',
    standard: 'Editorial taste first',
  },
  {
    step: '04',
    title: 'Agentic Editorial & Compiler QA',
    subtitle: 'Frame by Frame & Automated Verification',
    description:
      'Every video cut undergoes 1fps contact sheet artifact inspection and surgical trim cuts; every software system runs through strict TypeScript, regression evals, and human approval gates.',
    standard: '1fps QA · Fail closed gates',
  },
  {
    step: '05',
    title: 'Broadcast Mastering & Production Ship',
    subtitle: 'Delivery Ready for Revenue',
    description:
      'Original beat mapped scoring, tactile ASMR sound design, clean voiceover ducking, broadcast loudness mastering (16:9, 9:16, 1:1), or edge deployed software with full team documentation.',
    standard: 'Broadcast master · Edge production',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'regwatch',
    number: '01',
    title: 'RegWatch: Regulatory Intelligence Platform',
    subtitle: 'Turning Central Bank of Kenya (CBK) and ODPC filings into role isolated institutional intelligence inside MNL Advocates LLP.',
    category: 'LegalTech & Retrieval Systems',
    discipline: 'systems',
    clientOrContext: 'MNL Advocates LLP · Production Platform',
    storyHook: 'When competing institutional clients share a regulatory database, an application layer bug is a confidentiality failure.',
    description:
      'Designed and built MNL Advocates LLP’s regulatory intelligence platform end to end: Voyage AI semantic embeddings, Supabase pgvector retrieval, Next.js 14 application layer, and database enforced role based access controls covering CBK and ODPC filings.',
    metricValue: 'RBAC + RLS',
    metricLabel: 'Database Enforced Client Isolation (CBK & ODPC)',
    duration: 'Production Platform',
    role: 'AI & Digital Transformation Associate',
    technologies: ['Next.js 14', 'Supabase pgvector', 'Postgres RLS / RBAC', 'Voyage AI Embeddings', 'Anthropic Claude API', 'Vercel Edge'],
    challenge:
      'Legal and compliance teams tracked Central Bank of Kenya (CBK) and Office of the Data Protection Commissioner (ODPC) regulatory updates manually, with no scalable way to search filings across matters while mathematically guaranteeing one client’s records could never surface in another’s results.',
    solution:
      'Engineered an end to end retrieval pipeline where tenant and role isolation lives directly inside PostgreSQL Row Level Security (RLS) policies rather than fragile application filters. Owned ingestion, semantic chunking, vector ranking, authentication, citation verification, and deployment.',
    outcome:
      'Compresses hours of manual gazette cross referencing into verified, citation backed legal answers while failing closed at the database layer.',
    imageUrl: '/assets/images/cognitive-engine-architecture.webp',
    workflowSteps: [
      { title: 'Regulatory Filing Ingestion', description: 'Parses incoming CBK directives, ODPC determinations, and client documents tagged to strict role scopes at entry.', status: 'completed' },
      { title: 'Voyage AI Semantic Encoding', description: 'Chunks legal prose along structural boundaries and embeds vectors for precision statutory recall.', status: 'completed' },
      { title: 'RLS Scoped Vector Query', description: 'Executes pgvector similarity search inside PostgreSQL role policies so unauthorized rows cannot be read.', status: 'active' },
      { title: 'Cited Compliance Synthesis', description: 'Synthesizes structured answers anchored directly to verifiable regulatory clauses and source citations.', status: 'completed' },
    ],
  },
  {
    id: 'oreos',
    number: '02',
    title: 'OREoS: Brand Grounded Marketing OS',
    subtitle: 'A multi tenant marketing workspace that already knows your business, with server enforced human approval before anything goes live.',
    category: 'Agentic SaaS & Human Governance',
    discipline: 'systems',
    clientOrContext: 'Founder Build · Live at oreos.online',
    storyHook: 'Autonomous AI that publishes directly to brand channels is a reputation liability. Human approval belongs in server architecture, not in a prompt.',
    description:
      'Architected and shipped a multi tenant marketing workspace live at oreos.online. Crawls merchant store URLs in under two minutes to ground typography, palette, voice, and live SKUs inside Postgres RLS workspaces, pairing an AI Copilot with strict server enforced approval gates and PostProxy OAuth publishing.',
    metricValue: 'ZERO LEAK',
    metricLabel: 'Server Enforced Approval & Postgres RLS',
    duration: 'Live in Production',
    role: 'Founder & Full Stack Systems Architect',
    technologies: ['Next.js 14', 'PostgreSQL (Supabase RLS)', 'LLM Tool Calling', 'PostProxy OAuth Gateway', 'Multi Tenant Grounding', 'Tailwind CSS'],
    challenge:
      'Founders waste hours rebriefing generic AI tools on their brand voice and catalog every session, while unchecked auto publishing agents risk hallucinated copy reaching live social accounts.',
    solution:
      'Built an autonomous store ingestion layer paired with a strict architectural invariant: server enforced user approval before scheduling. The AI Copilot drafts channel native campaigns for Instagram, TikTok, LinkedIn, and X, while live dispatch remains locked behind an authenticated human review card and isolated OAuth tokens.',
    outcome:
      'Shipped and operated live at oreos.online as a single architect codebase, proving startup velocity and brand safety can coexist.',
    liveUrl: 'https://oreos.online',
    imageUrl: '/assets/images/oreos-platform-hero.webp',
    workflowSteps: [
      { title: 'Autonomous Store Grounding', description: 'Crawls merchant URLs to extract brand palette, typography, tone, and live SKU catalogs in under two minutes.', status: 'completed' },
      { title: 'Tenant Isolated Postgres RLS', description: 'Enforces strict workspace isolation at query execution with short lived signed URLs for brand media.', status: 'completed' },
      { title: 'Human Approval Gate', description: 'Decouples AI drafting from publishing via server enforced user approval cards so zero unreviewed posts leave the system.', status: 'active' },
      { title: 'PostProxy OAuth Dispatch', description: 'Publishes approved campaigns across Instagram, TikTok, LinkedIn, and X without storing raw social credentials.', status: 'completed' },
    ],
  },
  {
    id: 'mnl-advocates',
    number: '03',
    title: 'MNL Advocates LLP: Headless Transformation',
    subtitle: 'Rearchitecting a premier Nairobi law firm’s web platform for editorial speed, structured authority, and AI search discovery.',
    category: 'Digital Infrastructure & AEO',
    discipline: 'systems',
    clientOrContext: 'MNL Advocates LLP · Deployed Architecture',
    storyHook: 'Moving to headless was a search discovery and editorial control decision long before it was a speed decision.',
    description:
      'Led the migration of MNL Advocates LLP’s web presence from a monolithic WordPress setup to a decoupled headless architecture (WordPress CMS + Next.js on Vercel Edge), rebuilding structured data, entity graphs, and SEO/AEO discovery from the ground up.',
    metricValue: 'SUBSECOND',
    metricLabel: 'Headless Edge Delivery & Structured Discovery',
    duration: 'Deployed Production',
    role: 'AI & Digital Transformation Associate',
    technologies: ['Headless WordPress CMS', 'Next.js 14', 'Vercel Edge Network', 'Schema.org Entity Graphs', 'SEO / AEO Architecture'],
    challenge:
      'A legacy monolithic CMS slowed page delivery, complicated DNS management, and buried the firm’s authoritative legal practice areas inside plugin markup illegible to modern search engines and AI answer engines.',
    solution:
      'Kept WordPress solely as a familiar editorial CMS while rebuilding the front end in Next.js on Vercel Edge. Mapped practice areas, partners, and thought leadership as clean Schema.org entities and executed DNS cutover and redirect mapping with zero downtime.',
    outcome:
      'Subsecond global rendering, effortless editorial publishing for the legal team, and structured entity legibility across Google Search and generative answer engines.',
    imageUrl: '/assets/images/neural-search-architecture.webp',
    workflowSteps: [
      { title: 'Infrastructure & DNS Audit', description: 'Consolidated legacy DNS records and established zero downtime redirect mapping.', status: 'completed' },
      { title: 'Headless Next.js Front End', description: 'Decoupled editorial content feeds into statically optimized, edge cached pages.', status: 'completed' },
      { title: 'Structured Data & AEO', description: 'Modeled practice areas and legal insights as clean Schema.org entity graphs for search and answer engines.', status: 'completed' },
      { title: 'Summit & Executive Ops', description: 'Built automated executive briefing document pipelines and event ops scaffolding for regional leadership summits.', status: 'active' },
    ],
  },
  {
    id: 'vertical-agents',
    number: '04',
    title: 'Vertical AI Agents & Operations Automation',
    subtitle: 'Narrow conversational agents for clinics, vehicle dealerships, and short stay hospitality, engineered around human approval.',
    category: 'Conversational AI & Automation',
    discipline: 'systems',
    clientOrContext: 'Kenyan & US Service Businesses',
    storyHook: 'General assistants hallucinate under customer pressure. Narrow single job agents can be tested, trusted, and handed to real operators.',
    description:
      'Delivered production WhatsApp Business API and Claude powered agents alongside operations automation for healthcare clinics, vehicle dealerships, and short stay hospitality operators, qualifying inquiries in under 30 seconds with deterministic human escalation.',
    metricValue: '< 30 SEC',
    metricLabel: 'Lead Qualification with Human Approval Gates',
    duration: 'Production Deployments',
    role: 'AI Systems Engineer & Strategist',
    technologies: ['WhatsApp Business API', 'Anthropic Claude API', 'Node.js', 'PostgreSQL', 'Webhook Pipelines', 'Automated Evals'],
    challenge:
      'Service businesses lose high intent inquiries to slow after hours replies, yet off the shelf chatbots damage trust by fabricating pricing, availability, or medical guidance.',
    solution:
      'Scoped each agent to one vertical transaction: patient triage for clinics, stock and finance qualification for dealerships, and booking assistance for hosts, grounded in live databases with explicit human approval and instant handoff thresholds.',
    outcome:
      'Under 30 second inbound response times and measurable operational relief without surrendering human oversight on important actions.',
    workflowSteps: [
      { title: 'Real Conversation Audit', description: 'Analyzed hundreds of real customer transcripts before designing state boundaries or prompts.', status: 'completed' },
      { title: 'Live Database Grounding', description: 'Connected agent queries directly to verified availability calendars, triage rules, and inventory tables.', status: 'completed' },
      { title: 'Regression Eval Suite', description: 'Encoded edge cases and failure modes as automated tests executed before any prompt update ships.', status: 'active' },
      { title: 'Human Approval & Escalation', description: 'Routes sensitive commitments or low confidence threads directly to staff with full context summaries.', status: 'completed' },
    ],
  },
  {
    id: 'forma',
    number: '05',
    title: 'FORMA & Naisole: Single Surface Commerce',
    subtitle: 'DTC brand architecture and bespoke Shopify storefronts where supply chain, identity, and checkout are designed as one system.',
    category: 'Commerce & Brand Architecture',
    discipline: 'commerce',
    clientOrContext: 'Founder Build (FORMA) & Client Storefront (Naisole)',
    storyHook: 'In commerce, the supply chain is part of the software. Great UX cannot rescue broken sizing or fragmented agency handoffs.',
    description:
      'Founded FORMA from the sourcing layer up, locking OEKO TEX certified manufacturing (100 unit MOQ), rebuilding fit around East African proportions, and building brand identity and Shopify architecture together. Delivered Naisole end to end as a single cohesive storefront build.',
    metricValue: '1 SYSTEM',
    metricLabel: 'Sourcing, Identity, Schema & Storefront Unified',
    duration: 'Founder & Client Builds',
    role: 'Founder & Commerce Architect',
    technologies: ['Shopify Liquid', 'React & Tailwind', 'Product Data Modelling', 'Brand Identity Systems', 'Conversion UX'],
    challenge:
      'Merchants bleed margin when brand identity, supplier sizing, product taxonomy, and storefront code are split across four disconnected vendors.',
    solution:
      'Executed sourcing verification, proportion modelling, visual identity, product data schemas, and custom Shopify conversion flows as one continuous design and engineering surface.',
    outcome:
      'Eliminated seam friction between physical product truth, editorial brand presentation, and checkout performance.',
    imageUrl: '/assets/images/forma-generative-pipeline.webp',
    workflowSteps: [
      { title: 'Manufacturing & Sizing Lock', description: 'Locked certified manufacturing partner (100 MOQ) and rebuilt sizing around real customer proportions.', status: 'completed' },
      { title: 'Visual Identity System', description: 'Crafted disciplined typography, tactile palettes, and art direction before touching theme code.', status: 'completed' },
      { title: 'Product Schema & Storefront', description: 'Modeled taxonomy, variants, and custom Shopify Liquid and React storefronts for fast rendering.', status: 'active' },
      { title: 'Conversion & Discovery QA', description: 'Verified mobile checkout flow, structured product markup, and Search Console indexing.', status: 'completed' },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'mau-koffee-commercial',
    number: '01',
    title: 'Mau Koffee · 30s Craft Commercial',
    subtitle: 'Broadcast grade beverage spot, locked packshot suite & ASMR mastering.',
    category: 'Brand Commercial Direction',
    discipline: 'studio',
    description:
      'Product locked 30s sunlit commercial and 10 shot studio packshot suite for a cold crafted iced latte brand, directed through an agentic editorial pipeline with 1fps QA and broadcast loudness mastering.',
    technologies: ['Product Lock Pipeline', '1fps Artifact QA', 'ASMR Sound Design', 'Broadcast Master', '16:9 / 9:16 Cutdowns'],
    status: 'Live',
    imageUrl: '/media/mau-koffee/packshot-overhead.webp',
  },
  {
    id: 'narrative-explainers',
    number: '02',
    title: 'Cinematic Ink & Explainer Films',
    subtitle: 'High retention narrated stories & 9:16 companion shorts.',
    category: 'Narrative Explainer Studio',
    discipline: 'studio',
    description:
      'Source backed historical and analytical explainer films pairing voice first pacing, style locked cinematic ink worlds, and automated storyboard and caption pipelines for 16:9 and 9:16 distribution.',
    technologies: ['Voice First Pacing', 'Style Continuity Lock', 'Agentic Assembly', '16:9 Longform', '9:16 Companion Shorts'],
    status: 'Live',
    imageUrl: '/media/explainers/cinematic-ink-signal.webp',
  },
  {
    id: 'regwatch-platform',
    number: '03',
    title: 'RegWatch Compliance Platform',
    subtitle: 'Multi tenant regulatory intelligence inside MNL Advocates LLP.',
    category: 'LegalTech & RAG Systems',
    discipline: 'systems',
    description:
      'End to end retrieval pipeline covering Central Bank of Kenya (CBK) and ODPC filings with Voyage AI embeddings, Supabase pgvector, and database level RBAC/RLS client isolation.',
    technologies: ['Next.js 14', 'Supabase pgvector', 'Postgres RLS', 'Voyage AI', 'Claude API'],
    status: 'Live',
    imageUrl: '/assets/images/cognitive-engine-architecture.webp',
  },
  {
    id: 'oreos-platform',
    number: '04',
    title: 'OREoS',
    subtitle: 'The marketing workspace that already knows your business.',
    category: 'Agentic SaaS',
    discipline: 'systems',
    description:
      'Live multi tenant marketing workspace with autonomous store grounding, Postgres RLS isolation, server enforced human approval gates, and PostProxy OAuth social publishing.',
    technologies: ['Next.js 14', 'PostgreSQL RLS', 'LLM Tool Calling', 'PostProxy OAuth', 'Vercel'],
    status: 'Live',
    liveUrl: 'https://oreos.online',
    imageUrl: '/assets/images/oreos-platform-hero.webp',
  },
  {
    id: 'mnl-advocates-migration',
    number: '05',
    title: 'MNL Advocates LLP Headless Web',
    subtitle: 'Decoupled WordPress + Next.js platform & AEO rearchitecture.',
    category: 'Web Infrastructure & Search',
    discipline: 'systems',
    description:
      'Migrated a premier Nairobi law firm to headless WordPress and Next.js on Vercel Edge, rebuilding structured data and entity graphs for both search engines and AI answer engines.',
    technologies: ['Headless WordPress', 'Next.js 14', 'Vercel Edge', 'Schema.org', 'AEO / SEO'],
    status: 'Live',
    imageUrl: '/assets/images/neural-search-architecture.webp',
  },
  {
    id: 'vertical-agents',
    number: '06',
    title: 'Vertical AI Agents',
    subtitle: 'WhatsApp & Claude agents for clinics, dealerships, and hosts.',
    category: 'Conversational AI & Ops',
    discipline: 'systems',
    description:
      'Narrow conversational agents qualifying leads in under 30 seconds across Kenyan and US service businesses, built with automated failure tests and explicit human approval handoffs.',
    technologies: ['WhatsApp Business API', 'Claude API', 'Node.js', 'PostgreSQL', 'Webhooks'],
    status: 'Live',
  },
  {
    id: 'forma-brand',
    number: '07',
    title: 'FORMA & Naisole Commerce',
    subtitle: 'Sourcing to storefront DTC brand and bespoke Shopify builds.',
    category: 'Commerce Architecture',
    discipline: 'commerce',
    description:
      'Single surface commerce execution uniting certified supplier vetting, East African fit modelling, editorial visual identity, product schemas, and converting Shopify storefronts.',
    technologies: ['Shopify Liquid', 'React', 'Brand Identity', 'Product Data Modelling', 'Conversion UX'],
    status: 'Client Work',
    imageUrl: '/assets/images/forma-generative-pipeline.webp',
  },
];

export const ENGAGEMENT_SHAPES: EngagementShape[] = [
  {
    id: 'studio-commercials',
    track: 'studio',
    badge: 'DTC · CPG · Lifestyle',
    title: 'Brand Commercials & Product Films',
    subtitle: 'Broadcast grade spots & studio packshots without $50k shoot timelines.',
    bestFor: 'Product launches, hero TV or social spots, seasonal campaigns, and static catalog to video sprints.',
    description:
      'Tactile, grounded luxury commercials anchored by exact product and label fidelity. Designed to convert and protect brand equity, never generic AI spectacle.',
    deliverables: [
      'Creative concept, script & shot architecture',
      'Exact product & label lock + multi angle studio packshots',
      '15s to 30s broadcast hero commercial (16:9)',
      'Custom score, tactile ASMR sound design & broadcast loudness master',
      'Paid social hook cutdowns in 9:16 and 1:1',
    ],
    turnaround: 'Days to 2 weeks · Fixed scope',
  },
  {
    id: 'studio-explainers',
    track: 'studio',
    badge: 'SaaS · Fintech · Media',
    title: 'Narrative Explainers & Retention Films',
    subtitle: 'Clarity, authority, and watch time for ideas that are hard to explain in text.',
    bestFor: 'Complex product launches, brand education, YouTube documentaries, and thought leadership series.',
    description:
      'Source backed storytelling combining voice first pacing with unmistakable illustrated worlds across minimalist stick figure, cinematic ink, and editorial linework.',
    deliverables: [
      'Research backed script & retention architected hook',
      'Voice first narration timing & custom locked visual world',
      '60 to 90s product explainer or 5 min narrative episode (16:9)',
      'Companion vertical shorts (9:16) for Reels, Shorts & TikTok',
      'High CTR thumbnail & editorial packaging stills',
    ],
    turnaround: '1 to 2 weeks · Project or monthly series',
  },
  {
    id: 'studio-retainer',
    track: 'studio',
    badge: 'Growth Teams · Agencies',
    title: 'Creative Velocity Retainer & Agency Partner',
    subtitle: 'Beat Meta & TikTok ad fatigue, or win pitches faster with white label spec films.',
    bestFor: 'Performance marketing teams needing monthly creative drops and boutique agencies pitching new retainers.',
    description:
      'Plug directly into my agentic production engine for recurring ad variations, rapid hook testing, localization, and pitch ready concept films without expanding headcount.',
    deliverables: [
      'Monthly catalog to video drops & fresh hook variations',
      'Consistent brand kit templates & packaging lock library',
      'Fast spec commercials & mood films for agency pitches',
      '1fps editorial QA & broadcast audio consistency every cycle',
    ],
    turnaround: 'Monthly retainer · Fixed cadence',
  },
  {
    id: 'systems-advisory',
    track: 'systems',
    badge: 'Executive Leadership',
    title: 'AI Strategy & Digital Transformation Advisory',
    subtitle: 'Practical governance for leaders navigating AI safely and profitably.',
    bestFor: 'Law firms, managing partners, founders, and service businesses moving from AI curiosity to accountable ROI.',
    description:
      'Clear, vendor neutral executive guidance rooted in real production systems: build vs buy decisions, workflow optimization, data privacy boundaries, and measurable ROI.',
    deliverables: [
      'Stack, workflow & manual bottleneck diagnostic',
      'Build vs buy decision matrix & vendor evaluation',
      'Data privacy, RBAC & human approval governance blueprint',
      'Prioritised 90 day implementation & ROI roadmap',
    ],
    turnaround: '1 to 2 week diagnostic or retained advisory',
  },
  {
    id: 'systems-sprint',
    track: 'systems',
    badge: '0 to Production',
    title: 'AI Systems & Headless Build Sprint',
    subtitle: 'Retrieval platforms, human gated agents, or headless web infrastructure shipped end to end.',
    bestFor: 'Organizations ready to deploy production RAG systems, WhatsApp or vertical agents, or Next.js and Shopify platforms.',
    description:
      'One architect holding the whole surface: data model, Postgres RLS security, application engineering, structured search discovery (SEO/AEO), and clean team handoff.',
    deliverables: [
      'Commercial outcome & architecture spec agreed in Week 1',
      'Working production software reviewed weekly with real data',
      'Database level isolation (RLS) & automated evaluation tests',
      'Edge deployment, event tracking & operational documentation',
    ],
    turnaround: '4 to 6 week fixed milestone sprint',
  },
  {
    id: 'systems-retained',
    track: 'systems',
    badge: 'Ongoing Ownership',
    title: 'Retained Architecture & AI Operations',
    subtitle: 'Fractional systems architect for teams without an in house AI lead.',
    bestFor: 'Growing firms running live AI agents, compliance platforms, or headless web stacks that must stay sharp.',
    description:
      'Continuous engineering direction, prompt regression evaluations, RLS security audits, search and AEO tuning, and shipping the next leverage point each month.',
    deliverables: [
      'Ongoing feature engineering & release oversight',
      'Automated prompt and retrieval evaluation & drift monitoring',
      'Database security audits & edge performance tuning',
      'Direct strategic alignment on measurable operational ROI',
    ],
    turnaround: 'Monthly retainer',
  },
];

export const BUYER_FAQS: FAQItem[] = [
  {
    id: 'faq-product-lock',
    audience: 'Brands & Agencies',
    question: 'Will my actual product packaging, logo, and typography stay accurate?',
    answer:
      'Yes. Every commercial starts with a strict Brand & Product Lock anchored to your real reference photography. Packaging geometry, wordmarks, label typography, and surface finishes are verified across multi angle studio stills and inspected at 1fps during motion assembly, so warped labels or melted text never reach a final cut.',
  },
  {
    id: 'faq-anti-slop',
    audience: 'Brands & Agencies',
    question: 'How do you ensure commercials don’t look like generic “AI video”?',
    answer:
      'Generic AI video fails because of plastic lighting, uncanny motion, random five second cuts, and flat audio. I direct with real world cinema optics and tactile material physics, inspect every clip frame by frame to trim artifacts before they register, and finish with custom beat mapped music, tactile ASMR sound design, clean editorial typography, and broadcast loudness mastering.',
  },
  {
    id: 'faq-turnaround',
    audience: 'Brands & Agencies',
    question: 'How fast is turnaround compared to a traditional production shoot?',
    answer:
      'Where a physical shoot takes 4 to 8 weeks and $30k to $150k+ across casting, location, studio, and post, my agentic production pipeline delivers a broadcast grade 30s commercial, studio packshot suite, and paid social cutdowns in days to two weeks at fixed outcome pricing.',
  },
  {
    id: 'faq-formats',
    audience: 'Brands & Agencies',
    question: 'What exact deliverables and formats do we receive?',
    answer:
      'Commercial sprints deliver a broadcast mastered 16:9 hero film, paid social cutdowns in 9:16 (Reels, TikTok, Shorts) and 1:1, clean studio packshot stills for PDPs and print, and modular hook variations for ad testing. Explainer engagements include the 16:9 flagship film, companion 9:16 vertical shorts, and custom thumbnails.',
  },
  {
    id: 'faq-governance',
    audience: 'Systems & Advisory',
    question: 'How do you handle data privacy and safety in enterprise AI & LegalTech builds?',
    answer:
      'Privacy and human oversight are architectural invariants, not policy slides. Multi tenant data separation is enforced inside PostgreSQL Row Level Security (RLS) so queries fail closed at the database layer, and agentic actions that affect clients or public channels are gated on the server behind explicit human approval.',
  },
];

export const BUILD_DECISIONS: BuildDecision[] = [
  {
    id: 'decision-product-lock',
    number: '01',
    title: 'Brand safety is a pipeline invariant, never a hopeful prompt.',
    summary: 'In both commercial film and AI software, control and verification separate luxury craft from disposable slop.',
    quote:
      'Whether locking the exact matte typography on a Mau Koffee can across camera angles or gating social publishing inside OREoS, I never leave brand equity to probabilistic chance. Anchored references, 1fps contact sheet audits, and human approval gates turn generative speed into studio grade reliability.',
    rationale:
      'Brands and law firms share the exact same fear about AI: one hallucinated claim or warped label erodes years of trust. Engineering deterministic checkpoints into the creative and software pipeline gives teams speed without surrendering taste or accountability.',
  },
  {
    id: 'decision-1',
    number: '02',
    title: 'Tenant isolation belongs in the database, not the application.',
    summary: 'Data layer isolation fails closed; application filters are one forgotten where clause away from a breach.',
    quote:
      'RegWatch holds regulatory context for competing institutional clients inside MNL Advocates LLP. Putting separation into Postgres Row Level Security with role based access controls means the database itself refuses unauthorized reads regardless of application bugs.',
    rationale:
      'Application level filtering depends on every developer remembering tenant checks on every route. Enforcing isolation at the PostgreSQL policy layer guarantees fail closed privacy under real world compliance pressure.',
  },
  {
    id: 'decision-oreos',
    number: '03',
    title: 'Human approval must be enforced at the server boundary.',
    summary: 'Autonomous agents should draft, prepare, and qualify; humans should approve irreversible actions.',
    quote:
      'In OREoS and across every vertical agent I build for clinics, dealerships, and hospitality operators, consequential actions are gated on the server behind explicit human approval. The agent handles 90% of the friction while the operator holds 100% of the authority.',
    rationale:
      'Trustworthy AI adoption in service businesses fails when teams are asked to hand over blind autonomy. Decoupling drafting from execution delivers immediate operational leverage while preserving legal and reputational accountability.',
  },
  {
    id: 'decision-2',
    number: '04',
    title: 'Narrow agents beat general assistants in production.',
    summary: 'Single job vertical agents can be evaluated, corrected, and trusted with real customers.',
    quote:
      'Every conversational agent I ship owns one clear operational job: triage for a clinic, stock and finance qualification for a dealership, or booking for a short stay host. Narrow scope lets you define exact correctness and write automated failure tests.',
    rationale:
      'Broad general purpose bots drift under edge cases. Tight domain boundaries turn unpredictable chat into measurable, auditable operations automation.',
  },
  {
    id: 'decision-3',
    number: '05',
    title: 'Headless architecture is a discovery decision before a speed decision.',
    summary: 'Control over structured data and rendering makes authority legible to search and answer engines.',
    quote:
      'Migrating MNL Advocates LLP to headless WordPress plus Next.js on Vercel let editors keep a familiar workflow while giving the front end surgical control over Schema.org entity graphs, metadata, and edge performance.',
    rationale:
      'Modern buyers discover firms and brands through both traditional crawlers and AI answer engines. Clean semantic architecture compounds organic authority over years.',
  },
];

export const AGENT_BUILD_STEPS: AgentBuildStep[] = [
  {
    stepNumber: 1,
    title: 'Study Real Conversations First',
    description: 'Read a hundred real customer messages and operational logs before designing a single prompt or workflow.',
  },
  {
    stepNumber: 2,
    title: 'Define Narrow Scope & Approval Gates',
    description: 'Lock the exact job the agent owns and the exact boundary where human approval or handoff takes over.',
  },
  {
    stepNumber: 3,
    title: 'Build Retrieval Before Tone',
    description: 'Anchor responses in verified databases and filings first. Confident hallucinations destroy trust faster than slow replies.',
  },
  {
    stepNumber: 4,
    title: 'Encode Failure Modes as Tests',
    description: 'Turn every edge case into an automated regression check executed before any system prompt or pipeline change ships.',
  },
  {
    stepNumber: 5,
    title: 'Ship Narrow & Measure ROI',
    description: 'Launch on one meaningful channel, measure handoff rate and conversion lift, and expand only on proven signal.',
  },
];

export const SPRINT_WEEKS: SprintWeek[] = [
  {
    phase: 'WEEK 01 · DEFINE',
    title: 'Outcome, Guardrails & Data Model Locked',
    description:
      'The commercial or operational outcome stated as a measurable target, not a bloated feature list. Architecture, data privacy rules, and success metrics agreed in writing.',
  },
  {
    phase: 'WEEKS 02 TO 05 · BUILD',
    title: 'Working Software on Real Data Weekly',
    description:
      'Inspectable production builds every week rather than a surprise reveal at the end. Real catalogs, real filings, and real failure modes surfaced early.',
  },
  {
    phase: 'WEEK 06 · HAND OVER',
    title: 'Deployment, Telemetry & Team Playbook',
    description:
      'Edge deployment, event tracking wired to real outcomes, and clear documentation your team can run independently.',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'service-1',
    number: '01',
    title: 'Brand Commercial Direction & Agentic Video Production',
    description:
      'Broadcast grade product commercials, locked studio packshots, and narrative explainer films built through an agentic editorial pipeline with high taste and zero AI slop.',
    deliverables: [
      '15s to 30s hero commercials with exact product and label fidelity',
      'Multi angle studio packshots & paid social cutdowns (16:9 / 9:16 / 1:1)',
      'Narrative stick figure & cinematic ink explainer series',
      '1fps artifact QA, custom score, ASMR SFX & broadcast loudness master',
    ],
  },
  {
    id: 'service-2',
    number: '02',
    title: 'AI Applications, Retrieval Systems & Human Gated Agents',
    description:
      'Production RAG platforms, multi tenant compliance systems, and narrow conversational agents engineered with Postgres RLS privacy and server enforced human approval.',
    deliverables: [
      'End to end RAG platforms (Voyage AI, Supabase pgvector, Claude API)',
      'PostgreSQL Row Level Security (RLS) & role based access control',
      'WhatsApp Business API & operations automation for service businesses',
      'Automated evaluation harnesses & explicit human approval workflows',
    ],
  },
  {
    id: 'service-3',
    number: '03',
    title: 'Headless Web Infrastructure & Search Discovery (SEO / AEO)',
    description:
      'Decoupled CMS architectures on Next.js and Vercel Edge that combine subsecond performance with clean structured data legible to search and AI answer engines.',
    deliverables: [
      'Headless WordPress to Next.js / Vercel Edge migrations',
      'Schema.org entity graphs & Answer Engine Optimization (AEO)',
      'Zero downtime DNS cutover & redirect architecture',
      'Custom single surface Shopify storefronts & conversion UX',
    ],
  },
  {
    id: 'service-4',
    number: '04',
    title: 'Executive AI & Digital Transformation Advisory',
    description:
      'Practical frameworks for managing partners, founders, and leadership teams adopting AI safely, responsibly, and with measurable ROI.',
    deliverables: [
      'Build vs buy architecture & vendor evaluations',
      'Workflow optimization & uncosted bottleneck diagnostics',
      'Data privacy, governance & human approval operating policies',
      'ROI instrumentation & executive implementation roadmaps',
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-mnl',
    period: 'Present',
    role: 'AI & Digital Transformation Associate',
    company: 'MNL Advocates LLP',
    location: 'Nairobi, Kenya',
    description:
      'Leading LegalTech innovation, AI application architecture, retrieval systems, and digital infrastructure for a premier Nairobi law firm.',
    bulletPoints: [
      'Architected and built RegWatch, the firm’s end to end regulatory intelligence platform covering Central Bank of Kenya (CBK) and ODPC filings with database level role based access controls.',
      'Led the migration of the firm’s website to a headless WordPress + Next.js architecture on Vercel Edge, strengthening structured data, SEO, and AI answer engine discovery.',
      'Advises leadership and service business stakeholders on practical AI governance: build vs buy decisions, workflow optimization, data privacy, and measurable ROI.',
    ],
  },
  {
    id: 'exp-studio',
    period: 'Commercial Studio',
    role: 'AI Native Commercial Director & Creative Technologist',
    company: 'Independent Commercial & Explainer Studio',
    location: 'Global · Remote',
    description:
      'Directing broadcast grade DTC brand commercials and high retention narrative explainer films powered by a proprietary agentic production engine.',
    bulletPoints: [
      'Directed the Mau Koffee 30 second craft beverage commercial and studio packshot suite using strict product label lock, 1fps artifact audits, ASMR breath pocket scoring, and broadcast mastering.',
      'Built an agentic narrative production pipeline shipping style locked cinematic ink and stick figure explainer episodes alongside 9:16 companion vertical shorts.',
      'Helps DTC brands, SaaS founders, and creative agencies achieve studio grade creative velocity without $50k+ shoot timelines or generic AI artifacts.',
    ],
  },
  {
    id: 'exp-oreos',
    period: 'Founder Build · Live',
    role: 'Founder & Full Stack Systems Architect',
    company: 'OREoS (oreos.online)',
    location: 'Live in Production',
    description:
      'Designed, built, and operates a multi tenant marketing workspace grounded in live merchant store data with server enforced human approval.',
    bulletPoints: [
      'Engineered an autonomous website and catalog grounding engine extracting brand voice, typography, palettes, and live SKUs in under two minutes.',
      'Enforced multi tenant isolation at the PostgreSQL query layer via Row Level Security (RLS) and isolated PostProxy OAuth social dispatch.',
      'Built server enforced tool approval gates ensuring zero unreviewed AI copy reaches Instagram, TikTok, LinkedIn, or X.',
    ],
  },
  {
    id: 'exp-vertical',
    period: 'Production Deployments',
    role: 'AI Systems Engineer & Commerce Architect',
    company: 'Vertical Agents, FORMA & Naisole',
    location: 'Kenya & United States',
    description:
      'Delivering conversational AI agents, operations automation, and end to end DTC commerce builds for clinics, dealerships, hospitality, and retail brands.',
    bulletPoints: [
      'Shipped WhatsApp Business API and Claude conversational agents qualifying leads in under 30 seconds for clinics, vehicle dealerships, and short stay hospitality with explicit human approval gates.',
      'Founded FORMA from certified supplier vetting (100 MOQ) and East African proportion modelling through visual identity and Shopify architecture; built Naisole end to end.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'skills-ai',
    category: 'AI & Agentic Systems',
    skills: [
      'Retrieval Augmented Generation (RAG)',
      'Anthropic Claude & Google Gemini APIs',
      'Voyage AI & Supabase pgvector',
      'Human Approval Tool Governance',
      'Automated Evals & Regression Harnesses',
      'Agentic Coding Orchestration',
    ],
  },
  {
    id: 'skills-creative',
    category: 'Commercial Direction & Video',
    skills: [
      'Brand Commercial Direction',
      'Product Locked AI Cinematography',
      'Narrative & Stick Figure Explainers',
      'Agentic Video & Editorial Pipelines',
      '1fps Artifact QA & Cinema Pacing',
      'Custom Scoring, ASMR & Broadcast Master',
    ],
  },
  {
    id: 'skills-fullstack',
    category: 'Full Stack & Data Infrastructure',
    skills: [
      'Next.js, React & TypeScript',
      'PostgreSQL, Supabase & RLS / RBAC',
      'Headless WordPress & Vercel Edge',
      'Data Modelling & API Integrations',
      'Schema.org, SEO & Answer Engine Opt.',
      'Custom Shopify & Commerce UX',
    ],
  },
  {
    id: 'skills-advisory',
    category: 'Strategy & Executive Advisory',
    skills: [
      'Build vs Buy Technology Decisions',
      'AI Governance & Data Privacy',
      'LegalTech & Regulatory Workflows',
      'Workflow Optimization & ROI Modelling',
      'Economics & Statistical Analysis',
      'Brand Safety & Creative Velocity',
    ],
  },
];

export const BOOKS: Book[] = [
  {
    id: 'book-1',
    title: 'Thinking in Systems: A Primer',
    author: 'Donella H. Meadows',
    year: 2008,
    category: 'Systems & Cybernetics',
    verdict:
      'The definitive text on stocks, flows, and delay. Most teams fail because they optimize isolated components rather than observing feedback latency.',
    impactOnCode:
      'Directly shapes human approval queues in OREoS and our 1fps editorial QA gate: deliberate review checkpoints stabilize quality rather than slowing velocity.',
    keyAxiom: 'You cannot understand or govern a system by optimizing the parts in isolation.',
    status: 'Foundational',
  },
  {
    id: 'book-2',
    title: 'Systemantics: The Systems Bible',
    author: 'John Gall',
    year: 1975,
    category: 'Systems & Cybernetics',
    verdict:
      "Gall's Law is the most unforgiving axiom in engineering: a complex system that works is invariably found to have evolved from a simple system that worked.",
    impactOnCode:
      'Why I refuse to ship bloated all in one bots. Ship one narrow vertical agent or one tight 30s product spot, measure performance, and expand from proven ground.',
    keyAxiom: 'A complex system designed from scratch never works and cannot be patched up to make it work.',
    status: 'Deep Reread',
  },
  {
    id: 'book-3',
    title: 'Antifragile: Things That Gain from Disorder',
    author: 'Nassim Nicholas Taleb',
    year: 2012,
    category: 'Risk & Markets',
    verdict:
      'The antidote to fragile corporate engineering. Good architecture bounds downside strictly while keeping upside open.',
    impactOnCode:
      'Why tenant isolation sits inside Postgres RLS rather than application memory: database policies fail closed under failure.',
    keyAxiom: 'Wind extinguishes a candle and energizes fire. You want to be the fire and wish for the wind.',
    status: 'Foundational',
  },
  {
    id: 'book-4',
    title: 'The Question Concerning Technology',
    author: 'Martin Heidegger',
    year: 1954,
    category: 'Philosophy & Mind',
    verdict:
      'Heidegger saw that technology is never a neutral instrument; it reshapes how organizations frame reality, attention, and sovereignty.',
    impactOnCode:
      'Anchors my essays on sovereign compute infrastructure and responsible AI adoption in legal and service organizations.',
    keyAxiom: 'Technology is an ordering of reality, not merely an instrument.',
    status: 'Deep Reread',
  },
  {
    id: 'book-5',
    title: 'A Philosophy of Software Design',
    author: 'John Ousterhout',
    year: 2018,
    category: 'Software Craft',
    verdict:
      'The sharpest modern guide to software complexity. Deep modules with simple interfaces hiding real power beat fragmented abstractions.',
    impactOnCode:
      'Guides every TypeScript domain layer and production pipeline: clean boundaries outside, deep reliability inside.',
    keyAxiom: 'Complexity is incremental: it is caused by obscure dependencies and cognitive clutter.',
    status: 'Foundational',
  },
  {
    id: 'book-6',
    title: 'High Output Management',
    author: 'Andrew S. Grove',
    year: 1983,
    category: 'Software Craft',
    verdict:
      'Treats teams and systems as production lines governed by limiting steps, leverage, and verifiable indicators.',
    impactOnCode:
      'Every engineering or creative engagement starts by identifying the limiting bottleneck, whether manual legal search or ad creative fatigue.',
    keyAxiom: "A builder's output is the output of the entire operating surface under their influence.",
    status: 'Deep Reread',
  },
  {
    id: 'book-7',
    title: "The Mind's I: Fantasies on Self & Soul",
    author: 'Douglas Hofstadter & Daniel Dennett',
    year: 1981,
    category: 'Philosophy & Mind',
    verdict:
      'Anticipated the illusion of fluent statistical mimicry decades before large language models arrived.',
    impactOnCode:
      'Why retrieval grounded in real CBK/ODPC statutes always precedes conversational tone in my LegalTech systems.',
    keyAxiom: 'Syntax does not equal semantics; conversational fluency is not reasoning.',
    status: 'Foundational',
  },
  {
    id: 'book-8',
    title: "Poor Charlie's Almanack",
    author: 'Charles T. Munger',
    year: 2005,
    category: 'Risk & Markets',
    verdict:
      'The gold standard for inversion and multidisciplinary reasoning across economics, psychology, and systems.',
    impactOnCode:
      'Before writing architecture or storyboards: invert. List every failure mode (warped labels, query leaks, sizing returns) and engineer them out upfront.',
    keyAxiom: 'Invert, always invert: turn a situation backward to see where disaster hides.',
    status: 'Foundational',
  },
  {
    id: 'book-9',
    title: 'The Mythical Man Month',
    author: 'Frederick P. Brooks Jr.',
    year: 1975,
    category: 'Software Craft',
    verdict:
      'Conceptual integrity is the decisive factor in great software and great brand systems alike.',
    impactOnCode:
      'Why one director architect holding story, design, data model, and deployment produces cleaner seams than fragmented agency handoffs.',
    keyAxiom: 'Conceptual integrity is the most important consideration in system design.',
    status: 'Foundational',
  },
  {
    id: 'book-10',
    title: 'The Misbehavior of Markets',
    author: 'Benoît B. Mandelbrot',
    year: 2004,
    category: 'Risk & Markets',
    verdict:
      'Demolishes mild Gaussian assumptions in real networked systems. Fat tails and clustered bursts govern real traffic and risk.',
    impactOnCode:
      'Shapes webhook ingestion, rate limiting, and executive risk modelling: design for tail events, not calm averages.',
    keyAxiom: 'Extreme variance is the structural norm, not the statistical exception.',
    status: 'Deep Reread',
  },
  {
    id: 'book-11',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    year: 180,
    category: 'Philosophy & Mind',
    verdict:
      'A private manual on composure, clarity, and radical accountability under pressure.',
    impactOnCode:
      'Failsafe error boundaries, calm operational handoffs, and designing systems that degrade gracefully when upstream providers falter.',
    keyAxiom: 'The impediment to action advances action. What stands in the way becomes the way.',
    status: 'Deep Reread',
  },
  {
    id: 'book-12',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    year: 1988,
    category: 'Systems & Cybernetics',
    verdict:
      'A timeless thesis on affordances, signifiers, and human centered guardrails. When operators make mistakes, blame the interface.',
    impactOnCode:
      'Why irreversible actions in OREoS and enterprise agents require unambiguous review affordances rather than hidden triggers.',
    keyAxiom: 'Rule out human catastrophe by eliminating ambiguous system affordances.',
    status: 'Reference',
  },
];
