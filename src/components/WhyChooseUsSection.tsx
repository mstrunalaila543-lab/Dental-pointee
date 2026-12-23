import {
  BadgeCheck,
  ClipboardCheck,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/clinicData';

const ICONS = [
  Stethoscope,
  Scale,
  ShieldCheck,
  ClipboardCheck,
  HeartHandshake,
  BadgeCheck,
  Sparkles,
];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial anchor */}
          <div className="lg:col-span-4">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
              Our Commitment
            </p>
            <h2 className="mt-3 font-[Plus_Jakarta_Sans] text-[clamp(1.85rem,3vw,2.45rem)] font-bold leading-[1.15] tracking-[-0.022em] text-[#102C3A]">
              Why Patients Choose Dental Point &amp; Implant Centre
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#526775]">
              Every appointment is structured around clear communication, strict
              hygiene protocols, and thoughtful clinical judgment — so you know
              exactly what your smile needs and why.
            </p>
          </div>

          {/* Right structured list with crisp hairline dividers (no repetitive shadowed box grid) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 border-t border-[#E0EBEA] sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <div
                    key={item.id}
                    className={`flex gap-4 border-b border-[#E0EBEA] py-6 ${
                      idx % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8 sm:border-l sm:border-l-[#E0EBEA]'
                    } ${idx === WHY_CHOOSE_US.length - 1 ? 'sm:col-span-2 sm:border-l-0 sm:pr-0' : ''}`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDF4F1] text-[#087F83]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[Plus_Jakarta_Sans] text-[16.5px] font-bold text-[#102C3A]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#526775]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
