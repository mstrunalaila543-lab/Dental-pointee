import { ArrowRight, HeartHandshake, Sparkles, ShieldCheck, UserCheck } from 'lucide-react';
import { CLINIC_ASSETS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onBookAppointment: () => void;
  onExploreServices: () => void;
}

const TRUST_FEATURES = [
  {
    icon: HeartHandshake,
    label: 'Patient-Centered Care',
  },
  {
    icon: Sparkles,
    label: 'Modern Treatment Techniques',
  },
  {
    icon: UserCheck,
    label: 'Experienced Dental Surgeon',
  },
  {
    icon: ShieldCheck,
    label: 'Comfortable Environment',
  },
];

export function HeroSection({ onBookAppointment, onExploreServices }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F2F9F8]"
      aria-label="Hero banner"
    >
      {/* Full-bleed background visual mirroring the reference composition */}
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[640px]">
        <div className="absolute inset-0">
          <SafeImage
            src={CLINIC_ASSETS.heroCare}
            alt="Illustrative dental care photograph of a gentle routine dental check-up"
            loading="eager"
            className="h-full w-full object-cover object-[72%_25%] sm:object-[68%_22%] lg:object-right"
            fallbackLabel="Gentle Dental Care"
          />
          {/* Measured soft gradient scrim so navy headline has effortless WCAG contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#F4FAFA] via-[#F4FAFA]/92 to-[#F4FAFA]/20 sm:via-[#F4FAFA]/82 lg:from-[#F4FAFA] lg:via-[#F4FAFA]/70 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F2F9F8]/90 via-[#F2F9F8]/35 to-transparent lg:h-24"
          />
        </div>

        {/* Hero text column */}
        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[1280px] flex-col justify-center px-5 pb-28 pt-14 sm:min-h-[600px] sm:px-8 sm:pb-32 lg:min-h-[640px] lg:pb-32 lg:pt-16">
          <div className="max-w-[600px]">
            <p className="mb-4 text-[12.5px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
              Your trusted dental care partner in Rajshahi
            </p>

            <h1 className="font-[Plus_Jakarta_Sans] text-[clamp(2.25rem,4.6vw,3.85rem)] font-bold leading-[1.09] tracking-[-0.028em] text-[#102C3A]">
              Your Smile Deserves{' '}
              <span className="text-[#087F83]">Gentle &amp; Expert</span>{' '}
              Dental Care.
            </h1>

            <p className="mt-5 max-w-[490px] text-[15.5px] leading-[1.68] text-[#253744] sm:text-[16.5px]">
              Experience personalized dental care with modern treatment
              techniques, advanced dental solutions, and compassionate attention
              at every visit.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookAppointment}
                className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-[#087F83] py-2 pl-6 pr-2.5 text-[14.5px] font-semibold text-white shadow-[0_8px_22px_rgba(8,127,131,0.22)] transition-colors duration-150 hover:bg-[#066568] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] cursor-pointer"
              >
                <span className="whitespace-nowrap">Book an Appointment</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#087F83] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-[14.5px] font-semibold text-[#102C3A] underline decoration-[#087F83]/40 underline-offset-4 transition-colors duration-150 hover:text-[#087F83] hover:decoration-[#087F83] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087F83] cursor-pointer"
              >
                <span className="whitespace-nowrap">Explore Our Services</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>

        {/* Floating Trust Features Bar overlapping bottom of hero photo */}
        <div className="relative z-20 mx-auto -mt-20 max-w-[1200px] px-5 pb-6 sm:px-8 lg:-mt-[58px] lg:pb-8">
          <div className="grid grid-cols-1 divide-y divide-[#E4EEED] rounded-2xl bg-white/95 px-4 py-3 shadow-[0_12px_36px_rgba(16,44,58,0.08)] backdrop-blur-sm sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-[#E4EEED] lg:py-5">
            {TRUST_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3.5 py-3 sm:px-4 sm:py-3.5 lg:justify-center lg:py-1"
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#087F83]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="text-[14px] font-semibold text-[#102C3A]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
