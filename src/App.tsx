/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UIProvider } from './context/UIContext';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import WritingPage from './pages/WritingPage';
import ContactPage from './pages/ContactPage';
import ArticlePage from './pages/ArticlePage';
import MediaLibraryPage from './pages/MediaLibraryPage';
import NotFoundPage from './pages/NotFoundPage';
import {
  AboutSeo,
  BooksSeo,
  ContactSeo,
  HomeSeo,
  MediaSeo,
  NotFoundSeo,
  ProjectsSeo,
  ServicesSeo,
  WritingSeo,
} from './seo/pages';

/** Route table shared by the browser app and the build time prerender. */
export function AppRoutes() {
  return (
    <UIProvider>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<><HomeSeo /><HomePage /></>} />
          <Route path="media" element={<><MediaSeo /><MediaLibraryPage /></>} />
          <Route path="books" element={<><BooksSeo /><BooksPage /></>} />
          <Route path="about" element={<><AboutSeo /><AboutPage /></>} />
          <Route path="projects" element={<><ProjectsSeo /><ProjectsPage /></>} />
          <Route path="services" element={<><ServicesSeo /><ServicesPage /></>} />
          <Route path="writing" element={<><WritingSeo /><WritingPage /></>} />
          <Route path="writing/:slug" element={<ArticlePage />} />
          <Route path="contact" element={<><ContactSeo /><ContactPage /></>} />
          <Route path="*" element={<><NotFoundSeo /><NotFoundPage /></>} />
        </Route>
      </Routes>
    </UIProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
