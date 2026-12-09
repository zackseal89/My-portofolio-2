/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useEffect } from 'react';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
  personSchema,
  websiteSchema,
  type JsonLd,
} from './site';

export interface SeoProps {
  /** Page title without the site suffix. */
  title: string;
  description: string;
  /** Canonical path, e.g. "/writing/my-post". */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
  /** Use the title exactly as given (home page). */
  bareTitle?: boolean;
  article?: { publishedTime?: string; section?: string };
  /** Extra schema.org nodes for this page; Person and WebSite are always included. */
  schema?: JsonLd[];
  /** Largest above the fold image, preloaded in the static HTML. */
  preloadImage?: string;
  /** Extra <link rel="alternate"> entries, e.g. the markdown twin of an article. */
  alternates?: { type: string; href: string; title?: string }[];
}

export interface ResolvedSeo {
  title: string;
  tags: { tag: 'meta' | 'link'; attrs: Record<string, string> }[];
  jsonLd: string;
}

export function resolveSeo(props: SeoProps): ResolvedSeo {
  const title = props.bareTitle ? props.title : `${props.title} | ${SITE_NAME}`;
  const url = absoluteUrl(props.path);
  const image = absoluteUrl(props.image ?? DEFAULT_OG_IMAGE);
  const type = props.type ?? 'website';

  const meta = (attrs: Record<string, string>) => ({ tag: 'meta' as const, attrs });
  const link = (attrs: Record<string, string>) => ({ tag: 'link' as const, attrs });

  const tags: ResolvedSeo['tags'] = [
    meta({ name: 'description', content: props.description }),
    meta({
      name: 'robots',
      content: props.noindex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    }),
    link({ rel: 'canonical', href: url }),
    meta({ property: 'og:site_name', content: SITE_NAME }),
    meta({ property: 'og:type', content: type }),
    meta({ property: 'og:title', content: title }),
    meta({ property: 'og:description', content: props.description }),
    meta({ property: 'og:url', content: url }),
    meta({ property: 'og:image', content: image }),
    meta({ property: 'og:image:width', content: '1200' }),
    meta({ property: 'og:image:height', content: '630' }),
    meta({ property: 'og:image:alt', content: props.imageAlt ?? title }),
    meta({ property: 'og:locale', content: 'en_US' }),
    meta({ name: 'twitter:card', content: 'summary_large_image' }),
    meta({ name: 'twitter:title', content: title }),
    meta({ name: 'twitter:description', content: props.description }),
    meta({ name: 'twitter:image', content: image }),
  ];

  if (type === 'article') {
    tags.push(meta({ property: 'article:author', content: absoluteUrl('/about') }));
    if (props.article?.publishedTime) {
      tags.push(meta({ property: 'article:published_time', content: props.article.publishedTime }));
    }
    if (props.article?.section) {
      tags.push(meta({ property: 'article:section', content: props.article.section }));
    }
  }
  for (const alt of props.alternates ?? []) {
    tags.push(link({ rel: 'alternate', type: alt.type, href: absoluteUrl(alt.href), ...(alt.title ? { title: alt.title } : {}) }));
  }
  if (props.preloadImage) {
    tags.push(link({ rel: 'preload', as: 'image', href: props.preloadImage, fetchpriority: 'high' }));
  }

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [personSchema(), websiteSchema(), ...(props.schema ?? [])],
  }).replace(/</g, '\\u003c');

  return { title, tags, jsonLd };
}

/** Filled in during the static prerender so the build can write real <head> tags. */
export const SeoCollectorContext = createContext<{ current: ResolvedSeo | null } | null>(null);

const MANAGED = 'data-seo';

function applyToDocument(seo: ResolvedSeo) {
  document.title = seo.title;
  document.head.querySelectorAll(`[${MANAGED}]`).forEach((el) => el.remove());
  for (const { tag, attrs } of seo.tags) {
    if (attrs.rel === 'preload') continue; // only useful in the initial HTML
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    el.setAttribute(MANAGED, '');
    document.head.appendChild(el);
  }
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute(MANAGED, '');
  script.textContent = seo.jsonLd;
  document.head.appendChild(script);
}

/**
 * Declares a page's search and sharing metadata. During prerender it is
 * captured into static HTML; in the browser it keeps <head> correct as the
 * visitor moves between routes.
 */
export default function Seo(props: SeoProps) {
  const collector = useContext(SeoCollectorContext);
  const seo = resolveSeo(props);
  if (collector) collector.current = seo;

  const fingerprint = seo.title + seo.jsonLd + JSON.stringify(seo.tags);
  useEffect(() => {
    applyToDocument(seo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fingerprint]);

  return null;
}
