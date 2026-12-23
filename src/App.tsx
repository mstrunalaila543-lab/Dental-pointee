/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServiceCategoryBar } from './components/ServiceCategoryBar';
import { AboutSection } from './components/AboutSection';
import { DentistSection } from './components/DentistSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  type ServiceCategoryKey,
} from './data/clinicData';

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'dentist',
  'services',
  'why-choose-us',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeServiceCategory, setActiveServiceCategory] =
    useState<ServiceCategoryKey>('All');
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceCategoryAndScroll = (category: string) => {
    setActiveServiceCategory(category as ServiceCategoryKey);
    scrollToSection('services');
  };

  const handleRequestSpecificService = (serviceName: string) => {
    setPreselectedService(serviceName);
    scrollToSection('appointment');
  };

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_INFO.name}, I would like to book or ask about a dental appointment.`
  );

  return (
    <div className="min-h-screen bg-white text-[#253744]">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection
          onBookAppointment={() => scrollToSection('appointment')}
          onExploreServices={() => scrollToSection('services')}
        />

        <ServiceCategoryBar
          activeCategory={activeServiceCategory}
          onSelectCategory={(cat) => handleSelectServiceCategoryAndScroll(cat)}
        />

        <AboutSection onLearnMore={() => scrollToSection('dentist')} />

        <DentistSection
          onBookAppointment={() => scrollToSection('appointment')}
        />

        <ServicesSection
          activeCategory={activeServiceCategory}
          onCategoryChange={setActiveServiceCategory}
          onRequestService={handleRequestSpecificService}
          onContactInfo={() => scrollToSection('contact')}
        />

        <WhyChooseUsSection />

        <GallerySection />

        <TestimonialsSection />

        <AppointmentSection preselectedService={preselectedService} />

        <ContactSection />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectServiceCategory={handleSelectServiceCategoryAndScroll}
      />

      {/* Compact WhatsApp quick-action button (well within mobile sticky height budget) */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp for appointment"
        title="WhatsApp Dental Point & Implant Centre"
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#087F83] text-white shadow-[0_8px_24px_rgba(8,127,131,0.34)] transition-transform duration-150 hover:scale-105 hover:bg-[#066568] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102C3A] sm:h-13 sm:w-auto sm:gap-2 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2} />
        <span className="hidden text-[13.5px] font-semibold whitespace-nowrap sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
