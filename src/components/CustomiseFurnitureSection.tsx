import { useState } from 'react';
import {
  Armchair,
  ArrowRight,
  Check,
  Palette,
  Ruler,
  Truck,
} from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export interface CustomFurniturePreset {
  pieceType: string;
  fabric: string;
  woodFinish: string;
  style: string;
}

interface CustomiseFurnitureSectionProps {
  onStartCustomising: (preset: CustomFurniturePreset) => void;
}

const FABRIC_OPTIONS = [
  {
    id: 'Linen',
    label: 'Linen',
    texture:
      'repeating-linear-gradient(45deg, #EAE3D5 0px, #EAE3D5 2px, #DFD6C5 2px, #DFD6C5 4px)',
  },
  {
    id: 'Bouclé',
    label: 'Bouclé',
    texture:
      'radial-gradient(circle at 25% 25%, #EFECE4 1.2px, transparent 1.5px), radial-gradient(circle at 75% 75%, #D8D1C4 1.2px, #E6E1D6 1.5px)',
  },
  {
    id: 'Sage Velvet',
    label: 'Velvet',
    texture: 'linear-gradient(135deg, #2D5144 0%, #244237 52%, #1B332A 100%)',
  },
  {
    id: 'Chenille',
    label: 'Chenille',
    texture:
      'repeating-linear-gradient(90deg, #747B6A 0px, #68705E 2px, #7D8572 3px, #606856 5px)',
  },
  {
    id: 'Leather',
    label: 'Leather',
    texture: 'linear-gradient(135deg, #5C3D2B 0%, #442B1D 55%, #2F1D13 100%)',
  },
] as const;

const WOOD_FINISH_OPTIONS = [
  {
    id: 'Deep Walnut',
    label: 'Walnut',
    texture:
      'repeating-linear-gradient(92deg, #4E3527 0px, #5E4232 4px, #3E291D 8px, #583D2D 13px)',
  },
  {
    id: 'Warm Teak',
    label: 'Teak',
    texture:
      'repeating-linear-gradient(90deg, #8B5E38 0px, #9B6C43 5px, #7A502E 9px, #8E623D 14px)',
  },
  {
    id: 'Natural Honey',
    label: 'Honey',
    texture:
      'repeating-linear-gradient(88deg, #B58755 0px, #C49663 5px, #A57848 10px, #B98B59 15px)',
  },
  {
    id: 'Smoked Oak',
    label: 'Oak',
    texture:
      'repeating-linear-gradient(91deg, #A98A63 0px, #BA9B74 4px, #987B56 9px, #B09169 14px)',
  },
  {
    id: 'Natural Ash',
    label: 'Ash',
    texture:
      'repeating-linear-gradient(89deg, #D0B896 0px, #DCC6A6 5px, #C2A885 10px, #D4BE9E 15px)',
  },
] as const;

const STYLE_OPTIONS = [
  { id: 'Modern', label: 'Modern' },
  { id: 'Classic', label: 'Classic' },
  { id: 'Contemporary', label: 'Contemporary' },
  { id: 'Minimalist', label: 'Minimalist' },
  { id: 'Luxury', label: 'Luxury' },
] as const;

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

