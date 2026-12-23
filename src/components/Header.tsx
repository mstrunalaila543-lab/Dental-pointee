import { useEffect, useState } from 'react';
import { Calendar, Menu, MessageCircle, X } from 'lucide-react';
import { ClinicLogo } from './ClinicLogo';
import { buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'dentist', label: 'Our Dentist' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact' },
];

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_INFO.name}, I would like to inquire about a dental appointment.`
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E0EBEA] bg-white/95 backdrop-blur-md shadow-[0_2px_16px_rgba(16,44,58,0.05)]'
          : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087F83] rounded-md"
          aria-label="Dental Point & Implant Centre Home"
        >
          <ClinicLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 xl:gap-2 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`whitespace-nowrap shrink-0 rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] ${
                  isActive
                    ? 'bg-[#DDF4F1] text-[#087F83] font-semibold'
                    : 'text-[#253744] hover:text-[#087F83]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 shrink-0 lg:flex">
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message on WhatsApp"
            title="WhatsApp Appointment Shortcut"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCEAE8] bg-white text-[#087F83] transition-colors duration-150 hover:border-[#087F83] hover:bg-[#DDF4F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83]"
          >
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </a>
          <button
            type="button"
            onClick={() => handleNavClick('appointment')}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#087F83] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#066568] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] cursor-pointer"
          >
            <span>Book Appointment</span>
            <Calendar className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E0EBEA] text-[#102C3A] transition-colors hover:bg-[#F6FAFA] lg:hidden cursor-pointer"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="border-t border-[#E0EBEA] bg-white px-5 pb-6 pt-3 shadow-[0_12px_28px_rgba(16,44,58,0.08)] lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DDF4F1] text-[#087F83] font-semibold'
                      : 'text-[#253744] hover:bg-[#F6FAFA]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E0EBEA] pt-4">
            <button
              type="button"
              onClick={() => handleNavClick('appointment')}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#087F83] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#066568] cursor-pointer"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.8} />
              <span>Book Appointment</span>
            </button>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#087F83] bg-white px-5 text-[14px] font-semibold text-[#087F83] transition-colors hover:bg-[#F6FAFA]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              <span>WhatsApp: {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
