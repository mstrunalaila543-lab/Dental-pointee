import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, Maximize2, X } from 'lucide-react';
import { CLINIC_GALLERY } from '../data/clinicData';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % CLINIC_GALLERY.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + CLINIC_GALLERY.length) % CLINIC_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? CLINIC_GALLERY[activeIndex] : null;

  return (
    <section id="gallery" className="bg-[#F6FAFA] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[560px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.11em] text-[#087F83]">
              Clinic Gallery
            </p>
            <h2 className="mt-2.5 font-[Plus_Jakarta_Sans] text-[clamp(1.85rem,3vw,2.45rem)] font-bold leading-[1.15] tracking-[-0.022em] text-[#102C3A]">
              Treatment Environment &amp; Care Preview
            </h2>
          </div>

          <p className="inline-flex max-w-[440px] items-start gap-2 rounded-xl border border-[#DCE8E7] bg-white px-4 py-2.5 text-[12.5px] leading-[1.5] text-[#526775]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#087F83]" strokeWidth={1.8} aria-hidden="true" />
            <span>
              Illustrative dental photography is shown temporarily and does not
              represent actual premises photos of Dental Point &amp; Implant Centre.
            </span>
          </p>
        </div>

        {/* Balanced asymmetric bento gallery */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
          {CLINIC_GALLERY.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View larger image: ${item.title}`}
              className={`group relative overflow-hidden rounded-[20px] bg-[#E5F2F1] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] cursor-pointer ${
                item.span ?? ''
              } ${idx === 0 ? 'min-h-[300px] md:min-h-[420px]' : 'aspect-[4/3] md:aspect-auto md:min-h-[202px]'}`}
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                fallbackLabel={item.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#102C3A]/80 via-[#102C3A]/15 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-95"
              />
              <div className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#102C3A] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="text-[11.5px] font-medium text-[#CBEAE6]">
                  {item.category}
                </span>
                <h3 className="mt-0.5 font-[Plus_Jakarta_Sans] text-[16px] font-semibold text-white">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C212C]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-[920px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between text-white">
              <span className="text-[13px] font-medium text-[#CBEAE6] tabular-nums">
                {activeIndex + 1} / {CLINIC_GALLERY.length} · {activeItem.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-[20px] bg-[#102C3A]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[70vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + CLINIC_GALLERY.length) %
                      CLINIC_GALLERY.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#102C3A]/75 text-white transition-colors hover:bg-[#087F83] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % CLINIC_GALLERY.length)
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#102C3A]/75 text-white transition-colors hover:bg-[#087F83] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 text-center">
              <h3 className="font-[Plus_Jakarta_Sans] text-[18px] font-semibold text-white">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#C5D8DD]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
