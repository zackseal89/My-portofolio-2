/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, ReactNode } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Calendar, ArrowLeft, ArrowRight, Share2, Check, ExternalLink } from 'lucide-react';
import { loadWritingPieces } from '../lib/writing';
import NotFoundPage from './NotFoundPage';
import Seo from '../seo/Seo';
import { NotFoundSeo } from '../seo/pages';
import { articleOgImage, articlePath, articleSchema, breadcrumbSchema } from '../seo/site';
import imageDims from '../seo/imageDims.json';

const IMAGE_DIMS = imageDims as Record<string, number[]>;

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[`*_]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*_]/g, '');

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function renderInline(text: string): ReactNode {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch && linkMatch[2].startsWith('/')) {
      return (
        <Link
          key={i}
          to={linkMatch[2]}
          className="text-brand-accent underline underline-offset-4 decoration-brand-accent/40 hover:decoration-brand-accent transition-colors font-medium"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-accent underline underline-offset-4 decoration-brand-accent/40 hover:decoration-brand-accent transition-colors font-medium"
        >
          {linkMatch[1]}
        </a>
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={i} className="font-semibold text-brand-dark">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded font-mono text-[13px] bg-brand-subtle text-brand-dark border border-brand-line"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return (
        <em key={i} className="italic text-brand-dark/95">
          {part.slice(1, -1)}
        </em>
      );
    }

    return part;
  });
}

type MarkdownBlock =
  | { type: 'hr' }
  | { type: 'h1'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'h4'; text: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'image'; alt: string; src: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'blockquote'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'p'; text: string };

function parseMarkdownBlocks(rawContent: string): MarkdownBlock[] {
  const lines = rawContent.split(/\r?\n/);
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    if (trimmed === '---' || trimmed === '***' || trimmed === '___') {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    if (trimmed.startsWith('# ')) {
      blocks.push({ type: 'h1', text: trimmed.slice(2).trim() });
      i++;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      blocks.push({ type: 'h2', text: trimmed.slice(3).trim() });
      i++;
      continue;
    }
    if (trimmed.startsWith('### ')) {
      blocks.push({ type: 'h3', text: trimmed.slice(4).trim() });
      i++;
      continue;
    }
    if (trimmed.startsWith('#### ')) {
      blocks.push({ type: 'h4', text: trimmed.slice(5).trim() });
      i++;
      continue;
    }

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      blocks.push({ type: 'image', alt: imgMatch[1], src: imgMatch[2] });
      i++;
      continue;
    }

    if (trimmed.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (l: string) =>
          l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
        const headers = parseRow(tableLines[0]);
        const isDelimiter = (l: string) => /^\|?\s*:?-+:?\s*(\|?\s*:?-+:?\s*)+\|?$/.test(l);
        const startIdx = isDelimiter(tableLines[1]) ? 2 : 1;
        const rows = tableLines.slice(startIdx).map(parseRow);
        blocks.push({ type: 'table', headers, rows });
      }
      continue;
    }

    if (trimmed.startsWith('>')) {
      const bqLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        bqLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', text: bqLines.join(' ') });
      continue;
    }

    const isUnordered = /^[-*]\s+/.test(trimmed);
    const isOrdered = /^\d+\.\s+/.test(trimmed);
    if (isUnordered || isOrdered) {
      const ordered = isOrdered;
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (!cur) break;
        const match = ordered ? cur.match(/^\d+\.\s+(.*)$/) : cur.match(/^[-*]\s+(.*)$/);
        if (match) {
          items.push(match[1]);
          i++;
        } else if (items.length > 0 && (lines[i].startsWith('  ') || lines[i].startsWith('\t'))) {
          items[items.length - 1] += ' ' + cur;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    const pLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur) break;
      if (
        cur.startsWith('```') ||
        cur === '---' ||
        cur === '***' ||
        cur.startsWith('#') ||
        cur.startsWith('![') ||
        cur.startsWith('|') ||
        cur.startsWith('>') ||
        /^[-*]\s+/.test(cur) ||
        /^\d+\.\s+/.test(cur)
      ) {
        if (pLines.length > 0) break;
      }
      pLines.push(cur);
      i++;
    }
    if (pLines.length > 0) {
      blocks.push({ type: 'p', text: pLines.join(' ') });
    }
  }

  return blocks;
}

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = loadWritingPieces().find((piece) => piece.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!article)
    return (
      <>
        <NotFoundSeo />
        <NotFoundPage />
      </>
    );

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.blurb,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const allBlocks = article.content ? parseMarkdownBlocks(article.content) : [];
  // The page header already carries the title as the only <h1>; drop the markdown copy.
  const parsedBlocks =
    allBlocks[0]?.type === 'h1' && plain(allBlocks[0].text).trim() === article.title.trim()
      ? allBlocks.slice(1)
      : allBlocks;

  const sections = parsedBlocks.flatMap((block) =>
    block.type === 'h2' ? [{ id: slugify(block.text), label: plain(block.text) }] : [],
  );
  const firstImageIdx = parsedBlocks.findIndex((block) => block.type === 'image');

  const others = loadWritingPieces().filter((piece) => piece.slug !== article.slug);
  const related = [
    ...others.filter((piece) => piece.category === article.category),
    ...others.filter((piece) => piece.category !== article.category),
  ].slice(0, 3);

  return (
    <article
      className="w-full max-w-3xl mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-24"
      id={`article-page-${article.slug}`}
    >
      <Seo
        title={article.title}
        description={article.blurb}
        path={articlePath(article.slug)}
        type="article"
        image={articleOgImage(article.slug)}
        imageAlt={article.title}
        article={{ publishedTime: article.date || undefined, section: article.category }}
        alternates={[
          { type: 'text/markdown', href: `${articlePath(article.slug)}.md`, title: `${article.title} (Markdown)` },
          { type: 'application/rss+xml', href: '/rss.xml', title: 'Zachary Ongeri: Writing' },
        ]}
        schema={[
          articleSchema(article),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Writing', path: '/writing' },
            { name: article.title, path: articlePath(article.slug) },
          ]),
        ]}
      />

      {/* Top Bar */}
      <div className="flex justify-between items-center mb-10 pb-4 border-b border-brand-line">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium text-brand-muted">
            <li>
              <Link to="/" className="hover:text-brand-dark transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/writing" className="inline-flex items-center gap-1.5 hover:text-brand-dark transition-colors">
                <ArrowLeft size={13} />
                <span>Writing</span>
              </Link>
            </li>
          </ol>
        </nav>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-full border border-brand-line hover:border-brand-line-strong px-3.5 py-1.5 text-xs font-medium text-brand-dark transition-colors cursor-pointer"
        >
          {copied ? <Check size={13} className="text-brand-accent" /> : <Share2 size={13} />}
          <span>{copied ? 'Link Copied' : 'Share'}</span>
        </button>
      </div>

      {/* Article Header */}
      <header className="space-y-4 pb-8 mb-10 border-b border-brand-line">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-brand-muted">
          <span className="text-brand-accent uppercase tracking-[0.08em] font-medium">
            {article.category || article.type}
          </span>
          {article.date && (
            <span className="inline-flex items-center gap-1">
              <Calendar size={11} />
              <time dateTime={article.date}>{formatDate(article.date)}</time>
            </span>
          )}
          {article.readTime && (
            <span className="inline-flex items-center gap-1">
              <Clock size={11} />
              {article.readTime}
            </span>
          )}
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl md:text-[46px] font-normal tracking-[-0.025em] text-brand-dark leading-[1.1]">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-brand-muted">
            By{' '}
            <Link to="/about" rel="author" className="font-medium text-brand-dark hover:text-brand-accent transition-colors">
              Zachary Ongeri
            </Link>{' '}
            · {article.venue || 'Field Notes'}
          </p>
          {article.url && (
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-accent hover:text-brand-dark transition-colors"
            >
              <span>Original on {article.venue || 'Publication'}</span>
              <ExternalLink size={12} />
            </a>
          )}
        </div>
      </header>

      {sections.length >= 3 && (
        <nav aria-label="In this article" className="mb-10 rounded-xl border border-brand-line bg-brand-surface px-5 py-4">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted mb-2.5">
            In this article
          </p>
          <ol className="space-y-1.5 text-sm">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-brand-dark/85 hover:text-brand-accent transition-colors">
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Body */}
      <div className="space-y-6 text-[15.5px] md:text-[16.5px] leading-[1.78] text-brand-dark/90">
        {parsedBlocks.length > 0 ? (
          parsedBlocks.map((block, idx) => {
            switch (block.type) {
              case 'hr':
                return <hr key={idx} className="my-10 border-brand-line" />;

              case 'h1':
                return (
                  <h2 key={idx} className="font-editorial text-3xl font-normal text-brand-dark pt-6 leading-tight">
                    {renderInline(block.text)}
                  </h2>
                );

              case 'h2':
                return (
                  <h2 key={idx} id={slugify(block.text)} className="scroll-mt-24 font-editorial text-2xl sm:text-[28px] font-normal text-brand-dark pt-8 pb-2 border-b border-brand-line leading-snug">
                    {renderInline(block.text)}
                  </h2>
                );

              case 'h3':
                return (
                  <h3 key={idx} id={slugify(block.text)} className="scroll-mt-24 font-editorial text-xl font-medium text-brand-dark pt-5 leading-snug">
                    {renderInline(block.text)}
                  </h3>
                );

              case 'h4':
                return (
                  <h4 key={idx} className="text-base font-semibold text-brand-dark pt-3">
                    {renderInline(block.text)}
                  </h4>
                );

              case 'image':
                return (
                  <figure key={idx} className="my-8 space-y-2.5">
                    <div className="rounded-xl overflow-hidden border border-brand-line bg-brand-surface">
                      <img
                        src={block.src}
                        alt={block.alt}
                        width={IMAGE_DIMS[block.src]?.[0]}
                        height={IMAGE_DIMS[block.src]?.[1]}
                        className="w-full h-auto object-cover"
                        loading={idx === firstImageIdx ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </div>
                    {block.alt && (
                      <figcaption className="font-mono text-[11px] text-brand-muted text-center">
                        {block.alt}
                      </figcaption>
                    )}
                  </figure>
                );

              case 'table':
                return (
                  <div key={idx} className="my-8 overflow-x-auto rounded-xl border border-brand-line bg-brand-surface">
                    <table className="w-full text-left text-xs md:text-sm border-collapse">
                      <thead className="bg-brand-subtle border-b border-brand-line">
                        <tr>
                          {block.headers.map((cell, cIdx) => (
                            <th key={cIdx} className="p-3.5 font-mono text-[11px] uppercase tracking-wider font-medium text-brand-dark whitespace-nowrap">
                              {renderInline(cell)}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-line">
                        {block.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3.5 text-brand-dark/90 leading-relaxed">
                                {renderInline(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );

              case 'blockquote':
                return (
                  <blockquote key={idx} className="font-editorial italic text-lg md:text-xl border-l-2 border-brand-accent pl-5 py-1 my-6 text-brand-dark/90">
                    {renderInline(block.text.replace(/^"/, '').replace(/"$/, ''))}
                  </blockquote>
                );

              case 'code':
                return (
                  <div key={idx} className="my-6 rounded-xl border border-brand-line overflow-hidden bg-[#111315] text-[#F2F3F0]">
                    {block.lang && (
                      <div className="px-4 py-2 border-b border-white/10 font-mono text-[10.5px] uppercase tracking-wider text-white/60">
                        {block.lang}
                      </div>
                    )}
                    <pre className="p-4 font-mono text-xs overflow-x-auto leading-relaxed">
                      <code>{block.code}</code>
                    </pre>
                  </div>
                );

              case 'list': {
                const Tag = block.ordered ? 'ol' : 'ul';
                return (
                  <Tag
                    key={idx}
                    className={`space-y-2 pl-6 ${block.ordered ? 'list-decimal' : 'list-disc'}`}
                  >
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="leading-relaxed">
                        {renderInline(item)}
                      </li>
                    ))}
                  </Tag>
                );
              }

              case 'p':
              default:
                return (
                  <p key={idx} className="leading-[1.78]">
                    {renderInline(block.text)}
                  </p>
                );
            }
          })
        ) : (
          <p className="font-editorial italic text-lg text-brand-muted">{article.blurb}</p>
        )}
      </div>

      {/* Author */}
      <aside className="mt-14 pt-8 border-t border-brand-line space-y-2">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">Written by</p>
        <p className="font-editorial text-xl text-brand-dark">
          <Link to="/about" className="hover:text-brand-accent transition-colors">
            Zachary Ongeri
          </Link>
        </p>
        <p className="text-sm text-brand-muted leading-relaxed">
          AI and Digital Transformation Associate at MNL Advocates LLP in Nairobi. I build retrieval
          systems, human gated agents and headless web infrastructure, and direct AI native brand films.{' '}
          <Link to="/projects" className="text-brand-accent hover:text-brand-dark transition-colors">
            See the systems behind these notes
          </Link>
          .
        </p>
      </aside>

      {related.length > 0 && (
        <nav aria-label="Keep reading" className="mt-12 pt-8 border-t border-brand-line">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted mb-3">Keep reading</p>
          <ul className="divide-y divide-brand-line">
            {related.map((piece) => (
              <li key={piece.slug}>
                <Link to={articlePath(piece.slug)} className="group flex items-baseline justify-between gap-4 py-3.5">
                  <span className="font-editorial text-lg text-brand-dark group-hover:text-brand-accent transition-colors leading-snug">
                    {piece.title}
                  </span>
                  <ArrowRight size={14} className="shrink-0 text-brand-muted group-hover:text-brand-accent transition-colors" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Share Footer */}
      <div className="mt-14 pt-8 border-t border-brand-line flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="font-editorial text-xl text-brand-dark">Found this useful?</p>
          <p className="text-xs text-brand-muted">Share it with engineers, founders, or creative directors.</p>
        </div>
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-5 py-2.5 text-xs font-medium transition-colors cursor-pointer"
        >
          {copied ? <Check size={14} /> : <Share2 size={14} />}
          <span>{copied ? 'Link Copied' : 'Share Essay'}</span>
        </button>
      </div>
    </article>
  );
}
