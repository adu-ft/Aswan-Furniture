import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  PRODUCTS,
  type CuratedTab,
  type Product,
  type RoomCategory,
} from './data/catalog';
import {
  CATALOGUE_CATEGORIES,
  matchesCatalogueSubcategory,
  roomToCatalogueCategory,
  type CatalogueCategoryId,
} from './data/catalogueCategories';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { ScrollProgressBar } from './components/Parallax';
import {
  initSmoothScroll,
  smoothScrollToElement,
  smoothScrollToTop,
} from './lib/smoothScroll';
import {
  CustomiseFurnitureSection,
  type CustomFurniturePreset,
} from './components/CustomiseFurnitureSection';
import { ShopTheRoom } from './components/ShopTheRoom';
import { AboutManufacturingSection } from './components/AboutManufacturingSection';
import { CraftsmanshipAndFaq } from './components/CraftsmanshipAndFaq';
import { Footer } from './components/Footer';
import {
  CatalogPageSkeleton,
  CustomiseStudioSkeleton,
  LeadsDashboardSkeleton,
  PoliciesPageSkeleton,
  ProductDetailSkeleton,
} from './components/Skeletons';
import { POLICY_SECTIONS, type PolicySectionId } from './data/policies';
import type { CartItem } from './components/CartDrawer';

const loadCatalogPage = () =>
  import('./components/CatalogPage').then((m) => ({ default: m.CatalogPage }));
const loadProductDetailPage = () =>
  import('./components/ProductDetailPage').then((m) => ({
    default: m.ProductDetailPage,
  }));
const loadCustomiseStudioPage = () =>
  import('./components/CustomiseStudioPage').then((m) => ({
    default: m.CustomiseStudioPage,
  }));
const loadLeadsDashboardPage = () =>
  import('./components/LeadsDashboardPage').then((m) => ({
    default: m.LeadsDashboardPage,
  }));
const loadPoliciesPage = () =>
  import('./components/PoliciesPage').then((m) => ({
    default: m.PoliciesPage,
  }));
const loadWelcomeLeadModal = () =>
  import('./components/WelcomeLeadModal').then((m) => ({
    default: m.WelcomeLeadModal,
  }));

const CatalogPage = lazy(loadCatalogPage);
const ProductDetailPage = lazy(loadProductDetailPage);
const CustomiseStudioPage = lazy(loadCustomiseStudioPage);
const LeadsDashboardPage = lazy(loadLeadsDashboardPage);
const PoliciesPage = lazy(loadPoliciesPage);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const CustomCraftModal = lazy(() =>
  import('./components/CustomCraftModal').then((m) => ({
    default: m.CustomCraftModal,
  }))
);
const WishlistDrawer = lazy(() =>
  import('./components/SearchAndWishlistModals').then((m) => ({
    default: m.WishlistDrawer,
  }))
);
const TrackOrderModal = lazy(() =>
  import('./components/UtilityModals').then((m) => ({
    default: m.TrackOrderModal,
  }))
);
const AccountModal = lazy(() =>
  import('./components/UtilityModals').then((m) => ({
    default: m.AccountModal,
  }))
);
const WelcomeLeadModal = lazy(loadWelcomeLeadModal);

function getProductFromHash(): Product | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#product\/([a-z0-9-]+)$/i);
  if (!match) return null;
  return PRODUCTS.find((p) => p.id === match[1]) ?? null;
}

function getCatalogueFromHash(): CatalogueCategoryId | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#catalogue(?:\/([a-z-]+))?$/i);
  if (!match) return null;
  const raw = (match[1] || 'all').toLowerCase();
  const valid = CATALOGUE_CATEGORIES.find((c) => c.id === raw);
  return valid ? valid.id : 'all';
}

function getCustomiseFromHash(): boolean {
  if (typeof window === 'undefined') return false;
  return /^#customise$/i.test(window.location.hash);
}

