/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BOOKS, BUYER_FAQS, CASE_STUDIES, ENGAGEMENT_SHAPES, PROFILE } from '../data';
import { MEDIA_LIBRARY_ITEMS } from '../data/videoMedia';
import { loadWritingPieces } from '../lib/writing';
import Seo from './Seo';
import {
  PERSON_ID,
  WEBSITE_ID,
  absoluteUrl,
  articlePath,
  breadcrumbSchema,
  type JsonLd,
} from './site';

const page = (path: string, name: string, description: string, type = 'WebPage'): JsonLd => ({
  '@type': type,
  '@id': `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name,
  description,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': PERSON_ID },
  inLanguage: 'en',
});

const crumbs = (name: string, path: string) =>
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name, path },
  ]);

export function HomeSeo() {
  const description =
    'Zachary Ongeri builds production AI systems (RAG, Postgres row level security, human gated agents) at MNL Advocates LLP in Nairobi and directs product locked AI brand commercials.';
  return (
    <Seo
      bareTitle
      title="Zachary Ongeri | AI Systems Architect and Commercial Director, Nairobi"
      description={description}
      path="/"
      preloadImage="/media/cerave/water-veil.jpg"
      alternates={[{ type: 'application/rss+xml', href: '/rss.xml', title: 'Zachary Ongeri: Writing' }]}
      schema={[page('/', 'Zachary Ongeri', description)]}
    />
  );
}

export function AboutSeo() {
  const description =
    'Background, credentials and working philosophy of Zachary Ongeri: AI and Digital Transformation Associate at MNL Advocates LLP, Google certified agentic architect, and AI native commercial director.';
  return (
    <Seo
      title="About Zachary Ongeri: Experience and Credentials"
      description={description}
      path="/about"
      type="profile"
      image="/og/portrait.jpg"
      schema={[
        { ...page('/about', 'About Zachary Ongeri', description, 'ProfilePage'), mainEntity: { '@id': PERSON_ID } },
        crumbs('About', '/about'),
      ]}
    />
  );
}

export function ProjectsSeo() {
  const description =
    'Case studies in production AI: the RegWatch regulatory intelligence platform, OREoS marketing OS, a headless law firm migration, vertical WhatsApp agents, and brand commercials.';
  return (
    <Seo
      title="Work: AI Systems, LegalTech and Commercial Film Case Studies"
      description={description}
      path="/projects"
      schema={[
        {
          ...page('/projects', 'Selected work', description, 'CollectionPage'),
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: CASE_STUDIES.map((study, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'CreativeWork',
                name: study.title,
                description: study.description,
                creator: { '@id': PERSON_ID },
                keywords: study.technologies.join(', '),
                ...(study.liveUrl ? { url: study.liveUrl } : {}),
              },
            })),
          },
        },
        crumbs('Work', '/projects'),
      ]}
    />
  );
}

export function ServicesSeo() {
  const description =
    'Fixed scope engagements: AI brand commercials and explainer films, RAG and agent build sprints, headless web migrations, and executive AI advisory. Clear deliverables and turnaround.';
  return (
    <Seo
      title="Services: AI Systems Builds, Advisory and Brand Film Production"
      description={description}
      path="/services"
      schema={[
        {
          ...page('/services', 'Services', description),
          mainEntity: {
            '@type': 'OfferCatalog',
            name: 'Engagements',
            itemListElement: ENGAGEMENT_SHAPES.map((shape) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: shape.title,
                description: shape.description,
                provider: { '@id': PERSON_ID },
              },
            })),
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: BUYER_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
        crumbs('Services', '/services'),
      ]}
    />
  );
}

export function WritingSeo() {
  const pieces = loadWritingPieces();
  const description =
    'Essays by Zachary Ongeri on production AI: tenant isolation in Postgres, narrow vertical agents, orchestrating coding agents, embeddings, and the real economics of AI video ads.';
  return (
    <Seo
      title="Writing: Field Notes on Production AI Systems and AI Video"
      description={description}
      path="/writing"
      alternates={[{ type: 'application/rss+xml', href: '/rss.xml', title: 'Zachary Ongeri: Writing' }]}
      schema={[
        {
          '@type': 'Blog',
          '@id': `${absoluteUrl('/writing')}#blog`,
          url: absoluteUrl('/writing'),
          name: 'Field notes from production',
          description,
          author: { '@id': PERSON_ID },
          blogPost: pieces.map((piece) => ({
            '@type': 'BlogPosting',
            headline: piece.title,
            url: absoluteUrl(articlePath(piece.slug)),
            ...(piece.date ? { datePublished: piece.date } : {}),
          })),
        },
        crumbs('Writing', '/writing'),
      ]}
    />
  );
}

export function BooksSeo() {
  const description = `The ${BOOKS.length} books on systems thinking, risk, software design and philosophy that shape how Zachary Ongeri designs AI systems, with what each one changed in practice.`;
  return (
    <Seo
      title="Reading Room: Books Behind the Engineering Method"
      description={description}
      path="/books"
      schema={[
        {
          ...page('/books', 'The Reading Room', description, 'CollectionPage'),
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: BOOKS.map((book, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: { '@type': 'Book', name: book.title, author: { '@type': 'Person', name: book.author } },
            })),
          },
        },
        crumbs('Reading Room', '/books'),
      ]}
    />
  );
}

export function MediaSeo() {
  const description = `${MEDIA_LIBRARY_ITEMS.length} directed films: AI brand commercials for CeraVe and Mau Koffee, narrative explainer documentaries, and vertical shorts, with shot by shot production breakdowns.`;
  return (
    <Seo
      title="Media Library: AI Brand Commercials and Explainer Films"
      description={description}
      path="/media"
      schema={[page('/media', 'Media library', description, 'CollectionPage'), crumbs('Media Library', '/media')]}
    />
  );
}

export function ContactSeo() {
  const description = `Start a project with ${PROFILE.name}: AI systems and RAG builds, executive AI advisory, or a 10 second spec concept for a brand commercial. Based in Nairobi, working globally.`;
  return (
    <Seo
      title="Contact: Book a Strategy or Creative Call"
      description={description}
      path="/contact"
      schema={[page('/contact', 'Contact', description, 'ContactPage'), crumbs('Contact', '/contact')]}
    />
  );
}

export function NotFoundSeo() {
  return (
    <Seo
      noindex
      title="Page not found"
      description="This page does not exist. Head back to the home page or browse the work archive."
      path="/404"
    />
  );
}
