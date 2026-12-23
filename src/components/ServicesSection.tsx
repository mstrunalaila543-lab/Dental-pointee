import { useEffect, useState } from 'react';
import {
  Activity,
  Anchor,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  Layers,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  ALL_SERVICE_CATEGORIES,
  DENTAL_SERVICES,
  type DentalService,
  type ServiceCategoryKey,
} from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  activeCategory: ServiceCategoryKey;
  onCategoryChange: (category: ServiceCategoryKey) => void;
  onRequestService: (serviceName: string) => void;
  onContactInfo: () => void;
}

const CATEGORY_ICON_MAP: Record<Exclude<ServiceCategoryKey, 'All'>, typeof Stethoscope> = {
  'General Dentistry': Stethoscope,
  Endodontics: Activity,
  'Oral Surgery': Scissors,
  'Dental Implants': Anchor,
  Prosthetics: Layers,
  'Cosmetic Dentistry': Sparkles,
  'Preventive Dentistry': ShieldCheck,
  'Emergency Dental Care': HeartPulse,
};

export function ServicesSection({
  activeCategory,
  onCategoryChange,
  onRequestService,
  onContactInfo,
}: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  const filteredServices =
    activeCategory === 'All'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((s) => s.category === activeCategory);

  const featuredWithImages = filteredServices.filter((s) => Boolean(s.image));
  const regularServices = filteredServices.filter((s) => !s.image);

  // When viewing a specific category with no image cards, show all cards in a balanced clean grid
  const useTwoTierLayout = featuredWithImages.length > 0 && regularServices.length > 0;

  return (
    <section id="services" className="bg-[#F6FAFA] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[600px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
              Our Services
            </p>
            <h2 className="mt-2.5 font-[Plus_Jakarta_Sans] text-[clamp(1.85rem,3vw,2.55rem)] font-bold leading-[1.15] tracking-[-0.022em] text-[#102C3A]">
              Comprehensive Dental Care Under One Roof
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#526775]">
              Explore 17 clinical treatments across general, restorative,
              surgical, implant, cosmetic, preventive, and urgent dental care.
            </p>
          </div>

          <button
            type="button"
            onClick={onContactInfo}
            className="inline-flex min-h-[46px] shrink-0 self-start items-center gap-2 rounded-full border border-[#087F83] bg-white px-5 text-[13.5px] font-semibold text-[#087F83] transition-colors duration-150 hover:bg-[#087F83] hover:text-white lg:self-auto cursor-pointer"
          >
            <span className="whitespace-nowrap">Contact Us for Treatment Information</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter dental treatments by specialty"
          className="no-scrollbar mt-10 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {ALL_SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? DENTAL_SERVICES.length
                : DENTAL_SERVICES.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[13.5px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] ${
                  isActive
                    ? 'bg-[#102C3A] text-white'
                    : 'border border-[#DCE8E7] bg-white text-[#253744] hover:border-[#087F83] hover:text-[#087F83]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[12px] tabular-nums ${
                    isActive ? 'text-[#A8D7D4]' : 'text-[#6A818E]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Editorial Photo Service Cards */}
        {featuredWithImages.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredWithImages.map((service) => {
              const Icon = CATEGORY_ICON_MAP[service.category];
              return (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E0EBEA] bg-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF4F3]">
                    {service.image && (
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt ?? service.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackLabel={service.name}
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[#087F83]">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                      <span>{service.category}</span>
                      <span aria-hidden="true" className="text-[#B4CAC8]">
                        ·
                      </span>
                      <span className="tabular-nums text-[#647A87]">{service.number}</span>
                    </div>

                    <h3 className="mt-2.5 font-[Plus_Jakarta_Sans] text-[19px] font-bold leading-snug text-[#102C3A]">
                      {service.name}
                    </h3>

                    <p className="mt-2.5 flex-1 text-[14px] leading-[1.65] text-[#526775]">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#EDF3F2] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#087F83] transition-colors hover:text-[#066568] cursor-pointer"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestService(service.name)}
                        className="text-[12.5px] font-medium text-[#526775] underline decoration-[#C5D8D6] underline-offset-4 transition-colors hover:text-[#102C3A] hover:decoration-[#087F83] cursor-pointer"
                      >
                        Request
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Structured Scannable Directory for Remaining Treatments */}
        {regularServices.length > 0 && (
          <div className={useTwoTierLayout ? 'mt-12' : 'mt-8'}>
            {useTwoTierLayout && (
              <div className="mb-5 flex items-center justify-between border-b border-[#DCE8E7] pb-3">
                <h3 className="font-[Plus_Jakarta_Sans] text-[17px] font-bold text-[#102C3A]">
                  Additional Dental Treatments
                </h3>
                <span className="text-[12.5px] font-medium text-[#647A87] tabular-nums">
                  {regularServices.length} treatments
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-x-8 gap-y-0 border-t border-[#DCE8E7] md:grid-cols-2 lg:grid-cols-3 lg:border-t-0">
              {regularServices.map((service) => {
                const Icon = CATEGORY_ICON_MAP[service.category];
                return (
                  <article
                    key={service.id}
                    className="flex flex-col border-b border-[#DCE8E7] py-6 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[#087F83]">
                      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                      <span>{service.category}</span>
                      <span aria-hidden="true" className="text-[#B4CAC8]">
                        ·
                      </span>
                      <span className="tabular-nums text-[#647A87]">{service.number}</span>
                    </div>

                    <h3 className="mt-2 font-[Plus_Jakarta_Sans] text-[17.5px] font-bold leading-snug text-[#102C3A]">
                      {service.name}
                    </h3>

                    <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-[#526775]">
                      {service.shortDescription}
                    </p>

                    <div className="mt-4 flex items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#087F83] transition-colors hover:text-[#066568] cursor-pointer"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestService(service.name)}
                        className="text-[13px] font-medium text-[#526775] hover:text-[#102C3A] cursor-pointer"
                      >
                        Book Visit
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102C3A]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E0EBEA] text-[#253744] transition-colors hover:bg-[#F6FAFA] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#087F83]">
              {selectedService.category} · {selectedService.number}
            </p>
            <h3
              id="service-modal-title"
              className="mt-2 pr-10 font-[Plus_Jakarta_Sans] text-[24px] font-bold leading-tight text-[#102C3A]"
            >
              {selectedService.name}
            </h3>

            {selectedService.image && (
              <div className="mt-5 overflow-hidden rounded-[16px] bg-[#EEF8F7]">
                <SafeImage
                  src={selectedService.image}
                  alt={selectedService.imageAlt ?? selectedService.name}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}

            <p className="mt-5 text-[15px] leading-[1.7] text-[#253744]">
              {selectedService.detailDescription}
            </p>

            <div className="mt-6 rounded-[16px] bg-[#F6FAFA] p-5">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#526775]">
                What to Expect
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] text-[#253744]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#087F83]"
                      strokeWidth={1.9}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const name = selectedService.name;
                  setSelectedService(null);
                  onRequestService(name);
                }}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#087F83] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#066568] cursor-pointer"
              >
                <span>Request This Treatment</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#DCE8E7] px-5 text-[14px] font-semibold text-[#253744] transition-colors hover:bg-[#F6FAFA] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
