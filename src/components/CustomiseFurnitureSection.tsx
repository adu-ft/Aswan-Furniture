import { useState } from 'react';
import {
  Armchair,
  ArrowRight,
  Palette,
  Ruler,
  Truck,
} from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { ParallaxLayer } from './Parallax';

export interface CustomFurniturePreset {
  pieceType: string;
  fabric: string;
  woodFinish: string;
  style: string;
}

interface CustomiseFurnitureSectionProps {
  onStartCustomising: (preset: CustomFurniturePreset) => void;
}

const SPACE_CATEGORIES = [
  { id: 'Sofas', label: 'Sofas', image: IMAGES.sofaSet },
  { id: 'Beds', label: 'Beds', image: IMAGES.shopRoomBedroom },
  { id: 'Dining Sets', label: 'Dining Sets', image: IMAGES.diningSet },
  { id: 'Storage', label: 'Storage', image: IMAGES.mediaConsole },
  { id: 'Center Tables', label: 'Center Tables', image: IMAGES.coffeeTable },
  { id: 'Lounge Chairs', label: 'Chairs', image: IMAGES.heroLounge },
] as const;

const PROCESS_PILLARS = [
  { icon: Armchair, line1: 'Premium', line2: 'Craftsmanship' },
  { icon: Palette, line1: 'Select Fabric,', line2: 'Colour & Finish' },
  { icon: Ruler, line1: 'Custom Size', line2: '& Function' },
  { icon: Truck, line1: 'Delivered to', line2: 'Your Home' },
] as const;

