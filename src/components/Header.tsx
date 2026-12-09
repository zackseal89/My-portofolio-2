/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useUI } from '../context/UIContext';

interface NavItem {
  label: string;
  to: string;
  anchor?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Commercial Studio', to: '/', anchor: 'film-studio' },
  { label: 'Media Library', to: '/media' },
  { label: 'Work', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Writing', to: '/writing' },
  { label: 'About', to: '/about' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openContact, theme, toggleTheme } = useUI();
  const location = useLocation();
  const navigate = useNavigate();

  // On the home page the header floats over the showreel until the reel scrolls away.
  const isHome = location.pathname === '/';
  const [pastReel, setPastReel] = useState(false);
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setPastReel(window.scrollY > window.innerHeight - 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);
  const overReel = isHome && !pastReel && !mobileOpen;

  const handleNavClick = (item: NavItem) => {
    setMobileOpen(false);
    if (item.anchor) {
      if (location.pathname === '/') {
        document.getElementById(item.anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate('/');
        setTimeout(() => {
          document.getElementById(item.anchor!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 140);
      }
      return;
    }
    navigate(item.to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 border-b transition-colors duration-300 ${
        overReel
          ? 'on-film bg-transparent border-transparent'
          : 'bg-brand-bg/85 backdrop-blur-md border-brand-line'
      }`}
      id="main-nav"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Wordmark */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-baseline gap-3 text-brand-dark focus-visible:outline-offset-4"
          id="nav-logo"
        >
          <span className="font-editorial text-[21px] md:text-[23px] font-medium tracking-[-0.02em] group-hover:text-brand-accent transition-colors">
            Zachary Ongeri
          </span>
          <span className="hidden xl:inline-block font-mono text-[10px] tracking-[0.08em] uppercase text-brand-muted">
            Systems · Direction
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = !item.anchor && location.pathname === item.to;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`text-[13px] tracking-[-0.01em] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-brand-dark font-semibold'
                    : 'text-brand-muted hover:text-brand-dark font-medium'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="h-9 w-9 rounded-full border border-brand-line hover:border-brand-line-strong text-brand-muted hover:text-brand-dark flex items-center justify-center transition-colors cursor-pointer"
            id="theme-toggle-btn"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            onClick={() => openContact()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-4 py-2 text-[12.5px] font-medium tracking-[-0.01em] transition-colors cursor-pointer"
            id="nav-cta-btn"
          >
            <span>Book a Call</span>
            <ArrowUpRight size={13} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden h-9 w-9 rounded-full border border-brand-line text-brand-dark flex items-center justify-center cursor-pointer"
            id="nav-mobile-menu-btn"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t border-brand-line bg-brand-bg px-6 py-6 space-y-5 shadow-lg"
          id="mobile-nav-drawer"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="text-left py-2.5 text-base font-medium text-brand-dark hover:text-brand-accent border-b border-brand-line/70 last:border-0 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/books"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-base font-medium text-brand-muted hover:text-brand-accent transition-colors"
            >
              Reading Room
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openContact();
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-dark text-brand-bg py-3 text-sm font-medium cursor-pointer"
          >
            <span>Book a Strategy or Creative Call</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      )}
    </header>
  );
}
