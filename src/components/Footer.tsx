import { ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectServiceCategory: (category: string) => void;
}

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'dentist', label: 'Our Dentist' },
  { id: 'services', label: 'Services' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'gallery', label: 'Clinic Gallery' },
  { id: 'appointment', label: 'Book Appointment' },
  { id: 'contact', label: 'Contact' },
];

const FOOTER_SERVICES = [
  { label: 'Dental Check-up & Scaling', category: 'General Dentistry' },
  { label: 'Root Canal Treatment (RCT)', category: 'Endodontics' },
  { label: 'Wisdom Tooth & Oral Surgery', category: 'Oral Surgery' },
  { label: 'Dental Implants', category: 'Dental Implants' },
  { label: 'Crowns, Bridges & Dentures', category: 'Prosthetics' },
  { label: 'Teeth Whitening & Smile Care', category: 'Cosmetic Dentistry' },
  { label: "Children's & Preventive Care", category: 'Preventive Dentistry' },
  { label: 'Emergency Dental Care', category: 'Emergency Dental Care' },
];

export function Footer({ onNavigate, onSelectServiceCategory }: FooterProps) {
  return (
    <footer className="bg-[#102C3A] text-[#D8E5E9]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Clinic Brand Column */}
          <div className="lg:col-span-4">
            <ClinicLogo variant="light" showSubtitle />
            <p className="mt-5 max-w-[340px] text-[14px] leading-[1.7] text-[#B8CCD2]">
              Ethical, evidence-based, and patient-centered dental care and
              implantology in Rajshahi led by Dr. Biswarup Mukherjee (BDS, PGT).
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-[13px] font-medium text-white transition-colors hover:border-[#89DAD6] hover:text-[#89DAD6]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-[13px] font-medium text-white transition-colors hover:border-[#89DAD6] hover:text-[#89DAD6]"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-[13px] font-medium text-white transition-colors hover:border-[#89DAD6] hover:text-[#89DAD6]"
              >
                <span>Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[Plus_Jakarta_Sans] text-[14.5px] font-bold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#B8CCD2] transition-colors hover:text-[#89DAD6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dental Services */}
          <div className="lg:col-span-3">
            <h3 className="font-[Plus_Jakarta_Sans] text-[14.5px] font-bold text-white">
              Dental Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {FOOTER_SERVICES.map((svc) => (
                <li key={svc.label}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceCategory(svc.category)}
                    className="text-left text-[#B8CCD2] transition-colors hover:text-[#89DAD6] cursor-pointer"
                  >
                    {svc.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-[Plus_Jakarta_Sans] text-[14.5px] font-bold text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-[13.5px] leading-[1.6] text-[#B8CCD2]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#89DAD6]" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#89DAD6]" />
                  <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${CLINIC_INFO.name}, I would like to inquire about dental services.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#89DAD6]" />
                  <span>WhatsApp: {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-center gap-2.5 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#89DAD6]" />
                  <span>{CLINIC_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-7 text-[13px] text-[#9EB7C0] sm:flex-row sm:items-center">
          <p>© 2026 Dental Point &amp; Implant Centre. All Rights Reserved.</p>
          <p>
            {CLINIC_INFO.hours.days}: {CLINIC_INFO.hours.time}* · Friday: Closed
          </p>
        </div>
      </div>
    </footer>
  );
}
