import { ExternalLink, MessageSquareQuote } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicData';

export function TestimonialsSection() {
  const feedbackWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_INFO.name}, I would like to share feedback about my dental visit.`
  );

  return (
    <section id="testimonials" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="rounded-[24px] border border-[#E0EBEA] bg-[#F6FAFA] p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
                Patient Feedback
              </p>
              <h2 className="mt-2.5 font-[Plus_Jakarta_Sans] text-[clamp(1.7rem,2.6vw,2.2rem)] font-bold leading-tight tracking-[-0.02em] text-[#102C3A]">
                Verified Patient Reviews Coming Soon
              </h2>
              <p className="mt-3 max-w-[600px] text-[15px] leading-[1.7] text-[#526775]">
                We value genuine trust over fabricated ratings. Verified patient
                stories and reviews from our Google Business Profile will be
                published here directly once approved by the clinic — with no
                invented quotes or unverified star counts.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#087F83] px-6 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#066568] sm:w-auto"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.9} />
              </a>
              <a
                href={feedbackWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#DCE8E7] bg-white px-6 text-[13.5px] font-semibold text-[#253744] transition-colors duration-150 hover:border-[#087F83] hover:text-[#087F83] sm:w-auto"
              >
                <MessageSquareQuote className="h-4 w-4" strokeWidth={1.8} />
                <span>Share Visit Feedback</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
