import { useEffect, useState } from 'react';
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
import { ParallaxLayer } from './Parallax';
import { Reveal } from './Reveal';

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
      'Every piece passes a 14-point structural check before quilted blanket wrapping and scheduled white-glove delivery.',
    image: IMAGES.factoryDispatch,
    alt: 'Quality inspection and dispatch bay showing completed walnut sofas, fluted beds, and teak dining sets being wrapped for workshop dispatch',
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
    metric: '3-Year Warranty',
    detail: 'Structural timber & mortise-and-tenon joinery guarantee',
  },
];

export function AboutManufacturingSection({
  onOpenCustomCraft,
  onShowToast,
}: AboutManufacturingSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = WORKSHOP_SLIDES[activeIndex];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nextSlide = WORKSHOP_SLIDES[(activeIndex + 1) % WORKSHOP_SLIDES.length];
    if (!nextSlide) return;
    const img = new window.Image();
    img.decoding = 'async';
    img.src = nextSlide.image;
  }, [activeIndex]);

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
      className="cv-auto relative overflow-hidden py-8 sm:py-12 lg:py-16 bg-[#FAF9F7] border-t border-[#E6E2DA] font-redhat"
    >
      {/* Subtle Background Woodworking Blueprint Sketches with Parallax Depth */}
      <ParallaxLayer speed={-0.14} maxOffset={24} className="pointer-events-none absolute hidden lg:block -left-2 top-[10%]">
        <MalletSketchSvg className="h-28 w-28 -rotate-[18deg] text-[#244237]/[0.09]" />
      </ParallaxLayer>
      <ParallaxLayer speed={0.12} maxOffset={22} className="pointer-events-none absolute hidden xl:block left-[4%] bottom-[12%]">
        <HandSawSketchSvg className="h-16 w-28 -rotate-[8deg] text-[#9A7B4F]/[0.12]" />
      </ParallaxLayer>
      <ParallaxLayer speed={-0.12} maxOffset={22} className="pointer-events-none absolute hidden lg:block right-[3%] top-[12%]">
        <WoodChiselSketchSvg className="h-24 w-11 -rotate-[12deg] text-[#244237]/[0.09]" />
      </ParallaxLayer>
      <ParallaxLayer speed={0.14} maxOffset={24} className="pointer-events-none absolute hidden lg:block right-[2%] bottom-[16%]">
        <CarpenterSquareSketchSvg className="h-24 w-24 rotate-[8deg] text-[#244237]/[0.09]" />
      </ParallaxLayer>
      <WoodClampSketchSvg className="pointer-events-none absolute hidden 2xl:block left-[1.5%] top-[44%] h-24 w-[4.5rem] rotate-[6deg] text-[#244237]/[0.08]" />
      <WoodRaspSketchSvg className="pointer-events-none absolute hidden 2xl:block right-[2.5%] top-[46%] h-16 w-8 -rotate-[14deg] text-[#9A7B4F]/[0.11]" />

      <Reveal className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Row: Title, Subtitle & Direct Factory Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-5 mb-5 sm:mb-7 lg:mb-8">
          <div>
            <h2 className="font-redhat text-[21px] sm:text-[32px] font-bold tracking-tight text-[#1A1D1B] leading-[1.18]">
              Inside Our Manufacturing Unit
            </h2>
            <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[15.5px] text-[#5C635F] max-w-2xl leading-[1.5]">
              Built directly on our own workshop floor — zero middlemen, kiln-seasoned solid
              timber, and custom sizes and finishes made to order.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenCustomCraft('Workshop Custom Order')}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#1A1D1B] hover:bg-[#244237] text-white text-xs sm:text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white hover:bg-[#F2EFEA] text-[#1A1D1B] border border-[#DDD8CE] text-xs sm:text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <WhatsAppSvg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#244237]" />
              WhatsApp Factory
            </a>
          </div>
        </div>

        {/* Main Full-Width Documentary Stage */}
        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#1A1D1B] aspect-[16/10] sm:aspect-[16/8.6] lg:aspect-[16/7.8] shadow-[0_14px_36px_rgba(26,29,27,0.10)]">
          <ResilientImage
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlide.alt}
            className="aswan-fade-in w-full h-full object-cover object-center"
          />

          {/* Subtle Bottom Contrast Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
          />

          {/* Left Navigation Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous workshop photo"
            className="absolute left-2.5 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/92 hover:bg-white text-[#1A1D1B] shadow-[0_4px_16px_rgba(0,0,0,0.22)] flex items-center justify-center transition-all duration-150 cursor-pointer"
          >
            <ChevronLeftSvg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next workshop photo"
            className="absolute right-2.5 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/92 hover:bg-white text-[#1A1D1B] shadow-[0_4px_16px_rgba(0,0,0,0.22)] flex items-center justify-center transition-all duration-150 cursor-pointer"
          >
            <ChevronRightSvg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </button>

          {/* Bottom Stage Title & Compact Slide Counter */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-3.5 sm:px-7 pb-3 sm:pb-6 flex items-end justify-between gap-3">
            <div className="max-w-xl">
              <h3 className="font-redhat text-[18px] sm:text-[26px] lg:text-[30px] font-bold text-white leading-tight tracking-tight">
                {currentSlide.stageTitle}
              </h3>
              <p className="hidden sm:block mt-1 text-[13.5px] lg:text-[14.5px] text-white/85 leading-snug">
                {currentSlide.caption}
              </p>
            </div>

            {/* Compact Slide Counter */}
            <span className="text-[11.5px] sm:text-[13.5px] font-semibold tracking-wider text-white/95 bg-black/35 sm:bg-black/25 backdrop-blur-xs px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full tabular-nums shrink-0">
              {formatCounter(activeIndex)}
            </span>
          </div>
        </div>

        {/* Single-Row 5-Column Pure-Image Thumbnail Strip */}
        <div
          className="mt-2.5 sm:mt-4 grid grid-cols-5 gap-1.5 sm:gap-3"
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
                aria-label={`${slide.thumbLabel}: ${slide.stageTitle}`}
                title={slide.thumbLabel}
                onClick={() => setActiveIndex(idx)}
                className={`group relative aspect-[16/10] rounded-lg sm:rounded-xl overflow-hidden bg-[#EFECE6] border-2 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244237] ${
                  isActive
                    ? 'border-[#244237] ring-2 ring-[#244237]/25 shadow-xs'
                    : 'border-transparent hover:border-[#B8B1A5] opacity-80 hover:opacity-100'
                }`}
              >
                <ResilientImage
                  src={slide.image}
                  alt={slide.thumbLabel}
                  className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
                    isActive ? 'scale-[1.02]' : 'group-hover:scale-[1.04]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Quiet Quantitative Proof Row */}
        <div className="mt-5 pt-5 sm:mt-8 sm:pt-7 border-t border-[#E6E2DA] grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {WORKSHOP_FACTS.map((fact) => (
            <div key={fact.metric}>
              <p className="text-[15px] sm:text-[19px] font-bold text-[#1A1D1B] tabular-nums">
                {fact.metric}
              </p>
              <p className="mt-0.5 sm:mt-1 text-[11.5px] sm:text-[13px] text-[#5C635F] leading-[1.4]">
                {fact.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
