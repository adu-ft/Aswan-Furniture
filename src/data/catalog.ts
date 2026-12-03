import { assetUrl, productUrl } from '../lib/storage';

export type RoomCategory = 'Living' | 'Bedroom' | 'Storage' | 'Dining';

export type CuratedTab = 'all' | 'bestseller' | 'popular' | 'new';

export interface WoodFinishOption {
  name: string;
  swatch: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  name: string;
  category: RoomCategory;
  subcategories: string[];
  wood: string;
  price: number;
  compareAtPrice: number;
  image: string;
  imagePosition?: string;
  tag?: 'Best Seller' | 'Most Popular' | 'New Launch';
  tabs: CuratedTab[];
  dimensions: string;
  leadTime: string;
  description: string;
  highlights: string[];
  finishes: WoodFinishOption[];
  sizes: { label: string; priceDelta: number }[];
}

export interface RoomHotspot {
  id: string;
  x: number;
  y: number;
  productId: string;
  shortLabel: string;
  overrideName?: string;
  overridePrice?: number;
  overrideComparePrice?: number;
  overrideDimensions?: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  startingPrice: string;
  image: string;
  desktopImage: string;
  tabletImage: string;
  mobileImage: string;
  ctaLabel: string;
  targetCategory: RoomCategory | 'All';
}

