/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CASE_STUDIES } from '../data';
import { CaseStudy } from '../types';

export type Theme = 'dark' | 'light';

interface UIContextValue {
  theme: Theme;
  toggleTheme: () => void;
  isContactOpen: boolean;
  contactDefaultType: string;
  openContact: (defaultType?: string) => void;
  closeContact: () => void;
  selectedCaseStudy: CaseStudy | null;
  openCaseStudy: (id: string) => void;
  closeCaseStudy: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredOverride(): Theme | null {
  try {
    const val = localStorage.getItem('color-scheme');
    if (val === 'dark' || val === 'light') return val;
  } catch {
    // Storage blocked
  }
  return null;
}

function syncColorSchemeMeta(override: Theme | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = override ?? 'light dark';
  }
  if (override) {
    document.documentElement.dataset.theme = override;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function UIProvider({ children }: { children: ReactNode }) {
  // Start from fixed values so the prerendered HTML and the first client render match;
  // the real preference is read right after mount. Colours never flash because the
  // inline script in index.html has already set the color-scheme meta.
  const [override, setOverride] = useState<Theme | null>(null);
  const [systemTheme, setSystemTheme] = useState<Theme>('light');
  const [ready, setReady] = useState(false);

  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactDefaultType, setContactDefaultType] = useState('Brand Commercial / Product Ad');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const resolvedTheme: Theme = override ?? systemTheme;

  useEffect(() => {
    setOverride(getStoredOverride());
    setSystemTheme(getSystemTheme());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) syncColorSchemeMeta(override);
  }, [override, ready]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        setOverride(e.newValue === 'dark' || e.newValue === 'light' ? e.newValue : null);
      }
    };

    mq.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      mq.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Two-state OS-respecting toggle (Modern Web Guidance dark-mode-toggle pattern)
  const toggleTheme = () => {
    const target: Theme = resolvedTheme === 'dark' ? 'light' : 'dark';
    const currentSystem = getSystemTheme();
    try {
      if (target === currentSystem) {
        localStorage.removeItem('color-scheme');
        setOverride(null);
      } else {
        localStorage.setItem('color-scheme', target);
        setOverride(target);
      }
    } catch {
      setOverride(target);
    }
  };

  const openContact = (defaultType?: string) => {
    if (defaultType) setContactDefaultType(defaultType);
    setIsContactOpen(true);
  };

  const openCaseStudy = (id: string) => {
    const study = CASE_STUDIES.find((s) => s.id === id);
    if (study) setSelectedCaseStudy(study);
  };

  const value: UIContextValue = {
    theme: resolvedTheme,
    toggleTheme,
    isContactOpen,
    contactDefaultType,
    openContact,
    closeContact: () => setIsContactOpen(false),
    selectedCaseStudy,
    openCaseStudy,
    closeCaseStudy: () => setSelectedCaseStudy(null),
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within a UIProvider');
  return ctx;
}
