import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import {
  formatINR,
  IMAGES,
  PRODUCTS,
  ROOM_HOTSPOTS,
  type Product,
  type RoomHotspot,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface ShopTheRoomProps {
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, customTitle?: string, customPrice?: number) => void;
}

export function ShopTheRoom({ onSelectProduct, onQuickAdd }: ShopTheRoomProps) {
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);
  const [mobileHotspotId, setMobileHotspotId] = useState<string>(ROOM_HOTSPOTS[0].id);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const openHotspot = (id: string) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoveredHotspotId(id);
    setMobileHotspotId(id);
  };

  const scheduleCloseHotspot = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredHotspotId(null);
      closeTimerRef.current = null;
    }, 140);
  };

  const mobileHotspot: RoomHotspot =
    ROOM_HOTSPOTS.find((h) => h.id === mobileHotspotId) || ROOM_HOTSPOTS[0];
  const mobileBaseProduct =
    PRODUCTS.find((p) => p.id === mobileHotspot.productId) || PRODUCTS[0];
  const mobileDisplayName = mobileHotspot.overrideName || mobileBaseProduct.name;
  const mobileDisplayPrice = mobileHotspot.overridePrice || mobileBaseProduct.price;
  const mobileDisplayComparePrice =
    mobileHotspot.overrideComparePrice || mobileBaseProduct.compareAtPrice;
  const mobileDisplayDimensions =
    mobileHotspot.overrideDimensions || mobileBaseProduct.dimensions;

  const getPopoverPositionClasses = (spot: RoomHotspot) => {
    const vertical = spot.y < 36 ? 'top-full pt-3' : 'bottom-full pb-3';
    if (spot.x < 30) {
      return `${vertical} left-0 -translate-x-5`;
    }
    if (spot.x > 68) {
      return `${vertical} right-0 translate-x-5`;
    }
    return `${vertical} left-1/2 -translate-x-1/2`;
  };

  const getArrowPositionClasses = (spot: RoomHotspot) => {
    const vertical =
      spot.y < 36
        ? '-top-[6px] border-t border-l rotate-45'
        : '-bottom-[6px] border-b border-r rotate-45';
    if (spot.x < 30) {
      return `${vertical} left-[34px]`;
    }
    if (spot.x > 68) {
      return `${vertical} right-[34px]`;
    }
    return `${vertical} left-1/2 -translate-x-1/2`;
  };

  return (
    <section id="shop-the-room" className="cv-auto py-14 lg:py-20">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.08em] text-[#244237] mb-2">
              Every Room Starts With the Right Piece
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1D1B]">
              Shop the Sunlit Bedroom Suite
            </h2>
          </div>
          <p className="text-sm text-[#4E5551] max-w-md leading-relaxed">
            Hover over any architectural marker in the room to inspect dimensions, solid-wood finish details, and add the piece directly to your bag.
          </p>
        </div>

        {/* Interactive Room Showcase */}
        <Reveal>
        <div className="relative rounded-2xl bg-[#EAE5DC] border border-[#E6E2DA]">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full">
            <div className="w-full h-full rounded-t-2xl lg:rounded-2xl overflow-hidden">
              <ResilientImage
                src={IMAGES.shopRoomBedroom}
                alt="Sunlit modern Indian bedroom styled with solid Sheesham wood furniture"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Interactive Hover Hotspots with Anchored Point Popovers */}
            {ROOM_HOTSPOTS.map((spot) => {
              const isOpen = hoveredHotspotId === spot.id;
              const spotProduct =
                PRODUCTS.find((p) => p.id === spot.productId) || PRODUCTS[0];
              const displayName = spot.overrideName || spotProduct.name;
              const displayPrice = spot.overridePrice || spotProduct.price;
              const displayComparePrice =
                spot.overrideComparePrice || spotProduct.compareAtPrice;
              const displayDimensions = spot.overrideDimensions || spotProduct.dimensions;

              return (
                <div
                  key={spot.id}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  onMouseEnter={() => openHotspot(spot.id)}
                  onMouseLeave={scheduleCloseHotspot}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isOpen ? 'z-30' : 'z-10'
                  }`}
                >
                  <button
                    type="button"
                    onFocus={() => openHotspot(spot.id)}
                    onClick={() => setMobileHotspotId(spot.id)}
                    aria-label={`Inspect ${displayName}`}
                    aria-expanded={isOpen}
                    className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isOpen
                        ? 'bg-[#244237] text-white scale-110 ring-4 ring-white/90 shadow-lg'
                        : 'bg-white/95 text-[#1A1D1B] hover:bg-[#244237] hover:text-white ring-4 ring-black/15 shadow-md'
                    }`}
                  >
                    {!isOpen && (
                      <span
                        aria-hidden="true"
                        className="aswan-hotspot-ring pointer-events-none absolute inset-0 rounded-full border-2 border-white/80"
                      />
                    )}
                    <Plus
                      className={`relative z-10 w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                      strokeWidth={2.25}
                    />
                  </button>

                  {/* Hover Popover Card Anchored Directly to This Point */}
                  <div
                    role="dialog"
                    aria-label={displayName}
                    className={`hidden lg:block absolute w-[300px] xl:w-[320px] transition-all duration-200 ease-out ${getPopoverPositionClasses(
                      spot
                    )} ${
                      isOpen
                        ? 'opacity-100 scale-100 pointer-events-auto'
                        : 'opacity-0 scale-95 pointer-events-none'
                    }`}
                  >
                    <div className="relative bg-white/98 backdrop-blur-md rounded-xl border border-[#E6E2DA] shadow-[0_18px_44px_rgba(26,29,27,0.16)] p-4">
                      {/* Directional Pointer Caret */}
                      <span
                        aria-hidden="true"
                        className={`absolute w-3 h-3 bg-white border-[#E6E2DA] ${getArrowPositionClasses(
                          spot
                        )}`}
                      />

                      <p className="text-[11px] text-[#6C736F] mb-1">
                        {spot.shortLabel} · {spotProduct.wood}
                      </p>
                      <h3 className="font-serif text-[17px] font-medium text-[#1A1D1B] leading-snug mb-1">
                        {displayName}
                      </h3>
                      <p className="text-[11.5px] text-[#6C736F] mb-2.5 tabular-nums">
                        {displayDimensions}
                      </p>

                      <div className="flex items-baseline gap-2 mb-3.5">
                        <span className="text-base font-semibold text-[#1A1D1B] tabular-nums">
                          {formatINR(displayPrice)}
                        </span>
                        <span className="text-xs text-[#6C736F] line-through tabular-nums">
                          {formatINR(displayComparePrice)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onQuickAdd(spotProduct, displayName, displayPrice)}
                          className="flex-1 px-3.5 py-2 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Add to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(spotProduct)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#E6E2DA] hover:bg-[#F2EFEA] text-[#1A1D1B] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Details
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile/Tablet Contiguous Selection Card Below Image */}
          <div className="lg:hidden bg-white rounded-b-2xl p-5 sm:p-6 border-t border-[#E6E2DA]">
            <div className="flex flex-wrap gap-2 mb-4">
              {ROOM_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setMobileHotspotId(spot.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    spot.id === mobileHotspot.id
                      ? 'bg-[#244237] text-white'
                      : 'bg-[#F2EFEA] text-[#4E5551] hover:text-[#1A1D1B]'
                  }`}
                >
                  {spot.shortLabel}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#6C736F] mb-1">
                  {mobileBaseProduct.wood} · {mobileDisplayDimensions}
                </p>
                <h3 className="font-serif text-xl font-medium text-[#1A1D1B]">
                  {mobileDisplayName}
                </h3>
                <div className="flex items-baseline gap-2.5 mt-1.5">
                  <span className="text-lg font-semibold text-[#1A1D1B] tabular-nums">
                    {formatINR(mobileDisplayPrice)}
                  </span>
                  <span className="text-sm text-[#6C736F] line-through tabular-nums">
                    {formatINR(mobileDisplayComparePrice)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onQuickAdd(mobileBaseProduct, mobileDisplayName, mobileDisplayPrice)
                  }
                  className="px-5 py-2.5 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(mobileBaseProduct)}
                  className="px-4 py-2.5 rounded-lg border border-[#E6E2DA] hover:bg-[#F2EFEA] text-[#1A1D1B] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  View Product
                </button>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
