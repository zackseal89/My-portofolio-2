/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BuildDecision {
  id: string;
  number: string;
  title: string;
  summary: string;
  quote: string;
  rationale: string;
}

export interface AgentBuildStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ProductionStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  standard: string;
}

export interface EngagementShape {
  id: string;
  track: 'studio' | 'systems';
  badge: string;
  title: string;
  subtitle: string;
  bestFor: string;
  description: string;
  deliverables: string[];
  turnaround: string;
}

export interface SprintWeek {
  phase: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  status: 'Live' | 'In Development' | 'Client Work';
  category: string;
  discipline: 'systems' | 'studio' | 'commerce';
  liveUrl?: string;
  repoUrl?: string;
  imageUrl?: string;
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  location?: string;
  description: string;
  bulletPoints: string[];
}

export interface Credential {
  id: string;
  issuer: string;
  title: string;
  kind: 'Education' | 'Certification' | 'Honour';
  detail: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  discipline: 'systems' | 'studio' | 'commerce';
  clientOrContext: string;
  description: string;
  storyHook: string;
  metricValue: string;
  metricLabel: string;
  duration: string;
  role: string;
  technologies: string[];
  challenge: string;
  solution: string;
  outcome: string;
  liveUrl?: string;
  imageUrl?: string;
  workflowSteps: {
    title: string;
    description: string;
    status: 'pending' | 'active' | 'completed';
  }[];
}

export interface VideoStill {
  src: string;
  alt: string;
  caption: string;
  stage: string;
}

export interface VideoCaseStudy {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  category: string;
  formatLabel: string;
  durationLabel: string;
  aspectRatio: '16/9' | '9/16';
  videoSrc: string;
  posterSrc: string;
  driveUrl?: string;
  companionVideo?: {
    label: string;
    aspectRatio: '16/9' | '9/16';
    videoSrc: string;
    posterSrc: string;
    caption: string;
  };
  challenge: string;
  directionAndPipeline: string[];
  deliverables: string[];
  standards: string[];
  stills: VideoStill[];
}

export type MediaCategory = 'commercial' | 'explainer' | 'short';

export interface MediaLibraryItem {
  id: string;
  title: string;
  subtitle: string;
  category: MediaCategory;
  categoryLabel: string;
  productionMethod: string;
  duration: string;
  aspectRatio: '16/9' | '9/16';
  resolution: string;
  posterSrc: string;
  localVideoSrc?: string;
  driveFileId: string;
  driveViewUrl: string;
  drivePreviewUrl: string;
  featured?: boolean;
  tags: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  audience: 'Brands & Agencies' | 'Systems & Advisory';
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface WritingPiece {
  slug: string;
  title: string;
  type: 'Essay' | 'Article' | 'Book';
  venue: string;
  date: string;
  category?: string;
  readTime?: string;
  url?: string;
  blurb: string;
  content?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  category: 'Systems & Cybernetics' | 'Philosophy & Mind' | 'Risk & Markets' | 'Software Craft';
  verdict: string;
  impactOnCode: string;
  keyAxiom: string;
  status: 'Deep Reread' | 'Foundational' | 'Reference';
}
