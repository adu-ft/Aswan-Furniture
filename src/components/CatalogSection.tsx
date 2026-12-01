import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, PenLine, Star, X } from 'lucide-react';
import {
  CATEGORIES,
  formatINR,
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
      <section id="catalog" className="relative pt-4 pb-14 lg:pt-6 lg:pb-20 overflow-hidden">
        {/* Top Editorial Hairline Strip: CURATED PIECES FOR EVERYDAY LIVING */}
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 mb-10 lg:mb-12">
          <div className="relative flex items-center justify-center gap-5 sm:gap-8 py-3">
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
          <div className="text-center mb-7 lg:mb-8">
            <h2 className="font-redhat text-[24px] sm:text-[28px] font-medium leading-[34px] tracking-[0.35px] text-[#333333]">
              {activeSubcategory
                ? activeSubcategory
                : activeRoom !== 'All'
                  ? `${activeRoom} Collection`
                  : 'Top Trending Products'}
            </h2>

            {/* Horizontal Category Tabs */}
            <div className="mt-4 sm:mt-5 flex justify-center">
              <div
                className="inline-flex items-center gap-5 sm:gap-9 md:gap-11 overflow-x-auto no-scrollbar max-w-full px-1"
                role="tablist"
                aria-label="Filter trending products by type"
              >
                {CATALOGUE_CATEGORIES.map((tab) => {
                  const isActive = trendingTab === tab.id && activeRoom === 'All' && !activeSubcategory;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTrendingTab(tab.id)}
                      className={`pb-2 px-1.5 text-[14px] leading-[20px] tracking-[0.35px] transition-colors duration-150 whitespace-nowrap cursor-pointer border-b-[1.5px] ${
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
                className="flex gap-4 lg:gap-[18px] overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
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
                      className="group snap-start shrink-0 w-[78%] sm:w-[calc(50%-8px)] md:w-[calc(33.333%-11px)] lg:w-[calc(25%-13.5px)] flex flex-col"
                    >
                      {/* Clean Rounded Image Card */}
                      <div className="relative aspect-[1.15/1] rounded-[8px] overflow-hidden bg-[#EFECE6]">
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
                          className="absolute top-3 right-3 p-1 transition-transform duration-150 hover:scale-110 cursor-pointer"
                        >
                          <Heart
                            className={`w-[19px] h-[19px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] transition-colors ${
                              isWishlisted ? 'text-[#E5484D]' : 'text-white'
                            }`}
                            fill={isWishlisted ? 'currentColor' : 'none'}
                            strokeWidth={1.65}
                          />
                        </button>
                      </div>

                      {/* Product Title, Star Rating & Stacked Pricing */}
                      <div className="pt-2.5 pr-1">
                        <h3 className="font-redhat text-[14px] font-medium leading-[20px] tracking-[0.35px] text-[#333333] line-clamp-2 min-h-[40px]">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left hover:text-[#111111] transition-colors cursor-pointer"
                          >
                            {product.name} ({product.finishes[0]?.name || product.wood})
                          </button>
                        </h3>

                        {/* 5-Star Rating & Review Count */}
                        <div className="mt-1.5 flex items-center gap-1.5">
                          <div
                            className="flex items-center gap-[2px] text-[#222222]"
                            aria-label={`Rated ${extended?.rating ?? 4.8} out of 5`}
                          >
                            {[0, 1, 2, 3, 4].map((starIdx) => (
                              <Star
                                key={starIdx}
                                className="w-[12px] h-[12px] fill-current"
                                strokeWidth={1.5}
                              />
                            ))}
                          </div>
                          <span className="text-[12.5px] font-normal leading-[18px] tracking-[0.2px] text-[#555555] tabular-nums">
                            ({ratingCount})
                          </span>
                        </div>

                        {/* Selling Price */}
                        <div className="mt-2">
                          <span className="text-[18px] font-medium leading-[24px] tracking-[0.35px] text-[#222222] tabular-nums">
                            {formatINR(product.price)}
                          </span>
                        </div>

                        {/* Strikethrough MRP & Green % Off */}
                        {discountPercent > 0 && (
                          <div className="mt-0.5 flex items-center gap-2">
                            <span className="text-[13px] font-normal leading-[18px] tracking-[0.25px] text-[#757575] line-through tabular-nums">
                              {formatINR(product.compareAtPrice)}
                            </span>
                            <span className="text-[13px] font-medium leading-[18px] tracking-[0.25px] text-[#2E9E44]">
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
              <div className="mt-8 sm:mt-9 flex justify-center">
                <button
                  type="button"
                  onClick={() => onOpenCatalogue(viewAllTargetCategory)}
                  className="inline-flex items-center gap-2 px-7 py-2.5 rounded-lg border border-[#333333] bg-white hover:bg-[#244237] hover:border-[#244237] text-[#333333] hover:text-white text-[14px] font-medium leading-[20px] tracking-[0.35px] transition-all duration-200 cursor-pointer"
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
      <section className="py-12 lg:py-16 bg-[#F2EFEA]/65 border-y border-[#E6E2DA]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#244237] mb-2">
                A Piece for Every Part of Home
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1D1B]">
                Shop by Categories
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenCatalogue('all')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#244237] hover:text-[#1B332A] self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              Browse complete range
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4-Category Showcase Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CATEGORIES.map((category) => {
              const isSelected = activeRoom === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    onChangeTab('all');
                    onChangeRoom(category.id, null);
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`group text-left rounded-2xl overflow-hidden bg-white border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#244237] ring-1 ring-[#244237]'
                      : 'border-[#E6E2DA] hover:border-[#C9C3B8]'
                  }`}
                >
                  <div className="aspect-[4/3] bg-[#EAE5DC] overflow-hidden">
                    <ResilientImage
                      src={category.image}
                      alt={`${category.label} furniture category`}
                      className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                        category.imagePosition || 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-sans text-base font-semibold text-[#1A1D1B] group-hover:text-[#244237] transition-colors">
                      {category.label}
                    </h3>
                    <p className="text-xs text-[#6C736F] mt-1 truncate">
                      {category.countLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
