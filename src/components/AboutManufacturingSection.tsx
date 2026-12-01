import { useState } from 'react';
import { Palette } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import {
  CarpenterSquareSketchSvg,
  ChevronLeftSvg,
  ChevronRightSvg,
  HandSawSketchSvg,
  MalletSketchSvg,
  WhatsAppSvg,
  WoodChiselSketchSvg,
  WoodClampSketchSvg,
  WoodRaspSketchSvg,
} from './AtelierSvgs';
import { ResilientImage } from './ResilientImage';

interface AboutManufacturingSectionProps {
  onOpenCustomCraft: (prefillLabel?: string) => void;
  onShowToast: (message: string) => void;
}

interface WorkshopSlide {
  id: string;
  thumbLabel: string;
  stageTitle: string;
  caption: string;
  image: string;
  alt: string;
}

const WORKSHOP_SLIDES: WorkshopSlide[] = [
  {
    id: 'overview',
    thumbLabel: 'Facility Overview',
    stageTitle: 'Workshop Floor',
    caption:
      '24,000 sq. ft. dedicated solid-wood manufacturing floor with in-house timber seasoning and assembly bays.',
    image: IMAGES.factoryOverview,
    alt: 'Wide view of the Aswan Furniture solid-wood manufacturing workshop floor with artisans crafting beds, dining tables, and cane sideboards',
  },
  {
    id: 'joinery',
    thumbLabel: 'Carpentry & Joinery',
    stageTitle: 'Mortise & Fluting',
    caption:
      'Master woodworkers hand-planing seasoned Sheesham planks and precision-fitting mortise-and-tenon joinery.',
    image: IMAGES.factoryJoinery,
    alt: 'Two Indian master carpenters fitting solid Sheesham mortise-and-tenon joinery and hand-planing a fluted headboard on a timber workbench',
  },
  {
    id: 'tailoring',
    thumbLabel: 'Cutting & Tailoring',
    stageTitle: 'Tailoring',
    caption:
      'In-house pattern cutting and heavy-duty stitching for ivory bouclé, pure linen, and 40-density HR foam cushions.',
    image: IMAGES.factoryTailoring,
    alt: 'Artisans measuring and cutting ivory bouclé upholstery fabric on a cutting table inside the furniture tailoring floor',
  },
  {
    id: 'polishing',
    thumbLabel: 'Polishing & Cane',
    stageTitle: 'Hand Finishing',
    caption:
      'Three-coat low-VOC satin teak oil rubbed by hand alongside tightly woven natural Assam rattan cane panels.',
    image: IMAGES.factoryPolishing,
    alt: 'Furniture craftsmen hand-rubbing matte teak oil finish onto a solid Sheesham and woven rattan cane sideboard cabinet',
  },
  {
    id: 'dispatch',
    thumbLabel: 'Ready Lineup',
    stageTitle: 'Inspection & Dispatch',
    caption:
      'Every piece passes a 14-point structural check before quilted blanket wrapping and Pan-India white-glove delivery.',
    image: IMAGES.factoryDispatch,
    alt: 'Quality inspection and dispatch bay showing completed walnut sofas, fluted beds, and teak dining sets being wrapped for Pan-India delivery',
  },
];

const WORKSHOP_FACTS = [
  {
    metric: '24,000 sq. ft.',
    detail: 'Own solid-wood manufacturing floor in Jodhpur & Hyderabad',
  },
  {
    metric: '10–12% Moisture',
    detail: 'Kiln-seasoned Indian Sheesham, Burma-grade Teak & Walnut',
  },
  {
    metric: 'Zero Middlemen',
    detail: 'Workshop-direct pricing with pre-dispatch build photos',
  },
  {
    metric: '5-Year Warranty',
    detail: 'Structural timber & mortise-and-tenon joinery guarantee',
  },
];

