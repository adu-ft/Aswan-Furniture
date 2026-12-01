import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Menu,
  Package,
  PenLine,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { formatINR, IMAGES, type Product, type RoomCategory } from '../data/catalog';
import { NAV_CATEGORIES, type NavCategoryConfig } from '../data/navigation';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  products: Product[];
  bagCount: number;
  wishlistCount: number;
  activeRoom: RoomCategory | 'All';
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
  onSelectCategory,
  onSelectProduct,
  onOpenAccount,
  onOpenTrackOrder,
  onOpenWishlist,
  onOpenBag,
  onOpenCustomCraft,
}: NavbarProps) {
  const [openMenuId, setOpenMenuId] = useState<RoomCategory | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<RoomCategory | null>('Living');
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

  const handleChooseCategory = (room: RoomCategory, subcategory?: string) => {
    setOpenMenuId(null);
    setSearchOpen(false);
    setMobileOpen(false);
    onSelectCategory(room, subcategory ?? null);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getGridColsClass = (count: number) => {
    switch (count) {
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
      case 3:
        return 'max-w-[780px]';
      case 2:
        return 'max-w-[540px]';
      default:
        return 'max-w-[300px]';
    }
  };

  return (
    <>
      {/* Static spacer prevents layout jump when fixed navbar compacts on scroll */}
      <div className="h-[68px] lg:h-[74px]" aria-hidden="true" />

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
              ? `max-w-[1720px] mx-auto bg-white/96 backdrop-blur-md border border-[#E6E2DA] shadow-[0_12px_32px_rgba(26,29,27,0.08)] ${
                  mobileOpen ? 'rounded-2xl' : 'rounded-full'
                }`
              : 'w-full bg-white/98 backdrop-blur-md border-b border-[#E6E2DA] rounded-none shadow-none'
          }`}
        >
          {/* Unified Single Row: Brand Logo | Shifted-Up Categories / Expanding Inline Search | Utility Icons & CTA */}
          <div
            className={`relative max-w-[1720px] mx-auto flex items-center justify-between gap-2 sm:gap-4 lg:gap-5 xl:gap-8 transition-all duration-300 ease-out ${
              isCompact
                ? 'px-3 sm:px-6 lg:px-7 h-[58px] lg:h-[60px]'
                : 'px-3 sm:px-6 lg:px-10 h-[66px] sm:h-[68px] lg:h-[74px]'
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
            <div className="relative hidden lg:flex flex-1 items-center justify-center min-w-0 max-w-[540px] mx-auto">
              <nav
                aria-label="Furniture categories"
                aria-hidden={searchOpen}
                className={`flex items-center gap-6 xl:gap-10 transition-all duration-300 ease-out ${
                  searchOpen
                    ? 'opacity-0 scale-95 pointer-events-none select-none'
                    : 'opacity-100 scale-100 pointer-events-auto'
                }`}
              >
                {NAV_CATEGORIES.map((category) => {
                  const isOpen = openMenuId === category.id;
                  const isCurrent = activeRoom === category.id;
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
                      onClick={() => handleChooseCategory(category.id)}
                      aria-expanded={isOpen}
                      className={`relative inline-flex items-center text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
                  className={`w-full flex items-center gap-2.5 bg-[#F4F2ED] border border-[#244237]/30 focus-within:border-[#244237] focus-within:bg-white rounded-full pl-4 pr-1.5 transition-all duration-200 shadow-2xs ${
                    isCompact ? 'h-9' : 'h-10'
                  }`}
                >
                  <Search className="w-4 h-4 text-[#244237] shrink-0" strokeWidth={1.8} />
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
                    <X className="w-4 h-4" strokeWidth={1.8} />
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
                <Search className="w-4 h-4 text-[#244237] shrink-0" strokeWidth={1.8} />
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
                  <X className="w-4 h-4" strokeWidth={1.8} />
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
                <Search className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] shrink-0" strokeWidth={1.65} />
              </button>

              <button
                type="button"
                onClick={onOpenAccount}
                aria-label="Account"
                title="Account"
                className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full text-[#1A1D1B] hover:bg-[#F4F2ED] transition-colors cursor-pointer"
              >
                <User className="w-[19px] h-[19px]" strokeWidth={1.65} />
              </button>

              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={`Saved pieces (${wishlistCount})`}
                title="Saved pieces"
                className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[#1A1D1B] hover:bg-[#F4F2ED] transition-colors cursor-pointer"
              >
                <Heart className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" strokeWidth={1.65} />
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
                <ShoppingCart className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" strokeWidth={1.65} />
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
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
                        <PenLine className="w-3.5 h-3.5" />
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
              className="hidden lg:block absolute left-0 right-0 top-full z-50 px-6 lg:px-10 pt-2"
            >
              <div
                className={`${getPanelMaxWidthClass(
                  activeCategoryConfig.columns.length
                )} mx-auto bg-white rounded-2xl border border-[#E6E2DA] shadow-[0_20px_54px_rgba(26,29,27,0.09)] px-8 py-7`}
              >
                <div
                  className={`grid ${getGridColsClass(activeCategoryConfig.columns.length)} gap-y-6`}
                >
                  {activeCategoryConfig.columns.map((column, colIdx) => (
                    <div
                      key={`${activeCategoryConfig.id}-col-${colIdx}`}
                      className={`space-y-6 ${
                        colIdx > 0 ? 'border-l border-[#EAE6DF] pl-6' : ''
                      } ${colIdx < activeCategoryConfig.columns.length - 1 ? 'pr-5' : ''}`}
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
                                    handleChooseCategory(activeCategoryConfig.id, itemLabel)
                                  }
                                  className="text-left text-[13.5px] leading-snug text-[#4E5551] hover:text-[#244237] hover:translate-x-0.5 transition-all duration-150 cursor-pointer"
                                >
                                  {itemLabel}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Mobile Drawer with Expandable Category Accordions */}
          {mobileOpen && (
            <div
              className={`lg:hidden border-t border-[#E6E2DA] bg-[#FAF9F7] max-h-[calc(100vh-84px)] overflow-y-auto px-4 py-4 space-y-4 ${
                isCompact ? 'rounded-b-2xl' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCustomCraft();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <PenLine className="w-4 h-4" />
                Craft your product
              </button>

              <div className="sm:hidden grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAccount();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-[13px] font-medium text-[#1A1D1B] hover:bg-[#F2EFEA] transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4 text-[#244237]" strokeWidth={1.7} />
                  Account
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTrackOrder();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-[13px] font-medium text-[#1A1D1B] hover:bg-[#F2EFEA] transition-colors cursor-pointer"
                >
                  <Package className="w-4 h-4 text-[#244237]" strokeWidth={1.7} />
                  Track Order
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-[#E6E2DA] divide-y divide-[#EAE6DF]">
                {NAV_CATEGORIES.map((category) => {
                  const expanded = mobileExpandedCat === category.id;
                  return (
                    <div key={category.id}>
                      <div className="flex items-center justify-between px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => handleChooseCategory(category.id)}
                          className="text-[15px] font-semibold text-[#1A1D1B] hover:text-[#244237] cursor-pointer"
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
                          className="w-8 h-8 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#4E5551] cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              expanded ? 'rotate-180 text-[#244237]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {expanded && (
                        <div className="px-4 pb-4 space-y-4">
                          {category.columns.flatMap((col) => col.groups).map((group) => (
                            <div key={group.heading}>
                              <p className="text-[11px] font-semibold tracking-[0.08em] text-[#244237] mb-2">
                                {group.heading}
                              </p>
                              <div className="flex flex-wrap gap-x-4 gap-y-2">
                                {group.items.map((itemLabel) => (
                                  <button
                                    key={itemLabel}
                                    type="button"
                                    onClick={() => handleChooseCategory(category.id, itemLabel)}
                                    className="text-[13px] text-[#4E5551] hover:text-[#1A1D1B] cursor-pointer"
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
          )}
        </div>
      </header>
    </>
  );
}
