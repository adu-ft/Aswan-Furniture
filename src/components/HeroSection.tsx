import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, type RoomCategory } from '../data/catalog';

interface HeroSectionProps {
  onExploreCategory: (category: RoomCategory | 'All') => void;
  onExploreNewLaunches?: () => void;
  onOpenCustomCraft?: () => void;
}

export function HeroSection({ onExploreCategory }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleBannerClick = () => {
    onExploreCategory(currentSlide.targetCategory);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="pt-3 pb-4 lg:pt-4 lg:pb-6">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Art-Directed Responsive Hero Banner: Portrait on Mobile, 16:9 on Tablet, Wide-Angle Panoramic on Desktop */}
        <div className="relative w-full aspect-[3/4] max-h-[540px] sm:aspect-[16/9] sm:max-h-none lg:aspect-auto lg:h-[460px] xl:h-[505px] 2xl:h-[545px] rounded-2xl overflow-hidden bg-[#F4F1EA] border border-[#E6E2DA] group">
          {/* Mobile Portrait Banner (< 640px) */}
          <img
            key={`mobile-${currentSlide.id}`}
            src={currentSlide.mobileImage}
            alt={currentSlide.title}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="block sm:hidden w-full h-full object-cover object-center cursor-pointer transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          />

          {/* Tablet 16:9 Banner (640px - 1023px) */}
          <img
            key={`tablet-${currentSlide.id}`}
            src={currentSlide.tabletImage}
            alt={currentSlide.title}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="hidden sm:block lg:hidden w-full h-full object-cover object-center cursor-pointer transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          />

          {/* Desktop Distant Wide-Angle Panoramic Banner (>= 1024px) */}
          <img
            key={`desktop-${currentSlide.id}`}
            src={currentSlide.desktopImage}
            alt={currentSlide.title}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="hidden lg:block w-full h-full object-cover object-[center_52%] cursor-pointer transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          />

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
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured collection"
              className="pointer-events-auto w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/88 hover:bg-white text-[#1A1D1B] flex items-center justify-center shadow-sm border border-[#E6E2DA]/80 transition-all duration-150 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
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
      </div>
    </section>
  );
}