export function AboutManufacturingSection({
  onOpenCustomCraft,
  onShowToast,
}: AboutManufacturingSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = WORKSHOP_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? WORKSHOP_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === WORKSHOP_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const formatCounter = (index: number) =>
    `${String(index + 1).padStart(2, '0')} / ${String(WORKSHOP_SLIDES.length).padStart(2, '0')}`;

  return (
    <section
      id="about"
      className="relative overflow-hidden py-14 lg:py-20 bg-[#FAF9F7] border-t border-[#E6E2DA] font-redhat"
    >
      {/* Subtle Background Woodworking Blueprint Sketches */}
      <MalletSketchSvg className="pointer-events-none absolute hidden lg:block -left-2 top-[10%] h-28 w-28 -rotate-[18deg] text-[#244237]/[0.09]" />
      <HandSawSketchSvg className="pointer-events-none absolute hidden xl:block left-[4%] bottom-[12%] h-16 w-28 -rotate-[8deg] text-[#9A7B4F]/[0.12]" />
      <WoodChiselSketchSvg className="pointer-events-none absolute hidden lg:block right-[3%] top-[12%] h-24 w-11 -rotate-[12deg] text-[#244237]/[0.09]" />
      <CarpenterSquareSketchSvg className="pointer-events-none absolute hidden lg:block right-[2%] bottom-[16%] h-24 w-24 rotate-[8deg] text-[#244237]/[0.09]" />
      <WoodClampSketchSvg className="pointer-events-none absolute hidden 2xl:block left-[1.5%] top-[44%] h-24 w-[4.5rem] rotate-[6deg] text-[#244237]/[0.08]" />
      <WoodRaspSketchSvg className="pointer-events-none absolute hidden 2xl:block right-[2.5%] top-[46%] h-16 w-8 -rotate-[14deg] text-[#9A7B4F]/[0.11]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Row: Title, Subtitle & Direct Factory Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7 lg:mb-8">
          <div>
            <h2 className="font-redhat text-[26px] sm:text-[34px] font-bold tracking-tight text-[#1A1D1B] leading-[1.18]">
              Inside Our Manufacturing Unit
            </h2>
            <p className="mt-2 text-[14.5px] sm:text-[15.5px] text-[#5C635F] max-w-2xl leading-[1.55]">
              Built directly on our own workshop floor — zero middlemen, kiln-seasoned solid
              timber, and custom sizes and finishes made to order.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenCustomCraft('Workshop Custom Order')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1A1D1B] hover:bg-[#244237] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Palette className="w-4 h-4" />
              Custom Order
            </button>
            <a
              href="https://wa.me/917075485430?text=Hello%20Aswan%20Workshop%2C%20I%20would%20like%20to%20enquire%20about%20a%20custom%20order%20or%20workshop%20video%20tour."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                onShowToast(
                  'Workshop Floor Desk: Call or WhatsApp +91 70754 85430 (Mon–Sat, 9 AM – 7 PM) for live workshop video tours.'
                )
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#F2EFEA] text-[#1A1D1B] border border-[#DDD8CE] text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <WhatsAppSvg className="w-4 h-4 text-[#244237]" />
              WhatsApp Factory
            </a>
          </div>
        </div>

        {/* Main Full-Width Documentary Stage */}
        <div className="relative rounded-2xl overflow-hidden bg-[#1A1D1B] aspect-[16/10] sm:aspect-[16/8.6] lg:aspect-[16/7.8] shadow-[0_14px_36px_rgba(26,29,27,0.10)]">
          <ResilientImage
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlide.alt}
            className="w-full h-full object-cover object-center transition-opacity duration-300"
          />

          {/* Measured Bottom Contrast Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          />

          {/* Left Navigation Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous workshop photo"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-[#1A1D1B] shadow-[0_4px_16px_rgba(0,0,0,0.22)] flex items-center justify-center transition-all duration-150 cursor-pointer"
          >
            <ChevronLeftSvg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next workshop photo"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-[#1A1D1B] shadow-[0_4px_16px_rgba(0,0,0,0.22)] flex items-center justify-center transition-all duration-150 cursor-pointer"
          >
            <ChevronRightSvg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </button>

          {/* Bottom Stage Caption, Progress Dots & Counter */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-4 sm:px-7 pb-4 sm:pb-6 flex items-end justify-between gap-4">
            <div className="max-w-xl">
              <h3 className="font-redhat text-[20px] sm:text-[26px] lg:text-[30px] font-bold text-white leading-tight tracking-tight">
                {currentSlide.stageTitle}
              </h3>
              <p className="hidden sm:block mt-1 text-[13.5px] lg:text-[14.5px] text-white/85 leading-snug">
                {currentSlide.caption}
              </p>
            </div>

            {/* Center Progress Indicators */}
            <div
              className="hidden md:flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2 bottom-6"
              role="tablist"
              aria-label="Select workshop stage photo"
            >
              {WORKSHOP_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${slide.thumbLabel}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#E0A458]'
                        : 'w-1.5 bg-white/55 hover:bg-white/90'
                    }`}
                  />
                );
              })}
            </div>

            {/* Slide Counter */}
            <span className="text-[13px] sm:text-[14px] font-semibold tracking-wider text-white/95 tabular-nums shrink-0">
              {formatCounter(activeIndex)}
            </span>
          </div>
        </div>

        {/* 5-Thumbnail Filmstrip Row */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
          {WORKSHOP_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={isActive ? 'true' : undefined}
                className={`group text-left rounded-xl overflow-hidden bg-white border transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'border-[#244237] ring-1 ring-[#244237] shadow-xs'
                    : 'border-[#E6E2DA] hover:border-[#B8B1A5]'
                }`}
              >
                <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden">
                  <ResilientImage
                    src={slide.image}
                    alt={slide.thumbLabel}
                    className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
                      isActive ? 'scale-[1.02]' : 'group-hover:scale-[1.04]'
                    }`}
                  />
                </div>
                <div className="px-3 py-2">
                  <span
                    className={`block text-[12.5px] leading-[18px] truncate transition-colors ${
                      isActive
                        ? 'text-[#244237] font-semibold'
                        : 'text-[#4E5551] group-hover:text-[#1A1D1B] font-medium'
                    }`}
                  >
                    {slide.thumbLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quiet Quantitative Proof Row */}
        <div className="mt-8 pt-7 border-t border-[#E6E2DA] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKSHOP_FACTS.map((fact) => (
            <div key={fact.metric}>
              <p className="text-[17px] sm:text-[19px] font-bold text-[#1A1D1B] tabular-nums">
                {fact.metric}
              </p>
              <p className="mt-1 text-[13px] text-[#5C635F] leading-[1.45]">
                {fact.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