export interface FaqCategory {
  id: string;
  label: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export const IMAGES = {
  heroLounge: assetUrl('images/hero_living_lounge_1796031860892.webp'),
  shopRoomBedroom: productUrl('images/shop_room_bedroom_1796031862196.webp'),
  sofaSet: productUrl('images/product_sofa_set_1796031862795.webp'),
  diningSet: productUrl('images/product_dining_set_1796031863149.webp'),
  mediaConsole: productUrl('images/product_media_console_1796031864094.webp'),
  coffeeTable: productUrl('images/product_coffee_table_1796031865650.webp'),
  heroDesktopLiving: assetUrl('images/hero_wide_living_1796059407709.webp'),
  heroDesktopBedroom: assetUrl('images/hero_wide_bedroom_1796059410301.webp'),
  heroDesktopDining: assetUrl('images/hero_wide_dining_1796059413250.webp'),
  heroTabletLiving: assetUrl('images/hero_seamless_living_1796055838064.webp'),
  heroTabletBedroom: assetUrl('images/hero_seamless_bedroom_1796055840237.webp'),
  heroTabletDining: assetUrl('images/hero_seamless_dining_1796055841294.webp'),
  heroMobileLiving: assetUrl('images/hero_mobile_living_1796057885878.webp'),
  heroMobileBedroom: assetUrl('images/hero_mobile_bedroom_1796057887673.webp'),
  heroMobileDining: assetUrl('images/hero_mobile_dining_1796057894619.webp'),
  brandEmblem: assetUrl('images/aswan_emblem_light_1796047413301.webp'),
  brandLockup: assetUrl('images/aswan_lockup_light_1796047413875.webp'),
  brandLockupTransparent: assetUrl('images/aswan_lockup_transparent.webp'),
  factoryOverview: assetUrl('images/factory_overview_1796128296588.webp'),
  factoryJoinery: assetUrl('images/factory_joinery_1796128298229.webp'),
  factoryTailoring: assetUrl('images/factory_tailoring_1796128298847.webp'),
  factoryPolishing: assetUrl('images/factory_polishing_1796128300349.webp'),
  factoryDispatch: assetUrl('images/factory_dispatch_1796128300857.webp'),
  customStudioHero: assetUrl('images/custom_furniture_studio_1796133923266.webp'),
  customStudioTablet: assetUrl('images/custom_studio_tablet_1796144617381.webp'),
  customStudioMobile: assetUrl('images/custom_studio_mobile_1796144618518.webp'),
  mattressCat: productUrl('images/cat_mattress.webp'),
  outdoorCat: productUrl('images/cat_outdoor.webp'),
  studyDesk: productUrl('customise/table_hero.webp'),
  siennaSofa: productUrl('customise/hero_sofa_lineup.webp'),
  posterBed: productUrl('customise/bed_poster.webp'),
  wardrobeStorage: productUrl('customise/storage_wardrobe.webp'),
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'winter-lounge',
    kicker: 'Seasonal Collection · Handcrafted Teak',
    title: 'Winter Home Refresh — Upto 40% Off Starting From ₹19,999',
    subtitle:
      'Sculpted solid walnut seating upholstered in breathable botanical sage linen paired with fluted teak tables.',
    startingPrice: 'Starting from ₹19,999',
    image: IMAGES.heroDesktopLiving,
    desktopImage: IMAGES.heroDesktopLiving,
    tabletImage: IMAGES.heroTabletLiving,
    mobileImage: IMAGES.heroMobileLiving,
    ctaLabel: 'Explore Living Collection',
    targetCategory: 'Living',
  },
  {
    id: 'serene-bedroom',
    kicker: 'Signature Craft · Solid Sheesham Beds',
    title: 'Serene Bedroom Living — Solid Sheesham Beds Starting From ₹54,999',
    subtitle:
      'Architectural vertically fluted solid Sheesham platform beds paired with breathable organic linen.',
    startingPrice: 'Starting from ₹54,999',
    image: IMAGES.heroDesktopBedroom,
    desktopImage: IMAGES.heroDesktopBedroom,
    tabletImage: IMAGES.heroTabletBedroom,
    mobileImage: IMAGES.heroMobileBedroom,
    ctaLabel: 'Explore Bedroom Collection',
    targetCategory: 'Bedroom',
  },
  {
    id: 'dining-gather',
    kicker: 'Dining Atelier · Teak & Woven Cane',
    title: 'Gather Around Craft — Teak & Cane Dining Sets Starting From ₹69,999',
    subtitle:
      'Tapered solid teak dining tables paired with breathable hand-woven rattan cane seating.',
    startingPrice: 'Starting from ₹69,999',
    image: IMAGES.heroDesktopDining,
    desktopImage: IMAGES.heroDesktopDining,
    tabletImage: IMAGES.heroTabletDining,
    mobileImage: IMAGES.heroMobileDining,
    ctaLabel: 'Explore Dining Sets',
    targetCategory: 'Dining',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'zenvora-walnut-sofa',
    name: 'Zenvora Solid Walnut L-Shape Sofa Set',
    category: 'Living',
    subcategories: [
      'Sofas',
      'Fabric Sofa',
      'Wooden Sofa',
      'Sofa Set',
      'Sofa Cum Bed',
      'Recliner 3 Seater',
    ],
    wood: 'Solid Indian Walnut & Ivory Bouclé',
    price: 78799,
    compareAtPrice: 108999,
    image: IMAGES.sofaSet,
    tag: 'Best Seller',
    tabs: ['all', 'bestseller', 'popular', 'new'],
    dimensions: '104" W × 66" D × 32" H',
    leadTime: '18–21 days · White-glove installation',
    description:
      'Designed around an exposed solid-wood architectural frame with gracefully sculpted armrests and high-resilience cushions clad in tactile ivory bouclé.',
    highlights: [
      'Kiln-dried solid hardwood joinery with mortise-and-tenon strength',
      'Removable zippered bouclé cushion covers for effortless care',
      'Available in left-aligned or right-aligned chaise orientation',
    ],
    finishes: [
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 0 },
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 2000 },
    ],
    sizes: [
      { label: 'Left Chaise (5-Seater)', priceDelta: 0 },
      { label: 'Right Chaise (5-Seater)', priceDelta: 0 },
      { label: '3-Seater Linear', priceDelta: -18000 },
    ],
  },
  {
    id: 'kavi-teak-lounge-chair',
    name: 'Kavi Teak & Oatmeal Linen Lounge Chair',
    category: 'Living',
    subcategories: [
      'Lounge Chair',
      'Arm Chair',
      'Recliner 1 Seater',
      'Wooden Sofa',
    ],
    wood: 'Burma-Grade Teak & Pure Linen',
    price: 24999,
    compareAtPrice: 32999,
    image: IMAGES.heroLounge,
    imagePosition: 'object-center',
    tag: 'Most Popular',
    tabs: ['all', 'bestseller', 'popular', 'new'],
    dimensions: '30" W × 33" D × 31" H',
    leadTime: '10–14 days · Ready-to-place delivery',
    description:
      'An airy, low-slung reading chair crafted in seasoned solid teak with an ergonomic reclined pitch and plush oatmeal-linen cushions.',
    highlights: [
      'Hand-rubbed satin matte natural oil finish preserves wood grain',
      'Breathable heavyweight cotton-linen blend upholstery',
      'Includes matching sage linen lumbar cushion',
    ],
    finishes: [
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 1500 },
    ],
    sizes: [
      { label: 'Single Lounge Chair', priceDelta: 0 },
      { label: 'Chair + Footstool Set', priceDelta: 8500 },
    ],
  },
  {
    id: 'venzia-fluted-bed',
    name: 'Venzia Fluted Sheesham Platform Bed',
    category: 'Bedroom',
    subcategories: [
      'King Size Beds',
      'Queen Size Beds',
      'Single Beds',
      'Poster Beds',
      'Bed Side Table',
    ],
    wood: 'Solid Seasoned Sheesham Wood',
    price: 54999,
    compareAtPrice: 74999,
    image: IMAGES.shopRoomBedroom,
    imagePosition: 'object-center',
    tag: 'Best Seller',
    tabs: ['all', 'bestseller', 'popular', 'new'],
    dimensions: '78" W × 84" L × 44" H (King)',
    leadTime: '14–18 days · White-glove installation',
    description:
      'Anchored by a hand-milled vertically fluted headboard and recessed platform joinery, bringing quiet resort-like stillness to modern bedrooms.',
    highlights: [
      'Breathable solid hardwood slat deck supports orthopedic & latex mattresses',
      'Optional hydraulic lift or dual under-bed drawer storage',
      'Noise-free interlocking corner brackets with 3-year warranty',
    ],
    finishes: [
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 0 },
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
    ],
    sizes: [
      { label: 'King (72" × 78") — No Storage', priceDelta: 0 },
      { label: 'King — Hydraulic Storage', priceDelta: 11000 },
      { label: 'Queen (60" × 78") — No Storage', priceDelta: -6000 },
    ],
  },
  {
    id: 'amaira-cane-console',
    name: 'Amaira Sheesham & Cane Sideboard Cabinet',
    category: 'Storage',
    subcategories: [
      'Sideboard Cabinet',
      'Chest of Drawers',
      'Crockery Unit',
      'Bar Cabinet',
    ],
    wood: 'Solid Sheesham, Rattan & Brass',
    price: 42999,
    compareAtPrice: 58999,
    image: IMAGES.mediaConsole,
    tag: 'New Launch',
    tabs: ['all', 'bestseller', 'popular', 'new'],
    dimensions: '68" W × 17" D × 29" H',
    leadTime: '14–18 days · Ready-assembled',
    description:
      'A refined four-door sideboard and crockery cabinet marrying rich Sheesham grain with breathable cane panels, soft-close hinges, and solid brushed brass pulls.',
    highlights: [
      'Ventilated natural cane doors keep dining ware and glassware fresh',
      'Concealed rear cable pass-throughs for media or bar lighting',
      'Adjustable interior shelving across two generous compartments',
    ],
    finishes: [
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 2000 },
    ],
    sizes: [
      { label: '68" Four-Door Sideboard', priceDelta: 0 },
      { label: '54" Three-Door Cabinet', priceDelta: -7500 },
    ],
  },
  {
    id: 'nimbus-dining-set',
    name: 'Nimbus 6 Seater Teak & Cane Dining Set',
    category: 'Dining',
    subcategories: [
      '6 Seater Dining Set',
      '4 Seater Dining Set',
      '2 Seater Dining Set',
      '8 Seater Dining Set',
      'Wooden Dining Chair',
      'Fabric Dining Chair',
      'Dining Bench',
    ],
    wood: 'Solid Teak & Handwoven Rattan',
    price: 69999,
    compareAtPrice: 89999,
    image: IMAGES.diningSet,
    tag: 'Best Seller',
    tabs: ['all', 'bestseller', 'popular', 'new'],
    dimensions: '72" L × 36" W × 30" H',
    leadTime: '16–20 days · Complimentary assembly',
    description:
      'A serene dining centerpiece uniting a gently beveled solid teak tabletop with six hand-caned backrest chairs upholstered in pale eucalyptus linen.',
    highlights: [
      'Natural moisture-resistant lacquer seals against everyday spills',
      'Hand-woven rattan cane backs stay cool in Indian summers',
      'Available with chairs or a matching solid teak dining bench',
    ],
    finishes: [
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 3000 },
    ],
    sizes: [
      { label: '6 Seater Complete Set', priceDelta: 0 },
      { label: '4 Seater Compact Set', priceDelta: -16000 },
      { label: '8 Seater Extended Set', priceDelta: 22000 },
    ],
  },
  {
    id: 'aria-slatted-coffee-table',
    name: 'Aria Sculptural Round Center Table',
    category: 'Living',
    subcategories: ['Sofas', 'Sofa Set', 'Wooden Sofa'],
    wood: 'Solid Honey Sheesham & Rattan',
    price: 18999,
    compareAtPrice: 26999,
    image: IMAGES.coffeeTable,
    tag: 'New Launch',
    tabs: ['all', 'bestseller', 'popular', 'new'],
    dimensions: '38" Dia × 16" H',
    leadTime: '7–10 days · Ready-assembled',
    description:
      'A sculptural round centerpiece supported by curved architectural slats and an airy woven rattan lower gallery shelf crafted to anchor living room sofa sets.',
    highlights: [
      'Softly rounded bullnose edge safe for family living rooms',
      'Lower hand-caned shelf keeps everyday essentials neatly tucked away',
      'Crafted from sustainably sourced North Indian Sheesham',
    ],
    finishes: [
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 1000 },
    ],
    sizes: [
      { label: '38" Diameter (Standard)', priceDelta: 0 },
      { label: '44" Diameter (Large Lounge)', priceDelta: 4500 },
    ],
  },
  {
    id: 'sienna-3-seater-sofa',
    name: 'Sienna 3-Seater Solid Sheesham Sofa',
    category: 'Living',
    subcategories: ['Sofas', 'Fabric Sofas', '3 Seater Sofas', '3-Seater Sofas', 'Wooden Sofas'],
    wood: 'Solid Sheesham & Oatmeal Linen',
    price: 52999,
    compareAtPrice: 69999,
    image: IMAGES.siennaSofa,
    tag: 'Best Seller',
    tabs: ['all', 'bestseller', 'popular'],
    dimensions: '84" W × 34" D × 31" H',
    leadTime: '14–18 days · White-glove installation',
    description:
      'A crisp linear 3-seater sofa framed in kiln-dried Sheesham with supportive high-resilience pocketed cushions tailored in breathable oatmeal linen.',
    highlights: [
      'Deep 23-inch lounge seat depth built for everyday family comfort',
      'Solid Sheesham under-frame with mortise-and-tenon corner joints',
      'Removable washable seat and back cushion covers',
    ],
    finishes: [
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 1500 },
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
    ],
    sizes: [
      { label: '3-Seater (84" W)', priceDelta: 0 },
      { label: '2-Seater Loveseat (62" W)', priceDelta: -11000 },
    ],
  },
  {
    id: 'aether-latex-mattress',
    name: 'Aether Natural Latex Orthopedic Mattress',
    category: 'Bedroom',
    subcategories: ['Mattress', 'King Size Mattress', 'Queen Size Mattress'],
    wood: '100% Natural Pin-Core Latex & Organic Cotton',
    price: 28999,
    compareAtPrice: 39999,
    image: IMAGES.mattressCat,
    tag: 'Best Seller',
    tabs: ['all', 'bestseller', 'popular', 'new'],
    dimensions: '72" W × 78" L × 8" H (King)',
    leadTime: '5–7 days · Vacuum-sealed doorstep delivery',
    description:
      'Engineered with 7-zone pin-core natural latex over high-density supportive foam and a breathable quilted organic cotton knit cover for cool, spinal-aligned sleep.',
    highlights: [
      'Medium-firm 7-zone orthopedic support relieves lower-back pressure',
      'Pin-core airflow channels keep sleep surface cool in Indian summers',
      'Removable organic bamboo-cotton zippered outer cover',
    ],
    finishes: [
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
    ],
    sizes: [
      { label: 'King (72" × 78" × 8")', priceDelta: 0 },
      { label: 'Queen (60" × 78" × 8")', priceDelta: -4500 },
      { label: 'King Extra-Plush (10" Thick)', priceDelta: 6500 },
    ],
  },
  {
    id: 'tara-teak-study-desk',
    name: 'Tara Solid Teak Writing & Study Desk',
    category: 'Living',
    subcategories: ['Study Room', 'Study Tables', 'Office Tables', 'Laptop Tables'],
    wood: 'Burma-Grade Solid Teak & Brass',
    price: 29499,
    compareAtPrice: 38999,
    image: IMAGES.studyDesk,
    tag: 'New Launch',
    tabs: ['all', 'popular', 'new'],
    dimensions: '54" W × 26" D × 30" H',
    leadTime: '10–14 days · Complimentary setup',
    description:
      'A serene architectural writing and home-office desk featuring twin soft-close stationery drawers, concealed rear cable channel, and tapered solid teak legs.',
    highlights: [
      'Generous 54-inch worktop fits dual monitors plus writing space',
      'Twin felt-lined soft-close drawers keep accessories organized',
      'Integrated rear cord management trough keeps cables hidden',
    ],
    finishes: [
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 1500 },
    ],
    sizes: [
      { label: '54" Study Desk (Standard)', priceDelta: 0 },
      { label: '64" Executive Desk', priceDelta: 5500 },
    ],
  },
  {
    id: 'veranda-teak-balcony-set',
    name: 'Veranda Burma Teak Balcony Lounge Set',
    category: 'Living',
    subcategories: ['Outdoor', 'Balcony Chairs', 'Balcony Tables', 'Balcony Set', 'Outdoor Sofas'],
    wood: 'Weather-Sealed Burma Teak & Sunbrella',
    price: 34999,
    compareAtPrice: 46999,
    image: IMAGES.outdoorCat,
    tag: 'Most Popular',
    tabs: ['all', 'bestseller', 'popular', 'new'],
    dimensions: '2 Lounge Chairs + Round Teak Side Table',
    leadTime: '10–14 days · Ready-to-place delivery',
    description:
      'Crafted from naturally oil-rich Burma-grade teak sealed for monsoon and UV resilience, paired with quick-dry outdoor linen cushions for terraces and balconies.',
    highlights: [
      'Marine-grade weather oil protects against sun and monsoon humidity',
      'Quick-dry reticulated foam cushions with removable water-repellent covers',
      'Compact 3-piece footprint tailored for urban Indian balconies',
    ],
    finishes: [
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
    ],
    sizes: [
      { label: '2 Chairs + Round Table Set', priceDelta: 0 },
      { label: '4 Chairs + Bistro Table Set', priceDelta: 18000 },
    ],
  },
  {
    id: 'alora-upholstered-bed',
    name: 'Alora Solid Teak Four-Poster Bed',
    category: 'Bedroom',
    subcategories: ['Queen Size Beds', 'King Size Beds', 'Poster Beds', 'Solid Wood Beds', 'Upholstered Beds'],
    wood: 'Solid Burma-Grade Teak & Linen',
    price: 62499,
    compareAtPrice: 84999,
    image: IMAGES.posterBed,
    tag: 'New Launch',
    tabs: ['all', 'new', 'popular'],
    dimensions: '78" W × 84" L × 78" H (King)',
    leadTime: '18–22 days · White-glove installation',
    description:
      'A contemporary low-profile canopy poster bed in hand-planed teak with softened chamfered posts and an ergonomic linen-upholstered backrest.',
    highlights: [
      'Architectural tapered canopy frame suits 9-foot+ Indian ceilings',
      'Reinforced solid hardwood slatted deck with zero center sag',
      'Precision interlocking brass hardware for silent everyday use',
    ],
    finishes: [
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 2500 },
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
    ],
    sizes: [
      { label: 'King (72" × 78")', priceDelta: 0 },
      { label: 'Queen (60" × 78")', priceDelta: -6000 },
    ],
  },
  {
    id: 'meera-sheesham-wardrobe',
    name: 'Meera Solid Sheesham 3-Door Wardrobe',
    category: 'Storage',
    subcategories: ['Wardrobes', '3 Door Wardrobes', 'Solid Wood Wardrobes', 'Living Storage'],
    wood: 'Solid Seasoned Sheesham & Brass',
    price: 64999,
    compareAtPrice: 86999,
    image: IMAGES.wardrobeStorage,
    tag: 'Most Popular',
    tabs: ['all', 'bestseller', 'popular'],
    dimensions: '60" W × 22" D × 82" H',
    leadTime: '18–21 days · Complimentary assembly',
    description:
      'Full-height solid Sheesham armoire combining hanging rails, adjustable linen shelves, and two deep bottom drawers on soft-close telescopic channels.',
    highlights: [
      'Solid hardwood panels and cedar-scented breathable back vents',
      'Concealed European soft-close hinges with brushed brass pulls',
      'Includes dedicated saree/blazer hanging bay and lockable locker drawer',
    ],
    finishes: [
      { name: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
      { name: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
      { name: 'Deep Walnut', swatch: '#5E4232', priceDelta: 3000 },
    ],
    sizes: [
      { label: '3-Door Wardrobe (60" W)', priceDelta: 0 },
      { label: '2-Door Wardrobe (42" W)', priceDelta: -16000 },
    ],
  },
];

export const CATEGORIES: {
  id: RoomCategory;
  label: string;
  countLabel: string;
  image: string;
  imagePosition?: string;
}[] = [
  {
    id: 'Living',
    label: 'Living',
    countLabel: 'Sofas, Chairs & Recliners',
    image: IMAGES.sofaSet,
  },
  {
    id: 'Bedroom',
    label: 'Bedroom',
    countLabel: 'Beds, Wardrobes & Tables',
    image: IMAGES.shopRoomBedroom,
  },
  {
    id: 'Storage',
    label: 'Storage',
    countLabel: 'Sideboards, Crockery & Bar',
    image: IMAGES.mediaConsole,
  },
  {
    id: 'Dining',
    label: 'Dining',
    countLabel: 'Dining Sets, Chairs & Benches',
    image: IMAGES.diningSet,
  },
];

export const ROOM_HOTSPOTS: RoomHotspot[] = [
  {
    id: 'hs-bed',
    x: 44,
    y: 66,
    productId: 'venzia-fluted-bed',
    shortLabel: 'King Size Bed',
  },
  {
    id: 'hs-nightstand',
    x: 21,
    y: 73,
    productId: 'amaira-cane-console',
    shortLabel: 'Bed Side Table',
    overrideName: 'Sora Solid Sheesham Bed Side Table',
    overridePrice: 14499,
    overrideComparePrice: 19999,
    overrideDimensions: '20" W × 16" D × 21" H',
  },
  {
    id: 'hs-armchair',
    x: 84,
    y: 69,
    productId: 'kavi-teak-lounge-chair',
    shortLabel: 'Arm Chair',
    overrideName: 'Rhea Woven Cane & Teak Arm Chair',
    overridePrice: 22999,
    overrideComparePrice: 29999,
    overrideDimensions: '27" W × 29" D × 30" H',
  },
  {
    id: 'hs-sidetable',
    x: 91,
    y: 84,
    productId: 'aria-slatted-coffee-table',
    shortLabel: 'Side Table',
    overrideName: 'Noor Round Cane Drum Side Table',
    overridePrice: 11999,
    overrideComparePrice: 15999,
    overrideDimensions: '18" Dia × 20" H',
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'ordering',
    label: 'Ordering & Cancellation',
    items: [
      {
        question: 'What payment methods do you accept?',
        answer:
          'We accept major Credit and Debit Cards (Visa, Mastercard, RuPay), UPI, Net Banking, and official bank transfers in INR. Full payment is required before dispatch unless an alternative arrangement is expressly agreed in writing.',
      },
      {
        question: 'Can I modify or cancel my order after placing it?',
        answer:
          'For ready-made furniture, cancellation requests must be submitted before dispatch. For customised furniture, you may request cancellation before manufacturing begins; once manufacturing or material procurement starts, reasonable documented costs incurred may be deducted. Submit requests via WhatsApp (+91 70754 85430) or aswanfurniture82@gmail.com.',
      },
      {
        question: 'When is a price quotation valid?',
        answer:
          'Prices are communicated through an official quotation and remain valid for the period stated in it. GST, delivery, installation, and any special handling charges are disclosed before order confirmation.',
      },
      {
        question: 'How are invoices and confirmations provided?',
        answer:
          'Final product specifications, written warranty period, payment confirmation, and invoice are issued through our official business communication channels. Please retain your payment confirmation and invoice for future service.',
      },
    ],
  },
  {
    id: 'delivery',
    label: 'Shipping & Delivery',
    items: [
      {
        question: 'How are orders processed and delivered?',
        answer:
          'Orders are processed after confirmation of specifications, quotation, and full payment. Delivery is arranged through our own fleet or authorised transport partners depending on your location, with estimated timelines and any delivery charges communicated upfront.',
      },
      {
        question: 'Is installation or assembly included?',
        answer:
          'Installation or assembly is provided where applicable and agreed upon at the time of purchase. Any additional installation, difficult-access, or special-handling charges are communicated in advance.',
      },
      {
        question: 'What should I do when my furniture is delivered?',
        answer:
          'Please inspect the furniture upon delivery and ensure someone is available to receive it. Report any visible damage, missing components, or delivery concerns as soon as possible, preferably within 48 hours with supporting photographs.',
      },
    ],
  },
  {
    id: 'returns',
    label: 'Returns & Refunds',
    items: [
      {
        question: 'When can I request a return, repair, or replacement?',
        answer:
          'Contact us as soon as possible, preferably within 48 hours of delivery with order details and photos/videos, if an item arrives damaged, has a manufacturing defect, differs significantly from confirmed specifications, is incorrect, or has missing components. Depending on the issue, we arrange repair, component replacement, product replacement, or an applicable refund.',
      },
      {
        question: 'Are ready-made or customised pieces eligible for change-of-mind returns?',
        answer:
          'Ready-made furniture cannot ordinarily be returned due to a change of mind after delivery, and customised furniture crafted to approved specifications cannot ordinarily be returned for preference changes in design, colour, size, or finish—subject always to applicable consumer protection rights for defective or misdescribed goods.',
      },
    ],
  },
  {
    id: 'warranty',
    label: 'Warranty & Care',
    items: [
      {
        question: 'How does warranty coverage work?',
        answer:
          'Warranty coverage depends on the product purchased, and the applicable warranty period is mentioned in your quotation, invoice, or written order confirmation. It covers eligible manufacturing and workmanship defects, excluding misuse, accidents, prolonged water/moisture exposure, unauthorised repairs, normal wear and tear, and natural solid-wood variations.',
      },
      {
        question: 'How should I care for solid Sheesham and Teak wood?',
        answer:
          'Natural variations in wood grain, texture, and shades are normal characteristics of solid wood. Wipe with a soft slightly damp cotton cloth along the grain, avoid prolonged exposure to water or excessive moisture, and protect surfaces from direct heat.',
      },
    ],
  },
  {
    id: 'custom',
    label: 'Customised Furniture',
    items: [
      {
        question: 'How do custom orders and approvals work?',
        answer:
          'We offer custom dimensions, styles, materials (Sheesham, teak, engineered wood, and more), polish finishes, and upholstery subject to feasibility. Final specs and pricing are shared for your approval before production begins; changes requested after production begins may incur additional cost and revised timelines.',
      },
      {
        question: 'Can customised pieces look slightly different from photos?',
        answer:
          'Product photographs and digital references are representative. Solid wood products naturally vary slightly in colour, grain, and texture across hand-finishing.',
      },
    ],
  },
];

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}
