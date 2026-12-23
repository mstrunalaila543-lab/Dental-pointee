import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  DENTAL_SERVICES,
  PREFERRED_TIME_SLOTS,
} from '../data/clinicData';

interface AppointmentSectionProps {
  preselectedService: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60 * 1000);
  return local.toISOString().split('T')[0];
}

export function AppointmentSection({
  preselectedService,
}: AppointmentSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    service: preselectedService || DENTAL_SERVICES[0].name,
    date: '',
    time: PREFERRED_TIME_SLOTS[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedRequest, setPreparedRequest] = useState<{
    whatsappUrl: string;
    summaryText: string;
    isFridayWarning: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setPreparedRequest(null);
    }
  }, [preselectedService]);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedRequest) {
      setPreparedRequest(null);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter the patient’s full name.';
    }

    const digits = values.phone.replace(/[^\d+]/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid phone number (e.g., +8801717888816).';
    }

    if (values.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());
      if (!emailOk) {
        next.email = 'Please enter a valid email address or leave this field blank.';
      }
    }

    if (!values.service) {
      next.service = 'Please select a dental service.';
    }

    if (!values.date) {
      next.date = 'Please choose a preferred appointment date.';
    } else if (values.date < getTodayIso()) {
      next.date = 'Please choose today or a future date.';
    }

    if (!values.time) {
      next.time = 'Please choose a preferred time window.';
    }

    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedRequest(null);
      return;
    }

    const selectedDateObj = new Date(`${values.date}T12:00:00`);
    const isFriday = selectedDateObj.getDay() === 5;
    const formattedDate = selectedDateObj.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const lines = [
      `Hello ${CLINIC_INFO.name},`,
      'I would like to request an appointment (subject to clinic confirmation):',
      '',
      `Patient Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.email.trim() ? `Email: ${values.email.trim()}` : null,
      `Service: ${values.service}`,
      `Preferred Date: ${formattedDate}`,
      `Preferred Time: ${values.time}`,
      values.message.trim() ? `Note: ${values.message.trim()}` : null,
      '',
      'Please let me know available slots to confirm this visit. Thank you.',
    ].filter((line): line is string => line !== null);

    const summaryText = lines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(summaryText);

    setPreparedRequest({
      whatsappUrl,
      summaryText,
      isFridayWarning: isFriday,
    });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!preparedRequest) return;
    try {
      await navigator.clipboard.writeText(preparedRequest.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="appointment"
      className="bg-[#EEF7F6] py-20 lg:py-24"
      aria-labelledby="appointment-heading"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Opening Hours & Request Notice */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
                Book Your Visit
              </p>
              <h2
                id="appointment-heading"
                className="mt-2.5 font-[Plus_Jakarta_Sans] text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.022em] text-[#102C3A]"
              >
                Request an Appointment via WhatsApp
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#253744]">
                Fill in your preferred treatment and visiting time. Your request
                is formatted into a ready-to-send WhatsApp message to our clinic
                desk ({CLINIC_INFO.phoneDisplay}) so our team can confirm your
                exact slot.
              </p>
            </div>

            {/* Clinic Opening Hours Card */}
            <div className="rounded-[22px] bg-white p-6 shadow-[0_8px_28px_rgba(16,44,58,0.05)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DDF4F1] text-[#087F83]">
                  <Clock className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="font-[Plus_Jakarta_Sans] text-[18px] font-bold text-[#102C3A]">
                  Clinic Opening Hours
                </h3>
              </div>

              <div className="mt-5 divide-y divide-[#E7F0EF] text-[14.5px]">
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-semibold text-[#102C3A]">
                    {CLINIC_INFO.hours.days}
                  </span>
                  <span className="font-bold text-[#087F83] tabular-nums whitespace-nowrap">
                    {CLINIC_INFO.hours.time}*
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-medium text-[#526775]">Friday</span>
                  <span className="font-semibold text-[#253744]">
                    {CLINIC_INFO.hours.friday}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#FFF8EB] px-3.5 py-3 text-[12.5px] leading-[1.5] text-[#7A4B00]">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B46E00]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  *Closing time notice: {CLINIC_INFO.hours.discrepancyNote}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-[#E7F0EF] pt-5">
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DCE8E7] bg-white px-4 text-[13.5px] font-semibold text-[#102C3A] transition-colors hover:border-[#087F83] hover:text-[#087F83]"
                >
                  <Phone className="h-4 w-4 text-[#087F83]" strokeWidth={1.85} />
                  <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${CLINIC_INFO.name}, I would like to ask about today’s appointment availability.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#DDF4F1] px-4 text-[13.5px] font-semibold text-[#087F83] transition-colors hover:bg-[#087F83] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.85} />
                  <span>Quick WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Appointment Request Form */}
          <div className="rounded-[24px] bg-white p-6 shadow-[0_12px_36px_rgba(16,44,58,0.06)] sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="apt-name"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Patient Name <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="apt-name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter full name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'apt-name-err' : undefined}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAFCFC] px-4 text-[14.5px] text-[#102C3A] outline-none transition-colors focus:border-[#087F83] focus:bg-white ${
                      errors.name ? 'border-[#D92D20]' : 'border-[#D6E4E2]'
                    }`}
                  />
                  {errors.name && (
                    <p id="apt-name-err" className="mt-1 text-[12.5px] text-[#B42318]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apt-phone"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Phone Number <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="apt-phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+880 17XX-XXXXXX"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'apt-phone-err' : undefined}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAFCFC] px-4 text-[14.5px] text-[#102C3A] tabular-nums outline-none transition-colors focus:border-[#087F83] focus:bg-white ${
                      errors.phone ? 'border-[#D92D20]' : 'border-[#D6E4E2]'
                    }`}
                  />
                  {errors.phone && (
                    <p id="apt-phone-err" className="mt-1 text-[12.5px] text-[#B42318]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="apt-email"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Email <span className="font-normal text-[#647A87]">(optional)</span>
                  </label>
                  <input
                    id="apt-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="name@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'apt-email-err' : undefined}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAFCFC] px-4 text-[14.5px] text-[#102C3A] outline-none transition-colors focus:border-[#087F83] focus:bg-white ${
                      errors.email ? 'border-[#D92D20]' : 'border-[#D6E4E2]'
                    }`}
                  />
                  {errors.email && (
                    <p id="apt-email-err" className="mt-1 text-[12.5px] text-[#B42318]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apt-service"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Select Dental Service <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="apt-service"
                    value={values.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAFCFC] px-3.5 text-[14.5px] text-[#102C3A] outline-none transition-colors focus:border-[#087F83] focus:bg-white ${
                      errors.service ? 'border-[#D92D20]' : 'border-[#D6E4E2]'
                    }`}
                  >
                    {DENTAL_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.name}>
                        {svc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="apt-date"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Preferred Appointment Date <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    id="apt-date"
                    type="date"
                    required
                    min={getTodayIso()}
                    value={values.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'apt-date-err' : undefined}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAFCFC] px-4 text-[14.5px] text-[#102C3A] tabular-nums outline-none transition-colors focus:border-[#087F83] focus:bg-white ${
                      errors.date ? 'border-[#D92D20]' : 'border-[#D6E4E2]'
                    }`}
                  />
                  {errors.date && (
                    <p id="apt-date-err" className="mt-1 text-[12.5px] text-[#B42318]">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apt-time"
                    className="block text-[13.5px] font-semibold text-[#102C3A]"
                  >
                    Preferred Appointment Time <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="apt-time"
                    value={values.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D6E4E2] bg-[#FAFCFC] px-3.5 text-[14.5px] text-[#102C3A] outline-none transition-colors focus:border-[#087F83] focus:bg-white"
                  >
                    {PREFERRED_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="apt-message"
                  className="block text-[13.5px] font-semibold text-[#102C3A]"
                >
                  Message <span className="font-normal text-[#647A87]">(optional)</span>
                </label>
                <textarea
                  id="apt-message"
                  rows={3}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share symptoms, tooth sensitivity, or questions for Dr. Biswarup Mukherjee..."
                  className="mt-1.5 w-full rounded-xl border border-[#D6E4E2] bg-[#FAFCFC] px-4 py-3 text-[14.5px] text-[#102C3A] outline-none transition-colors focus:border-[#087F83] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#087F83] px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#066568] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] cursor-pointer"
              >
                <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.9} />
                <span>Request Appointment</span>
              </button>

              <p className="text-center text-[12.5px] text-[#526775]">
                Submitting prepares your request for WhatsApp — appointments are
                only confirmed once our clinic responds.
              </p>
            </form>

            {/* Honest WhatsApp handoff panel — no fake confirmation */}
            {preparedRequest && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-[18px] border border-[#BFE0DC] bg-[#F3FAF9] p-5"
              >
                <p className="text-[14px] font-bold text-[#102C3A]">
                  Your appointment request is ready to send — not yet confirmed.
                </p>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#253744]">
                  Click below to open WhatsApp with all your details prefilled
                  for {CLINIC_INFO.phoneDisplay}. Our clinic will reply to
                  confirm your exact appointment time.
                </p>

                {preparedRequest.isFridayWarning && (
                  <p className="mt-3 flex items-start gap-2 rounded-lg bg-[#FFF8EB] px-3 py-2 text-[12.5px] text-[#7A4B00]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B46E00]" />
                    <span>
                      Note: The clinic is closed on Fridays. You can still send
                      this message to ask for the nearest Saturday–Thursday slot.
                    </span>
                  </p>
                )}

                <pre className="mt-3 max-h-[160px] overflow-auto whitespace-pre-wrap rounded-xl border border-[#DCE8E7] bg-white p-3.5 font-sans text-[12.5px] leading-[1.55] text-[#253744]">
                  {preparedRequest.summaryText}
                </pre>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={preparedRequest.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#087F83] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#066568]"
                  >
                    <span>Send via WhatsApp</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#C8DEDB] bg-white px-4 text-[13.5px] font-semibold text-[#102C3A] transition-colors hover:border-[#087F83] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#087F83]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#526775]" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
