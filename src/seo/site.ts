/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CREDENTIALS, PROFILE } from '../data';
import type { WritingPiece } from '../types';

/**
 * The one place the production origin lives. Set VITE_SITE_URL in the Vercel
 * project (and locally in .env) when a custom domain goes live; every
 * canonical, sitemap entry, feed link and structured data id follows it.
 */
export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://my-portfolio-2-peach-two.vercel.app'
).replace(/\/+$/, '');

export const SITE_NAME = 'Zachary Ongeri';
export const DEFAULT_OG_IMAGE = '/og/default.jpg';
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const absoluteUrl = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;

export type JsonLd = Record<string, unknown>;

/** Who wrote everything on this site. Referenced by @id from every page. */
export function personSchema(): JsonLd {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PROFILE.name,
    url: `${SITE_URL}/about`,
    image: absoluteUrl('/og/portrait.jpg'),
    jobTitle: PROFILE.role,
    description: PROFILE.shortBio,
    email: `mailto:${PROFILE.email}`,
    worksFor: { '@type': 'Organization', name: PROFILE.organization },
    address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Nairobi' },
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    knowsAbout: [
      'Retrieval augmented generation',
      'PostgreSQL row level security',
      'AI agents with human approval',
      'LegalTech and regulatory intelligence',
      'Headless web architecture',
      'Answer engine optimization',
      'AI commercial direction',
      'AI video production',
    ],
    hasCredential: CREDENTIALS.filter((c) => c.kind === 'Certification').map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.title,
      recognizedBy: { '@type': 'Organization', name: c.issuer },
    })),
  };
}

export function websiteSchema(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: PROFILE.shortBio,
    inLanguage: 'en',
    publisher: { '@id': PERSON_ID },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const articlePath = (slug: string) => `/writing/${slug}`;
export const articleOgImage = (slug: string) => `/og/${slug}.jpg`;

export function articleSchema(piece: WritingPiece): JsonLd {
  const url = absoluteUrl(articlePath(piece.slug));
  const words = (piece.content ?? '').split(/\s+/).filter(Boolean).length;
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: piece.title,
    description: piece.blurb,
    image: absoluteUrl(articleOgImage(piece.slug)),
    ...(piece.date ? { datePublished: piece.date, dateModified: piece.date } : {}),
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
    articleSection: piece.category,
    wordCount: words,
    inLanguage: 'en',
    ...(piece.url ? { sameAs: piece.url } : {}),
  };
}