function StyleSilhouette({ styleId, isActive }: { styleId: string; isActive: boolean }) {
  const strokeClass = isActive ? 'text-[#244237]' : 'text-[#4E5551]';
  switch (styleId) {
    case 'Modern':
      return (
        <svg viewBox="0 0 36 28" fill="none" className={`w-6 h-5 sm:w-7 sm:h-6 ${strokeClass}`} aria-hidden="true">
          <path
            d="M7 11C7 9.5 8.2 8.5 9.8 8.5H26.2C27.8 8.5 29 9.5 29 11V19H7V11Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M5 14H9V20H5V14ZM27 14H31V20H27V14Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M9 20V23M27 20V23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'Classic':
      return (
        <svg viewBox="0 0 36 28" fill="none" className={`w-6 h-5 sm:w-7 sm:h-6 ${strokeClass}`} aria-hidden="true">
          <path
            d="M11 8C11 6.5 14 5.5 18 5.5C22 5.5 25 6.5 25 8V16H11V8Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M8 14C8 12.8 9.2 12.2 11 12.5V19H25V12.5C26.8 12.2 28 12.8 28 14V20H8V14Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.5 20V23.5M25.5 20V23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'Contemporary':
      return (
        <svg viewBox="0 0 36 28" fill="none" className={`w-6 h-5 sm:w-7 sm:h-6 ${strokeClass}`} aria-hidden="true">
          <rect x="5" y="10" width="26" height="9.5" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18 10V19.5M8 19.5V23M28 19.5V23" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'Minimalist':
      return (
        <svg viewBox="0 0 36 28" fill="none" className={`w-6 h-5 sm:w-7 sm:h-6 ${strokeClass}`} aria-hidden="true">
          <path d="M8 12H28V18.5H8V12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M10 12V8.5H26V12" stroke="currentColor" strokeWidth="1.4" />
          <path d="M9.5 18.5L8.5 23.5M26.5 18.5L27.5 23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 28" fill="none" className={`w-6 h-5 sm:w-7 sm:h-6 ${strokeClass}`} aria-hidden="true">
          <path
            d="M10 10C10 7.2 13.5 5.5 18 5.5C22.5 5.5 26 7.2 26 10V15.5H10V10Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M7 13.5C7 12.2 8.3 11.5 10 12V19.5H26V12C27.7 11.5 29 12.2 29 13.5V20.5H7V13.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M10 20.5V23.5M26 20.5V23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CustomiseFurnitureSection({
  onStartCustomising,
}: CustomiseFurnitureSectionProps) {
  const [selectedPiece, setSelectedPiece] = useState<string>('Sofas');
  const [selectedFabric, setSelectedFabric] = useState<string>('Bouclé');
  const [selectedWood, setSelectedWood] = useState<string>('Warm Teak');
  const [selectedStyle, setSelectedStyle] = useState<string>('Modern');

  const handleRequestCustom = (overridePiece?: string) => {
    const piece = overridePiece ?? selectedPiece;
    if (overridePiece) {
      setSelectedPiece(overridePiece);
    }
    onStartCustomising({
      pieceType: piece,
      fabric: selectedFabric,
      woodFinish: selectedWood,
      style: selectedStyle,
    });
  };

  const renderSelectorCards = (compact?: boolean) => (
    <div className={compact ? 'grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3' : 'space-y-2.5 sm:space-y-3'}>
      {/* 1. Choose Fabric */}
      <div className="rounded-xl sm:rounded-2xl bg-[#FAF9F7]/95 backdrop-blur-md border border-[#E2DCD0] p-3 sm:p-4 shadow-[0_6px_20px_rgba(26,29,27,0.05)]">
        <div className="flex items-center justify-between mb-2 sm:mb-2.5">
          <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#1A1D1B]">
            Choose Fabric
          </span>
          <span className="text-[11px] sm:text-[11.5px] font-semibold text-[#244237]">
            {selectedFabric}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
          {FABRIC_OPTIONS.map((fabric) => {
            const isActive = selectedFabric === fabric.id;
            return (
              <button
                key={fabric.id}
                type="button"
                onClick={() => setSelectedFabric(fabric.id)}
                aria-pressed={isActive}
                className="group flex flex-col items-center cursor-pointer focus-visible:outline-none min-h-[44px]"
              >
                <span
                  style={{ background: fabric.texture, backgroundSize: '8px 8px' }}
                  className={`relative w-full aspect-square rounded-lg border transition-all duration-150 flex items-center justify-center ${
                    isActive
                      ? 'border-[#244237] ring-2 ring-[#244237] ring-offset-1 scale-[1.03]'
                      : 'border-black/15 group-hover:border-[#244237]/60'
                  }`}
                >
                  {isActive && (
                    <span className="w-4 h-4 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                  )}
                </span>
                <span
                  className={`mt-1 text-[10.5px] sm:text-[11px] leading-tight truncate max-w-full ${
                    isActive ? 'text-[#244237] font-semibold' : 'text-[#4E5551] font-medium'
                  }`}
                >
                  {fabric.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Choose Wood Finish */}
      <div className="rounded-xl sm:rounded-2xl bg-[#FAF9F7]/95 backdrop-blur-md border border-[#E2DCD0] p-3 sm:p-4 shadow-[0_6px_20px_rgba(26,29,27,0.05)]">
        <div className="flex items-center justify-between mb-2 sm:mb-2.5">
          <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#1A1D1B]">
            Choose Wood Finish
          </span>
          <span className="text-[11px] sm:text-[11.5px] font-semibold text-[#244237]">
            {selectedWood}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
          {WOOD_FINISH_OPTIONS.map((wood) => {
            const isActive = selectedWood === wood.id;
            return (
              <button
                key={wood.id}
                type="button"
                onClick={() => setSelectedWood(wood.id)}
                aria-pressed={isActive}
                className="group flex flex-col items-center cursor-pointer focus-visible:outline-none min-h-[44px]"
              >
                <span
                  style={{ background: wood.texture }}
                  className={`relative w-full aspect-square rounded-lg border transition-all duration-150 flex items-center justify-center ${
                    isActive
                      ? 'border-[#244237] ring-2 ring-[#244237] ring-offset-1 scale-[1.03]'
                      : 'border-black/15 group-hover:border-[#244237]/60'
                  }`}
                >
                  {isActive && (
                    <span className="w-4 h-4 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                  )}
                </span>
                <span
                  className={`mt-1 text-[10.5px] sm:text-[11px] leading-tight truncate max-w-full ${
                    isActive ? 'text-[#244237] font-semibold' : 'text-[#4E5551] font-medium'
                  }`}
                >
                  {wood.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Choose Style */}
      <div className="rounded-xl sm:rounded-2xl bg-[#FAF9F7]/95 backdrop-blur-md border border-[#E2DCD0] p-3 sm:p-4 shadow-[0_6px_20px_rgba(26,29,27,0.05)]">
        <div className="flex items-center justify-between mb-2 sm:mb-2.5">
          <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#1A1D1B]">
            Choose Style
          </span>
          <span className="text-[11px] sm:text-[11.5px] font-semibold text-[#244237]">
            {selectedStyle}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {STYLE_OPTIONS.map((style) => {
            const isActive = selectedStyle === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => setSelectedStyle(style.id)}
                aria-pressed={isActive}
                className="group flex flex-col items-center cursor-pointer focus-visible:outline-none min-h-[44px]"
              >
                <span
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all duration-150 ${
                    isActive
                      ? 'bg-[#EBF1EE] border-[#244237] ring-1 ring-[#244237]'
                      : 'bg-white border-[#E2DCD0] group-hover:border-[#244237]/50'
                  }`}
                >
                  <StyleSilhouette styleId={style.id} isActive={isActive} />
                </span>
                <span
                  className={`mt-1 text-[10px] sm:text-[10.5px] leading-tight text-center truncate max-w-full ${
                    isActive ? 'text-[#244237] font-semibold' : 'text-[#4E5551] font-medium'
                  }`}
                >
                  {style.label}
                </span>
              </button>
            );
          })}
        </div>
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

              {/* Interactive Fabric / Wood / Style Cards */}
              {renderSelectorCards(false)}

              {/* Live Brief & Full-Width Primary Mobile CTA */}
              <div className="pt-0.5 space-y-2">
                <p className="text-center text-[11.5px] text-[#4E5551] font-medium">
                  Your brief:{' '}
                  <span className="text-[#1A1D1B] font-semibold">
                    {selectedPiece} · {selectedFabric} · {selectedWood} · {selectedStyle}
                  </span>
                </p>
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
            <div className="relative overflow-hidden lg:min-h-[580px] flex flex-col justify-center">
              {/* Tablet Dedicated 4:3 Image (md to < lg) */}
              <ResilientImage
                src={IMAGES.customStudioTablet}
                alt="Custom-made ivory bouclé sofa with forest-green cushions and solid teak travertine table inside an Aswan interior"
                className="block lg:hidden absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Desktop Dedicated 16:9 Wide Image (lg+) */}
              <ResilientImage
                src={IMAGES.customStudioHero}
                alt="Custom-made ivory bouclé sofa with forest-green cushions and solid teak travertine table inside a sunlit Aswan interior"
                className="hidden lg:block absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Measured Soft Warm-Alabaster Edge Scrims Keeping Center Sofa Unobstructed */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF9F7]/96 via-[#FAF9F7]/72 lg:via-[#FAF9F7]/48 to-[#FAF9F7]/20 lg:to-[#FAF9F7]/68"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F4F0E8]/60 via-transparent to-[#FAF9F7]/15 lg:from-[#F4F0E8]/40"
              />

              {/* Responsive 3-Zone Poster Composition */}
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-6 p-7 lg:p-10 items-center">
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

                  {/* Live Selection Summary + Primary CTA */}
                  <div className="mt-6 space-y-3">
                    <p className="text-[12.5px] text-[#4E5551] font-medium">
                      Your brief:{' '}
                      <span className="text-[#1A1D1B] font-semibold">
                        {selectedPiece} · {selectedFabric} · {selectedWood} · {selectedStyle}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => handleRequestCustom()}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#244237] hover:bg-[#1B332A] text-white text-[14.5px] font-semibold shadow-[0_10px_24px_rgba(36,66,55,0.26)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Start Customising</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Center Visual Breathing Window for Generated Sofa & Table (Desktop) */}
                <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

                {/* Right Zone: 3 Interactive Selector Cards (3-col row on Tablet, stacked column on Desktop) */}
                <div className="lg:col-span-4">{renderSelectorCards(true)}</div>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* BOTTOM STRIP: CUSTOM FURNITURE FOR EVERY SPACE (All Screens)   */}
          {/* ============================================================== */}
          <div className="bg-[#F4F0E8] border-t border-[#E4DDD0] px-3.5 sm:px-6 lg:px-8 py-3.5 sm:py-5">
            <div className="flex flex-col xl:flex-row xl:items-center gap-3 sm:gap-4 xl:gap-5">
              {/* Editorial Strip Heading */}
              <div className="xl:w-[195px] shrink-0 flex items-center justify-between xl:block">
                <div>
                  <p className="font-serif text-[15px] sm:text-[19px] font-semibold leading-[1.2] tracking-[0.02em] text-[#1A1D1B] uppercase">
                    Custom Furniture
                    <span className="block text-[#244237]">For Every Space</span>
                  </p>
                  <div className="mt-1.5 sm:mt-2 w-10 h-[2px] bg-[#9A7B4F]" />
                </div>
                <span className="xl:hidden text-[11px] font-medium text-[#6C736F]">
                  Tap any piece
                </span>
              </div>

              {/* Horizontal Snap-Scroll on Mobile, 3-col on Tablet, 6-col on Desktop */}
              <div className="flex-1 flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory pb-1 md:pb-0">
                {SPACE_CATEGORIES.map((item) => {
                  const isActive = selectedPiece === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleRequestCustom(item.id)}
                      className={`group snap-start shrink-0 w-[108px] sm:w-[144px] md:w-auto text-left rounded-xl overflow-hidden bg-white border transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'border-[#244237] ring-1 ring-[#244237] shadow-xs'
                          : 'border-[#E6E0D5] hover:border-[#244237]/55'
                      }`}
                    >
                      <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden">
                        <ResilientImage
                          src={item.image}
                          alt={`Custom ${item.label}`}
                          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                        />
                      </div>
                      <div className="px-2 py-1.5 sm:px-2.5 sm:py-2 text-center">
                        <span
                          className={`block text-[11.5px] sm:text-[12.5px] font-medium truncate transition-colors ${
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
          </div>
        </div>
      </div>
    </section>
  );
}
