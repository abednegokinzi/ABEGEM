/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { AutomationSection } from './components/AutomationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { VideoProductionSection } from './components/VideoProductionSection';
import { WhyAbegemSection } from './components/WhyAbegemSection';
import { WritingCommunicationSection } from './components/WritingCommunicationSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#03060E] text-slate-100">
      <a href="#contenu-principal" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#D4AF37] focus:text-[#03060E] focus:font-semibold">Aller au contenu principal</a>
      <Navbar />
      <main id="contenu-principal" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <VideoProductionSection />
        <WritingCommunicationSection />
        <AutomationSection />
        <WhyAbegemSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
