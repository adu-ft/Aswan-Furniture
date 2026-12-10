import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, PenLine, Star, X } from 'lucide-react';
import {
  formatINR,
  IMAGES,
  type CuratedTab,
  type Product,
  type RoomCategory,
} from '../data/catalog';
import {
  CATALOGUE_CATEGORIES,
  matchesCatalogueCategory,
  roomToCatalogueCategory,
  TRENDING_DISPLAY_ORDER,
  type CatalogueCategoryId,
} from '../data/catalogueCategories';
import { PRODUCT_EXTENDED_INFO } from '../data/productDetails';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { productUrl } from '../lib/storage';

interface CatalogSectionProps {
  products: Product[];
  activeTab: CuratedTab;
  activeRoom: RoomCategory | 'All';
  activeSubcategory: string | null;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
  wishlistIds: string[];
  onChangeTab: (tab: CuratedTab) => void;
  onChangeRoom: (room: RoomCategory | 'All', subcategory?: string | null) => void;
  onChangeSort: (sort: 'featured' | 'price-asc' | 'price-desc') => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onOpenCustomCraft: (prefillLabel?: string) => void;
  onOpenCatalogue: (category: CatalogueCategoryId) => void;
}

const PREVIEW_LIMIT = 4;

export function CatalogSection({
  products,
  activeTab,
  activeRoom,
  activeSubcategory,
  wishlistIds,
  onChangeTab,
  onChangeRoom,
  onToggleWishlist,
  onSelectProduct,
  onOpenCustomCraft,
  onOpenCatalogue,
}: CatalogSectionProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [trendingTab, setTrendingTab] = useState<CatalogueCategoryId>('all');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    if (activeRoom !== 'All' || activeSubcategory) {
      setTrendingTab('all');
    }
  }, [activeRoom, activeSubcategory]);

  const displayProducts = useMemo(() => {
    const ordered = [...products].sort((a, b) => {
      const idxA = TRENDING_DISPLAY_ORDER.indexOf(a.id);
      const idxB = TRENDING_DISPLAY_ORDER.indexOf(b.id);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });

    const tabFiltered = ordered.filter((product) =>
      matchesCatalogueCategory(product, trendingTab)
    );

    if (activeTab === 'popular') {
      return [...tabFiltered].sort((a, b) => b.compareAtPrice - a.compareAtPrice);
    }
    if (activeTab === 'new') {
      return [...tabFiltered].reverse();
    }
    return tabFiltered;
  }, [products, trendingTab, activeTab]);

  const previewProducts = useMemo(
    () => displayProducts.slice(0, PREVIEW_LIMIT),
    [displayProducts]
  );

  const activeCategoryMeta =
    CATALOGUE_CATEGORIES.find((cat) => cat.id === trendingTab) ?? CATALOGUE_CATEGORIES[0];

  const viewAllTargetCategory: CatalogueCategoryId =
    activeRoom !== 'All' ? roomToCatalogueCategory(activeRoom) : trendingTab;

  const viewAllButtonLabel = activeSubcategory
    ? `View All ${activeSubcategory}`
    : activeRoom !== 'All'
      ? `View All ${activeRoom} Furniture`
      : activeCategoryMeta.viewAllLabel;

  const updateScrollButtons = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
    }
    const frame = window.requestAnimationFrame(updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [displayProducts.length, trendingTab, activeTab, activeRoom, activeSubcategory]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.78, 300);
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleSelectTrendingTab = (tabId: CatalogueCategoryId) => {
    setTrendingTab(tabId);
    if (activeRoom !== 'All' || activeSubcategory) {
      onChangeRoom('All', null);
    }
    if (activeTab !== 'all') {
      onChangeTab('all');
    }
  };

  return (
    <>
      {/* Top Trending Products Section */}
      <section id="catalog" className="relative pt-2 pb-8 sm:pt-5 sm:pb-14 lg:pt-6 lg:pb-20 overflow-hidden">
        {/* Top Editorial Hairline Strip: CURATED PIECES FOR EVERYDAY LIVING */}
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 mb-5 sm:mb-9 lg:mb-12">
          <div className="relative flex items-center justify-center gap-4 sm:gap-8 py-2 sm:py-3">
            <div className="flex-1 h-px bg-[#E4DFD6] relative">
              {/* Subtle Architectural Line-Art Accent Left */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 26"
                fill="none"
                className="hidden md:block absolute left-[14%] -top-3 w-28 h-7 text-[#C4BDB1]/65"
              >
                <path
                  d="M8 18 L48 18 M12 18 L10 24 M44 18 L46 24 M14 10 L42 10 L45 18 L11 18 Z"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
                <path
                  d="M78 14 L112 10 L114 20 L80 22 Z"
                  stroke="currentColor"
                  strokeWidth="0.85"
                  opacity="0.7"
                />
              </svg>
            </div>

            <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.15em] sm:tracking-[0.22em] uppercase text-[#5C635F] whitespace-nowrap shrink-0">
              CURATED PIECES FOR EVERYDAY LIVING
            </p>

            <div className="flex-1 h-px bg-[#E4DFD6] relative">
              {/* Subtle Architectural Line-Art Accent Right */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 26"
                fill="none"
                className="hidden md:block absolute right-[14%] -top-3 w-28 h-7 text-[#C4BDB1]/65"
              >
                <path
                  d="M12 16 L66 16 M18 16 L16 24 M60 16 L62 24 M22 9 L56 9 L58 16 L20 16 Z"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
                <path
                  d="M86 6 L108 6 M90 6 L90 24 M104 6 L104 24 M90 14 L104 14"
                  stroke="currentColor"
                  strokeWidth="0.85"
                  opacity="0.7"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative font-redhat">
          {/* Centered Heading & Clean Underlined Category Filter Tabs */}
          <div className="text-center mb-5 sm:mb-7 lg:mb-8">
            <h2 className="font-redhat text-[21px] sm:text-[28px] font-medium leading-[28px] sm:leading-[34px] tracking-[0.35px] text-[#333333]">
              {activeSubcategory
                ? activeSubcategory
                : activeRoom !== 'All'
                  ? `${activeRoom} Collection`
                  : 'Top Trending Products'}
            </h2>

            {/* Horizontal Category Tabs */}
            <div className="mt-3 sm:mt-5 flex justify-center">
              <div
                className="inline-flex items-center gap-4 sm:gap-9 md:gap-11 overflow-x-auto no-scrollbar max-w-full px-1"
                role="tablist"
                aria-label="Filter trending products by type"
              >
                {CATALOGUE_CATEGORIES.filter(
                  (tab) =>
                    tab.id === 'all' || products.some((p) => matchesCatalogueCategory(p, tab.id))
                ).map((tab) => {
                  const isActive = trendingTab === tab.id && activeRoom === 'All' && !activeSubcategory;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTrendingTab(tab.id)}
                      className={`pb-1.5 sm:pb-2 px-1.5 text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[0.35px] transition-colors duration-150 whitespace-nowrap cursor-pointer border-b-[1.5px] ${
                        isActive
                          ? 'text-[#333333] font-semibold border-[#333333]'
                          : 'text-[#666666] hover:text-[#333333] font-medium border-transparent'
                      }`}
                    >
                      {tab.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Category / Subcategory Breadcrumb Notice */}
          {(activeRoom !== 'All' || activeSubcategory) && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#F5F3EF] border border-[#E6E2DA] text-[14px] leading-[20px] tracking-[0.35px]">
              <div className="flex flex-wrap items-center gap-2 text-[#555555]">
                <span>Showing</span>
                <span className="font-semibold text-[#333333]">
                  {activeRoom === 'All' ? 'All Rooms' : activeRoom}
                </span>
                {activeSubcategory && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span className="font-semibold text-[#244237]">{activeSubcategory}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{displayProducts.length} pieces</span>
              </div>

              <div className="flex items-center gap-4">
                {activeSubcategory && (
                  <button
                    type="button"
                    onClick={() => onOpenCustomCraft(activeSubcategory)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#244237] hover:text-[#1B332A] cursor-pointer"
                  >
                    <PenLine className="w-3.5 h-3.5" />
                    Customise {activeSubcategory}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setTrendingTab('all');
                    onChangeTab('all');
                    onChangeRoom('All', null);
                  }}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#555555] hover:text-[#333333] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear filter
                </button>
              </div>
            </div>
          )}

          {/* 4-Column Horizontal Product Row */}
          {displayProducts.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#E6E2DA] p-10 text-center">
              <h3 className="font-redhat text-xl font-medium text-[#333333] mb-2">
                {activeSubcategory
                  ? `${activeSubcategory} — Made to Order in Our Workshop`
                  : 'No pieces match this filter'}
              </h3>
              <p className="text-[14px] leading-[20px] tracking-[0.35px] text-[#555555] max-w-lg mx-auto mb-6">
                {activeSubcategory
                  ? `We handcraft ${activeSubcategory.toLowerCase()} in seasoned solid Sheesham and Teak to your exact measurements. Request a bespoke studio quote or browse all ready pieces.`
                  : 'Reset your filters to browse all handcrafted solid-wood pieces across our collections.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {activeSubcategory && (
                  <button
                    type="button"
                    onClick={() => onOpenCustomCraft(activeSubcategory)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    <PenLine className="w-4 h-4" />
                    Craft Custom {activeSubcategory}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setTrendingTab('all');
                    onChangeTab('all');
                    onChangeRoom('All', null);
                  }}
                  className="px-5 py-2.5 rounded-lg border border-[#E6E2DA] bg-white hover:bg-[#F2EFEA] text-[#333333] text-[14px] font-medium transition-colors cursor-pointer"
                >
                  View All Pieces
                </button>
              </div>
            </div>
          ) : (
            <div className="relative">
              {/* Carousel Left Arrow */}
              {canScrollLeft && (
                <button
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  aria-label="Scroll previous products"
                  className="hidden sm:flex absolute left-3 top-[34%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/88 hover:bg-white text-[#333333] shadow-[0_2px_10px_rgba(0,0,0,0.16)] items-center justify-center transition-all duration-150 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
                </button>
              )}

              {/* Carousel Right Arrow */}
              {canScrollRight && (
                <button
                  type="button"
                  onClick={() => scrollCarousel('right')}
                  aria-label="Scroll next products"
                  className="hidden sm:flex absolute right-3 top-[34%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/88 hover:bg-white text-[#333333] shadow-[0_2px_10px_rgba(0,0,0,0.16)] items-center justify-center transition-all duration-150 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                </button>
              )}

              {/* Horizontal Scrollable 4-Column Product Strip */}
              <div
                ref={carouselRef}
                onScroll={updateScrollButtons}
                className="flex gap-3 sm:gap-4 lg:gap-[18px] overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
              >
                {previewProducts.map((product) => {
                  const isWishlisted = wishlistIds.includes(product.id);
                  const extended = PRODUCT_EXTENDED_INFO[product.id];
                  const ratingCount = extended?.ratingCount ?? 64;
                  const discountPercent =
                    product.compareAtPrice > product.price
                      ? Math.round(
                          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
                        )
                      : 0;

                  return (
                    <article
                      key={product.id}
                      className="group aswan-card-lift snap-start shrink-0 w-[60%] sm:w-[calc(50%-8px)] md:w-[calc(33.333%-11px)] lg:w-[calc(25%-13.5px)] flex flex-col"
                    >
                      {/* Clean Rounded Image Card */}
                      <div className="relative aspect-[1.2/1] sm:aspect-[1.15/1] rounded-[8px] overflow-hidden bg-[#EFECE6]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="block w-full h-full text-left cursor-pointer focus-visible:outline-none"
                          aria-label={`View details for ${product.name}`}
                        >
                          <ResilientImage
                            src={product.image}
                            alt={product.name}
                            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                              product.imagePosition || 'object-center'
                            }`}
                          />
                        </button>

                        {/* Clean Top-Right Outline Wishlist Heart */}
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label={
                            isWishlisted
                              ? `Remove ${product.name} from saved pieces`
                              : `Save ${product.name}`
                          }
                          aria-pressed={isWishlisted}
                          className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1 transition-transform duration-150 hover:scale-110 cursor-pointer"
                        >
                          <Heart
                            className={`w-[17px] h-[17px] sm:w-[19px] sm:h-[19px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] transition-colors ${
                              isWishlisted ? 'text-[#E5484D]' : 'text-white'
                            }`}
                            fill={isWishlisted ? 'currentColor' : 'none'}
                            strokeWidth={1.65}
                          />
                        </button>
                      </div>

                      {/* Product Title, Star Rating & Stacked Pricing */}
                      <div className="pt-2 sm:pt-2.5 pr-1">
                        <h3 className="font-redhat text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[0.25px] sm:tracking-[0.35px] text-[#333333] line-clamp-2 min-h-[36px] sm:min-h-[40px]">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left hover:text-[#111111] transition-colors cursor-pointer"
                          >
                            {product.name} ({product.finishes[0]?.name || product.wood})
                          </button>
                        </h3>

                        {/* 5-Star Rating & Review Count */}
                        <div className="mt-1 sm:mt-1.5 flex items-center gap-1 sm:gap-1.5">
                          <div
                            className="flex items-center gap-[2px] text-[#222222]"
                            aria-label={`Rated ${extended?.rating ?? 4.8} out of 5`}
                          >
                            {[0, 1, 2, 3, 4].map((starIdx) => (
                              <Star
                                key={starIdx}
                                className="w-[11px] h-[11px] sm:w-[12px] sm:h-[12px] fill-current"
                                strokeWidth={1.5}
                              />
                            ))}
                          </div>
                          <span className="text-[11.5px] sm:text-[12.5px] font-normal leading-[16px] sm:leading-[18px] tracking-[0.2px] text-[#555555] tabular-nums">
                            ({ratingCount})
                          </span>
                        </div>

                        {/* Selling Price */}
                        <div className="mt-1 sm:mt-2">
                          <span className="text-[15.5px] sm:text-[18px] font-medium leading-[20px] sm:leading-[24px] tracking-[0.35px] text-[#222222] tabular-nums">
                            {formatINR(product.price)}
                          </span>
                        </div>

                        {/* Strikethrough MRP & Green % Off */}
                        {discountPercent > 0 && (
                          <div className="mt-0.5 flex items-center gap-1.5 sm:gap-2">
                            <span className="text-[11.5px] sm:text-[13px] font-normal leading-[16px] sm:leading-[18px] tracking-[0.25px] text-[#757575] line-through tabular-nums">
                              {formatINR(product.compareAtPrice)}
                            </span>
                            <span className="text-[11.5px] sm:text-[13px] font-medium leading-[16px] sm:leading-[18px] tracking-[0.25px] text-[#2E9E44]">
                              {discountPercent}% Off
                            </span>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Per-Category View All CTA opening the Full Product Catalogue Page */}
              <div className="mt-6 sm:mt-9 flex justify-center">
                <button
                  type="button"
                  onClick={() => onOpenCatalogue(viewAllTargetCategory)}
                  className="inline-flex items-center gap-2 px-5 py-2 sm:px-7 sm:py-2.5 rounded-lg border border-[#333333] bg-white hover:bg-[#244237] hover:border-[#244237] text-[#333333] hover:text-white text-[13px] sm:text-[14px] font-medium leading-[20px] tracking-[0.35px] transition-all duration-200 cursor-pointer"
                >
                  <span>{viewAllButtonLabel}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Shop by Categories Section (8 Categories: 5 Top Row + 3 Centered Bottom Row on Desktop) */}
      <section className="relative py-8 sm:py-12 lg:py-16 bg-[#FAF9F7] border-y border-[#E6E2DA] overflow-hidden">
        {/* Subtle Architectural Carpentry Line-Art Background Accents */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="hidden md:block pointer-events-none absolute left-10 bottom-10 w-24 h-24 text-[#8A7F70] opacity-[0.14] -rotate-12"
        >
          <path d="M22 18 H40 V82 H96 V100 H22 Z" stroke="currentColor" strokeWidth="2" />
          <path d="M32 32 H36 M32 46 H36 M32 60 H36 M32 74 H36 M52 90 V94 M68 90 V94 M84 90 V94" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="hidden md:block pointer-events-none absolute right-12 top-16 w-20 h-20 text-[#8A7F70] opacity-[0.14] rotate-12"
        >
          <rect x="26" y="20" width="68" height="22" rx="3" stroke="currentColor" strokeWidth="2" />
          <rect x="53" y="42" width="14" height="58" rx="3" stroke="currentColor" strokeWidth="2" />
        </svg>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Centered Editorial Section Header */}
          <Reveal className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3 mb-2 sm:mb-3">
              <span className="w-7 sm:w-10 h-px bg-[#D2C9BA]" aria-hidden="true" />
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9A7B4F]">
                Browse The Range
              </span>
              <span className="w-7 sm:w-10 h-px bg-[#D2C9BA]" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-[24px] sm:text-4xl lg:text-[42px] font-medium text-[#1A1D1B] tracking-tight">
              Shop by Categories
            </h2>
            <p className="mt-2 sm:mt-3 text-[12.5px] sm:text-[15px] text-[#4E5551] leading-relaxed">
              Explore handcrafted furniture across every room &mdash; from bedroom essentials to
              living room statement pieces.
            </p>
          </Reveal>

          {/* 8-Category Grid: 3 cols on mobile, 4 on tablet, 5 top + 3 centered bottom on desktop */}
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-5 lg:flex lg:flex-wrap lg:justify-center lg:gap-6">
            {(
              [
                {
                  id: 'living',
                  label: 'Living',
                  image: IMAGES.customStudioHero,
                  onClick: () => onOpenCatalogue('living'),
                },
                {
                  id: 'sofas',
                  label: 'Sofas',
                  image: IMAGES.sofaSet,
                  onClick: () => onOpenCatalogue('sofa'),
                },
                {
                  id: 'bedroom',
                  label: 'Bedroom',
                  image: IMAGES.shopRoomBedroom,
                  onClick: () => onOpenCatalogue('beds'),
                },
                {
                  id: 'mattress',
                  label: 'Mattress',
                  image: productUrl('images/cat_mattress.webp'),
                  onClick: () => onOpenCatalogue('mattress'),
                },
                {
                  id: 'dining',
                  label: 'Dining',
                  image: IMAGES.diningSet,
                  onClick: () => onOpenCatalogue('dining'),
                },
                {
                  id: 'study-room',
                  label: 'Study Room',
                  image: productUrl('images/kavi_alt_detail_1796065915137.webp'),
                  onClick: () => onOpenCatalogue('study-room'),
                },
                {
                  id: 'storage',
                  label: 'Storage',
                  image: productUrl('customise/storage_crockery.webp'),
                  onClick: () => onOpenCatalogue('tv-unit'),
                },
                {
                  id: 'outdoor',
                  label: 'Outdoor',
                  image: productUrl('images/cat_outdoor.webp'),
                  onClick: () => onOpenCatalogue('outdoor'),
                },
              ] as const
            ).map((category, idx) => (
              <Reveal
                key={category.id}
                delayMs={(idx % 5) * 50}
                className="lg:w-[calc((100%-96px)/5)]"
              >
                <button
                  type="button"
                  onClick={category.onClick}
                  className="group aswan-card-lift w-full text-center cursor-pointer focus-visible:outline-none"
                >
                  <div className="aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-[#EAE5DC] shadow-[0_6px_18px_rgba(26,29,27,0.06)] group-hover:shadow-[0_14px_30px_rgba(36,66,55,0.16)] ring-1 ring-black/5 group-hover:ring-[#244237]/40 transition-all duration-300">
                    <ResilientImage
                      src={category.image}
                      alt={`${category.label} furniture category`}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-1.5 sm:mt-3 font-sans text-[12px] sm:text-[15px] font-medium text-[#1A1D1B] group-hover:text-[#244237] transition-colors">
                    {category.label}
                  </h3>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
