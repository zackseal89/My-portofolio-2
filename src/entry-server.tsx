/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { PROFILE } from './data';
import { loadWritingPieces } from './lib/writing';
import { SeoCollectorContext, type ResolvedSeo } from './seo/Seo';
import { SITE_NAME, SITE_URL, articlePath } from './seo/site';

/** Renders one route to HTML plus the head metadata its page declared. */
export function render(url: string): { html: string; seo: ResolvedSeo | null } {
  const collector: { current: ResolvedSeo | null } = { current: null };
  const html = renderToString(
    <StrictMode>
      <SeoCollectorContext.Provider value={collector}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SeoCollectorContext.Provider>
    </StrictMode>,
  );
  return { html, seo: collector.current };
}

export const STATIC_ROUTES = ['/', '/projects', '/services', '/media', '/writing', '/books', '/about', '/contact'];

export const site = { url: SITE_URL, name: SITE_NAME, profile: PROFILE };
export const pieces = loadWritingPieces().map((piece) => ({ ...piece, path: articlePath(piece.slug) }));
