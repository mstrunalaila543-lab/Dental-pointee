import { CLINIC_ASSETS, CLINIC_INFO } from '../data/clinicData';

interface ClinicLogoProps {
  variant?: 'dark' | 'light';
  showSubtitle?: boolean;
}

/**
 * Displays the official clinic logo image when configured in CLINIC_ASSETS.officialLogoUrl,
 * otherwise renders a clean bespoke vector mark + wordmark tailored for Dental Point & Implant Centre.
 */
export function ClinicLogo({ variant = 'dark', showSubtitle = false }: ClinicLogoProps) {
  const isLight = variant === 'light';

  if (CLINIC_ASSETS.officialLogoUrl) {
    return (
      <span
        className={`inline-flex items-center shrink-0 ${
          isLight ? 'rounded-xl bg-white px-3.5 py-2 shadow-sm' : ''
        }`}
      >
        <img
          src={CLINIC_ASSETS.officialLogoUrl}
          alt={CLINIC_INFO.name}
          className={`w-auto object-contain ${
            isLight ? 'h-9 sm:h-10' : 'h-10 sm:h-11'
          }`}
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={isLight ? 'rgba(221, 244, 241, 0.14)' : '#DDF4F1'}
        />
        <path
          d="M12.4 10.5C9.9 10.5 8.3 12.6 8.3 15.3C8.3 18.2 9.8 20.6 10.9 23.3C11.6 25 12.2 27.1 13.7 27.1C15.1 27.1 15.6 24.4 16.5 22.1C16.9 21.1 17.4 20.6 18 20.6C18.6 20.6 19.1 21.1 19.5 22.1C20.4 24.4 20.9 27.1 22.3 27.1C23.8 27.1 24.4 25 25.1 23.3C26.2 20.6 27.7 18.2 27.7 15.3C27.7 12.6 26.1 10.5 23.6 10.5C21.6 10.5 20.2 11.7 18.9 12.1C18.3 12.3 17.7 12.3 17.1 12.1C15.8 11.7 14.4 10.5 12.4 10.5Z"
          stroke={isLight ? '#DDF4F1' : '#087F83'}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle
          cx="18"
          cy="16.2"
          r="1.6"
          fill={isLight ? '#FFFFFF' : '#102C3A'}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-[Plus_Jakarta_Sans] text-[15px] font-bold tracking-tight sm:text-[16px] ${
            isLight ? 'text-white' : 'text-[#102C3A]'
          }`}
        >
          Dental Point <span className={isLight ? 'text-[#89DAD6]' : 'text-[#087F83]'}>&amp;</span> Implant Centre
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[11px] font-medium ${
              isLight ? 'text-[#B9D0D7]' : 'text-[#526775]'
            }`}
          >
            Alokar Mor, Rajshahi
          </span>
        )}
      </span>
    </span>
  );
}
