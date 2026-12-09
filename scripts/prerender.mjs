// Turns the client build into real static pages.
// For every route: render the React tree to HTML, write its <head> metadata and
// structured data, and save it as dist/<route>/index.html. Also emits the
// discovery files crawlers and AI assistants look for: sitemap.xml, robots.txt,
// rss.xml, llms.txt, llms-full.txt and a Markdown twin of every article.
//
// Runs after `vite build` and `vite build --ssr` (see package.json "build").

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, '.prerender');

const { render, STATIC_ROUTES, site, pieces } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--seo-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing the <!--seo--> marker or the empty #root element');
}

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p) => `${site.url}${p === '/' ? '/' : p}`;
const today = new Date().toISOString().slice(0, 10);

function headHtml(seo) {
  const tags = seo.tags.map(({ tag, attrs }) => {
    const attrText = Object.entries(attrs)
      .map(([k, v]) => `${k}="${esc(v)}"`)
      .join(' ');
    return `<${tag} ${attrText} data-seo />`;
  });
  tags.push(`<script type="application/ld+json" data-seo>${seo.jsonLd}</script>`);
  return tags.join('\n    ');
}

function writePage(route, outFile) {
  const { html, seo } = render(route);
  if (!seo) throw new Error(`No <Seo> metadata was declared for ${route}`);
  const page = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`)
    .replace('<!--seo-->', headHtml(seo))
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, page);
  return page.length;
}

const routes = [...STATIC_ROUTES, ...pieces.map((p) => p.path)];
for (const route of routes) {
  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html');
  const size = writePage(route, out);
  console.log(`prerendered ${route.padEnd(52)} ${(size / 1024).toFixed(0)} kB`);
}
// Vercel serves this with a real 404 status for any unknown URL.
writePage('/404', path.join(dist, '404.html'));

// ---------- sitemap.xml ----------
const sitemapEntries = [
  ...STATIC_ROUTES.map((route) => ({ loc: abs(route), lastmod: today, priority: route === '/' ? '1.0' : '0.8' })),
  ...pieces.map((p) => ({ loc: abs(p.path), lastmod: p.date || today, priority: '0.7' })),
];
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
    .map((e) => `  <url><loc>${esc(e.loc)}</loc><lastmod>${e.lastmod}</lastmod><priority>${e.priority}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);

// ---------- robots.txt ----------
// Search and AI answer engines are welcome: being cited requires being readable.
const aiCrawlers = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot',
];
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\n${aiCrawlers.map((bot) => `User-agent: ${bot}\nAllow: /`).join('\n\n')}\n\nSitemap: ${site.url}/sitemap.xml\n`,
);

// ---------- rss.xml ----------
const rssItems = pieces
  .map((p) => {
    const pubDate = p.date ? new Date(`${p.date}T08:00:00Z`).toUTCString() : new Date().toUTCString();
    return `    <item>
      <title>${esc(p.title)}</title>
      <link>${abs(p.path)}</link>
      <guid isPermaLink="true">${abs(p.path)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${esc(p.category || p.type)}</category>
      <description>${esc(p.blurb)}</description>
    </item>`;
  })
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'rss.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)}: Writing</title>
    <link>${site.url}/writing</link>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Field notes on production AI systems, agents, retrieval and AI video by ${esc(site.name)}.</description>
    <language>en</language>
${rssItems}
  </channel>
</rss>
`,
);

// ---------- Markdown twins + llms.txt ----------
const mdFor = (p) =>
  `# ${p.title}\n\nBy ${site.name} · ${p.date || 'undated'} · ${p.category || p.type}\nCanonical: ${abs(p.path)}\n\n> ${p.blurb}\n\n${(p.content || '')
    .replace(/^# .*\r?\n+/, '')
    .replace(/\]\(\//g, `](${site.url}/`)}\n`;

for (const p of pieces) {
  fs.writeFileSync(path.join(dist, 'writing', `${p.slug}.md`), mdFor(p));
}

const profile = site.profile;
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  `# ${site.name}

> ${profile.shortBio}

${profile.role} at ${profile.organization}, based in ${profile.location}. This site documents production AI systems, commercial film work and essays. Article links below point to clean Markdown versions.

## Writing

${pieces.map((p) => `- [${p.title}](${abs(p.path)}.md): ${p.blurb}`).join('\n')}

## Pages

- [Work and case studies](${site.url}/projects): RegWatch, OREoS, headless law firm migration, vertical AI agents, commerce builds
- [Services](${site.url}/services): fixed scope engagements for AI systems, advisory and brand film
- [Media library](${site.url}/media): directed brand commercials and explainer films
- [About](${site.url}/about): experience, credentials and working philosophy
- [Reading room](${site.url}/books): the books behind the method
- [Contact](${site.url}/contact)

## Optional

- [All articles in one file](${site.url}/llms-full.txt)
- [RSS feed](${site.url}/rss.xml)
`,
);
fs.writeFileSync(
  path.join(dist, 'llms-full.txt'),
  `# ${site.name}: complete writing\n\n${pieces.map(mdFor).join('\n\n---\n\n')}`,
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`\n${routes.length} pages, sitemap.xml, robots.txt, rss.xml, llms.txt, ${pieces.length} markdown twins → dist/`);