function getLeadsFromHash(): boolean {
  if (typeof window === 'undefined') return false;
  return /^#leads$/i.test(window.location.hash);
}

function getPolicyFromHash(): PolicySectionId | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#policies(?:\/([a-z-]+))?$/i);
  if (!match) return null;
  const raw = (match[1] || 'shipping').toLowerCase();
  const valid = POLICY_SECTIONS.find((s) => s.id === raw);
  return valid ? valid.id : 'shipping';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<CuratedTab>('bestseller');
  const [activeRoom, setActiveRoom] = useState<RoomCategory | 'All'>('All');
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() =>
    getProductFromHash()
  );
  const [catalogueCategory, setCatalogueCategory] = useState<CatalogueCategoryId | null>(() =>
    getProductFromHash() ? null : getCatalogueFromHash()
  );
  const [isCustomisePage, setIsCustomisePage] = useState<boolean>(() =>
    getProductFromHash() || getCatalogueFromHash() ? false : getCustomiseFromHash()
  );
  const [isLeadsPage, setIsLeadsPage] = useState<boolean>(() =>
    getProductFromHash() || getCatalogueFromHash() || getCustomiseFromHash()
      ? false
      : getLeadsFromHash()
  );
  const [policySection, setPolicySection] = useState<PolicySectionId | null>(() =>
    getProductFromHash() ||
    getCatalogueFromHash() ||
    getCustomiseFromHash() ||
    getLeadsFromHash()
      ? null
      : getPolicyFromHash()
  );
  const [catalogueSubcategory, setCatalogueSubcategory] = useState<string | null>(null);
  const [returnCatalogueCategory, setReturnCatalogueCategory] =
    useState<CatalogueCategoryId | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [isCustomCraftOpen, setIsCustomCraftOpen] = useState(false);
  const [isWelcomeLeadOpen, setIsWelcomeLeadOpen] = useState(false);
  const [customCraftSubject, setCustomCraftSubject] = useState<string | null>(null);
  const [customCraftPreset, setCustomCraftPreset] = useState<CustomFurniturePreset | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem('aaranya_bag');
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('aaranya_wishlist');
      return saved ? (JSON.parse(saved) as string[]) : ['azura-navy-wing-bed'];
    } catch {
      return ['azura-navy-wing-bed'];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('aaranya_bag', JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem('aaranya_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    try {
      const alreadySubmitted = Boolean(window.localStorage.getItem('aswan_customer_phone'));
      const dismissedThisSession = Boolean(
        window.sessionStorage.getItem('aswan_welcome_dismissed')
      );
      if (
        alreadySubmitted ||
        dismissedThisSession ||
        getLeadsFromHash() ||
        getPolicyFromHash()
      ) {
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    const prefetchTimer = window.setTimeout(() => {
      void loadWelcomeLeadModal();
    }, 500);

    const timer = window.setTimeout(() => {
      setIsWelcomeLeadOpen(true);
    }, 900);
    return () => {
      window.clearTimeout(prefetchTimer);
      window.clearTimeout(timer);
    };
  }, []);

  // Premium weighted smooth scroll (Lenis) across storefront & subpages
  useEffect(() => {
    return initSmoothScroll();
  }, []);

  // Warm lazy route bundles gently when browser is idle (skip on Save-Data)
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    const warmRoutes = () => {
      void loadCatalogPage();
      void loadProductDetailPage();
      void loadCustomiseStudioPage();
    };

    const ric = (window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    }).requestIdleCallback;
    const cic = (window as Window & {
      cancelIdleCallback?: (id: number) => void;
    }).cancelIdleCallback;

    if (ric && cic) {
      const idleId = ric(warmRoutes, { timeout: 3000 });
      return () => cic(idleId);
    }
    const timer = window.setTimeout(warmRoutes, 2200);
    return () => window.clearTimeout(timer);
  }, []);

  const handleCloseWelcomeLead = () => {
    setIsWelcomeLeadOpen(false);
    try {
      window.sessionStorage.setItem('aswan_welcome_dismissed', '1');
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      const nextProduct = getProductFromHash();
      const nextCatalogue = nextProduct ? null : getCatalogueFromHash();
      const nextCustomise =
        nextProduct || nextCatalogue ? false : getCustomiseFromHash();
      const nextLeads =
        nextProduct || nextCatalogue || nextCustomise ? false : getLeadsFromHash();
      const nextPolicy =
        nextProduct || nextCatalogue || nextCustomise || nextLeads
          ? null
          : getPolicyFromHash();
      setSelectedProduct(nextProduct);
      setCatalogueCategory(nextCatalogue);
      setIsCustomisePage(nextCustomise);
      setIsLeadsPage(nextLeads);
      setPolicySection(nextPolicy);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openCataloguePage = (category: CatalogueCategoryId = 'all') => {
    setSelectedProduct(null);
    setReturnCatalogueCategory(null);
    setIsCustomisePage(false);
    setIsLeadsPage(false);
    setPolicySection(null);
    setCatalogueCategory(category);
    setCatalogueSubcategory(null);
    const targetHash = `#catalogue/${category}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    smoothScrollToTop();
  };

  const closeCataloguePage = () => {
    setCatalogueCategory(null);
    setCatalogueSubcategory(null);
    setReturnCatalogueCategory(null);
    if (window.location.hash.startsWith('#catalogue')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    smoothScrollToTop();
  };

  const openProductPage = (product: Product) => {
    setReturnCatalogueCategory(catalogueCategory);
    setIsCustomisePage(false);
    setIsLeadsPage(false);
    setPolicySection(null);
    setSelectedProduct(product);
    if (window.location.hash !== `#product/${product.id}`) {
      window.history.pushState(null, '', `#product/${product.id}`);
    }
    smoothScrollToTop();
  };

  const closeProductPage = () => {
    setSelectedProduct(null);
    if (returnCatalogueCategory) {
      const targetCat = returnCatalogueCategory;
      setCatalogueCategory(targetCat);
      setReturnCatalogueCategory(null);
      window.history.pushState(null, '', `#catalogue/${targetCat}`);
      smoothScrollToTop();
      return;
    }
    setCatalogueCategory(null);
    if (window.location.hash.startsWith('#product/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    smoothScrollToTop();
  };

  const handleSelectCategory = (
    room: RoomCategory | 'All',
    subcategory?: string | null
  ) => {
    const wasOnSubPage = Boolean(
      selectedProduct ||
        catalogueCategory ||
        isCustomisePage ||
        isLeadsPage ||
        policySection
    );
    setSelectedProduct(null);
    setReturnCatalogueCategory(null);
    setIsCustomisePage(false);
    setIsLeadsPage(false);
    setPolicySection(null);

    if (catalogueCategory && room !== 'All') {
      const nextCat = roomToCatalogueCategory(room);
      setCatalogueCategory(nextCat);
      setCatalogueSubcategory(subcategory ?? null);
      window.history.pushState(null, '', `#catalogue/${nextCat}`);
      smoothScrollToTop();
      return;
    }

    setCatalogueCategory(null);
    setCatalogueSubcategory(null);
    if (
      window.location.hash.startsWith('#product/') ||
      window.location.hash.startsWith('#catalogue') ||
      window.location.hash.toLowerCase() === '#customise' ||
      window.location.hash.toLowerCase() === '#leads' ||
      window.location.hash.toLowerCase().startsWith('#policies')
    ) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveTab(room === 'All' && !subcategory ? 'bestseller' : 'all');
    setActiveRoom(room);
    setActiveSubcategory(subcategory ?? null);
    if (wasOnSubPage && (room !== 'All' || subcategory)) {
      window.setTimeout(() => {
        smoothScrollToElement('catalog');
      }, 60);
    } else if (wasOnSubPage) {
      smoothScrollToTop();
    }
  };

  const inferCustomPieceType = (prefillLabel?: string): string => {
    const text = `${prefillLabel ?? ''} ${selectedProduct?.name ?? ''}`.toLowerCase();
    if (
      selectedProduct?.category === 'Bedroom' ||
      /\b(bed|beds|headboard|mattress)\b/.test(text)
    ) {
      return 'Beds';
    }
    if (selectedProduct?.category === 'Dining' || /\bdining\b/.test(text)) {
      return 'Dining Sets';
    }
    if (
      selectedProduct?.category === 'Storage' ||
      /\b(wardrobe|sideboard|cabinet|bookshelf|chest|console|storage|tv unit)\b/.test(text)
    ) {
      return 'Storage';
    }
    if (/\b(coffee table|center table|centre table|study table|desk)\b/.test(text)) {
      return 'Center Tables';
    }
    if (/\b(chair|chairs|recliner|ottoman|pouffe|stool|bench)\b/.test(text)) {
      return 'Lounge Chairs';
    }
    return 'Sofas';
  };

  const handleOpenCustomCraft = (prefillLabel?: string) => {
    setIsCustomCraftOpen(false);
    handleStartCustomisingPage({
      pieceType: inferCustomPieceType(prefillLabel),
      fabric: 'Ivory Bouclé',
      woodFinish: 'Warm Honey Teak',
      style: 'Contemporary Fluted',
    });
  };

  const handleStartCustomisingPage = (preset: CustomFurniturePreset) => {
    setCustomCraftSubject(null);
    setCustomCraftPreset(preset);
    setSelectedProduct(null);
    setCatalogueCategory(null);
    setReturnCatalogueCategory(null);
    setIsCustomisePage(true);
    setIsLeadsPage(false);
    setPolicySection(null);
    if (window.location.hash.toLowerCase() !== '#customise') {
      window.history.pushState(null, '', '#customise');
    }
    smoothScrollToTop();
  };

  const closeCustomisePage = () => {
    setIsCustomisePage(false);
    if (window.location.hash.toLowerCase() === '#customise') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    smoothScrollToTop();
  };

  const openLeadsPage = () => {
    setSelectedProduct(null);
    setCatalogueCategory(null);
    setReturnCatalogueCategory(null);
    setIsCustomisePage(false);
    setPolicySection(null);
    setIsLeadsPage(true);
    if (window.location.hash.toLowerCase() !== '#leads') {
      window.history.pushState(null, '', '#leads');
    }
    smoothScrollToTop();
  };

  const closeLeadsPage = () => {
    setIsLeadsPage(false);
    if (window.location.hash.toLowerCase() === '#leads') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    smoothScrollToTop();
  };

  const openPoliciesPage = (sectionId: PolicySectionId = 'shipping') => {
    setSelectedProduct(null);
    setCatalogueCategory(null);
    setReturnCatalogueCategory(null);
    setIsCustomisePage(false);
    setIsLeadsPage(false);
    setPolicySection(sectionId);
    const targetHash = `#policies/${sectionId}`;
    if (window.location.hash.toLowerCase() !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    if (sectionId === 'shipping') {
      smoothScrollToTop();
    }
  };

  const closePoliciesPage = () => {
    setPolicySection(null);
    if (window.location.hash.toLowerCase().startsWith('#policies')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    smoothScrollToTop();
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      const matchesTab = activeTab === 'all' || product.tabs.includes(activeTab);

      if (activeSubcategory) {
        return matchesTab && matchesCatalogueSubcategory(product, activeSubcategory);
      }

      const matchesRoom = activeRoom === 'All' || product.category === activeRoom;
      return matchesTab && matchesRoom;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeTab, activeRoom, activeSubcategory, sortBy]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const addToBag = ({
    product,
    finish,
    size,
    unitPrice,
    overrideName,
    quantity = 1,
    openBag = true,
  }: {
    product: Product;
    finish: string;
    size: string;
    unitPrice: number;
    overrideName?: string;
    quantity?: number;
    openBag?: boolean;
  }) => {
    const itemName = overrideName || product.name;
    const key = `${product.id}__${itemName}__${finish}__${size}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: itemName,
          image: product.image,
          finish,
          size,
          unitPrice,
          quantity,
        },
      ];
    });

    if (openBag) {
      setIsBagOpen(true);
    }
    showToast(
      quantity > 1
        ? `Added ${quantity} × "${itemName}" to your bag.`
        : `Added "${itemName}" to your bag.`
    );
  };

  const handleQuickAdd = (
    product: Product,
    customTitle?: string,
    customPrice?: number
  ) => {
    addToBag({
      product,
      finish: product.finishes[0]?.name || 'Warm Teak',
      size: product.sizes[0]?.label || 'Standard',
      unitPrice: customPrice ?? product.price,
      overrideName: customTitle,
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const product = PRODUCTS.find((p) => p.id === productId);
      if (exists) {
        showToast(`Removed "${product?.name || 'piece'}" from saved items.`);
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved "${product?.name || 'piece'}" to your moodboard.`);
      return [...prev, productId];
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1A1D1B]">
      <ScrollProgressBar />
      <Navbar
        products={PRODUCTS}
        bagCount={bagCount}
        wishlistCount={wishlistIds.length}
        activeRoom={selectedProduct ? selectedProduct.category : activeRoom}
        activeSubcategory={selectedProduct ? null : activeSubcategory}
        onSelectCategory={handleSelectCategory}
        onSelectProduct={openProductPage}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenTrackOrder={() => setIsTrackOrderOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenCustomCraft={handleOpenCustomCraft}
      />

      <main className="flex-1">
        {selectedProduct ? (
          <Suspense fallback={<ProductDetailSkeleton />}>
            <ProductDetailPage
              product={selectedProduct}
              allProducts={PRODUCTS}
              isWishlisted={wishlistIds.includes(selectedProduct.id)}
              onBack={closeProductPage}
              onSelectCategory={(room) => handleSelectCategory(room, null)}
              onSelectProduct={openProductPage}
              onToggleWishlist={handleToggleWishlist}
              onAddToBag={({ product, finish, size, unitPrice, quantity }) =>
                addToBag({ product, finish, size, unitPrice, quantity, openBag: false })
              }
              onBuyNow={({ product, finish, size, unitPrice, quantity }) =>
                addToBag({ product, finish, size, unitPrice, quantity, openBag: true })
              }
              onOpenCustomCraft={handleOpenCustomCraft}
              onShowToast={showToast}
            />
          </Suspense>
        ) : catalogueCategory ? (
          <Suspense fallback={<CatalogPageSkeleton />}>
            <CatalogPage
              products={PRODUCTS}
              initialCategory={catalogueCategory}
              initialSubcategory={catalogueSubcategory}
              wishlistIds={wishlistIds}
              onBackHome={closeCataloguePage}
              onChangeCategory={(nextCat) => {
                setCatalogueCategory(nextCat);
                const nextHash = `#catalogue/${nextCat}`;
                if (window.location.hash !== nextHash) {
                  window.history.replaceState(null, '', nextHash);
                }
              }}
              onChangeSubcategory={setCatalogueSubcategory}
              onSelectProduct={openProductPage}
              onToggleWishlist={handleToggleWishlist}
              onQuickAdd={handleQuickAdd}
              onOpenCustomCraft={handleOpenCustomCraft}
              onOpenRegister={() => setIsWelcomeLeadOpen(true)}
            />
          </Suspense>
        ) : isCustomisePage ? (
          <Suspense fallback={<CustomiseStudioSkeleton />}>
            <CustomiseStudioPage
              initialPreset={customCraftPreset}
              onBackHome={closeCustomisePage}
              onShowToast={showToast}
            />
          </Suspense>
        ) : isLeadsPage ? (
          <Suspense fallback={<LeadsDashboardSkeleton />}>
            <LeadsDashboardPage
              onBackHome={closeLeadsPage}
              onShowToast={showToast}
            />
          </Suspense>
        ) : policySection ? (
          <Suspense fallback={<PoliciesPageSkeleton />}>
            <PoliciesPage
              activeSection={policySection}
              onSelectSection={(nextSec) => openPoliciesPage(nextSec)}
              onBackHome={closePoliciesPage}
            />
          </Suspense>
        ) : (
          <>
            <HeroSection
              onExploreCategory={(room) => handleSelectCategory(room, null)}
              onExploreNewLaunches={() => {
                setActiveRoom('All');
                setActiveSubcategory(null);
                setActiveTab('new');
              }}
              onOpenCustomCraft={() => handleOpenCustomCraft()}
            />

            <CatalogSection
              products={filteredProducts}
              activeTab={activeTab}
              activeRoom={activeRoom}
              activeSubcategory={activeSubcategory}
              sortBy={sortBy}
              wishlistIds={wishlistIds}
              onChangeTab={setActiveTab}
              onChangeRoom={(room, sub) => {
                setActiveRoom(room);
                setActiveSubcategory(sub ?? null);
              }}
              onChangeSort={setSortBy}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={openProductPage}
              onQuickAdd={handleQuickAdd}
              onOpenCustomCraft={handleOpenCustomCraft}
              onOpenCatalogue={openCataloguePage}
            />

            <CustomiseFurnitureSection
              onStartCustomising={handleStartCustomisingPage}
            />

            <ShopTheRoom
              onSelectProduct={openProductPage}
              onQuickAdd={handleQuickAdd}
            />

            <AboutManufacturingSection
              onOpenCustomCraft={handleOpenCustomCraft}
              onShowToast={showToast}
            />

            <CraftsmanshipAndFaq onOpenCustomCraft={() => handleOpenCustomCraft()} />
          </>
        )}
      </main>

      <Footer
        onSelectRoom={(room) => handleSelectCategory(room, null)}
        onOpenCustomCraft={() => handleOpenCustomCraft()}
        onOpenLeads={openLeadsPage}
        onOpenPolicies={openPoliciesPage}
        onShowToast={showToast}
      />

      {/* Interactive Overlays (mounted lazily on demand) */}
      <Suspense fallback={null}>
        {isBagOpen && (
          <CartDrawer
            isOpen={isBagOpen}
            items={cart}
            onClose={() => setIsBagOpen(false)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCart([])}
          />
        )}

        {isCustomCraftOpen && (
          <CustomCraftModal
            isOpen={isCustomCraftOpen}
            initialSubject={customCraftSubject}
            initialPreset={customCraftPreset}
            onClose={() => setIsCustomCraftOpen(false)}
          />
        )}

        {isWishlistOpen && (
          <WishlistDrawer
            isOpen={isWishlistOpen}
            products={wishlistProducts}
            onClose={() => setIsWishlistOpen(false)}
            onRemoveWishlist={handleToggleWishlist}
            onQuickAdd={handleQuickAdd}
            onSelectProduct={(product) => {
              setIsWishlistOpen(false);
              openProductPage(product);
            }}
          />
        )}

        {isTrackOrderOpen && (
          <TrackOrderModal
            isOpen={isTrackOrderOpen}
            onClose={() => setIsTrackOrderOpen(false)}
          />
        )}

        {isAccountOpen && (
          <AccountModal
            isOpen={isAccountOpen}
            onClose={() => setIsAccountOpen(false)}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenTrackOrder={() => setIsTrackOrderOpen(true)}
          />
        )}

        {isWelcomeLeadOpen && (
          <WelcomeLeadModal
            isOpen={isWelcomeLeadOpen}
            onClose={handleCloseWelcomeLead}
            onShowToast={showToast}
            onOpenPolicy={(section) => openPoliciesPage(section)}
          />
        )}
      </Suspense>

      {/* Subtle Bottom Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="aswan-toast-enter fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-[#1A1D1B] text-white text-xs sm:text-sm font-medium shadow-lg max-w-[90vw] text-center"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