export function CustomiseFurnitureSection({
  onStartCustomising,
}: CustomiseFurnitureSectionProps) {
  const [selectedPiece, setSelectedPiece] = useState<string>('Sofas');

  const handleRequestCustom = (overridePiece?: string) => {
    const piece = overridePiece ?? selectedPiece;
    if (overridePiece) {
      setSelectedPiece(overridePiece);
    }
    onStartCustomising({
      pieceType: piece,
      fabric: 'Bouclé',
      woodFinish: 'Warm Teak',
      style: 'Modern',
    });
  };

  const renderSpacePicker = (variant: 'mobile' | 'desktop') => (
    <div
      className={
        variant === 'desktop'
          ? 'rounded-2xl bg-[#FAF9F7]/92 backdrop-blur-md border border-[#E2DCD0] p-2.5 sm:p-3 shadow-[0_10px_28px_rgba(26,29,27,0.08)] w-full lg:max-w-[268px] xl:max-w-[288px] lg:ml-auto'
          : 'rounded-xl bg-white/90 border border-[#E6E0D5] p-2.5'
      }
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div>
          <p className="font-serif text-[12px] sm:text-[13px] font-semibold leading-tight tracking-[0.03em] text-[#1A1D1B] uppercase">
            Custom Furniture{' '}
            <span className="text-[#244237]">For Every Space</span>
          </p>
        </div>
        <span className="text-[10px] font-medium text-[#6C736F] shrink-0">
          Pick a space
        </span>
      </div>

      <div
        className={
          variant === 'desktop'
            ? 'grid grid-cols-3 md:grid-cols-6 lg:grid-cols-2 gap-1.5 sm:gap-2'
            : 'grid grid-cols-3 gap-1.5'
        }
      >
        {SPACE_CATEGORIES.map((item) => {
          const isActive = selectedPiece === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleRequestCustom(item.id)}
              className={`group text-left rounded-lg overflow-hidden bg-white border transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'border-[#244237] ring-1 ring-[#244237] shadow-2xs'
                  : 'border-[#E6E0D5] hover:border-[#244237]/60'
              }`}
            >
              <div className="aspect-[16/9] bg-[#EFECE6] overflow-hidden">
                <ResilientImage
                  src={item.image}
                  alt={`Custom ${item.label}`}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="px-1.5 py-1 text-center">
                <span
                  className={`block text-[10.5px] sm:text-[11px] leading-tight font-medium truncate transition-colors ${
                    isActive
                      ? 'text-[#244237] font-semibold'
                      : 'text-[#1A1D1B] group-hover:text-[#244237]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="customise-furniture"
      aria-label="Customise Your Furniture Studio"
      className="py-6 sm:py-10 lg:py-16 bg-[#FAF9F7]"
    >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main Responsive Customisation Studio Card */}
        <Reveal>
        <div className="rounded-[20px] sm:rounded-[24px] overflow-hidden border border-[#E6E2DA] bg-[#F4F0E8] shadow-[0_18px_48px_rgba(26,29,27,0.08)]">
          {/* ============================================================== */}
          {/* MOBILE LAYOUT (< md): Dedicated Portrait Visual + Clean Controls */}
          {/* ============================================================== */}
          <div className="md:hidden">
            {/* Compact Portrait Mobile Banner with Top-Aligned Transparent Logo & Headline */}
            <div className="relative aspect-[4/4.4] max-h-[420px] w-full overflow-hidden bg-[#EFECE6]">
              <ResilientImage
                src={IMAGES.customStudioMobile}
                alt="Custom-made ivory bouclé sofa with forest-green cushions and solid teak travertine table"
                className="w-full h-full object-cover object-bottom"
              />

              {/* Soft Top Alabaster Veil Keeping Sofa Completely Unobstructed Below */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-[#FAF9F7]/95 via-[#FAF9F7]/75 to-transparent"
              />

              <div className="absolute inset-x-0 top-0 z-10 px-4 pt-4 text-center flex flex-col items-center">
                <img
                  src={IMAGES.brandLockupTransparent}
                  alt="Aswan Furniture & Interiors — Custom Design. Perfectly Yours."
                  referrerPolicy="no-referrer"
                  className="w-[132px] h-auto select-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]"
                />

                <h2 className="mt-2 font-serif text-[26px] font-medium leading-[1.08] tracking-tight text-[#1A1D1B]">
                  Customise{' '}
                  <span className="text-[#244237] italic font-normal">Your</span> Furniture
                </h2>

                <p className="mt-1.5 text-[12.5px] text-[#3E4541] leading-[1.42] max-w-[290px]">
                  Design every piece with the exact size, fabric, wood, and polish finish you love.
                </p>
              </div>
            </div>

            {/* Mobile Interactive Controls Stack */}
            <div className="p-3.5 sm:p-5 space-y-3 bg-[#FAF9F7]">
              {/* 4 Compact Pillars */}
              <div className="grid grid-cols-4 gap-1.5 py-0.5">
                {PROCESS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.line1} className="flex flex-col items-center text-center">
                      <span className="w-9 h-9 rounded-full bg-white border border-[#DED8CC] text-[#244237] flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5" strokeWidth={1.65} />
                      </span>
                      <span className="mt-1 text-[9.5px] font-medium leading-[1.2] text-[#2D3330]">
                        {pillar.line1}
                        <br />
                        {pillar.line2}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Compact Space Category Selector */}
              {renderSpacePicker('mobile')}

              {/* Full-Width Primary Mobile CTA */}
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() => handleRequestCustom()}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#244237] hover:bg-[#1B332A] text-white text-[14px] font-semibold shadow-[0_8px_22px_rgba(36,66,55,0.24)] transition-colors cursor-pointer"
                >
                  <span>Start Customising</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* TABLET & DESKTOP LAYOUT (md+): Dedicated 4:3 Tablet & 16:9 Desktop Images */}
          {/* ============================================================== */}
          <div className="hidden md:block">
            <div className="relative overflow-hidden lg:min-h-[520px] xl:min-h-[560px] flex flex-col justify-center">
              <ParallaxLayer speed={0.12} maxOffset={22} scale={1.06} className="absolute inset-0">
                {/* Tablet Dedicated 4:3 Image (md to < lg) */}
                <ResilientImage
                  src={IMAGES.customStudioTablet}
                  alt="Custom-made ivory bouclé sofa with forest-green cushions and solid teak travertine table inside an Aswan interior"
                  className="block lg:hidden w-full h-full object-cover object-center"
                />

                {/* Desktop Dedicated 16:9 Wide Image (lg+) */}
                <ResilientImage
                  src={IMAGES.customStudioHero}
                  alt="Custom-made ivory bouclé sofa with forest-green cushions and solid teak travertine table inside a sunlit Aswan interior"
                  className="hidden lg:block w-full h-full object-cover object-center"
                />
              </ParallaxLayer>

              {/* Measured Soft Warm-Alabaster Left Scrim Keeping Sofa Scene Clear */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF9F7]/96 via-[#FAF9F7]/75 lg:via-[#FAF9F7]/45 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F4F0E8]/55 via-transparent to-[#FAF9F7]/10 lg:from-[#F4F0E8]/35"
              />

              {/* Editorial 3-Zone Composition with Compact Space Selector on Right */}
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 p-7 lg:p-10 items-center">
                {/* Left Zone: Transparent Brand Lockup, Display Headline, 4 Pillars & CTA */}
                <div className="lg:col-span-5 max-w-lg lg:max-w-none">
                  <div className="mb-4">
                    <img
                      src={IMAGES.brandLockupTransparent}
                      alt="Aswan Furniture & Interiors — Custom Design. Perfectly Yours."
                      referrerPolicy="no-referrer"
                      className="w-[185px] lg:w-[210px] h-auto select-none"
                    />
                  </div>

                  <h2 className="font-serif text-[40px] lg:text-[50px] font-medium leading-[1.06] tracking-tight text-[#1A1D1B]">
                    Customise
                    <span className="block">
                      <span className="text-[#244237] italic font-normal">Your</span> Furniture
                    </span>
                  </h2>

                  <p className="mt-3 text-[15px] lg:text-[15.5px] text-[#3E4541] leading-[1.55] max-w-md">
                    Design every piece for your home with the exact size, fabric, solid wood, and
                    polish finish you love.
                  </p>

                  {/* 4 Process Pillars */}
                  <div className="mt-6 grid grid-cols-4 gap-3 max-w-[430px]">
                    {PROCESS_PILLARS.map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div key={pillar.line1} className="flex flex-col items-center text-center">
                          <span className="w-11 h-11 rounded-full bg-white/92 border border-[#D8D1C4] text-[#244237] flex items-center justify-center shadow-2xs">
                            <Icon className="w-[18px] h-[18px]" strokeWidth={1.65} />
                          </span>
                          <span className="mt-2 text-[11px] font-medium leading-[1.3] text-[#2D3330]">
                            {pillar.line1}
                            <br />
                            {pillar.line2}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Primary CTA */}
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => handleRequestCustom()}
                      className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#244237] hover:bg-[#1B332A] text-white text-[14.5px] font-semibold shadow-[0_10px_24px_rgba(36,66,55,0.26)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Start Customising</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>

                {/* Center Visual Breathing Window for Bespoke Sofa & Table */}
                <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

                {/* Right Zone: Compact Custom Furniture For Every Space Picker */}
                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  {renderSpacePicker('desktop')}
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
