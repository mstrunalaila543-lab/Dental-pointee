import { AlertCircle, ArrowRight, BadgeCheck, Clock, GraduationCap, MapPin } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, DENTIST_PROFILE } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface DentistSectionProps {
  onBookAppointment: () => void;
}

export function DentistSection({ onBookAppointment }: DentistSectionProps) {
  return (
    <section id="dentist" className="bg-white pb-20 lg:pb-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Asymmetric split directly inspired by the attached reference screenshot */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Primary Dentist Card */}
          <div className="overflow-hidden rounded-[24px] border border-[#E0EBEA] bg-[#F6FAFA] lg:col-span-8">
            <div className="grid h-full grid-cols-1 md:grid-cols-12">
              {/* Official portrait slot for Dr. Biswarup Mukherjee */}
              <div className="flex flex-col bg-white p-4 pb-0 md:col-span-5 md:p-5 md:pr-0">
                {CLINIC_ASSETS.dentistPortraitUrl ? (
                  <div className="relative h-[400px] w-full overflow-hidden rounded-[18px] border border-[#E6EFEE] bg-[#F5F8F8] sm:h-[460px] md:h-full md:min-h-[460px]">
                    <SafeImage
                      src={CLINIC_ASSETS.dentistPortraitUrl}
                      alt={`Official portrait of ${DENTIST_PROFILE.name}, Chief Consultant & Owner`}
                      className="h-full w-full object-cover object-[50%_12%]"
                      fallbackLabel={DENTIST_PROFILE.name}
                    />
                  </div>
                ) : (
                  <div className="relative flex min-h-[290px] flex-1 flex-col items-center justify-between bg-gradient-to-b from-[#102C3A] via-[#133A4B] to-[#087F83] p-8 text-center text-white md:min-h-full">
                    <div className="w-full text-left text-[11.5px] font-medium tracking-[0.06em] text-[#B7DDD9] uppercase">
                      Chief Consultant
                    </div>

                    <div className="my-6 flex flex-col items-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/25 bg-white/10 font-[Plus_Jakarta_Sans] text-[38px] font-bold tracking-tight text-white">
                        {DENTIST_PROFILE.initials}
                      </div>
                      <p className="mt-5 font-[Plus_Jakarta_Sans] text-[18px] font-semibold text-white">
                        {DENTIST_PROFILE.name}
                      </p>
                      <p className="mt-1 text-[13px] text-[#CBEAE6]">
                        BDS (DU) · PGT (DDCH)
                      </p>
                    </div>

                    <p className="w-full rounded-lg bg-white/10 px-3 py-2 text-[11.5px] leading-relaxed text-[#D8F0ED]">
                      Official portrait reserved for verified clinic photo upload.
                    </p>
                  </div>
                )}
              </div>

              {/* Qualifications & Clinical Focus */}
              <div className="flex flex-col justify-between bg-white p-7 sm:p-8 md:col-span-7">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
                    Our Dentist
                  </p>
                  <h2 className="mt-2 font-[Plus_Jakarta_Sans] text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#102C3A] sm:text-[28px]">
                    {DENTIST_PROFILE.name}
                  </h2>
                  <p className="mt-1 text-[14px] font-medium text-[#526775]">
                    {DENTIST_PROFILE.title}, {DENTIST_PROFILE.clinic}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {DENTIST_PROFILE.qualifications.map((qual) => (
                      <li
                        key={qual}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#253744]"
                      >
                        {qual.startsWith('BDS') || qual.startsWith('PGT') ? (
                          <GraduationCap
                            className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#087F83]"
                            strokeWidth={1.85}
                            aria-hidden="true"
                          />
                        ) : (
                          <BadgeCheck
                            className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#087F83]"
                            strokeWidth={1.85}
                            aria-hidden="true"
                          />
                        )}
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-[#E6EFEE] pt-4">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#526775]">
                      Clinical Areas of Interest
                    </p>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#253744]">
                      {DENTIST_PROFILE.interests.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={onBookAppointment}
                    className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#087F83] py-2 pl-6 pr-2 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#066568] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] cursor-pointer"
                  >
                    <span>Book an Appointment</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#087F83] transition-transform duration-150 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" strokeWidth={2.1} />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Highlight Card: Clinic Suite + Opening Hours overlay mirroring reference layout */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#E0EBEA] bg-[#F6FAFA] p-6 lg:col-span-4">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="font-[Plus_Jakarta_Sans] text-[18px] font-bold text-[#102C3A]">
                Clinic &amp; Visiting Hours
              </h3>
              <Clock className="h-5 w-5 shrink-0 text-[#087F83]" strokeWidth={1.8} aria-hidden="true" />
            </div>

            <div className="relative flex-1 overflow-hidden rounded-[18px] bg-[#E3F0EE]">
              <SafeImage
                src={CLINIC_ASSETS.treatmentSuite}
                alt="Illustrative modern dental treatment room"
                className="h-[220px] w-full object-cover lg:h-[260px]"
                fallbackLabel="Treatment Suite"
              />
            </div>

            <div className="relative z-10 -mt-10 mx-2 rounded-[16px] bg-white p-5 shadow-[0_8px_24px_rgba(16,44,58,0.07)]">
              <div className="flex items-baseline justify-between gap-3 border-b border-[#E8F0EF] pb-3">
                <span className="text-[13px] font-semibold text-[#102C3A]">
                  {CLINIC_INFO.hours.days}
                </span>
                <span className="text-[13px] font-bold text-[#087F83] tabular-nums whitespace-nowrap">
                  {CLINIC_INFO.hours.time}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-3 pt-3">
                <span className="text-[13px] font-medium text-[#526775]">
                  Friday
                </span>
                <span className="text-[13px] font-semibold text-[#253744]">
                  {CLINIC_INFO.hours.friday}
                </span>
              </div>

              <div className="mt-3.5 flex items-start gap-2 rounded-lg bg-[#FFF8EB] px-3 py-2 text-[11.5px] leading-[1.45] text-[#7A4B00]">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B46E00]" strokeWidth={2} aria-hidden="true" />
                <span>
                  Provisional closing time (10:00 PM vs. 9:00 PM on original Home page) — confirm before publishing.
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[#526775]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#087F83]" strokeWidth={1.8} aria-hidden="true" />
                <span className="truncate">{CLINIC_INFO.addressShort}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
