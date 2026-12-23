import { useState } from 'react';
import {
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedLink, setPreparedLink] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !note.trim()) {
      setFormError('Please enter your name and question before sending.');
      setPreparedLink(null);
      return;
    }
    setFormError(null);
    const message = [
      `Hello ${CLINIC_INFO.name},`,
      `From: ${name.trim()}`,
      phoneOrEmail.trim() ? `Contact: ${phoneOrEmail.trim()}` : null,
      '',
      note.trim(),
    ]
      .filter((l): l is string => l !== null)
      .join('\n');

    setPreparedLink({
      whatsappUrl: buildWhatsAppUrl(message),
      mailtoUrl: `mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(
        `Inquiry from ${name.trim()}`
      )}&body=${encodeURIComponent(message)}`,
    });
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[600px]">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
            Contact &amp; Location
          </p>
          <h2 className="mt-2.5 font-[Plus_Jakarta_Sans] text-[clamp(1.9rem,3.1vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.022em] text-[#102C3A]">
            Let&apos;s Take Care of Your Smile.
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#526775]">
            Reach Dental Point &amp; Implant Centre directly for directions,
            treatment inquiries, or urgent dental guidance in Rajshahi.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Verified Contact Details & Map */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[18px] border border-[#E0EBEA] bg-[#F6FAFA] p-5 sm:col-span-2">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF4F1] text-[#087F83]">
                    <MapPin className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#526775]">
                      Clinic Address
                    </p>
                    <p className="mt-1 text-[15px] font-semibold leading-[1.55] text-[#102C3A]">
                      {CLINIC_INFO.address}
                    </p>
                    <a
                      href={CLINIC_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#087F83] hover:text-[#066568]"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="group flex items-start gap-3.5 rounded-[18px] border border-[#E0EBEA] bg-[#F6FAFA] p-5 transition-colors hover:border-[#087F83]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF4F1] text-[#087F83] transition-colors group-hover:bg-[#087F83] group-hover:text-white">
                  <Phone className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#526775]">
                    Phone
                  </p>
                  <p className="mt-1 text-[15px] font-bold text-[#102C3A] tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${CLINIC_INFO.name}, I would like to contact the clinic.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-[18px] border border-[#E0EBEA] bg-[#F6FAFA] p-5 transition-colors hover:border-[#087F83]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF4F1] text-[#087F83] transition-colors group-hover:bg-[#087F83] group-hover:text-white">
                  <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#526775]">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-[15px] font-bold text-[#102C3A] tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="group flex items-start gap-3.5 rounded-[18px] border border-[#E0EBEA] bg-[#F6FAFA] p-5 transition-colors hover:border-[#087F83]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF4F1] text-[#087F83] transition-colors group-hover:bg-[#087F83] group-hover:text-white">
                  <Mail className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#526775]">
                    Email
                  </p>
                  <p className="mt-1 truncate text-[14px] font-bold text-[#102C3A]">
                    {CLINIC_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-[18px] border border-[#E0EBEA] bg-[#F6FAFA] p-5 transition-colors hover:border-[#087F83]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF4F1] text-[#087F83] transition-colors group-hover:bg-[#087F83] group-hover:text-white">
                  <Instagram className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#526775]">
                    Instagram
                  </p>
                  <p className="mt-1 truncate text-[14px] font-bold text-[#102C3A]">
                    {CLINIC_INFO.instagramHandle}
                  </p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-[18px] border border-[#E0EBEA] bg-[#F6FAFA] p-5 transition-colors hover:border-[#087F83] sm:col-span-2"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF4F1] text-[#087F83] transition-colors group-hover:bg-[#087F83] group-hover:text-white">
                  <ExternalLink className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#526775]">
                    Facebook
                  </p>
                  <p className="mt-1 truncate text-[14px] font-bold text-[#102C3A]">
                    {CLINIC_INFO.facebookLabel}
                  </p>
                </div>
              </a>
            </div>

            {/* Embedded Google Map centered on Alokar Mor, Rajshahi */}
            <div className="relative overflow-hidden rounded-[20px] border border-[#E0EBEA] bg-[#EEF6F5] min-h-[260px] flex-1">
              <iframe
                title="Dental Point & Implant Centre location map in Alokar Mor, Rajshahi"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[260px] w-full border-0"
              />
            </div>
          </div>

          {/* Right: Quick Contact Form */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#E0EBEA] bg-[#F6FAFA] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-[Plus_Jakarta_Sans] text-[22px] font-bold text-[#102C3A]">
                Send a Quick Inquiry
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#526775]">
                Have a question about dental implants, root canal care, or
                visiting hours? Prepare your message below and send it via
                WhatsApp or email.
              </p>

              <form onSubmit={handleInquiry} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="cnt-name"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Your Name <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="cnt-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setPreparedLink(null);
                    }}
                    placeholder="Enter your name"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D6E4E2] bg-white px-4 text-[14.5px] text-[#102C3A] outline-none transition-colors focus:border-[#087F83]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cnt-contact"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Phone or Email <span className="font-normal text-[#647A87]">(optional)</span>
                  </label>
                  <input
                    id="cnt-contact"
                    type="text"
                    value={phoneOrEmail}
                    onChange={(e) => {
                      setPhoneOrEmail(e.target.value);
                      setPreparedLink(null);
                    }}
                    placeholder="How can we reach you?"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D6E4E2] bg-white px-4 text-[14.5px] text-[#102C3A] outline-none transition-colors focus:border-[#087F83]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cnt-note"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Your Question <span className="text-[#B42318]">*</span>
                  </label>
                  <textarea
                    id="cnt-note"
                    rows={4}
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value);
                      setPreparedLink(null);
                    }}
                    placeholder="Ask about treatments, directions, or availability..."
                    className="mt-1.5 w-full rounded-xl border border-[#D6E4E2] bg-white px-4 py-3 text-[14.5px] text-[#102C3A] outline-none transition-colors focus:border-[#087F83]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-[13px] font-medium text-[#B42318]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#102C3A] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#087F83] cursor-pointer"
                >
                  <Send className="h-4 w-4" strokeWidth={1.9} />
                  <span>Prepare Inquiry</span>
                </button>
              </form>

              {preparedLink && (
                <div className="mt-5 rounded-2xl border border-[#BFE0DC] bg-white p-4">
                  <p className="text-[13px] font-semibold text-[#102C3A]">
                    Choose how to send your message:
                  </p>
                  <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={preparedLink.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#087F83] px-4 text-[13.5px] font-semibold text-white hover:bg-[#066568]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={preparedLink.mailtoUrl}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#087F83] px-4 text-[13.5px] font-semibold text-[#087F83] hover:bg-[#F6FAFA]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email App</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-6 border-t border-[#DCE8E7] pt-4 text-[12.5px] text-[#526775]">
              Hours: {CLINIC_INFO.hours.days}, {CLINIC_INFO.hours.time}* · Friday: {CLINIC_INFO.hours.friday}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
