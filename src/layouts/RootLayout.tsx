/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CaseStudyModal from '../components/CaseStudyModal';
import ContactDialog from '../components/ContactDialog';
import ScrollManager from '../components/ScrollManager';
import { useUI } from '../context/UIContext';

export default function RootLayout() {
  const { isContactOpen, contactDefaultType, closeContact, selectedCaseStudy, closeCaseStudy } = useUI();

  return (
    <div
      className="min-h-screen bg-brand-bg text-brand-dark flex flex-col justify-between selection:bg-brand-accent selection:text-white transition-colors duration-300 relative"
      id="app-root"
    >
      <ScrollManager />
      <Header />

      <main className="flex-1 w-full flex flex-col relative">
        <Outlet />
      </main>

      <Footer />

      <CaseStudyModal project={selectedCaseStudy} onClose={closeCaseStudy} />
      <ContactDialog
        isOpen={isContactOpen}
        defaultProjectType={contactDefaultType}
        onClose={closeContact}
      />
    </div>
  );
}
