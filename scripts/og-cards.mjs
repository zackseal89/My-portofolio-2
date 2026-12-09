// Draws the 1200x630 social share cards into public/og/ (one per article plus a
// site default). Run locally with `npm run og` after adding or retitling an
// article, then commit the images. Needs ImageMagick 7 (`magick`) on PATH.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'src/content/writing');
const outDir = path.join(root, 'public/og');
fs.mkdirSync(outDir, { recursive: true });

const BG = '#0B0C0E';
const INK = '#F4F2EC';
const MUTED = '#A6ABB3';
const CRAFT = '#D9AD7C';

function card(file, { kicker, title, footer }) {
  const size = title.length > 90 ? 46 : title.length > 60 ? 54 : 66;
  execFileSync('magick', [
    '-size', '1200x630', `xc:${BG}`,
    // kicker
    '(', '-background', 'none', '-fill', CRAFT, '-font', 'Consolas', '-pointsize', '22', '-kerning', '3',
    `label:${kicker.toUpperCase()}`, ')', '-gravity', 'northwest', '-geometry', '+80+78', '-composite',
    // title, wrapped to the card width
    '(', '-background', 'none', '-fill', INK, '-font', 'Georgia', '-pointsize', String(size),
    '-interline-spacing', '6', '-size', '1040x', `caption:${title}`, ')',
    '-gravity', 'west', '-geometry', '+80+10', '-composite',
    // rule and footer
    '-fill', '#2A2D33', '-draw', 'rectangle 80,528 1120,529',
    '(', '+size', '-background', 'none', '-fill', INK, '-font', 'Georgia', '-pointsize', '28', 'label:Zachary Ongeri', ')',
    '-gravity', 'southwest', '-geometry', '+80+52', '-composite',
    '(', '+size', '-background', 'none', '-fill', MUTED, '-font', 'Consolas', '-pointsize', '20', `label:${footer}`, ')',
    '-gravity', 'southeast', '-geometry', '+80+58', '-composite',
    '-quality', '88', path.join(outDir, file),
  ]);
  console.log('og card', file);
}

card('default.jpg', {
  kicker: 'AI systems architect · Commercial director',
  title: 'Systems that hold under scrutiny. Stories that move people.',
  footer: 'Nairobi · MNL Advocates LLP',
});

for (const name of fs.readdirSync(contentDir)) {
  if (!name.endsWith('.md') || name.toLowerCase() === 'readme.md') continue;
  const raw = fs.readFileSync(path.join(contentDir, name), 'utf8');
  const front = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!front) continue;
  const field = (key) => front[1].match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1].trim();
  const title = field('title');
  if (!title) continue;
  card(`${name.replace(/\.md$/, '')}.jpg`, {
    kicker: field('category') || 'Essay',
    title,
    footer: field('date') || 'Field notes',
  });
}
