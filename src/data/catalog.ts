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
  heroLounge: '/src/assets/images/hero_living_lounge_1796031860892.webp',
  shopRoomBedroom: '/src/assets/images/shop_room_bedroom_1796031862196.webp',
  sofaSet: '/src/assets/images/product_sofa_set_1796031862795.webp',
  diningSet: '/src/assets/images/product_dining_set_1796031863149.webp',
  mediaConsole: '/src/assets/images/product_media_console_1796031864094.webp',
  coffeeTable: '/src/assets/images/product_coffee_table_1796031865650.webp',
  heroDesktopLiving: '/src/assets/images/hero_wide_living_1796059407709.webp',
  heroDesktopBedroom: '/src/assets/images/hero_wide_bedroom_1796059410301.webp',
  heroDesktopDining: '/src/assets/images/hero_wide_dining_1796059413250.webp',
  heroTabletLiving: '/src/assets/images/hero_seamless_living_1796055838064.webp',
  heroTabletBedroom: '/src/assets/images/hero_seamless_bedroom_1796055840237.webp',
  heroTabletDining: '/src/assets/images/hero_seamless_dining_1796055841294.webp',
  heroMobileLiving: '/src/assets/images/hero_mobile_living_1796057885878.webp',
  heroMobileBedroom: '/src/assets/images/hero_mobile_bedroom_1796057887673.webp',
  heroMobileDining: '/src/assets/images/hero_mobile_dining_1796057894619.webp',
  brandEmblem: '/src/assets/images/aswan_emblem_light_1796047413301.webp',
  brandLockup: '/src/assets/images/aswan_lockup_light_1796047413875.webp',
  brandLockupTransparent: '/src/assets/images/aswan_lockup_transparent.webp',
  factoryOverview: '/src/assets/images/factory_overview_1796128296588.webp',
  factoryJoinery: '/src/assets/images/factory_joinery_1796128298229.webp',
  factoryTailoring: '/src/assets/images/factory_tailoring_1796128298847.webp',
  factoryPolishing: '/src/assets/images/factory_polishing_1796128300349.webp',
  factoryDispatch: '/src/assets/images/factory_dispatch_1796128300857.webp',
  customStudioHero: '/src/assets/images/custom_furniture_studio_1796133923266.webp',
  customStudioTablet: '/src/assets/images/custom_studio_tablet_1796144617381.webp',
  customStudioMobile: '/src/assets/images/custom_studio_mobile_1796144618518.webp',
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
      'Noise-free interlocking corner brackets with 5-year warranty',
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
    label: 'Ordering & Payments',
    items: [
      {
        question: 'What payment methods do you accept?',
        answer:
          'We accept all major Credit and Debit Cards (Visa, Mastercard, RuPay), UPI, Net Banking, and No-Cost EMI across leading Indian banks. All transactions are processed securely in Indian Rupees (INR).',
      },
      {
        question: 'Can I modify or cancel my order after placing it?',
        answer:
          'Standard catalog orders can be modified or cancelled within 48 hours of confirmation at no charge. Once timber cutting begins in our workshop, cancellations incur a 15% material restocking fee.',
      },
      {
        question: 'How does No-Cost EMI work at checkout?',
        answer:
          'Orders above ₹15,000 qualify for 3, 6, or 9-month No-Cost EMI with ICICI, HDFC, Axis, and SBI credit cards. Any interest charged by your issuer is discounted upfront at checkout.',
      },
      {
        question: 'How are GST invoices issued?',
        answer:
          'A tax-compliant GST invoice is emailed automatically upon dispatch. If you require a B2B GST input credit invoice for an architecture or hospitality project, enter your GSTIN during checkout.',
      },
    ],
  },
  {
    id: 'delivery',
    label: 'Delivery & Shipping',
    items: [
      {
        question: 'How long does delivery take across India?',
        answer:
          'Ready-to-ship accent pieces arrive in 7–10 business days. Made-to-order beds, dining tables, and modular sofas are crafted and delivered within 14–21 business days.',
      },
      {
        question: 'Is white-glove assembly included?',
        answer:
          'Yes. Every bed, dining table, and sofa order includes scheduled room-of-choice delivery, full carpentry assembly, and packaging removal across 35+ Indian metro and tier-1 cities.',
      },
      {
        question: 'How do you protect solid wood furniture in transit?',
        answer:
          'Each piece is wrapped in breathable cotton felt, corrugated edge guards, and moisture-barrier crating before boarding our dedicated furniture fleet.',
      },
    ],
  },
  {
    id: 'returns',
    label: 'Returns & Refunds',
    items: [
      {
        question: 'What if a piece arrives with transit damage?',
        answer:
          'Inspect your piece with our installation team upon arrival. Any transit blemish or structural defect is repaired on-site by our master polisher or replaced free of charge within 7 business days.',
      },
      {
        question: 'Are customised or made-to-order pieces returnable?',
        answer:
          'Because bespoke dimensions and custom upholstery are crafted uniquely for your home, they are not eligible for change-of-mind returns, though they carry our full 5-year structural warranty and transit protection.',
      },
    ],
  },
  {
    id: 'warranty',
    label: 'Warranty & Care',
    items: [
      {
        question: 'What does your 5-year structural warranty cover?',
        answer:
          'Every piece is guaranteed against manufacturing defects, joinery loosening, and seasoned-wood warping for 5 full years under normal residential use.',
      },
      {
        question: 'How should I care for solid Sheesham and Teak wood?',
        answer:
          'Wipe weekly with a slightly damp soft cotton cloth following the grain, avoid prolonged direct afternoon sun or standing water, and nourish annually with a light natural beeswax balm.',
      },
    ],
  },
  {
    id: 'custom',
    label: 'Custom Orders',
    items: [
      {
        question: 'Can I customize dimensions, wood stain, or fabric?',
        answer:
          'Absolutely. Use our "Craft Your Product" studio form to adjust length, depth, height, wood polish (Honey, Teak, Walnut), or upholstery fabric. Our workshop designer shares a scaled CAD sketch within 24 hours.',
      },
      {
        question: 'Do you send wood and fabric swatch kits?',
        answer:
          'Yes — once you submit a custom inquiry, we courier complimentary solid timber finish blocks and woven linen swatches straight to your doorstep.',
      },
    ],
  },
];

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}
