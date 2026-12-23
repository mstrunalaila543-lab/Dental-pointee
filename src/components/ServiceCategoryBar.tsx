import {
  Activity,
  Anchor,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import {
  SERVICE_CATEGORY_STRIP,
  type ServiceCategoryKey,
} from '../data/clinicData';

interface ServiceCategoryBarProps {
  activeCategory: ServiceCategoryKey;
  onSelectCategory: (category: Exclude<ServiceCategoryKey, 'All'>) => void;
}

const ICON_MAP = {
  stethoscope: Stethoscope,
  activity: Activity,
  scissors: Scissors,
  implant: Anchor,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export function ServiceCategoryBar({
  activeCategory,
  onSelectCategory,
}: ServiceCategoryBarProps) {
  return (
    <div className="border-b border-[#E0EBEA] bg-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div
          role="tablist"
          aria-label="Quick dental service categories"
          className="no-scrollbar flex items-stretch gap-2 overflow-x-auto lg:justify-between lg:gap-4"
        >
          {SERVICE_CATEGORY_STRIP.map((cat) => {
            const Icon = ICON_MAP[cat.iconKey];
            const isActive = activeCategory === cat.targetCategory;

            return (
              <button
                key={cat.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.targetCategory)}
                className={`group relative inline-flex min-h-[60px] shrink-0 items-center gap-2.5 whitespace-nowrap px-3.5 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#087F83] cursor-pointer ${
                  isActive
                    ? 'text-[#087F83] font-semibold'
                    : 'text-[#526775] hover:text-[#102C3A]'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#087F83]'
                      : 'text-[#6A818E] group-hover:text-[#087F83]'
                  }`}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>{cat.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-t-full bg-[#087F83]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
