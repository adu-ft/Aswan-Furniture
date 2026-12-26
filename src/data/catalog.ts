import { assetUrl, productUrl } from '../lib/storage';
import { BATCH2_PRODUCTS } from './catalogueBatch2';
import { NEW_CATALOGUE_PRODUCTS } from './newCatalogueProducts';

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
  factoryOverview: assetUrl('images/factory_overview_v2.webp'),
  factoryJoinery: assetUrl('images/factory_joinery_v2.webp'),
  factoryTailoring: assetUrl('images/factory_tailoring_v2.webp'),
  factoryPolishing: assetUrl('images/factory_polishing_v2.webp'),
  factoryDispatch: assetUrl('images/factory_dispatch_v2.webp'),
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

export const PRODUCTS: Product[] = [...NEW_CATALOGUE_PRODUCTS, ...BATCH2_PRODUCTS];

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
    productId: 'serena-channel-bed',
    shortLabel: 'King Size Bed',
  },
  {
    id: 'hs-nightstand',
    x: 21,
    y: 73,
    productId: 'kora-channel-storage-bed',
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
    productId: 'marigold-hairpin-channel-sofa',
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
    productId: 'aurelia-curved-sofa-set',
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
