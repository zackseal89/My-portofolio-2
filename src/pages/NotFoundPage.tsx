/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="pt-36 pb-28 px-6 md:px-10 max-w-3xl mx-auto text-center space-y-6">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-muted">404</p>
      <h1 className="font-editorial text-4xl sm:text-5xl text-brand-dark">
        This page does not exist.
      </h1>
      <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
        The link you followed may have moved during the recent redesign. Head back to the main showcase or explore the archive.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-6 py-3 text-xs font-medium transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}
