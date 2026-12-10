import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { HERO_SLIDES, type RoomCategory } from '../data/catalog';
import {
  CarpenterSquareSketchSvg,
  ChevronLeftSvg,
  ChevronRightSvg,
  HandPlaneSketchSvg,
  HandSawSketchSvg,
  HandshakeSvg,
  HeadsetSvg,
  MalletSketchSvg,
  SealCheckSvg,
  TimberPlankSketchSvg,
} from './AtelierSvgs';
import { ParallaxLayer } from './Parallax';
import { smoothScrollToElement } from '../lib/smoothScroll';

interface HeroSectionProps {
  onExploreCategory: (category: RoomCategory | 'All') => void;
  onExploreNewLaunches?: () => void;
  onOpenCustomCraft?: () => void;
}

const INITIAL_SALE_SECONDS = 6 * 86400 + 15 * 3600 + 42 * 60 + 36;

const TRUST_HIGHLIGHTS = [
  { icon: SealCheckSvg, label: 'Written Product Warranty' },
  { icon: Clock, label: 'Pre-Dispatch Cancellation' },
  { icon: HandshakeSvg, label: 'Official Transparent Pricing' },
  { icon: HeadsetSvg, label: 'Dedicated Support (48h Grievance)' },
] as const;

export function HeroSection({ onExploreCategory }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SALE_SECONDS);
  const [isSlideLoaded, setIsSlideLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const countdown = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_SALE_SECONDS));
    }, 1000);
    return () => window.clearInterval(countdown);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  const pad2 = (n: number) => String(n).padStart(2, '0');

  const currentSlide = HERO_SLIDES[activeIndex];

  // Preload next carousel slide for the active viewport width
  useEffect(() => {
    const nextSlide = HERO_SLIDES[(activeIndex + 1) % HERO_SLIDES.length];
    if (!nextSlide || typeof window === 'undefined') return;
    const width = window.innerWidth;
    const nextSrc =
      width < 640
        ? nextSlide.mobileImage
        : width < 1024
        ? nextSlide.tabletImage
        : nextSlide.desktopImage;
    const preloader = new window.Image();
    preloader.decoding = 'async';
    preloader.src = nextSrc;
  }, [activeIndex]);

  useEffect(() => {
    setIsSlideLoaded(false);
  }, [activeIndex]);

  const markLoadedIfComplete = (node: HTMLImageElement | null) => {
    if (node && node.complete && node.naturalWidth > 0) {
      setIsSlideLoaded(true);
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleBannerClick = () => {
    onExploreCategory(currentSlide.targetCategory);
    smoothScrollToElement('catalog');
  };

  const handleOfferClick = () => {
    onExploreCategory('All');
    smoothScrollToElement('catalog');
  };

  return (
    <section id="top" className="pt-2 pb-5 sm:pt-4 sm:pb-8">
      <div className="max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-10 xl:px-12 space-y-2 sm:space-y-3">
        {/* Unified Hero Banner + Attached Promotional Ribbon */}
        <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-[#E6E2DA] bg-[#F4F1EA]">
          {/* Art-Directed Responsive Hero Banner */}
          <div className="relative w-full aspect-[3/4] max-h-[440px] sm:aspect-[16/9] sm:max-h-none lg:aspect-auto lg:h-[450px] xl:h-[495px] 2xl:h-[535px] overflow-hidden bg-[#F4F1EA] group">
            {!isSlideLoaded && (
              <div
                aria-hidden="true"
                className="aswan-skeleton absolute inset-0 z-0"
              />
            )}

            <ParallaxLayer speed={0.14} maxOffset={24} scale={1.06} className="w-full h-full">
              {/* Mobile Portrait Banner (< 640px) */}
              <img
                ref={markLoadedIfComplete}
                key={`mobile-${currentSlide.id}`}
                src={currentSlide.mobileImage}
                alt={currentSlide.title}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onLoad={() => setIsSlideLoaded(true)}
                onError={() => setIsSlideLoaded(true)}
                className="block sm:hidden relative z-[1] w-full h-full object-cover object-center cursor-pointer transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />

              {/* Tablet 16:9 Banner (640px - 1023px) */}
              <img
                ref={markLoadedIfComplete}
                key={`tablet-${currentSlide.id}`}
                src={currentSlide.tabletImage}
                alt={currentSlide.title}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onLoad={() => setIsSlideLoaded(true)}
                onError={() => setIsSlideLoaded(true)}
                className="hidden sm:block lg:hidden relative z-[1] w-full h-full object-cover object-center cursor-pointer transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />

              {/* Desktop Distant Wide-Angle Panoramic Banner (>= 1024px) */}
              <img
                ref={markLoadedIfComplete}
                key={`desktop-${currentSlide.id}`}
                src={currentSlide.desktopImage}
                alt={currentSlide.title}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onLoad={() => setIsSlideLoaded(true)}
                onError={() => setIsSlideLoaded(true)}
                className="hidden lg:block relative z-[1] w-full h-full object-cover object-[center_52%] cursor-pointer transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />
            </ParallaxLayer>

            {/* Full-banner click area for seamless navigation to featured collection */}
            <button
              type="button"
              onClick={handleBannerClick}
              aria-label={`Explore ${currentSlide.title}`}
              className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px]"
            />

            {/* Carousel Prev / Next Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-2.5 right-2.5 sm:left-5 sm:right-5 z-20 flex items-center justify-between pointer-events-none">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured collection"
                className="pointer-events-auto w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/88 hover:bg-white text-[#1A1D1B] flex items-center justify-center shadow-sm border border-[#E6E2DA]/80 transition-all duration-150 cursor-pointer"
              >
                <ChevronLeftSvg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured collection"
                className="pointer-events-auto w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/88 hover:bg-white text-[#1A1D1B] flex items-center justify-center shadow-sm border border-[#E6E2DA]/80 transition-all duration-150 cursor-pointer"
              >
                <ChevronRightSvg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>
            </div>

            {/* Minimal Bottom Slide Indicator Dots */}
            <div
              className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-xs"
              role="tablist"
              aria-label="Hero slides"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex ? 'w-8 bg-white' : 'w-2 bg-white/60 hover:bg-white/90'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Attached Promotional Offer Ribbon (Sale Countdown · No-Cost EMI · Buy More Save More) */}
          <div className="relative overflow-hidden bg-[#FAF2EA] border-t border-[#E8DDD1] px-3 sm:px-6 lg:px-10 py-2.5 sm:py-4">
            {/* Subtle Woodworking Line-Art Accents */}
            <MalletSketchSvg className="pointer-events-none hidden sm:block absolute left-[1%] top-1/2 -translate-y-1/2 h-14 w-14 -rotate-[18deg] text-[#244237]/[0.09]" />
            <TimberPlankSketchSvg className="pointer-events-none hidden xl:block absolute left-[24%] top-1/2 -translate-y-1/2 h-9 w-28 -rotate-[5deg] text-[#9A7B4F]/[0.12]" />
            <HandPlaneSketchSvg className="pointer-events-none hidden xl:block absolute right-[23%] top-1/2 -translate-y-1/2 h-8 w-24 rotate-[5deg] text-[#9A7B4F]/[0.11]" />
            <CarpenterSquareSketchSvg className="pointer-events-none hidden sm:block absolute right-[1%] top-1/2 -translate-y-1/2 h-14 w-14 rotate-[10deg] text-[#244237]/[0.09]" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-2 sm:gap-4 lg:gap-0 lg:divide-x lg:divide-[#DFD3C5]">
              {/* Zone 1: Live Sale Countdown */}
              <div className="flex items-center justify-center gap-2.5 sm:gap-4 lg:pr-8 xl:pr-10">
                <div className="text-right leading-none">
                  <span className="block text-[14px] sm:text-[19px] font-bold tracking-[0.04em] text-[#C85A17]">
                    SALE
                  </span>
                  <span className="block mt-0.5 sm:mt-1 text-[10px] sm:text-xs font-medium text-[#8C491C]">
                    Ends In
                  </span>
                </div>

                <div
                  aria-label="Sale countdown timer"
                  className="flex items-start gap-1 sm:gap-2 tabular-nums"
                >
                  {[
                    { value: pad2(days), unit: 'Days' },
                    { value: pad2(hours), unit: 'Hrs' },
                    { value: pad2(minutes), unit: 'Mins' },
                    { value: pad2(seconds), unit: 'Secs' },
                  ].map((part, idx) => (
                    <div key={part.unit} className="flex items-start gap-1 sm:gap-2">
                      <div className="text-center min-w-[24px] sm:min-w-[32px]">
                        <span className="block text-[15px] sm:text-[21px] font-semibold leading-none text-[#C85A17]">
                          {part.value}
                        </span>
                        <span className="block mt-0.5 sm:mt-1 text-[9.5px] sm:text-[11px] font-medium text-[#4E5551]">
                          {part.unit}
                        </span>
                      </div>
                      {idx < 3 && (
                        <span
                          aria-hidden="true"
                          className="text-[14px] sm:text-[18px] font-semibold leading-none text-[#C85A17]/75 mt-0 sm:mt-0.5"
                        >
                          :
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Zone 2: No-Cost EMI on Leading Banks */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 lg:px-8 xl:px-10 pt-2 sm:pt-3 lg:pt-0 border-t lg:border-t-0 border-[#E8DDD1] w-full lg:w-auto">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-[#4E5551]/60 bg-white/75 flex items-center justify-center text-xs sm:text-sm font-semibold text-[#1A1D1B] shrink-0"
                  >
                    %
                  </span>
                  <div className="leading-tight">
                    <span className="block text-[11.5px] sm:text-[13px] font-semibold tracking-[0.02em] text-[#1A1D1B]">
                      NO COST EMI
                    </span>
                    <span className="block text-[10px] sm:text-[11px] text-[#5C635F]">
                      on leading banks
                    </span>
                  </div>
                </div>

                {/* Crisp Inline Bank Marks */}
                <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
                  <span className="px-1.5 sm:px-2 py-0.5 rounded bg-white border border-[#E6DDD0] text-[9.5px] sm:text-[10.5px] font-bold tracking-tight text-[#8F281E]">
                    ICICI Bank
                  </span>
                  <span className="px-1.5 sm:px-2 py-0.5 rounded bg-white border border-[#E6DDD0] text-[9.5px] sm:text-[10.5px] font-bold tracking-tight text-[#004C8F]">
                    HDFC BANK
                  </span>
                  <span className="px-1.5 sm:px-2 py-0.5 rounded bg-white border border-[#E6DDD0] text-[9.5px] sm:text-[10.5px] font-bold tracking-tight text-[#97144D]">
                    AXIS BANK
                  </span>
                  <span className="px-1.5 sm:px-2 py-0.5 rounded bg-white border border-[#E6DDD0] text-[9.5px] sm:text-[10.5px] font-bold tracking-tight text-[#1E4F9A]">
                    SBI
                  </span>
                  <span className="px-1.5 sm:px-2 py-0.5 rounded bg-white border border-[#E6DDD0] text-[9.5px] sm:text-[10.5px] font-bold tracking-tight text-[#ED1C24]">
                    Kotak
                  </span>
                </div>
              </div>

              {/* Zone 3: Buy More, Save More */}
              <button
                type="button"
                onClick={handleOfferClick}
                className="group flex items-center justify-center gap-2 sm:gap-2.5 lg:pl-8 xl:pl-10 pt-2 sm:pt-3 lg:pt-0 border-t lg:border-t-0 border-[#E8DDD1] w-full lg:w-auto text-left cursor-pointer"
              >
                <SealCheckSvg className="w-6 h-6 sm:w-8 sm:h-8 text-[#C85A17] shrink-0 transition-transform duration-200 group-hover:scale-105" />
                <div className="leading-snug">
                  <span className="block text-[12px] sm:text-[14px] font-semibold text-[#C85A17] group-hover:underline">
                    Buy More, Save More
                  </span>
                  <span className="block text-[10.5px] sm:text-xs font-medium text-[#2E3330]">
                    Instant Coupon Discounts Upto ₹7,000 Off
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Slim Craftsmanship Assurance Strip (Using User-Provided Trust Icons & Line Art) */}
        <div className="relative overflow-hidden rounded-xl bg-white border border-[#E6E2DA] px-3 sm:px-6 lg:px-8 py-2 sm:py-3">
          <HandSawSketchSvg className="pointer-events-none hidden lg:block absolute left-[22%] top-1/2 -translate-y-1/2 h-9 w-20 rotate-[8deg] text-[#244237]/[0.07]" />
          <HandPlaneSketchSvg className="pointer-events-none hidden lg:block absolute right-[20%] top-1/2 -translate-y-1/2 h-8 w-24 -rotate-[4deg] text-[#9A7B4F]/[0.10]" />

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-start lg:justify-center gap-1.5 sm:gap-2.5"
                >
                  <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] xl:w-5 xl:h-5 text-[#244237] shrink-0" />
                  <span className="text-[11px] sm:text-[13px] font-medium text-[#2E3330] truncate">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
