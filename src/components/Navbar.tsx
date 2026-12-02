import { useEffect, useRef, useState } from 'react';
import { formatINR, IMAGES, type Product, type RoomCategory } from '../data/catalog';
import {
  NAV_CATEGORIES,
  type NavCategoryConfig,
  type NavCategoryId,
} from '../data/navigation';
import {
  ChevronDownSvg,
  CloseSvg,
  HeartOutlineSvg,
  MenuSvg,
  PackageBoxSvg,
  PencilEditSvg,
  SearchSvg,
  ShoppingCartSvg,
  UserSvg,
} from './AtelierSvgs';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  products: Product[];
  bagCount: number;
  wishlistCount: number;
  activeRoom: RoomCategory | 'All';
  activeSubcategory?: string | null;
  onSelectCategory: (room: RoomCategory | 'All', subcategory?: string | null) => void;
  onSelectProduct: (product: Product) => void;
  onOpenAccount: () => void;
  onOpenTrackOrder: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenCustomCraft: (prefillLabel?: string) => void;
}

export function Navbar({
  products,
  bagCount,
  wishlistCount,
  activeRoom,
  activeSubcategory = null,
  onSelectCategory,
  onSelectProduct,
  onOpenAccount,
  onOpenTrackOrder,
  onOpenWishlist,
  onOpenBag,
  onOpenCustomCraft,
}: NavbarProps) {
  const [openMenuId, setOpenMenuId] = useState<NavCategoryId | null>(null);
  const [selectedNavId, setSelectedNavId] = useState<NavCategoryId | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<NavCategoryId | null>('Living');
  const [isCompact, setIsCompact] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const activeCategoryConfig: NavCategoryConfig | undefined = NAV_CATEGORIES.find(
    (c) => c.id === openMenuId
  );

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults = trimmedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery) ||
          p.wood.toLowerCase().includes(trimmedQuery) ||
          p.subcategories.some((sub) => sub.toLowerCase().includes(trimmedQuery))
      )
    : products;

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
        setSearchOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => {
        if (window.innerWidth >= 1024) {
          searchInputRef.current?.focus();
        } else {
          mobileSearchInputRef.current?.focus();
        }
      }, 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsCompact((prev) => {
        if (!prev && y > 64) {
          setOpenMenuId(null);
          return true;
        }
        if (prev && y < 24) {
          return false;
        }
        return prev;
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const cancelScheduledClose = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelScheduledClose();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 150);
  };

  const handleChooseCategory = (
    category: NavCategoryConfig,
    subcategory?: string
  ) => {
    setOpenMenuId(null);
    setSearchOpen(false);
    setMobileOpen(false);
    setSelectedNavId(category.id);
    onSelectCategory(
      category.targetRoom,
      subcategory ?? category.defaultSubcategory ?? null
    );
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (activeRoom === 'All' && !activeSubcategory) {
      setSelectedNavId(null);
    }
  }, [activeRoom, activeSubcategory]);

  const getGridColsClass = (count: number) => {
    switch (count) {
      case 7:
        return 'grid-cols-7';
      case 6:
        return 'grid-cols-6';
      case 5:
        return 'grid-cols-5';
      case 4:
        return 'grid-cols-4';
      case 3:
        return 'grid-cols-3';
      case 2:
        return 'grid-cols-2';
      default:
        return 'grid-cols-1';
    }
  };

  const getPanelMaxWidthClass = (count: number) => {
    switch (count) {
      case 7:
        return 'max-w-[1380px]';
      case 6:
        return 'max-w-[1220px]';
      case 5:
        return 'max-w-[1060px]';
      case 4:
        return 'max-w-[880px]';
      case 3:
        return 'max-w-[740px]';
      case 2:
        return 'max-w-[540px]';
      default:
        return 'max-w-[300px]';
    }
  };

  return (
    <>
      {/* Static spacer prevents layout jump when fixed navbar is fixed */}
      <div className="h-[56px] sm:h-[64px] lg:h-[74px]" aria-hidden="true" />

      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out ${
          isCompact
            ? 'pt-2.5 sm:pt-3 px-3 sm:px-6 lg:px-8 pointer-events-none'
            : 'pt-0 px-0'
        }`}
      >
        <div
          className={`pointer-events-auto relative transition-all duration-300 ease-out ${
            isCompact
              ? 'max-w-[1720px] mx-auto bg-white/96 backdrop-blur-md border border-[#E6E2DA] shadow-[0_12px_32px_rgba(26,29,27,0.08)] rounded-full'
              : 'w-full bg-white/98 backdrop-blur-md border-b border-[#E6E2DA] rounded-none shadow-none'
          }`}
        >
          {/* Unified Single Row: Brand Logo | Shifted-Up Categories / Expanding Inline Search | Utility Icons & CTA */}
          <div
            className={`relative max-w-[1720px] mx-auto flex items-center justify-between gap-2 sm:gap-4 lg:gap-5 xl:gap-8 transition-all duration-300 ease-out ${
              isCompact
                ? 'px-3 sm:px-6 lg:px-7 h-[56px] sm:h-[60px] lg:h-[60px]'
                : 'px-3 sm:px-6 lg:px-10 h-[56px] sm:h-[64px] lg:h-[74px]'
            }`}
          >
            {/* Brand Emblem & Wordmark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setOpenMenuId(null);
                setSearchOpen(false);
                onSelectCategory('All', null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
            >
              <span
                className={`relative overflow-hidden shrink-0 flex items-center justify-center transition-all duration-300 ${
                  isCompact ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-9 h-9 sm:w-11 sm:h-11'
                }`}
              >
                <img
                  src={IMAGES.brandEmblem}
                  alt="Aswan Furniture & Interiors emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply scale-[1.32]"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span
                  className={`font-serif font-semibold tracking-[0.12em] sm:tracking-[0.14em] text-[#244237] whitespace-nowrap transition-all duration-300 ${
                    isCompact ? 'text-[16px] sm:text-[19px]' : 'text-[17px] sm:text-[22px]'
                  }`}
                >
                  ASWAN
                </span>
                <span
                  className={`font-sans font-semibold tracking-[0.13em] sm:tracking-[0.19em] text-[#9A7B4F] uppercase whitespace-nowrap transition-all duration-300 ${
                    isCompact
                      ? 'text-[7px] sm:text-[8px] mt-0.5'
                      : 'text-[7.5px] sm:text-[9px] mt-0.5 sm:mt-1'
                  }`}
                >
                  Furniture &amp; Interiors
                </span>
              </span>
            </a>

            {/* Center Slot: Categories (dissolve smoothly when search expands) & Inline Expanded Search Bar */}
            <div className="relative hidden lg:flex flex-1 items-center justify-center min-w-0 max-w-[780px] mx-auto">
              <nav
                aria-label="Furniture categories"
                aria-hidden={searchOpen}
                className={`flex items-center gap-3.5 xl:gap-6 2xl:gap-7 transition-all duration-300 ease-out ${
                  searchOpen
                    ? 'opacity-0 scale-95 pointer-events-none select-none'
                    : 'opacity-100 scale-100 pointer-events-auto'
                }`}
              >
                {NAV_CATEGORIES.map((category) => {
                  const isOpen = openMenuId === category.id;
                  const isCurrent = selectedNavId
                    ? selectedNavId === category.id
                    : !activeSubcategory && activeRoom === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      tabIndex={searchOpen ? -1 : 0}
                      onMouseEnter={() => {
                        if (searchOpen) return;
                        cancelScheduledClose();
                        setOpenMenuId(category.id);
                      }}
                      onFocus={() => {
                        if (searchOpen) return;
                        cancelScheduledClose();
                        setOpenMenuId(category.id);
                      }}
                      onClick={() => handleChooseCategory(category)}
                      aria-expanded={isOpen}
                      className={`relative inline-flex items-center text-[13px] xl:text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isCompact ? 'h-[60px]' : 'h-[74px]'
                      } ${
                        isOpen || isCurrent
                          ? 'text-[#1A1D1B]'
                          : 'text-[#4E5551] hover:text-[#1A1D1B]'
                      }`}
                    >
                      {category.label}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#244237] transition-transform duration-200 origin-center ${
                          isOpen || isCurrent ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>

              {/* Desktop Inline Expanding Search Bar */}
              <div
                aria-hidden={!searchOpen}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out origin-right ${
                  searchOpen
                    ? 'opacity-100 scale-x-100 translate-x-0 pointer-events-auto'
                    : 'opacity-0 scale-x-75 translate-x-4 pointer-events-none'
                }`}
              >
                <div
                  className={`w-full max-w-[540px] flex items-center gap-2.5 bg-[#F4F2ED] border border-[#244237]/30 focus-within:border-[#244237] focus-within:bg-white rounded-full pl-4 pr-1.5 transition-all duration-200 shadow-2xs ${
                    isCompact ? 'h-9' : 'h-10'
                  }`}
                >
                  <SearchSvg className="w-4 h-4 text-[#244237] shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    tabIndex={searchOpen ? 0 : -1}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search sofas, king beds, dining sets, sideboards..."
                    aria-label="Search furniture catalog"
                    className="flex-1 min-w-0 bg-transparent text-[13.5px] text-[#1A1D1B] placeholder:text-[#7D837F] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      tabIndex={searchOpen ? 0 : -1}
                      onClick={() => {
                        setSearchQuery('');
                        searchInputRef.current?.focus();
                      }}
                      className="text-[11px] font-medium text-[#6C736F] hover:text-[#1A1D1B] px-1.5 cursor-pointer shrink-0"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    tabIndex={searchOpen ? 0 : -1}
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    aria-label="Close search"
                    className="w-7 h-7 rounded-full hover:bg-[#E8E4DC] flex items-center justify-center text-[#4E5551] hover:text-[#1A1D1B] transition-colors cursor-pointer shrink-0"
                  >
                    <CloseSvg className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Inline Expanded Search Overlay inside Navbar */}
            <div
              aria-hidden={!searchOpen}
              className={`lg:hidden absolute inset-0 z-20 flex items-center px-3 sm:px-5 bg-white/98 backdrop-blur-md transition-all duration-300 ease-out origin-right ${
                isCompact ? 'rounded-full' : ''
              } ${
                searchOpen
                  ? 'opacity-100 scale-x-100 pointer-events-auto'
                  : 'opacity-0 scale-x-90 pointer-events-none'
              }`}
            >
              <div className="w-full flex items-center gap-2.5 bg-[#F4F2ED] border border-[#244237]/30 focus-within:border-[#244237] focus-within:bg-white rounded-full pl-3.5 pr-1.5 h-10 transition-colors">
                <SearchSvg className="w-4 h-4 text-[#244237] shrink-0" />
                <input
                  ref={mobileSearchInputRef}
                  type="text"
                  tabIndex={searchOpen ? 0 : -1}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sofas, beds, dining sets..."
                  aria-label="Search furniture catalog"
                  className="flex-1 min-w-0 bg-transparent text-sm text-[#1A1D1B] placeholder:text-[#7D837F] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    tabIndex={searchOpen ? 0 : -1}
                    onClick={() => {
                      setSearchQuery('');
                      mobileSearchInputRef.current?.focus();
                    }}
                    className="text-xs font-medium text-[#6C736F] hover:text-[#1A1D1B] px-1 cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  tabIndex={searchOpen ? 0 : -1}
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  aria-label="Close search"
                  className="w-7 h-7 rounded-full hover:bg-[#E8E4DC] flex items-center justify-center text-[#4E5551] hover:text-[#1A1D1B] transition-colors cursor-pointer shrink-0"
                >
                  <CloseSvg className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Actions: Search Icon, Account, Track Order, Wishlist, Cart & Craft CTA */}
            <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOpenMenuId(null);
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                aria-label="Search furniture catalog"
                aria-expanded={searchOpen}
                title="Search"
                className={`h-9 sm:h-10 flex items-center justify-center rounded-full text-[#1A1D1B] hover:bg-[#F4F2ED] transition-all duration-300 ease-out cursor-pointer overflow-hidden ${
                  searchOpen
                    ? 'lg:w-0 lg:opacity-0 lg:pointer-events-none w-9 sm:w-10'
                    : 'w-9 sm:w-10 opacity-100'
                }`}
              >
                <SearchSvg className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOpenAccount}
                aria-label="Account"
                title="Account"
                className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full text-[#1A1D1B] hover:bg-[#F4F2ED] transition-colors cursor-pointer"
              >
                <UserSvg className="w-[20px] h-[20px]" />
              </button>

              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={`Saved pieces (${wishlistCount})`}
                title="Saved pieces"
                className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[#1A1D1B] hover:bg-[#F4F2ED] transition-colors cursor-pointer"
              >
                <HeartOutlineSvg className="w-[19px] h-[19px] sm:w-[20px] sm:h-[20px]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-0.5 sm:top-1.5 sm:right-1 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-[#9A7B4F] text-white text-[10px] font-semibold tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenBag}
                aria-label={`Shopping cart (${bagCount} items)`}
                title="Shopping cart"
                className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[#1A1D1B] hover:bg-[#F4F2ED] transition-colors cursor-pointer"
              >
                <ShoppingCartSvg className="w-[19px] h-[19px] sm:w-[20px] sm:h-[20px]" />
                {bagCount > 0 && (
                  <span className="absolute top-1 right-0.5 sm:top-1.5 sm:right-1 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-[#244237] text-white text-[10px] font-semibold tabular-nums">
                    {bagCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setMobileOpen((prev) => !prev);
                }}
                aria-label="Toggle category menu"
                aria-expanded={mobileOpen}
                className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[#1A1D1B] hover:bg-[#F4F2ED] transition-colors cursor-pointer"
              >
                {mobileOpen ? <CloseSvg className="w-5 h-5" /> : <MenuSvg className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Live Search Results Dropdown (aligned under expanded navbar search) */}
          {searchOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-50 px-4 sm:px-6">
              <div className="max-w-[540px] mx-auto bg-white rounded-2xl border border-[#E6E2DA] shadow-[0_20px_54px_rgba(26,29,27,0.12)] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[#F0ECE4] flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#6C736F]">
                    {trimmedQuery
                      ? `Matching Pieces (${searchResults.length})`
                      : 'Popular Pieces'}
                  </span>
                  <span className="text-[11px] text-[#7D837F]">Press Esc to close</span>
                </div>

                <div className="max-h-[360px] overflow-y-auto p-3">
                  {searchResults.length === 0 ? (
                    <div className="py-8 px-4 text-center">
                      <p className="text-sm text-[#4E5551] mb-3">
                        No catalog matches for &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const q = searchQuery;
                          setSearchOpen(false);
                          onOpenCustomCraft(q);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#244237] text-white text-xs font-medium hover:bg-[#1B332A] transition-colors cursor-pointer"
                      >
                        <PencilEditSvg className="w-3.5 h-3.5" />
                        Custom craft &ldquo;{searchQuery}&rdquo;
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {searchResults.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery('');
                            onSelectProduct(product);
                          }}
                          className="w-full flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-[#F7F5F1] text-left transition-colors cursor-pointer"
                        >
                          <div className="w-12 h-10 rounded-lg overflow-hidden bg-[#F2EFEA] shrink-0">
                            <ResilientImage
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] text-[#6C736F]">
                              {product.category} · {product.wood}
                            </p>
                            <p className="text-sm font-medium text-[#1A1D1B] truncate">
                              {product.name}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-[#1A1D1B] tabular-nums shrink-0">
                            {formatINR(product.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Desktop Category Mega-Menu Dropdown */}
          {activeCategoryConfig && (
            <div
              onMouseEnter={cancelScheduledClose}
              onMouseLeave={scheduleClose}
              className="hidden lg:block absolute left-0 right-0 top-full z-50 px-4 lg:px-8 pt-2"
            >
              <div
                className={`${getPanelMaxWidthClass(
                  activeCategoryConfig.columns.length
                )} mx-auto bg-white rounded-2xl border border-[#E6E2DA] shadow-[0_20px_54px_rgba(26,29,27,0.09)] ${
                  activeCategoryConfig.columns.length >= 6
                    ? 'px-5 xl:px-8 py-7'
                    : 'px-8 py-7'
                }`}
              >
                <div
                  className={`grid ${getGridColsClass(activeCategoryConfig.columns.length)} gap-y-6`}
                >
                  {activeCategoryConfig.columns.map((column, colIdx) => {
                    const isDense = activeCategoryConfig.columns.length >= 6;
                    return (
                      <div
                        key={`${activeCategoryConfig.id}-col-${colIdx}`}
                        className={`space-y-6 min-w-0 ${
                          colIdx > 0
                            ? `border-l border-[#EAE6DF] ${isDense ? 'pl-4 xl:pl-6' : 'pl-6'}`
                            : ''
                        } ${
                          colIdx < activeCategoryConfig.columns.length - 1
                            ? isDense
                              ? 'pr-3 xl:pr-5'
                              : 'pr-5'
                            : ''
                        }`}
                      >
                        {column.groups.map((group) => (
                          <div key={group.heading}>
                            <p className="text-[11px] font-semibold tracking-[0.09em] text-[#1A1D1B] mb-3">
                              {group.heading}
                            </p>
                            <ul className="space-y-2.5">
                              {group.items.map((itemLabel) => (
                                <li key={itemLabel}>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleChooseCategory(activeCategoryConfig, itemLabel)
                                    }
                                    className="text-left text-[13px] xl:text-[13.5px] leading-snug text-[#4E5551] hover:text-[#244237] hover:translate-x-0.5 transition-all duration-150 cursor-pointer"
                                  >
                                    {itemLabel}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

        </div>
      </header>

      {/* Full-Height Mobile Right Slide-In Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ease-out ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#141715]/50 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />

        {/* Slide-In Panel from Right */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className={`absolute inset-y-0 right-0 w-[86vw] max-w-[360px] h-dvh bg-[#FAF9F7] border-l border-[#E6E2DA] shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Top Bar */}
          <div className="px-4 h-[56px] bg-white border-b border-[#E6E2DA] flex items-center justify-between shrink-0">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onSelectCategory('All', null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 min-w-0"
            >
              <span className="w-8 h-8 overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src={IMAGES.brandEmblem}
                  alt="Aswan Furniture & Interiors"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply scale-[1.3]"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[16px] font-semibold tracking-[0.12em] text-[#244237]">
                  ASWAN
                </span>
                <span className="font-sans text-[7px] font-semibold tracking-[0.14em] text-[#9A7B4F] uppercase mt-0.5">
                  Furniture &amp; Interiors
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-8 h-8 rounded-full hover:bg-[#F2EFEA] flex items-center justify-center text-[#1A1D1B] transition-colors cursor-pointer"
            >
              <CloseSvg className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Drawer Content */}
          <div className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCustomCraft();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#244237] hover:bg-[#1B332A] text-white text-[13.5px] font-medium shadow-xs transition-colors cursor-pointer"
            >
              <PencilEditSvg className="w-4 h-4" />
              Craft your product
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccount();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E6E2DA] text-[12.5px] font-medium text-[#1A1D1B] hover:bg-[#F2EFEA] transition-colors cursor-pointer"
              >
                <UserSvg className="w-3.5 h-3.5 text-[#244237]" />
                Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTrackOrder();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E6E2DA] text-[12.5px] font-medium text-[#1A1D1B] hover:bg-[#F2EFEA] transition-colors cursor-pointer"
              >
                <PackageBoxSvg className="w-3.5 h-3.5 text-[#244237]" />
                Track Order
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6E2DA] divide-y divide-[#EAE6DF]">
              {NAV_CATEGORIES.map((category) => {
                const expanded = mobileExpandedCat === category.id;
                const isCurrent = selectedNavId
                  ? selectedNavId === category.id
                  : !activeSubcategory && activeRoom === category.id;
                return (
                  <div key={category.id}>
                    <div className="flex items-center justify-between px-3.5 py-2.5">
                      <button
                        type="button"
                        onClick={() => handleChooseCategory(category)}
                        className={`text-[14px] font-semibold transition-colors cursor-pointer ${
                          isCurrent ? 'text-[#244237]' : 'text-[#1A1D1B] hover:text-[#244237]'
                        }`}
                      >
                        {category.label}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpandedCat(expanded ? null : category.id)
                        }
                        aria-label={`Expand ${category.label} subcategories`}
                        aria-expanded={expanded}
                        className="w-7 h-7 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#4E5551] cursor-pointer"
                      >
                        <ChevronDownSvg
                          className={`w-4 h-4 transition-transform duration-200 ${
                            expanded ? 'rotate-180 text-[#244237]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {expanded && (
                      <div className="px-3.5 pb-3 pt-0.5 space-y-2.5 bg-[#FAF9F7]/60 border-t border-[#F0ECE4]">
                        {category.columns.flatMap((col) => col.groups).map((group) => (
                          <div key={group.heading} className="pt-2">
                            <p className="text-[10.5px] font-semibold tracking-[0.08em] text-[#244237] mb-1.5">
                              {group.heading}
                            </p>
                            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                              {group.items.map((itemLabel) => (
                                <button
                                  key={itemLabel}
                                  type="button"
                                  onClick={() => handleChooseCategory(category, itemLabel)}
                                  className="text-left text-[12px] leading-snug text-[#4E5551] hover:text-[#1A1D1B] truncate cursor-pointer"
                                >
                                  {itemLabel}
                                </button>
                              ))}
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

          {/* Drawer Footer */}
          <div className="px-4 py-3 bg-white border-t border-[#E6E2DA] flex items-center justify-between text-[11px] text-[#6C736F] shrink-0">
            <a
              href="tel:+917075485430"
              className="font-medium text-[#244237] hover:underline tabular-nums"
            >
              +91 70754 85430
            </a>
            <span>3-Year Warranty</span>
          </div>
        </aside>
      </div>
    </>
  );
}
