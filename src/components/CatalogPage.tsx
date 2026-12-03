import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  ChevronDown,
  ChevronRight,
  Heart,
  PenLine,
  RotateCcw,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { formatINR, type Product } from '../data/catalog';
import { assetUrl } from '../lib/storage';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_SUBCATEGORY_GROUPS,
  getProductCategoryLabel,
  matchesCatalogueCategory,
  matchesCatalogueSubcategory,
  TRENDING_DISPLAY_ORDER,
  type CatalogueCategoryId,
} from '../data/catalogueCategories';
import { PRODUCT_EXTENDED_INFO } from '../data/productDetails';
import { ResilientImage } from './ResilientImage';

const winterBannerImg = assetUrl('images/catalogue_winter_banner.jpg');

interface CatalogPageProps {
  products: Product[];
  initialCategory: CatalogueCategoryId;
  initialSubcategory?: string | null;
  wishlistIds: string[];
  onBackHome: () => void;
  onChangeCategory: (category: CatalogueCategoryId) => void;
  onChangeSubcategory?: (subcategory: string | null) => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenCustomCraft: (prefillLabel?: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc' | 'discount-desc';
type PriceRangeId = 'all' | 'under-25k' | '25k-55k' | 'above-55k';

const WOOD_FILTERS = [
  { id: 'sheesham', label: 'Solid Sheesham' },
  { id: 'teak', label: 'Burma-Grade Teak' },
  { id: 'walnut', label: 'Indian Walnut' },
  { id: 'rattan', label: 'Woven Rattan Cane' },
] as const;

const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-25k', label: 'Under ₹25,000' },
  { id: '25k-55k', label: '₹25,000 – ₹55,000' },
  { id: 'above-55k', label: 'Above ₹55,000' },
];

const FINISH_FILTERS = [
  { name: 'Warm Teak', swatch: '#8E623D' },
  { name: 'Deep Walnut', swatch: '#5E4232' },
  { name: 'Natural Honey', swatch: '#B38554' },
] as const;

export function CatalogPage({
  products,
  initialCategory,
  initialSubcategory = null,
  wishlistIds,
  onBackHome,
  onChangeCategory,
  onChangeSubcategory,
  onSelectProduct,
  onToggleWishlist,
  onQuickAdd,
  onOpenCustomCraft,
}: CatalogPageProps) {
  const [activeCategory, setActiveCategory] = useState<CatalogueCategoryId>(initialCategory);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(initialSubcategory);
  const [expandedCategories, setExpandedCategories] = useState<CatalogueCategoryId[]>(() =>
    initialCategory !== 'all' ? [initialCategory] : []
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWoods, setSelectedWoods] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all');
  const [selectedFinish, setSelectedFinish] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setActiveCategory(initialCategory);
    if (initialCategory !== 'all') {
      setExpandedCategories((prev) =>
        prev.includes(initialCategory) ? prev : [...prev, initialCategory]
      );
    }
  }, [initialCategory]);

  useEffect(() => {
    setActiveSubcategory(initialSubcategory ?? null);
  }, [initialSubcategory]);

  const handleCategorySelect = (catId: CatalogueCategoryId) => {
    setActiveCategory(catId);
    setActiveSubcategory(null);
    onChangeCategory(catId);
    onChangeSubcategory?.(null);
    if (catId !== 'all') {
      setExpandedCategories((prev) => (prev.includes(catId) ? prev : [...prev, catId]));
    }
  };

  const handleSubcategorySelect = (catId: CatalogueCategoryId, subLabel: string) => {
    const isSameSelection = activeCategory === catId && activeSubcategory === subLabel;
    if (isSameSelection) {
      setActiveSubcategory(null);
      onChangeSubcategory?.(null);
      return;
    }

    if (activeCategory !== catId) {
      setActiveCategory(catId);
      onChangeCategory(catId);
    }
    setActiveSubcategory(subLabel);
    onChangeSubcategory?.(subLabel);
    setExpandedCategories((prev) => (prev.includes(catId) ? prev : [...prev, catId]));
  };

  const toggleCategoryExpand = (catId: CatalogueCategoryId) => {
    setExpandedCategories((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const toggleWood = (woodId: string) => {
    setSelectedWoods((prev) =>
      prev.includes(woodId) ? prev.filter((item) => item !== woodId) : [...prev, woodId]
    );
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedWoods([]);
    setPriceRange('all');
    setSelectedFinish(null);
    setSortBy('featured');
    setActiveSubcategory(null);
    onChangeSubcategory?.(null);
    handleCategorySelect('all');
  };

  const activeCategoryMeta =
    CATALOGUE_CATEGORIES.find((c) => c.id === activeCategory) ?? CATALOGUE_CATEGORIES[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<CatalogueCategoryId, number> = {
      all: products.length,
      living: 0,
      sofa: 0,
      beds: 0,
      mattress: 0,
      dining: 0,
      'study-room': 0,
      'tv-unit': 0,
      'coffee-table': 0,
      outdoor: 0,
    };
    for (const cat of CATALOGUE_CATEGORIES) {
      if (cat.id === 'all') continue;
      counts[cat.id] = products.filter((p) => matchesCatalogueCategory(p, cat.id)).length;
    }
    return counts;
  }, [products]);

  const subcategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATALOGUE_CATEGORIES) {
      const groups = CATALOGUE_SUBCATEGORY_GROUPS[cat.id];
      for (const group of groups) {
        for (const item of group.items) {
          counts[`${cat.id}::${item}`] = products.filter(
            (p) => matchesCatalogueCategory(p, cat.id) && matchesCatalogueSubcategory(p, item)
          ).length;
        }
      }
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = products.filter((product) => {
      if (!matchesCatalogueCategory(product, activeCategory)) return false;
      if (!matchesCatalogueSubcategory(product, activeSubcategory)) return false;

      if (query) {
        const haystack = [
          product.name,
          product.category,
          product.wood,
          product.dimensions,
          ...product.subcategories,
          ...product.finishes.map((f) => f.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (selectedWoods.length > 0) {
        const woodText = `${product.wood} ${product.name} ${product.description}`.toLowerCase();
        const matchesWood = selectedWoods.some((w) => woodText.includes(w));
        if (!matchesWood) return false;
      }

      if (priceRange === 'under-25k' && product.price >= 25000) return false;
      if (priceRange === '25k-55k' && (product.price < 25000 || product.price > 55000)) {
        return false;
      }
      if (priceRange === 'above-55k' && product.price <= 55000) return false;

      if (selectedFinish) {
        const hasFinish = product.finishes.some(
          (f) => f.name.toLowerCase() === selectedFinish.toLowerCase()
        );
        if (!hasFinish) return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating-desc') {
        const rA = PRODUCT_EXTENDED_INFO[a.id]?.rating ?? 4.8;
        const rB = PRODUCT_EXTENDED_INFO[b.id]?.rating ?? 4.8;
        return rB - rA;
      }
      if (sortBy === 'discount-desc') {
        const dA = (a.compareAtPrice - a.price) / a.compareAtPrice;
        const dB = (b.compareAtPrice - b.price) / b.compareAtPrice;
        return dB - dA;
      }
      const idxA = TRENDING_DISPLAY_ORDER.indexOf(a.id);
      const idxB = TRENDING_DISPLAY_ORDER.indexOf(b.id);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });
  }, [
    products,
    activeCategory,
    activeSubcategory,
    searchQuery,
    selectedWoods,
    priceRange,
    selectedFinish,
    sortBy,
  ]);

  const activeFilterCount =
    (activeSubcategory ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0) +
    selectedWoods.length +
    (priceRange !== 'all' ? 1 : 0) +
    (selectedFinish ? 1 : 0);

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Search Models */}
      <div>
        <label
          htmlFor="catalogue-model-search"
          className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-[#5C635F] mb-2.5"
        >
          Search Models
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#7D837F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="catalogue-model-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Name, wood, finish..."
            className="w-full pl-9 pr-8 py-2.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F7] focus:bg-white text-[13.5px] text-[#1A1D1B] placeholder:text-[#8E9490] focus:border-[#244237] focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-[#7D837F] hover:text-[#1A1D1B] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category & Subcategory List */}
      <div className="pt-5 border-t border-[#F0ECE4]">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#5C635F]">
            Category
          </p>
          {activeSubcategory && (
            <button
              type="button"
              onClick={() => {
                setActiveSubcategory(null);
                onChangeSubcategory?.(null);
              }}
              className="text-[11px] font-medium text-[#244237] hover:text-[#1B332A] cursor-pointer"
            >
              Clear sub
            </button>
          )}
        </div>
        <div className="space-y-1.5">
          {CATALOGUE_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const subGroups = CATALOGUE_SUBCATEGORY_GROUPS[cat.id];
            const hasSubs = subGroups.length > 0;
            const isExpanded = hasSubs && expandedCategories.includes(cat.id);

            return (
              <div key={cat.id}>
                <div
                  className={`flex items-center rounded-xl transition-all border ${
                    isSelected
                      ? 'bg-[#1A1D1B] text-white border-[#1A1D1B] shadow-2xs'
                      : 'bg-white text-[#333333] border-[#E6E2DA] hover:border-[#244237]/45 hover:bg-[#FAF9F7]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      handleCategorySelect(cat.id);
                      if (!hasSubs) {
                        setMobileFiltersOpen(false);
                      }
                    }}
                    className={`flex-1 min-w-0 flex items-center justify-between py-2.5 pl-3.5 text-[13.5px] font-medium cursor-pointer text-left ${
                      hasSubs ? 'pr-1.5' : 'pr-3.5'
                    }`}
                  >
                    <span className="truncate">{cat.sidebarLabel}</span>
                    <span
                      className={`text-[12px] font-semibold tabular-nums ml-2 shrink-0 ${
                        isSelected ? 'text-[#D6E4DD]' : 'text-[#6C736F]'
                      }`}
                    >
                      {categoryCounts[cat.id]}
                    </span>
                  </button>

                  {hasSubs && (
                    <button
                      type="button"
                      onClick={() => toggleCategoryExpand(cat.id)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${cat.sidebarLabel} subcategories`}
                      className={`px-2 py-2.5 mr-0.5 rounded-r-xl flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                        isSelected
                          ? 'text-[#D6E4DD] hover:text-white'
                          : 'text-[#6C736F] hover:text-[#1A1D1B]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {isExpanded && (
                  <div className="mt-2 mb-1.5 ml-2.5 pl-3 border-l-2 border-[#E6E2DA] space-y-3">
                    {subGroups.map((group) => (
                      <div key={`${cat.id}-${group.heading}`}>
                        <p className="text-[10.5px] font-semibold tracking-[0.09em] uppercase text-[#7D837F] mb-1 px-1.5">
                          {group.heading}
                        </p>
                        <div className="space-y-0.5">
                          {group.items.map((subLabel) => {
                            const isSubSelected =
                              activeCategory === cat.id && activeSubcategory === subLabel;
                            const count = subcategoryCounts[`${cat.id}::${subLabel}`] ?? 0;

                            return (
                              <button
                                key={`${cat.id}-${group.heading}-${subLabel}`}
                                type="button"
                                onClick={() => {
                                  handleSubcategorySelect(cat.id, subLabel);
                                  setMobileFiltersOpen(false);
                                }}
                                aria-pressed={isSubSelected}
                                className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-left text-[12.5px] transition-colors cursor-pointer ${
                                  isSubSelected
                                    ? 'bg-[#EBF1EE] text-[#244237] font-semibold'
                                    : 'text-[#4E5551] hover:bg-[#F5F3EF] hover:text-[#1A1D1B]'
                                }`}
                              >
                                <span className="truncate">{subLabel}</span>
                                <span
                                  className={`text-[11px] tabular-nums shrink-0 ${
                                    isSubSelected
                                      ? 'text-[#244237] font-semibold'
                                      : count > 0
                                        ? 'text-[#7D837F]'
                                        : 'text-[#B8B1A5]'
                                  }`}
                                >
                                  {count}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Wood & Material */}
      <div className="pt-5 border-t border-[#F0ECE4]">
        <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#5C635F] mb-3">
          Wood &amp; Material
        </p>
        <div className="space-y-2">
          {WOOD_FILTERS.map((wood) => {
            const checked = selectedWoods.includes(wood.id);
            return (
              <label
                key={wood.id}
                className="flex items-center gap-2.5 text-[13.5px] text-[#333333] cursor-pointer select-none group"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleWood(wood.id)}
                  className="w-4 h-4 rounded border-[#CFC9BE] accent-[#244237] cursor-pointer"
                />
                <span className="group-hover:text-[#1A1D1B] transition-colors">
                  {wood.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-5 border-t border-[#F0ECE4]">
        <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#5C635F] mb-3">
          Price Range
        </p>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const isSelected = priceRange === range.id;
            return (
              <button
                key={range.id}
                type="button"
                onClick={() => setPriceRange(range.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#EBF1EE] text-[#244237] font-semibold'
                    : 'text-[#4E5551] hover:bg-[#F5F3EF] hover:text-[#1A1D1B]'
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Polish / Finish Shade */}
      <div className="pt-5 border-t border-[#F0ECE4]">
        <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#5C635F] mb-3">
          Wood Polish Finish
        </p>
        <div className="flex flex-wrap gap-2">
          {FINISH_FILTERS.map((finish) => {
            const isSelected = selectedFinish === finish.name;
            return (
              <button
                key={finish.name}
                type="button"
                onClick={() =>
                  setSelectedFinish((prev) => (prev === finish.name ? null : finish.name))
                }
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[12.5px] font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#244237] bg-[#EBF1EE] text-[#244237]'
                    : 'border-[#E6E2DA] bg-white text-[#333333] hover:border-[#B8B1A5]'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: finish.swatch }}
                />
                {finish.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#FAF9F7] min-h-[75vh] pb-20 lg:pb-24 font-redhat">
      {/* Compact Editorial Banner & Header */}
      <div className="bg-white border-b border-[#E6E2DA]">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-10 pt-3 pb-4 sm:py-5 lg:py-7">
          {/* Desktop Breadcrumb */}
          <div className="hidden lg:flex items-center gap-2 text-[13px] text-[#6C736F] mb-3.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-medium text-[#244237] hover:text-[#1B332A] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#B8B1A5]" />
            <button
              type="button"
              onClick={() => handleCategorySelect('all')}
              className={`cursor-pointer transition-colors ${
                activeCategory === 'all'
                  ? 'text-[#1A1D1B] font-semibold'
                  : 'hover:text-[#1A1D1B]'
              }`}
            >
              Catalogue
            </button>
            {activeCategory !== 'all' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[#B8B1A5]" />
                {activeSubcategory ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubcategory(null);
                      onChangeSubcategory?.(null);
                    }}
                    className="hover:text-[#1A1D1B] cursor-pointer transition-colors"
                  >
                    {activeCategoryMeta.sidebarLabel}
                  </button>
                ) : (
                  <span className="text-[#1A1D1B] font-semibold">
                    {activeCategoryMeta.sidebarLabel}
                  </span>
                )}
              </>
            )}
            {activeSubcategory && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[#B8B1A5]" />
                <span className="text-[#1A1D1B] font-semibold">{activeSubcategory}</span>
              </>
            )}
          </div>

          {/* Promotional Banner Image */}
          <div className="mb-3 sm:mb-4 rounded-xl overflow-hidden border border-[#E6DFD3] bg-[#FAF6F0]">
            <img
              src={winterBannerImg}
              alt="Winter Home Refresh — Up to 75% Off, No Cost EMI & Additional Offers"
              className="w-full h-auto block"
            />
          </div>

          {/* Compact Title + Inline Product Count */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h1 className="font-serif text-[22px] sm:text-[28px] font-medium tracking-tight text-[#1A1D1B] leading-[1.15]">
                {activeSubcategory ?? activeCategoryMeta.sidebarLabel}
              </h1>
              <span className="text-[12.5px] sm:text-[14px] font-medium text-[#6C736F] tabular-nums">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>
            </div>

            <div className="hidden lg:flex flex-wrap items-center gap-2 shrink-0">
              <span className="px-3 py-1.5 rounded-lg bg-[#F6F3ED] border border-[#E6E2DA] text-[12px] font-medium text-[#333333]">
                3-Yr Structural Warranty
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#F6F3ED] border border-[#E6E2DA] text-[12px] font-medium text-[#333333]">
                Custom Finishes
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#F6F3ED] border border-[#E6E2DA] text-[12px] font-medium text-[#333333]">
                Workshop Direct
              </span>
            </div>
          </div>

          {/* Slim Quick Category Pills */}
          <div className="mt-3 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pt-0.5">
            {CATALOGUE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`px-3 py-1.5 rounded-full text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#244237] text-white border-[#244237]'
                      : 'bg-[#FAF9F7] text-[#333333] border-[#E6E2DA] hover:border-[#244237]/45 hover:bg-white'
                  }`}
                >
                  {cat.tabLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Two-Column Catalogue Shell */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pt-3.5 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-[268px_minmax(0,1fr)] gap-6 items-start">
          {/* Left Sticky Sidebar (Desktop) */}
          <aside className="hidden lg:block bg-white rounded-2xl border border-[#E6E2DA] p-5 sticky top-[96px] max-h-[calc(100vh-116px)] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#F0ECE4]">
              <div className="flex items-center gap-2 text-[#1A1D1B]">
                <SlidersHorizontal className="w-4 h-4 text-[#244237]" />
                <span className="text-[15px] font-semibold">Filters</span>
              </div>
              {(activeFilterCount > 0 || activeCategory !== 'all') && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#244237] hover:text-[#1B332A] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>

            {renderFilterControls()}
          </aside>

          {/* Right Column: Desktop Toolbar + 2-Col Mobile / 3-Col Desktop Product Grid */}
          <div className="min-w-0">
            {/* Desktop Sort & Active Filter Pill Bar */}
            <div className="hidden lg:flex items-center justify-between gap-3 bg-white rounded-2xl border border-[#E6E2DA] px-4 py-3 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[13.5px] text-[#5C635F]">
                  Showing{' '}
                  <span className="font-semibold text-[#1A1D1B] tabular-nums">
                    {filteredProducts.length}
                  </span>{' '}
                  handcrafted {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                </p>
                {activeSubcategory && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubcategory(null);
                      onChangeSubcategory?.(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EBF1EE] text-[#244237] text-[12px] font-semibold hover:bg-[#DDE7E2] transition-colors cursor-pointer"
                  >
                    {activeSubcategory}
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="catalogue-sort"
                  className="text-[13px] text-[#6C736F] whitespace-nowrap"
                >
                  Sort by:
                </label>
                <select
                  id="catalogue-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-1.5 rounded-xl border border-[#E6E2DA] bg-white text-[13.5px] font-medium text-[#1A1D1B] focus:border-[#244237] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured Craft</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Top Rated</option>
                  <option value="discount-desc">Highest Savings</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips on Mobile (only shown when filters are applied) */}
            {(activeSubcategory || activeFilterCount > 0) && (
              <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar mb-3">
                {activeSubcategory && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubcategory(null);
                      onChangeSubcategory?.(null);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EBF1EE] text-[#244237] text-[11.5px] font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {activeSubcategory}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#E6E2DA] text-[#4E5551] text-[11.5px] font-medium whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset ({activeFilterCount})
                  </button>
                )}
              </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E6E2DA] p-10 sm:p-12 text-center">
                <h2 className="font-redhat text-lg sm:text-xl font-semibold text-[#1A1D1B] mb-2">
                  No pieces match your current filters
                </h2>
                <p className="text-[13px] sm:text-[14px] text-[#5C635F] max-w-md mx-auto mb-6 leading-relaxed">
                  Try clearing a filter or tell our workshop what dimensions and wood finish you
                  have in mind for a made-to-order quote.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-5 py-2.5 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCustomCraft(activeSubcategory ?? activeCategoryMeta.sidebarLabel)
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E6E2DA] bg-white hover:bg-[#F5F3EF] text-[#1A1D1B] text-[13.5px] font-medium transition-colors cursor-pointer"
                  >
                    <PenLine className="w-4 h-4 text-[#244237]" />
                    Request Custom Size
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5">
                {filteredProducts.map((product) => {
                  const isWishlisted = wishlistIds.includes(product.id);
                  const extended = PRODUCT_EXTENDED_INFO[product.id];
                  const rating = extended?.rating ?? 4.8;
                  const ratingCount = extended?.ratingCount ?? 94;
                  const discountPercent =
                    product.compareAtPrice > product.price
                      ? Math.round(
                          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
                        )
                      : 0;
                  const badgeLabel =
                    product.tag === 'Best Seller'
                      ? 'BESTSELLER'
                      : product.tag === 'New Launch'
                        ? 'NEW'
                        : product.tag === 'Most Popular'
                          ? 'POPULAR'
                          : null;

                  return (
                    <article
                      key={product.id}
                      className="group bg-white rounded-xl sm:rounded-2xl border border-[#E6E2DA] hover:border-[#CFC9BE] hover:shadow-[0_10px_28px_rgba(26,29,27,0.08)] transition-all duration-200 overflow-hidden flex flex-col"
                    >
                      {/* Image Area */}
                      <div className="relative aspect-square sm:aspect-[4/3] bg-[#F2EFEA] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="block w-full h-full text-left cursor-pointer focus-visible:outline-none"
                          aria-label={`View details for ${product.name}`}
                        >
                          <ResilientImage
                            src={product.image}
                            alt={product.name}
                            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                              product.imagePosition || 'object-center'
                            }`}
                          />
                        </button>

                        {/* Top-left Pill Badge (matches reference BESTSELLER tag) */}
                        {badgeLabel && (
                          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 rounded-full bg-white/95 text-[#1A1D1B] text-[9px] sm:text-[10px] font-bold tracking-[0.06em] uppercase shadow-xs pointer-events-none">
                            {badgeLabel}
                          </span>
                        )}

                        {/* Circular White Wishlist Button */}
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label={
                            isWishlisted
                              ? `Remove ${product.name} from wishlist`
                              : `Save ${product.name} to wishlist`
                          }
                          aria-pressed={isWishlisted}
                          className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 hover:bg-white shadow-sm flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
                              isWishlisted ? 'text-[#E5484D]' : 'text-[#333333]'
                            }`}
                            fill={isWishlisted ? 'currentColor' : 'none'}
                            strokeWidth={1.8}
                          />
                        </button>
                      </div>

                      {/* Card Body */}
                      <div className="p-2.5 sm:p-4 flex-1 flex flex-col">
                        {/* Category Label + Rating Badge (desktop) */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[9.5px] sm:text-[11px] font-semibold tracking-[0.07em] uppercase text-[#6C736F] truncate">
                            {getProductCategoryLabel(product)}
                          </span>

                          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF5EA] border border-[#EFE2C6] text-[12px] font-semibold text-[#1A1D1B] shrink-0 tabular-nums">
                            <Star className="w-3 h-3 text-[#D98218] fill-current" />
                            {rating.toFixed(1)}
                            <span className="font-normal text-[#6C736F]">({ratingCount})</span>
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="font-redhat mt-1 sm:mt-2 text-[12.5px] sm:text-[15.5px] font-semibold leading-[1.32] sm:leading-[1.35] text-[#1A1D1B] line-clamp-2 min-h-[33px] sm:min-h-[42px]">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left hover:text-[#244237] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h2>

                        {/* Wood & Dimensions Subtitle (desktop/tablet) */}
                        <p className="hidden sm:block mt-1 text-[12.5px] text-[#6C736F] truncate">
                          {product.wood} &middot; {product.dimensions}
                        </p>

                        {/* Finish Swatches (desktop/tablet) */}
                        <div className="hidden sm:flex mt-3 mb-4 items-center gap-1.5">
                          {product.finishes.map((finish) => (
                            <span
                              key={finish.name}
                              title={finish.name}
                              className="w-3.5 h-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: finish.swatch }}
                            />
                          ))}
                          <span className="text-[11.5px] text-[#6C736F] ml-1">
                            {product.finishes.length} finishes
                          </span>
                        </div>

                        {/* Price & Custom Size Row */}
                        <div className="mt-auto pt-2 sm:pt-3.5 sm:border-t sm:border-[#F0ECE4] flex items-baseline justify-between gap-1.5">
                          <div className="flex flex-wrap items-baseline gap-1 sm:gap-1.5">
                            <span className="text-[14px] sm:text-[18px] font-bold text-[#1A1D1B] tabular-nums">
                              {formatINR(product.price)}
                            </span>
                            {discountPercent > 0 && (
                              <>
                                <span className="text-[10.5px] sm:text-[12.5px] text-[#8A8F8C] line-through tabular-nums">
                                  {formatINR(product.compareAtPrice)}
                                </span>
                                <span className="hidden sm:inline text-[12px] font-semibold text-[#2E9E44]">
                                  {discountPercent}% off
                                </span>
                              </>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenCustomCraft(product.name)}
                            className="hidden sm:inline text-[12px] font-semibold text-[#2E9E44] hover:text-[#217A33] whitespace-nowrap cursor-pointer"
                          >
                            Custom Size
                          </button>
                        </div>

                        {/* Actions (desktop/tablet) */}
                        <div className="hidden sm:grid mt-3.5 grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="py-2.5 px-3 rounded-xl border border-[#E6E2DA] bg-white hover:bg-[#F5F3EF] text-[13px] font-semibold text-[#1A1D1B] transition-colors cursor-pointer"
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(product)}
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-[13px] font-semibold text-white transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Add to Bag
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Filter & Sort Bar (Mobile, matches reference site) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E6E2DA] shadow-[0_-4px_20px_rgba(26,29,27,0.08)]">
        <div className="grid grid-cols-2 divide-x divide-[#E6E2DA] h-12">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="flex items-center justify-center gap-2 text-[13px] font-semibold text-[#1A1D1B] cursor-pointer active:bg-[#FAF9F7]"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#244237]" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#EFECE6] text-[#1A1D1B] text-[11px] font-semibold flex items-center justify-center tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="relative flex items-center justify-center px-3">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#244237] mr-1.5 shrink-0 pointer-events-none" />
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none bg-transparent pr-5 text-[13px] font-semibold text-[#1A1D1B] focus:outline-none cursor-pointer truncate"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Top Rated</option>
              <option value="discount-desc">Highest Savings</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#6C736F] ml-1 shrink-0 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter catalogue"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-[86%] max-w-[330px] bg-white h-full overflow-y-auto p-5 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E6E2DA]">
              <div className="flex items-center gap-2 text-[#1A1D1B]">
                <SlidersHorizontal className="w-4 h-4 text-[#244237]" />
                <span className="text-[15px] font-semibold">Filters</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1.5 rounded-lg text-[#4E5551] hover:bg-[#F2EFEA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1">{renderFilterControls()}</div>

            <div className="pt-4 mt-6 border-t border-[#E6E2DA] flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  resetAllFilters();
                  setMobileFiltersOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl border border-[#E6E2DA] text-[13.5px] font-medium text-[#333333] cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#244237] text-white text-[13.5px] font-semibold cursor-pointer"
              >
                Show {filteredProducts.length}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
