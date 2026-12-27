import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgePercent,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  MapPin,
  Maximize2,
  MessageSquare,
  Minus,
  PenLine,
  Plus,
  RefreshCw,
  Ruler,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Tag,
  ThumbsUp,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import { formatINR, type Product, type RoomCategory } from '../data/catalog';
import {
  getEstimatedDeliveryInfo,
  PRODUCT_EXTENDED_INFO,
  type ProductQA,
  type ProductReview,
} from '../data/productDetails';
import {
  getVariantGroupsForProduct,
  type ProductVariantGroup,
  type ProductVariantOption,
} from '../data/productVariants';
import { OptionDiagramSvg } from './OptionDiagramSvg';
import { ResilientImage } from './ResilientImage';

type DetailTabId =
  | 'pdp-overview'
  | 'pdp-specs'
  | 'pdp-reviews'
  | 'pdp-qna';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  isWishlisted: boolean;
  onBack: () => void;
  onSelectCategory: (room: RoomCategory | 'All') => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (payload: {
    product: Product;
    finish: string;
    size: string;
    unitPrice: number;
    quantity?: number;
  }) => void;
  onBuyNow: (payload: {
    product: Product;
    finish: string;
    size: string;
    unitPrice: number;
    quantity?: number;
  }) => void;
  onOpenCustomCraft: (prefillLabel?: string) => void;
  onShowToast: (message: string) => void;
}

function buildInitialVariants(groups: ProductVariantGroup[]): Record<string, string> {
  const initial: Record<string, string> = {};
  for (const group of groups) {
    const fallback = group.defaultOptionId ?? group.options[0]?.id;
    if (fallback) initial[group.id] = fallback;
  }
  return initial;
}

function groupVisualOptionsBySubGroup(
  options: ProductVariantOption[]
): Array<{ subGroup?: string; options: ProductVariantOption[] }> {
  const buckets: Array<{ subGroup?: string; options: ProductVariantOption[] }> = [];
  const indexByKey = new Map<string, number>();

  for (const opt of options) {
    const key = opt.subGroup ?? '__default__';
    const existingIdx = indexByKey.get(key);
    if (existingIdx !== undefined) {
      buckets[existingIdx].options.push(opt);
    } else {
      indexByKey.set(key, buckets.length);
      buckets.push({ subGroup: opt.subGroup, options: [opt] });
    }
  }
  return buckets;
}

function isLightHex(hex?: string): boolean {
  if (!hex) return true;
  const clean = hex.trim().replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return false;
  return 0.299 * r + 0.587 * g + 0.114 * b > 165;
}

