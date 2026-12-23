import { ArrowRight, Award, CheckCircle2, ClipboardList, GraduationCap, MapPin } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_VALUES } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onLearnMore: () => void;
}

const FACTUAL_HIGHLIGHTS = [
  {
    icon: Award,
    value: '11+ Years',
    label: 'Clinical Experience',
  },
  {
    icon: ClipboardList,
    value: '2.3K+',
    label: 'Dental Services',
  },
  {
    icon: GraduationCap,
    value: 'BDS, PGT',
    label: 'DU & DDCH Trained',
  },
  {
    icon: MapPin,
    value: 'Alokar Mor',
    label: 'Rajshahi, Bangladesh',
  },
];

export function AboutSection({ onLearnMore }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: About copy + clinic values */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
              About Dental Point
            </p>
            <h2 className="mt-3 font-[Plus_Jakarta_Sans] text-[clamp(1.85rem,3vw,2.55rem)] font-bold leading-[1.15] tracking-[-0.022em] text-[#102C3A]">
              Personalized Dental Care with{' '}
              <span className="text-[#087F83]">Compassion</span>, Precision &amp;
              Modern Techniques.
            </h2>
            <p className="mt-5 max-w-[540px] text-[15.5px] leading-[1.7] text-[#253744]">
              Dental Point &amp; Implant Centre is committed to providing
              ethical, evidence-based, and patient-centered dental care in a
              comfortable and welcoming environment at Alokar Mor, Rajshahi.
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CLINIC_VALUES.map((value) => (
                <li
                  key={value}
                  className="flex items-start gap-2.5 text-[14.5px] font-medium text-[#253744]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#087F83]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>{value}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={onLearnMore}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#087F83] bg-white px-6 text-[14px] font-semibold text-[#087F83] transition-colors duration-150 hover:bg-[#087F83] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] cursor-pointer"
              >
                <span>Learn More About Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </button>
            </div>
          </div>

          {/* Right column: Bright rounded consultation photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-[24px] bg-[#EEF8F7]">
              <SafeImage
                src={CLINIC_ASSETS.aboutConsultation}
                alt="Illustrative dental consultation photo showing calm communication between dentist and patient"
                className="h-full min-h-[320px] w-full object-cover lg:min-h-[420px]"
                fallbackLabel="Patient Consultation"
              />
            </div>
            <p className="mt-2.5 text-right text-[12px] text-[#647A87]">
              Illustrative dental care photograph — replace with official clinic media anytime.
            </p>
          </div>
        </div>

        {/* Factual Clinic Snapshot Strip (replaces fabricated ratings/patient counts from reference) */}
        <div className="mt-16 border-y border-[#E0EBEA] py-9 lg:mt-20">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {FACTUAL_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#DDF4F1] text-[#087F83]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-[Plus_Jakarta_Sans] text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#102C3A] tabular-nums sm:text-[25px]">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-[13px] font-medium text-[#526775]">
                      {item.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