export function ProductDetailPage({
  product,
  allProducts,
  isWishlisted,
  onBack,
  onSelectCategory,
  onSelectProduct,
  onToggleWishlist,
  onAddToBag,
  onBuyNow,
  onOpenCustomCraft,
  onShowToast,
}: ProductDetailPageProps) {
  const details = PRODUCT_EXTENDED_INFO[product.id];
  const variantGalleryIds = useMemo(
    () => new Set(Object.keys(details?.variantGalleries ?? {})),
    [details?.variantGalleries]
  );
  const variantGroups = useMemo(
    () => getVariantGroupsForProduct(product, variantGalleryIds),
    [product, variantGalleryIds]
  );

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [previewImageOverride, setPreviewImageOverride] = useState<string | null>(null);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() =>
    buildInitialVariants(
      getVariantGroupsForProduct(
        product,
        new Set(Object.keys(PRODUCT_EXTENDED_INFO[product.id]?.variantGalleries ?? {}))
      )
    )
  );
  const [quantity, setQuantity] = useState(1);

  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [pincode, setPincode] = useState('');
  const [pincodeError, setPincodeError] = useState<string | null>(null);
  const [deliveryResult, setDeliveryResult] = useState<{
    city: string;
    dateLabel: string;
    serviceNote: string;
  } | null>(null);

  const [emiOpen, setEmiOpen] = useState(false);
  const [showAllSpecs, setShowAllSpecs] = useState(false);
  const [activeDetailTab, setActiveDetailTab] = useState<DetailTabId | null>(null);

  // Interactive Reviews State
  const [userReviews, setUserReviews] = useState<ProductReview[]>([]);
  const [reviewFilter, setReviewFilter] = useState<'all' | 5 | 4 | 'low'>('all');
  const [reviewSort, setReviewSort] = useState<'helpful' | 'recent'>('helpful');
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [draftRating, setDraftRating] = useState(5);
  const [draftAuthor, setDraftAuthor] = useState('');
  const [draftCity, setDraftCity] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');

  // Interactive Q&A State
  const [userQuestions, setUserQuestions] = useState<ProductQA[]>([]);
  const [qaSearch, setQaSearch] = useState('');
  const [showAskForm, setShowAskForm] = useState(false);
  const [draftQuestion, setDraftQuestion] = useState('');
  const [draftAsker, setDraftAsker] = useState('');

  const mainStageRef = useRef<HTMLDivElement>(null);

  // Reset per-product state whenever product changes
  useEffect(() => {
    setActiveSlideIdx(0);
    setPreviewImageOverride(null);
    setSelectedVariants(
      buildInitialVariants(
        getVariantGroupsForProduct(
          product,
          new Set(Object.keys(PRODUCT_EXTENDED_INFO[product.id]?.variantGalleries ?? {}))
        )
      )
    );
    setQuantity(1);
    setZoomActive(false);
    setLightboxOpen(false);
    setEmiOpen(false);
    setShowAllSpecs(false);
    setActiveDetailTab(null);
    setReviewFilter('all');
    setShowReviewForm(false);
    setShowAskForm(false);
    setQaSearch('');
    setPincodeError(null);
    setDeliveryResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const activeGallery = useMemo(() => {
    if (!details) return [];
    let slides = details.gallery;
    if (details.variantGalleries) {
      for (const optId of Object.values(selectedVariants)) {
        if (optId && details.variantGalleries[optId]) {
          slides = details.variantGalleries[optId];
          break;
        }
      }
    }
    const photosOnly = slides.filter((slide) => slide.type === 'photo');
    return photosOnly.length > 0 ? photosOnly : slides;
  }, [details, selectedVariants]);

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (!lightboxOpen || activeGallery.length === 0) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setPreviewImageOverride(null);
        setActiveSlideIdx((prev) => (prev + 1) % activeGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setPreviewImageOverride(null);
        setActiveSlideIdx(
          (prev) => (prev - 1 + activeGallery.length) % activeGallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, activeGallery]);

  const selectedOptionByGroup = useMemo(() => {
    const map: Record<string, ProductVariantOption | undefined> = {};
    for (const group of variantGroups) {
      const selectedId = selectedVariants[group.id];
      map[group.id] =
        group.options.find((opt) => opt.id === selectedId) ??
        group.options.find((opt) => opt.id === group.defaultOptionId) ??
        group.options[0];
    }
    return map;
  }, [variantGroups, selectedVariants]);

  const totalDelta = variantGroups.reduce(
    (sum, group) => sum + (selectedOptionByGroup[group.id]?.priceDelta ?? 0),
    0
  );

  const firstVisualGroup = variantGroups.find((g) => g.kind === 'visual-cards');
  const selectedFinishSummary =
    (firstVisualGroup ? selectedOptionByGroup[firstVisualGroup.id]?.label : undefined) ||
    product.finishes[0]?.name ||
    'Warm Teak';

  const remainingSelectedLabels = variantGroups
    .filter((g) => g.id !== firstVisualGroup?.id)
    .map((g) => selectedOptionByGroup[g.id]?.label)
    .filter((label): label is string => Boolean(label));

  const selectedConfigSummary =
    remainingSelectedLabels.length > 0
      ? remainingSelectedLabels.join(' · ')
      : product.sizes[0]?.label || 'Standard';

  const unitPrice = Math.max(4999, product.price + totalDelta);
  const unitCompare = Math.max(unitPrice + 4000, product.compareAtPrice + totalDelta);
  const discountPct = Math.round(((unitCompare - unitPrice) / unitCompare) * 100);
  const totalSavings = (unitCompare - unitPrice) * quantity;
  const totalPrice = unitPrice * quantity;
  const monthlyNoCostEmi = Math.round(totalPrice / 6);

  const combinedReviews = useMemo(() => {
    const base = details?.reviews ?? [];
    const productUserReviews = userReviews.filter((r) =>
      r.id.startsWith(`${product.id}-`)
    );
    const merged = [...productUserReviews, ...base];
    const filtered = merged.filter((rev) => {
      if (reviewFilter === 'all') return true;
      if (reviewFilter === 5) return rev.rating === 5;
      if (reviewFilter === 4) return rev.rating === 4;
      return rev.rating <= 3;
    });
    if (reviewSort === 'helpful') {
      return [...filtered].sort(
        (a, b) =>
          b.helpfulCount +
          (helpfulVotes[b.id] ? 1 : 0) -
          (a.helpfulCount + (helpfulVotes[a.id] ? 1 : 0))
      );
    }
    return filtered;
  }, [details, userReviews, product.id, reviewFilter, reviewSort, helpfulVotes]);

  const combinedQuestions = useMemo(() => {
    const base = details?.qna ?? [];
    const productUserQs = userQuestions.filter((q) =>
      q.id.startsWith(`${product.id}-`)
    );
    const merged = [...productUserQs, ...base];
    const q = qaSearch.trim().toLowerCase();
    if (!q) return merged;
    return merged.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    );
  }, [details, userQuestions, product.id, qaSearch]);

  const similarProducts = useMemo(() => {
    const sameCategory = allProducts.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = allProducts.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [allProducts, product]);

  if (!details) return null;

  const activeSlide = activeGallery[activeSlideIdx] || activeGallery[0];
  const isShowingPhoto = Boolean(previewImageOverride) || activeSlide.type === 'photo';
  const stageImage = previewImageOverride ?? activeSlide.image;

  const totalRatingCount =
    details.ratingCount +
    userReviews.filter((r) => r.id.startsWith(`${product.id}-`)).length;

  const totalReviewCount =
    details.reviewCount +
    userReviews.filter((r) => r.id.startsWith(`${product.id}-`)).length;

  const distribution = [...details.ratingDistribution] as [
    number,
    number,
    number,
    number,
    number,
  ];
  userReviews
    .filter((r) => r.id.startsWith(`${product.id}-`))
    .forEach((r) => {
      const idx = Math.max(0, Math.min(4, 5 - r.rating));
      distribution[idx] += 1;
    });

  const handleMouseMoveStage = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isShowingPhoto || !mainStageRef.current) return;
    const rect = mainStageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setPincodeError('Enter a valid 6-digit Indian PIN code (e.g. 560038 or 400001).');
      setDeliveryResult(null);
      return;
    }
    setPincodeError(null);
    setDeliveryResult(getEstimatedDeliveryInfo(cleaned, product.leadTime));
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#product/${product.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      onShowToast('Product link copied to clipboard.');
    } catch {
      onShowToast(`Share link ready for "${product.name}".`);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftBody.trim() || !draftAuthor.trim()) return;
    const newRev: ProductReview = {
      id: `${product.id}-user-${Date.now()}`,
      author: draftAuthor.trim(),
      city: draftCity.trim() || 'India',
      rating: draftRating,
      title: draftTitle.trim(),
      body: draftBody.trim(),
      date: 'Just now',
      variantPurchased: selectedConfigSummary
        ? `${selectedFinishSummary} · ${selectedConfigSummary}`
        : selectedFinishSummary,
      helpfulCount: 0,
      verified: true,
    };
    setUserReviews((prev) => [newRev, ...prev]);
    setDraftAuthor('');
    setDraftCity('');
    setDraftTitle('');
    setDraftBody('');
    setDraftRating(5);
    setShowReviewForm(false);
    onShowToast('Thank you! Your review has been published.');
  };

  const handleSubmitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftQuestion.trim()) return;
    const newQ: ProductQA = {
      id: `${product.id}-qa-${Date.now()}`,
      question: draftQuestion.trim(),
      answer:
        'Thank you for asking! Our Jodhpur & Bengaluru workshop specialists typically confirm custom queries within 4 business hours. Standard lead time and wood swatch samples apply to this configuration.',
      askedBy: draftAsker.trim() || 'Verified Shopper',
      answeredBy: 'Aswan Concierge Desk',
      date: 'Just now',
    };
    setUserQuestions((prev) => [newQ, ...prev]);
    setDraftQuestion('');
    setDraftAsker('');
    setShowAskForm(false);
    onShowToast('Your question has been posted.');
  };

  const openDetailTab = (id: DetailTabId, shouldScroll = false) => {
    setActiveDetailTab(id);
    if (shouldScroll) {
      window.requestAnimationFrame(() => {
        document
          .getElementById('pdp-details-bar')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const toggleDetailTab = (id: DetailTabId) => {
    setActiveDetailTab((prev) => (prev === id ? null : id));
  };

  const visibleSpecGroups = showAllSpecs
    ? details.specGroups
    : details.specGroups.slice(0, 2);

  return (
    <div className="bg-[#FAF9F7] pb-24 lg:pb-16">
      {/* Top Breadcrumb & Return Strip */}
      <div className="border-b border-[#EAE6DF] bg-white/80">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-3 flex items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#6C736F] min-w-0 overflow-hidden"
          >
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-[#1A1D1B] hover:text-[#244237] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onSelectCategory(product.category)}
              className="hover:text-[#244237] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {product.category}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#1A1D1B] font-medium truncate">{product.name}</span>
          </nav>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E5551] hover:text-[#244237] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>

      {/* Above-the-Fold Main 2-Column Product Module (Flipkart / Amazon Split) */}
      <section className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-5 sm:pt-7 lg:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* LEFT COLUMN: Sticky Gallery + Thumbnails + Primary CTAs */}
          <div className="lg:col-span-6 lg:sticky lg:top-[86px]">
            <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
              {/* Thumbnail Strip (Vertical on sm+, Horizontal on mobile) */}
              <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar sm:w-[76px] shrink-0">
                {activeGallery.map((slide, idx) => {
                  const isActive = !previewImageOverride && idx === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        setPreviewImageOverride(null);
                        setActiveSlideIdx(idx);
                      }}
                      onMouseEnter={() => {
                        setPreviewImageOverride(null);
                        setActiveSlideIdx(idx);
                      }}
                      aria-label={`View ${slide.label}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] rounded-xl overflow-hidden border transition-all shrink-0 cursor-pointer ${
                        isActive
                          ? 'border-[#244237] ring-2 ring-[#244237]/15 bg-white'
                          : 'border-[#E6E2DA] bg-[#F2EFEA] hover:border-[#B8B1A5]'
                      }`}
                    >
                      {slide.type === 'photo' && slide.image ? (
                        <ResilientImage
                          src={slide.image}
                          alt={slide.label}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-[#F4F1EA] text-[#244237] px-1">
                          <Ruler className="w-5 h-5 mb-1" strokeWidth={1.6} />
                          <span className="text-[9.5px] font-semibold tracking-wide uppercase">
                            Specs
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Main Stage with Hover Zoom & Lightbox Trigger */}
              <div className="flex-1 min-w-0">
                <div
                  ref={mainStageRef}
                  onMouseEnter={() => {
                    if (isShowingPhoto) setZoomActive(true);
                  }}
                  onMouseLeave={() => setZoomActive(false)}
                  onMouseMove={handleMouseMoveStage}
                  onClick={() => {
                    if (isShowingPhoto) setLightboxOpen(true);
                  }}
                  className={`relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F2EFEA] border border-[#E6E2DA] ${
                    isShowingPhoto ? 'cursor-zoom-in' : ''
                  }`}
                >
                  {isShowingPhoto && stageImage ? (
                    <>
                      <ResilientImage
                        src={stageImage}
                        alt={`${product.name} — ${
                          previewImageOverride ? selectedFinishSummary : activeSlide.label
                        }`}
                        className="w-full h-full object-cover transition-transform duration-200 ease-out"
                        style={
                          zoomActive
                            ? {
                                transform: 'scale(1.85)',
                                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                              }
                            : undefined
                        }
                      />
                      <span className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-3.5 left-3.5 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-xs border border-[#E6E2DA] text-[11px] font-medium text-[#4E5551] pointer-events-none">
                        <Maximize2 className="w-3 h-3 text-[#244237]" />
                        Hover to zoom · Click for fullscreen
                      </span>
                    </>
                  ) : (
                    /* Architectural Dimension Blueprint Slide */
                    <div className="w-full h-full bg-[#FAF9F7] p-5 sm:p-8 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A7B4F]">
                            Architectural Blueprint
                          </p>
                          <h3 className="font-serif text-lg sm:text-xl text-[#1A1D1B] mt-0.5">
                            {product.name}
                          </h3>
                        </div>
                        <span className="text-xs text-[#6C736F] font-mono tabular-nums">
                          {details.sku}
                        </span>
                      </div>

                      {/* Crisp Inline SVG Schematic */}
                      <div className="my-2 flex-1 flex items-center justify-center">
                        <svg
                          viewBox="0 0 420 180"
                          fill="none"
                          aria-label="Furniture architectural dimension schematic"
                          className="w-full max-w-[380px] h-auto text-[#244237]"
                        >
                          {/* Subtle grid */}
                          <line
                            x1="40"
                            y1="145"
                            x2="380"
                            y2="145"
                            stroke="#D8D2C8"
                            strokeWidth="1"
                            strokeDasharray="4 4"
                          />
                          {/* Furniture silhouette */}
                          <rect
                            x="82"
                            y="46"
                            width="256"
                            height="64"
                            rx="6"
                            fill="#F2EFEA"
                            stroke="#244237"
                            strokeWidth="1.6"
                          />
                          <line
                            x1="82"
                            y1="82"
                            x2="338"
                            y2="82"
                            stroke="#9A7B4F"
                            strokeWidth="1.2"
                          />
                          <line
                            x1="98"
                            y1="110"
                            x2="98"
                            y2="144"
                            stroke="#244237"
                            strokeWidth="2.2"
                          />
                          <line
                            x1="322"
                            y1="110"
                            x2="322"
                            y2="144"
                            stroke="#244237"
                            strokeWidth="2.2"
                          />
                          {/* Width dimension arrows */}
                          <line
                            x1="82"
                            y1="26"
                            x2="338"
                            y2="26"
                            stroke="#9A7B4F"
                            strokeWidth="1.2"
                          />
                          <line x1="82" y1="20" x2="82" y2="32" stroke="#9A7B4F" strokeWidth="1.2" />
                          <line x1="338" y1="20" x2="338" y2="32" stroke="#9A7B4F" strokeWidth="1.2" />
                          <text
                            x="210"
                            y="19"
                            textAnchor="middle"
                            fill="#1A1D1B"
                            fontSize="11"
                            fontWeight="600"
                          >
                            Width: {details.dimensionBlueprint.width}
                          </text>
                          {/* Height dimension arrows */}
                          <line
                            x1="360"
                            y1="46"
                            x2="360"
                            y2="144"
                            stroke="#9A7B4F"
                            strokeWidth="1.2"
                          />
                          <line x1="354" y1="46" x2="366" y2="46" stroke="#9A7B4F" strokeWidth="1.2" />
                          <line x1="354" y1="144" x2="366" y2="144" stroke="#9A7B4F" strokeWidth="1.2" />
                          <text
                            x="372"
                            y="98"
                            fill="#1A1D1B"
                            fontSize="10.5"
                            fontWeight="600"
                          >
                            H
                          </text>
                          {/* Bottom label */}
                          <text
                            x="210"
                            y="168"
                            textAnchor="middle"
                            fill="#4E5551"
                            fontSize="10.5"
                          >
                            Depth: {details.dimensionBlueprint.depth} · Height:{' '}
                            {details.dimensionBlueprint.height}
                          </text>
                        </svg>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E6E2DA] text-xs">
                        <div>
                          <span className="block text-[10.5px] text-[#6C736F]">
                            {details.dimensionBlueprint.secondaryMetricLabel}
                          </span>
                          <span className="font-semibold text-[#1A1D1B] tabular-nums">
                            {details.dimensionBlueprint.secondaryMetricValue}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10.5px] text-[#6C736F]">Net Weight</span>
                          <span className="font-semibold text-[#1A1D1B] tabular-nums">
                            {details.dimensionBlueprint.weight}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10.5px] text-[#6C736F]">Entry Clearance</span>
                          <span className="font-semibold text-[#1A1D1B]">
                            {details.dimensionBlueprint.doorwayClearance}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Floating Wishlist & Fullscreen Controls */}
                  <div
                    className="absolute top-3.5 right-3.5 z-10 flex flex-col gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={isWishlisted ? 'Remove from saved pieces' : 'Save piece'}
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors shadow-xs cursor-pointer ${
                        isWishlisted
                          ? 'bg-[#244237] border-[#244237] text-white'
                          : 'bg-white/95 border-[#E6E2DA] text-[#1A1D1B] hover:bg-white'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={isWishlisted ? 'currentColor' : 'none'}
                      />
                    </button>
                    {isShowingPhoto && (
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label="Open fullscreen gallery"
                        className="w-10 h-10 rounded-full bg-white/95 border border-[#E6E2DA] text-[#1A1D1B] hover:bg-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Slide Caption */}
                <p className="mt-2.5 text-xs text-[#6C736F] flex items-center justify-between gap-2">
                  <span>
                    {previewImageOverride
                      ? `${selectedFinishSummary} finish preview`
                      : activeSlide.caption}
                  </span>
                  <span className="tabular-nums shrink-0 font-medium text-[#4E5551]">
                    {activeSlideIdx + 1} / {activeGallery.length}
                  </span>
                </p>

                {/* Flipkart-Style Dual Action Buttons Directly Below Gallery */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onAddToBag({
                        product,
                        finish: selectedFinishSummary,
                        size: selectedConfigSummary,
                        unitPrice,
                        quantity,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onBuyNow({
                        product,
                        finish: selectedFinishSummary,
                        size: selectedConfigSummary,
                        unitPrice,
                        quantity,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#9A7B4F] hover:bg-[#84673F] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Zap className="w-4 h-4 shrink-0" />
                    Buy Now
                  </button>
                </div>

                {/* Bespoke Dimension Link */}
                <div className="mt-3.5 flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-[#E6E2DA] text-xs">
                  <span className="text-[#4E5551]">
                    Need custom dimensions, wood stain, or fabric?
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenCustomCraft(product.name)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#244237] hover:underline whitespace-nowrap shrink-0 ml-3 cursor-pointer"
                  >
                    <PenLine className="w-3.5 h-3.5" />
                    Customise Piece
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Complete Contiguous Product Information Stack */}
          <div className="lg:col-span-6 space-y-6">
            {/* Brand, Title & Rating Summary */}
            <div className="pb-5 border-b border-[#E6E2DA]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6C736F] mb-2">
                <span className="font-semibold text-[#244237]">Aswan Signature Atelier</span>
                <span aria-hidden="true">·</span>
                <span>{details.collectionName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[11px]">{details.sku}</span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-medium text-[#1A1D1B] leading-tight mb-3">
                {product.name}
              </h1>

              {/* Verified Rating & Assurance Strip */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                <button
                  type="button"
                  onClick={() => openDetailTab('pdp-reviews', true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#244237] text-white font-semibold tabular-nums cursor-pointer hover:bg-[#1B332A] transition-colors"
                >
                  <span>{details.rating.toFixed(1)}</span>
                  <Star className="w-3 h-3 fill-current" />
                </button>
                <button
                  type="button"
                  onClick={() => openDetailTab('pdp-reviews', true)}
                  className="text-[#4E5551] hover:text-[#244237] font-medium tabular-nums cursor-pointer"
                >
                  {totalRatingCount} Ratings &amp; {totalReviewCount} Reviews
                </button>
                <span aria-hidden="true" className="text-[#C8C2B8]">
                  |
                </span>
                <span className="inline-flex items-center gap-1 text-[#244237] font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Aswan Solid Timber Assured
                </span>
              </div>

              {/* Price Block */}
              <div className="mt-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl sm:text-[34px] font-semibold text-[#1A1D1B] tabular-nums tracking-tight">
                    {formatINR(totalPrice)}
                  </span>
                  <span className="text-base text-[#6C736F] line-through tabular-nums">
                    {formatINR(unitCompare * quantity)}
                  </span>
                  <span className="text-sm font-semibold text-[#244237] tabular-nums">
                    {discountPct}% off · Save {formatINR(totalSavings)}
                  </span>
                </div>
                <p className="text-xs text-[#6C736F] mt-1 tabular-nums">
                  Inclusive of all taxes · No-Cost EMI starting at{' '}
                  <span className="font-semibold text-[#1A1D1B]">
                    {formatINR(monthlyNoCostEmi)}/month
                  </span>
                </p>
              </div>
            </div>

            {/* Available Offers (Flipkart / Amazon Style) */}
            <div className="space-y-3 pb-5 border-b border-[#E6E2DA]">
              <p className="text-sm font-semibold text-[#1A1D1B]">Available Offers</p>
              <ul className="space-y-2.5 text-[13px] text-[#4E5551]">
                <li className="flex items-start gap-2.5">
                  <Tag className="w-4 h-4 text-[#244237] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-[#1A1D1B]">Bank Offer:</strong> 10%
                    Instant Discount up to ₹5,000 on HDFC, ICICI &amp; Axis Bank Credit Cards.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <BadgePercent className="w-4 h-4 text-[#244237] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-[#1A1D1B]">No-Cost EMI:</strong> Starting
                    at {formatINR(monthlyNoCostEmi)}/month across 3, 6 &amp; 9-month tenures.{' '}
                    <button
                      type="button"
                      onClick={() => setEmiOpen((prev) => !prev)}
                      className="font-semibold text-[#244237] hover:underline ml-1 cursor-pointer"
                    >
                      {emiOpen ? 'Hide EMI plans' : 'View EMI plans'}
                    </button>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Tag className="w-4 h-4 text-[#9A7B4F] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-[#1A1D1B]">GST Business Invoice:</strong>{' '}
                    Save up to 18% with GST input tax credit for home offices &amp; interior
                    studios.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#244237] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-[#1A1D1B]">Atelier Bonus:</strong> Free
                    solid-timber stain &amp; fabric swatch box dispatched on request.
                  </span>
                </li>
              </ul>

              {/* Expandable EMI Plan Table */}
              {emiOpen && (
                <div className="mt-3 rounded-xl bg-white border border-[#E6E2DA] overflow-hidden">
                  <div className="px-4 py-2.5 bg-[#F2EFEA] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1A1D1B]">
                      Monthly EMI Breakdown ({formatINR(totalPrice)})
                    </span>
                    <span className="text-[#6C736F]">HDFC · ICICI · Axis · SBI</span>
                  </div>
                  <div className="divide-y divide-[#EFECE6] text-xs">
                    {[
                      { months: 3, rate: 'No-Cost (0%)', interest: 0 },
                      { months: 6, rate: 'No-Cost (0%)', interest: 0 },
                      { months: 9, rate: 'No-Cost (0%)', interest: 0 },
                      { months: 12, rate: '13% p.a.', interest: 0.072 },
                    ].map((plan) => {
                      const payable = Math.round(totalPrice * (1 + plan.interest));
                      const perMonth = Math.round(payable / plan.months);
                      return (
                        <div
                          key={plan.months}
                          className="px-4 py-2.5 grid grid-cols-3 items-center tabular-nums"
                        >
                          <span className="font-medium text-[#1A1D1B]">
                            {plan.months} Months
                          </span>
                          <span className="text-[#244237] font-semibold">
                            {formatINR(perMonth)}/mo
                          </span>
                          <span className="text-right text-[#6C736F]">{plan.rate}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Variant Configurator: Dynamic Variant Groups + Quantity */}
            <div className="space-y-5 pb-5 border-b border-[#E6E2DA]">
              {variantGroups.map((group) => {
                const activeOpt = selectedOptionByGroup[group.id] ?? group.options[0];
                const activeDelta = activeOpt?.priceDelta ?? 0;

                const renderOptionPrice = (opt: ProductVariantOption) =>
                  Math.max(4999, product.price + (totalDelta - activeDelta + opt.priceDelta));

                const handleSelectVariant = (opt: ProductVariantOption) => {
                  setSelectedVariants((prev) => ({ ...prev, [group.id]: opt.id }));
                  if (details.variantGalleries?.[opt.id]) {
                    setActiveSlideIdx(0);
                    setPreviewImageOverride(null);
                    return;
                  }
                  if (group.kind === 'visual-cards') {
                    // Keep the current studio gallery intact for made-to-order color swatches
                    setPreviewImageOverride(null);
                  }
                };

                const visualBuckets =
                  group.kind === 'visual-cards'
                    ? groupVisualOptionsBySubGroup(group.options)
                    : [];

                return (
                  <div key={group.id}>
                    <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
                      <span className="inline-flex items-center gap-2 font-semibold text-[#1A1D1B]">
                        <span>{group.label} :</span>
                        <span className="inline-flex items-center gap-1.5 font-normal text-[#4E5551]">
                          {group.kind === 'visual-cards' && activeOpt?.swatch && (
                            <span
                              style={{ backgroundColor: activeOpt.swatch }}
                              className="inline-block w-3 h-3 rounded-sm ring-1 ring-inset ring-black/15 shrink-0"
                            />
                          )}
                          <span>{activeOpt?.label}</span>
                          {group.kind === 'visual-cards' &&
                            activeOpt &&
                            activeOpt.priceDelta !== 0 && (
                              <span className="text-[11px] font-semibold text-[#244237] tabular-nums">
                                ({activeOpt.priceDelta > 0 ? '+' : ''}
                                {formatINR(activeOpt.priceDelta)})
                              </span>
                            )}
                        </span>
                      </span>
                    </div>

                    {group.kind === 'visual-cards' ? (
                      <div className="space-y-2.5">
                        {visualBuckets.map((bucket, bucketIdx) => (
                          <div key={bucket.subGroup ?? `bucket-${bucketIdx}`}>
                            {bucket.subGroup && (
                              <p className="text-[11px] font-medium text-[#6C736F] mb-2">
                                {bucket.subGroup}
                              </p>
                            )}
                            <div className="flex flex-wrap gap-2.5 sm:gap-3">
                              {bucket.options.map((opt) => {
                                const selected = activeOpt?.id === opt.id;
                                const isLight = isLightHex(opt.swatch);
                                const hasOwnGallery = Boolean(
                                  details.variantGalleries?.[opt.id]
                                );
                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => handleSelectVariant(opt)}
                                    aria-pressed={selected}
                                    aria-label={`${opt.label}${
                                      opt.priceDelta !== 0
                                        ? ` (${opt.priceDelta > 0 ? '+' : ''}${formatINR(
                                            opt.priceDelta
                                          )})`
                                        : ''
                                    }${hasOwnGallery ? ' — studio photos available' : ''}`}
                                    title={`${opt.label}${
                                      opt.priceDelta !== 0
                                        ? ` (${opt.priceDelta > 0 ? '+' : ''}${formatINR(
                                            opt.priceDelta
                                          )})`
                                        : ''
                                    }${hasOwnGallery ? ' · Photo set' : ''}`}
                                    style={{ backgroundColor: opt.swatch || '#D6CFC4' }}
                                    className={`group relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244237] ${
                                      selected
                                        ? 'ring-2 ring-[#244237] ring-offset-2 ring-offset-[#FAF9F7] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_10px_rgba(26,29,27,0.14)] scale-[1.03]'
                                        : 'border border-black/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_2px_rgba(0,0,0,0.08)] hover:scale-[1.06] hover:border-[#244237]/60'
                                    }`}
                                  >
                                    {selected && (
                                      <Check
                                        className={`w-4 h-4 drop-shadow-2xs ${
                                          isLight ? 'text-[#1A1D1B]' : 'text-white'
                                        }`}
                                        strokeWidth={2.75}
                                      />
                                    )}
                                    {!selected && hasOwnGallery && (
                                      <span
                                        aria-hidden="true"
                                        className={`absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full ring-1 ${
                                          isLight
                                            ? 'bg-[#1A1D1B]/75 ring-white/70'
                                            : 'bg-white/90 ring-black/20'
                                        }`}
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                        <p className="text-[11px] text-[#6C736F] leading-snug">
                          {activeOpt && !activeOpt.isCustomSwatch
                            ? details.variantGalleries?.[activeOpt.id]
                              ? 'Actual studio photos shown for this shade.'
                              : 'Reference studio shade shown — custom colours crafted to order.'
                            : 'Made to order in this shade — studio photos show reference finish.'}
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {group.options.map((opt) => {
                          const selected = activeOpt?.id === opt.id;
                          const optionPrice = renderOptionPrice(opt);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectVariant(opt)}
                              aria-pressed={selected}
                              className={`relative p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col ${
                                selected
                                  ? 'border-2 border-[#244237] bg-[#EBF1EE]/45 text-[#1A1D1B] shadow-2xs'
                                  : 'border-[#E6E2DA] bg-white text-[#1A1D1B] hover:border-[#BEB7AC]'
                              }`}
                            >
                              {selected && (
                                <span className="absolute top-1.5 right-1.5 z-10 w-4 h-4 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs">
                                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                                </span>
                              )}
                              <div
                                className={`w-full h-[64px] sm:h-[70px] rounded-lg border flex items-center justify-center px-1.5 py-1 mb-2 ${
                                  selected
                                    ? 'bg-white border-[#C8DAD2]'
                                    : 'bg-[#FAF9F7] border-[#EAE6DF]'
                                }`}
                              >
                                <OptionDiagramSvg
                                  optionId={opt.id}
                                  groupId={group.id}
                                  label={opt.label}
                                  selected={selected}
                                />
                              </div>
                              <span className="block text-[11.5px] sm:text-xs font-semibold leading-snug line-clamp-2">
                                {opt.label}
                              </span>
                              <span
                                className={`block text-[11px] mt-auto pt-1 tabular-nums ${
                                  selected
                                    ? 'text-[#244237] font-semibold'
                                    : 'text-[#6C736F]'
                                }`}
                              >
                                {formatINR(optionPrice)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Quantity Stepper */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xs font-semibold text-[#1A1D1B]">Quantity</span>
                  <span className="text-[11px] text-[#6C736F]">
                    In stock · Crafted to order in {product.leadTime.split('·')[0].trim()}
                  </span>
                </div>
                <div className="inline-flex items-center rounded-xl border border-[#E6E2DA] bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 flex items-center justify-center text-[#1A1D1B] hover:bg-[#F2EFEA] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-[#1A1D1B] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                    aria-label="Increase quantity"
                    className="w-9 h-9 flex items-center justify-center text-[#1A1D1B] hover:bg-[#F2EFEA] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Delivery & PIN Code Checker (Flipkart / Amazon Signature) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E6E2DA] space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-semibold text-[#1A1D1B] inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#244237]" />
                  Delivery &amp; Installation
                </span>
                <span className="text-xs text-[#6C736F] font-medium">Cancel within 24 hrs</span>
              </div>

              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => {
                    setPincode(e.target.value.replace(/\D/g, ''));
                    if (pincodeError) setPincodeError(null);
                  }}
                  placeholder="Enter 6-digit delivery PIN code"
                  aria-label="Delivery PIN code"
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E6E2DA] focus:border-[#244237] focus:bg-white text-sm text-[#1A1D1B] placeholder:text-[#8E9490] focus:outline-none tabular-nums"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1A1D1B] hover:bg-[#244237] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Check
                </button>
              </form>

              {pincodeError && (
                <p className="text-xs text-red-700 font-medium">{pincodeError}</p>
              )}

              {deliveryResult ? (
                <div className="pt-1 space-y-1.5 text-xs">
                  <p className="text-[#1A1D1B] font-semibold">
                    Delivery to {deliveryResult.city} by{' '}
                    <span className="text-[#244237]">{deliveryResult.dateLabel}</span>
                  </p>
                  <p className="text-[#4E5551]">{deliveryResult.serviceNote}</p>
                  <p className="text-[#6C736F]">
                    UPI, Cards, Net Banking, No-Cost EMI &amp; Part-COD available.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#6C736F]">
                  Usually dispatched from our Jodhpur workshop · {product.leadTime}.
                </p>
              )}
            </div>

            {/* 4-Column Service Assurance Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Written Warranty',
                  sub: 'As stated in quote & invoice',
                },
                {
                  icon: Truck,
                  title: 'Installation Support',
                  sub: 'Where agreed at purchase',
                },
                {
                  icon: RefreshCw,
                  title: '48-Hr Issue Report',
                  sub: 'Repair, replace or refund',
                },
                {
                  icon: Check,
                  title: 'Solid Timber',
                  sub: 'Natural grain & finish',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-3 rounded-xl bg-white border border-[#E6E2DA] flex flex-col items-start gap-1.5"
                  >
                    <Icon className="w-4 h-4 text-[#244237]" strokeWidth={1.75} />
                    <span className="text-xs font-semibold text-[#1A1D1B] leading-tight">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-[#6C736F] leading-tight">
                      {item.sub}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Flipkart-Style Highlights + Seller Info */}
            <div className="pt-4 border-t border-[#E6E2DA] grid grid-cols-1 sm:grid-cols-12 gap-5 text-sm">
              <div className="sm:col-span-3 text-xs font-semibold text-[#6C736F] uppercase tracking-[0.06em]">
                Highlights
              </div>
              <div className="sm:col-span-9">
                <ul className="space-y-2 text-[13.5px] text-[#353B37]">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#244237] mt-2 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#244237] mt-2 shrink-0"
                    />
                    <span>Dimensions: {product.dimensions}</span>
                  </li>
                </ul>
              </div>

              <div className="sm:col-span-3 text-xs font-semibold text-[#6C736F] uppercase tracking-[0.06em] pt-2 border-t border-[#EFECE6] sm:border-t-0 sm:pt-0">
                Crafted &amp; Sold By
              </div>
              <div className="sm:col-span-9 text-[13px] text-[#4E5551] space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#1A1D1B]">
                    Aswan Furniture &amp; Interiors Workshop
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#244237] tabular-nums">
                    4.9
                    <Star className="w-3 h-3 fill-current" />
                  </span>
                </div>
                <p className="text-xs text-[#6C736F]">
                  Banjara Hills, Hyderabad showroom · Official quotation &amp; GST invoice
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In-Page On-Demand Section Bar */}
      <div
        id="pdp-details-bar"
        className="mt-12 lg:mt-16 border-y border-[#E6E2DA] bg-white scroll-mt-24"
      >
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'pdp-overview', label: 'Overview & Craft' },
                  { id: 'pdp-specs', label: 'Specifications' },
                  { id: 'pdp-reviews', label: `Ratings & Reviews (${totalReviewCount})` },
                  { id: 'pdp-qna', label: `Questions & Answers (${combinedQuestions.length})` },
                ] as { id: DetailTabId; label: string }[]
              ).map((tab) => {
                const isActive = activeDetailTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={tab.id}
                    onClick={() => toggleDetailTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 py-4 text-xs sm:text-[13px] border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'font-semibold text-[#244237] border-[#244237]'
                        : 'font-medium text-[#4E5551] hover:text-[#244237] border-transparent hover:border-[#244237]/40'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isActive ? 'rotate-180 text-[#244237]' : 'text-[#8E9490]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {activeDetailTab !== null && (
              <button
                type="button"
                onClick={() => setActiveDetailTab(null)}
                className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#6C736F] hover:text-[#1A1D1B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Hide
              </button>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 1: Editorial Overview, Craft Pillars & Care Guide */}
      {activeDetailTab === 'pdp-overview' && (
        <section
          id="pdp-overview"
          className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-8 lg:pt-10 scroll-mt-24"
        >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A7B4F] mb-2">
                About This Piece
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A1D1B] mb-3">
                Designed for Quiet Daily Living
              </h2>
              <p className="text-[15px] text-[#4E5551] leading-relaxed">
                {product.description} Each {product.name} is built individually by master
                joiners using sustainably harvested solid timber, hand-sanded across four grit
                stages, and finished in low-VOC natural oils so the organic wood grain stays
                tactile and breathable.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {details.craftPillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="p-5 rounded-2xl bg-white border border-[#E6E2DA] space-y-2"
                >
                  <span className="text-[11px] font-mono text-[#9A7B4F] font-semibold">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-[#1A1D1B]">{pillar.title}</h3>
                  <p className="text-xs text-[#4E5551] leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E6E2DA] h-full flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#244237] mb-2">
                  Care &amp; Longevity
                </p>
                <h3 className="font-serif text-xl font-medium text-[#1A1D1B] mb-4">
                  Solid Timber Care Guide
                </h3>
                <ul className="space-y-3 text-[13.5px] text-[#4E5551]">
                  {details.careInstructions.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 leading-relaxed">
                      <Check className="w-4 h-4 text-[#244237] shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EFECE6] flex items-center justify-between text-xs text-[#6C736F]">
                <span>Need bespoke sizing or stain samples?</span>
                <button
                  type="button"
                  onClick={() => onOpenCustomCraft(product.name)}
                  className="font-semibold text-[#244237] hover:underline cursor-pointer"
                >
                  Talk to Workshop
                </button>
              </div>
            </div>
          </div>
        </div>
        </section>
      )}

      {/* SECTION 2: Complete Technical Specifications Table (Amazon / Flipkart Style) */}
      {activeDetailTab === 'pdp-specs' && (
        <section
          id="pdp-specs"
          className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-8 lg:pt-10 scroll-mt-24"
        >
        <div className="rounded-2xl bg-white border border-[#E6E2DA] overflow-hidden">
          <div className="px-6 sm:px-8 py-5 border-b border-[#EAE6DF] flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#1A1D1B]">
                Product Specifications
              </h2>
              <p className="text-xs text-[#6C736F] mt-0.5">
                Complete technical dimensions, material composition, and warranty terms
              </p>
            </div>
            <span className="hidden sm:inline text-xs font-mono text-[#6C736F]">
              SKU: {details.sku}
            </span>
          </div>

          <div className="divide-y divide-[#EAE6DF]">
            {visibleSpecGroups.map((group) => (
              <div key={group.groupTitle} className="px-6 sm:px-8 py-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#244237] mb-3.5">
                  {group.groupTitle}
                </h3>
                <dl className="divide-y divide-[#F3F0EA]">
                  {group.rows.map((row) => (
                    <div
                      key={row.label}
                      className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-[13.5px]"
                    >
                      <dt className="sm:col-span-4 text-[#6C736F]">{row.label}</dt>
                      <dd className="sm:col-span-8 font-medium text-[#1A1D1B] tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          {details.specGroups.length > 2 && (
            <div className="px-6 sm:px-8 py-3.5 bg-[#FAF9F7] border-t border-[#EAE6DF]">
              <button
                type="button"
                onClick={() => setShowAllSpecs((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244237] hover:text-[#1B332A] cursor-pointer"
              >
                {showAllSpecs ? (
                  <>
                    Show fewer specifications <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Read all {details.specGroups.length} specification sections{' '}
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
        </section>
      )}

      {/* SECTION 3: Ratings & Customer Reviews (Flipkart / Amazon Breakdown) */}
      {activeDetailTab === 'pdp-reviews' && (
        <section
          id="pdp-reviews"
          className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-8 lg:pt-10 scroll-mt-24"
        >
        <div className="rounded-2xl bg-white border border-[#E6E2DA] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE6DF]">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#1A1D1B]">
                Ratings &amp; Reviews
              </h2>
              <p className="text-xs text-[#6C736F] mt-0.5">
                Verified feedback from homeowners across India
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#244237] text-[#244237] hover:bg-[#244237] hover:text-white text-xs font-semibold transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              {showReviewForm ? 'Close Review Form' : 'Rate & Write a Review'}
            </button>
          </div>

          {/* Interactive Write-a-Review Composer */}
          {showReviewForm && (
            <form
              onSubmit={handleSubmitReview}
              className="my-6 p-5 rounded-2xl bg-[#FAF9F7] border border-[#E6E2DA] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#1A1D1B]">
                  Share your experience with {product.name}
                </span>
                <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setDraftRating(star)}
                      aria-label={`${star} star${star > 1 ? 's' : ''}`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= draftRating
                            ? 'text-[#9A7B4F] fill-[#9A7B4F]'
                            : 'text-[#CFC9BF]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={draftAuthor}
                  onChange={(e) => setDraftAuthor(e.target.value)}
                  placeholder="Your full name *"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] placeholder:text-[#8E9490]"
                />
                <input
                  type="text"
                  value={draftCity}
                  onChange={(e) => setDraftCity(e.target.value)}
                  placeholder="City (e.g. Bengaluru, Mumbai)"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] placeholder:text-[#8E9490]"
                />
              </div>
              <input
                type="text"
                required
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="Review headline *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] placeholder:text-[#8E9490]"
              />
              <textarea
                required
                rows={3}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                placeholder="Tell shoppers about the wood finish, comfort, and installation experience *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] placeholder:text-[#8E9490]"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Submit Review
                </button>
              </div>
            </form>
          )}

          {/* Rating Summary + Reviews List Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            {/* Left Rating Metrics */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-5">
                <div>
                  <div className="flex items-center gap-1.5 text-4xl font-semibold text-[#1A1D1B] tabular-nums">
                    <span>{details.rating.toFixed(1)}</span>
                    <Star className="w-7 h-7 text-[#244237] fill-[#244237]" />
                  </div>
                  <p className="text-xs text-[#6C736F] mt-1 tabular-nums">
                    {totalRatingCount} Ratings &amp; {totalReviewCount} Reviews
                  </p>
                </div>
              </div>

              {/* 5★ to 1★ Histogram Bars */}
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((star, i) => {
                  const count = distribution[i];
                  const pct =
                    totalRatingCount > 0 ? Math.round((count / totalRatingCount) * 100) : 0;
                  return (
                    <div key={star} className="flex items-center gap-3 text-xs tabular-nums">
                      <span className="w-7 text-[#4E5551] font-medium shrink-0">{star} ★</span>
                      <div className="flex-1 h-2 rounded-full bg-[#EFECE6] overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className={`h-full rounded-full ${
                            star >= 4
                              ? 'bg-[#244237]'
                              : star === 3
                              ? 'bg-[#9A7B4F]'
                              : 'bg-[#B9705C]'
                          }`}
                        />
                      </div>
                      <span className="w-8 text-right text-[#6C736F] shrink-0">{count}</span>
                    </div>
                  );
                })}
              </div>

              {/* Craft Aspect Scores */}
              <div className="pt-4 border-t border-[#EFECE6] grid grid-cols-2 gap-3">
                {details.aspectRatings.map((aspect) => (
                  <div
                    key={aspect.label}
                    className="p-3 rounded-xl bg-[#FAF9F7] border border-[#EFECE6]"
                  >
                    <span className="block text-base font-semibold text-[#244237] tabular-nums">
                      {aspect.score.toFixed(1)}{' '}
                      <span className="text-xs font-normal text-[#6C736F]">/ 5</span>
                    </span>
                    <span className="text-[11px] text-[#4E5551]">{aspect.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Reviews Stream */}
            <div className="lg:col-span-8 space-y-5">
              {/* Filter & Sort Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 bg-[#F4F1EA] p-1 rounded-xl">
                  {(
                    [
                      { key: 'all', label: 'All Reviews' },
                      { key: 5, label: '5 ★' },
                      { key: 4, label: '4 ★' },
                      { key: 'low', label: '3 ★ & below' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={String(f.key)}
                      type="button"
                      onClick={() => setReviewFilter(f.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        reviewFilter === f.key
                          ? 'bg-white text-[#1A1D1B] shadow-2xs'
                          : 'text-[#5C635F] hover:text-[#1A1D1B]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <select
                  aria-label="Sort reviews"
                  value={reviewSort}
                  onChange={(e) => setReviewSort(e.target.value as 'helpful' | 'recent')}
                  className="px-3 py-2 rounded-xl border border-[#E6E2DA] bg-white text-xs font-medium text-[#1A1D1B] cursor-pointer"
                >
                  <option value="helpful">Sort: Most Helpful</option>
                  <option value="recent">Sort: Most Recent</option>
                </select>
              </div>

              {/* Reviews Feed */}
              {combinedReviews.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#6C736F] bg-[#FAF9F7] rounded-xl border border-[#EFECE6]">
                  No reviews match this star filter yet.
                </div>
              ) : (
                <div className="divide-y divide-[#EFECE6]">
                  {combinedReviews.map((review) => {
                    const voted = Boolean(helpfulVotes[review.id]);
                    return (
                      <article key={review.id} className="py-5 first:pt-1 space-y-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#244237] text-white text-[11px] font-semibold tabular-nums">
                            {review.rating}
                            <Star className="w-2.5 h-2.5 fill-current" />
                          </span>
                          <h3 className="text-sm font-semibold text-[#1A1D1B]">
                            {review.title}
                          </h3>
                        </div>

                        <p className="text-[13.5px] text-[#353B37] leading-relaxed">
                          {review.body}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#6C736F]">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-medium text-[#1A1D1B]">{review.author}</span>
                            <span aria-hidden="true">·</span>
                            <span>{review.city}</span>
                            {review.verified && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#244237] font-medium">
                                  Verified Buyer
                                </span>
                              </>
                            )}
                            <span aria-hidden="true">·</span>
                            <span>{review.variantPurchased}</span>
                            <span aria-hidden="true">·</span>
                            <span>{review.date}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setHelpfulVotes((prev) => ({
                                ...prev,
                                [review.id]: !prev[review.id],
                              }))
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs transition-colors cursor-pointer tabular-nums ${
                              voted
                                ? 'border-[#244237] bg-[#EBF1EE] text-[#244237] font-medium'
                                : 'border-[#E6E2DA] bg-white text-[#4E5551] hover:bg-[#FAF9F7]'
                            }`}
                          >
                            <ThumbsUp className="w-3 h-3" />
                            Helpful ({review.helpfulCount + (voted ? 1 : 0)})
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
        </section>
      )}

      {/* SECTION 4: Customer Questions & Answers */}
      {activeDetailTab === 'pdp-qna' && (
        <section
          id="pdp-qna"
          className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-8 lg:pt-10 scroll-mt-24"
        >
        <div className="rounded-2xl bg-white border border-[#E6E2DA] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#1A1D1B]">
                Questions &amp; Answers
              </h2>
              <p className="text-xs text-[#6C736F] mt-0.5">
                Answered directly by Aswan Furniture &amp; Interiors workshop specialists
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAskForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#F4F1EA] hover:bg-[#EAE5DC] text-[#1A1D1B] text-xs font-semibold transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#244237]" />
              {showAskForm ? 'Cancel' : 'Ask a Question'}
            </button>
          </div>

          {/* Search Q&A */}
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={qaSearch}
              onChange={(e) => setQaSearch(e.target.value)}
              placeholder="Search questions (e.g. lift size, warranty, mattress...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E6E2DA] focus:border-[#244237] focus:bg-white text-xs sm:text-sm text-[#1A1D1B] placeholder:text-[#8E9490] focus:outline-none"
            />
          </div>

          {showAskForm && (
            <form
              onSubmit={handleSubmitQuestion}
              className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F7] border border-[#E6E2DA] space-y-3"
            >
              <input
                type="text"
                value={draftAsker}
                onChange={(e) => setDraftAsker(e.target.value)}
                placeholder="Your name (optional)"
                className="w-full sm:w-64 px-3.5 py-2 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] placeholder:text-[#8E9490]"
              />
              <textarea
                required
                rows={2}
                value={draftQuestion}
                onChange={(e) => setDraftQuestion(e.target.value)}
                placeholder={`Ask anything about ${product.name}...`}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] placeholder:text-[#8E9490]"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-semibold cursor-pointer"
                >
                  Post Question
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-[#EFECE6]">
            {combinedQuestions.length === 0 ? (
              <p className="py-6 text-sm text-[#6C736F]">
                No matching questions found. Ask our workshop team above!
              </p>
            ) : (
              combinedQuestions.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 space-y-2">
                  <p className="text-sm font-semibold text-[#1A1D1B]">
                    <span className="text-[#244237] mr-2">Q:</span>
                    {item.question}
                  </p>
                  <p className="text-[13.5px] text-[#4E5551] leading-relaxed pl-6">
                    <span className="font-semibold text-[#1A1D1B] mr-1.5">A:</span>
                    {item.answer}
                  </p>
                  <p className="text-[11px] text-[#7D837F] pl-6">
                    Asked by {item.askedBy} · Answered by {item.answeredBy} · {item.date}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
        </section>
      )}

      {/* Similar Products Shelf (Flipkart-style always-visible recommendation strip) */}
      <section
        id="pdp-similar"
        className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-10 lg:pt-12"
      >
        <div className="rounded-2xl bg-white border border-[#E6E2DA] overflow-hidden">
          <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-[#EAE6DF] flex items-center justify-between gap-4">
            <h2 className="text-lg sm:text-xl font-semibold text-[#1A1D1B] tracking-tight">
              Similar Products
            </h2>
            <button
              type="button"
              onClick={() => onSelectCategory(product.category)}
              className="px-4 py-2 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {similarProducts.map((item) => {
              const itemInfo = PRODUCT_EXTENDED_INFO[item.id];
              const itemDiscount = Math.round(
                ((item.compareAtPrice - item.price) / item.compareAtPrice) * 100
              );
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="group text-left flex flex-col rounded-xl border border-[#EFECE6] hover:border-[#D6D0C5] hover:shadow-sm bg-white p-3 transition-all cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#F2EFEA] mb-3">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="text-[13.5px] sm:text-sm font-medium text-[#1A1D1B] group-hover:text-[#244237] transition-colors leading-snug line-clamp-2 mb-1.5">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-[#6C736F] truncate mb-2">{item.wood}</p>
                  {itemInfo && (
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#244237] text-white text-[11px] font-semibold tabular-nums">
                        {itemInfo.rating.toFixed(1)}
                        <Star className="w-2.5 h-2.5 fill-current" />
                      </span>
                      <span className="text-[11px] text-[#6C736F] tabular-nums">
                        ({itemInfo.ratingCount})
                      </span>
                    </div>
                  )}
                  <div className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
                    <span className="text-sm sm:text-[15px] font-semibold text-[#1A1D1B]">
                      {formatINR(item.price)}
                    </span>
                    <span className="text-xs text-[#7D837F] line-through">
                      {formatINR(item.compareAtPrice)}
                    </span>
                    <span className="text-xs font-semibold text-[#244237]">
                      {itemDiscount}% off
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom Buy Bar (<= 64px height, <10% mobile viewport) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/98 backdrop-blur-md border-t border-[#E6E2DA] px-3 py-2.5 shadow-[0_-8px_24px_rgba(26,29,27,0.08)]">
        <div className="flex items-center gap-2.5">
          <div className="shrink-0 pr-1">
            <span className="block text-[10px] text-[#6C736F] leading-none">Total</span>
            <span className="text-sm font-semibold text-[#1A1D1B] tabular-nums">
              {formatINR(totalPrice)}
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              onAddToBag({
                product,
                finish: selectedFinishSummary,
                size: selectedConfigSummary,
                unitPrice,
                quantity,
              })
            }
            className="flex-1 py-2.5 px-3 rounded-xl bg-[#244237] text-white text-xs font-semibold text-center whitespace-nowrap cursor-pointer"
          >
            Add to Bag
          </button>
          <button
            type="button"
            onClick={() =>
              onBuyNow({
                product,
                finish: selectedFinishSummary,
                size: selectedConfigSummary,
                unitPrice,
                quantity,
              })
            }
            className="flex-1 py-2.5 px-3 rounded-xl bg-[#9A7B4F] text-white text-xs font-semibold text-center whitespace-nowrap cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Fullscreen Image Lightbox Modal */}
      {lightboxOpen && isShowingPhoto && stageImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen product gallery"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#141715]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen gallery"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewImageOverride(null);
              setActiveSlideIdx(
                (prev) => (prev - 1 + activeGallery.length) % activeGallery.length
              );
            }}
            aria-label="Previous gallery image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center gap-3"
          >
            <img
              src={stageImage}
              alt={`${product.name} — ${
                previewImageOverride ? selectedFinishSummary : activeSlide.label
              }`}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain"
            />
            <p className="text-xs sm:text-sm text-white/85 text-center">
              {previewImageOverride
                ? `${selectedFinishSummary} finish preview`
                : `${activeSlide.label} — ${activeSlide.caption}`}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewImageOverride(null);
              setActiveSlideIdx((prev) => (prev + 1) % activeGallery.length);
            }}
            aria-label="Next gallery image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
