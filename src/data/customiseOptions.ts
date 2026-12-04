import { productUrl } from '../lib/storage';
export type CustomisablePieceType =
  | 'Sofas'
  | 'Beds'
  | 'Dining Sets'
  | 'Storage'
  | 'Center Tables'
  | 'Lounge Chairs';

export interface SilhouetteOption {
  id: string;
  name: string;
  styleTag: string;
  image: string;
  basePrice: number;
  allowedBackrests?: string[];
}

export interface VisualOptionCard {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  visualKey?: string;
  priceDelta: number;
}

export interface UpholsteryOption extends VisualOptionCard {
  badge: string;
  materialKey: 'fabric' | 'leatherette' | 'leather';
  swatches: { name: string; hex: string }[];
}

export interface WoodChoiceOption {
  id: string;
  label: string;
  swatch: string;
  priceDelta: number;
}

export interface CategorySilhouetteOption extends SilhouetteOption {
  allowedLayouts: string[];
  allowedDetails?: string[];
  supportsUpholstery?: boolean;
}

export interface CategoryLayoutOption extends VisualOptionCard {
  allowedCapacities?: string[];
  allowedDetails?: string[];
  supportsUpholstery?: boolean;
  capacityStepTitle?: string;
}

export interface CategoryCapacityOption extends VisualOptionCard {
  dimensions: string;
}

export interface CategoryConfig {
  pieceType: CustomisablePieceType;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroTitleEnd: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  step1Title: string;
  step1Subtitle: string;
  step2Title: string;
  step2Subtitle: string;
  step3Title: string;
  step3Subtitle: string;
  silhouettes: CategorySilhouetteOption[];
  layouts: CategoryLayoutOption[];
  capacities: CategoryCapacityOption[];
  detailsTitle: string;
  detailsOptions: VisualOptionCard[];
}

export const CUSTOMISE_ASSETS = {
  heroLineup: productUrl('customise/hero_sofa_lineup.webp'),
  sizeShowcase: productUrl('customise/size_showcase.webp'),
  whyQualityCheck: productUrl('customise/why_quality_check.webp'),
  whyCrafted: productUrl('customise/why_crafted.webp'),
  whyDelivery: productUrl('customise/why_delivery.webp'),
  whyWarranty: productUrl('customise/why_warranty.webp'),
} as const;

export const CUSTOMISABLE_PIECES: CustomisablePieceType[] = [
  'Sofas',
  'Beds',
  'Dining Sets',
  'Storage',
  'Center Tables',
  'Lounge Chairs',
];

// ============================================================================
// SOFA OPTIONS WITH LOGICAL CONFIGURATION -> SEATING -> SIZE DEPENDENCIES
// ============================================================================

export type SofaConfigId = 'regular' | 'sectional' | 'corner';

export const SILHOUETTES: SilhouetteOption[] = [
  {
    id: 'apollo',
    name: 'Apollo',
    styleTag: 'Modern · Track Arm',
    image: productUrl('customise/silhouette_apollo.webp'),
    basePrice: 54999,
  },
  {
    id: 'abbey',
    name: 'Abbey',
    styleTag: 'Contemporary · Tapered Leg',
    image: productUrl('customise/silhouette_abbey.webp'),
    basePrice: 56999,
  },
  {
    id: 'lewis',
    name: 'Lewis',
    styleTag: 'Minimalist · Flared Arm',
    image: productUrl('customise/silhouette_lewis.webp'),
    basePrice: 58999,
  },
  {
    id: 'granada',
    name: 'Granada',
    styleTag: 'Mid-Century · Exposed Timber',
    image: productUrl('customise/silhouette_granada.webp'),
    basePrice: 62999,
  },
  {
    id: 'winchester',
    name: 'Winchester',
    styleTag: 'Classic · Deep Chesterfield',
    image: productUrl('customise/silhouette_winchester.webp'),
    basePrice: 74999,
    allowedBackrests: ['tufted'],
  },
  {
    id: 'esquel',
    name: 'Esquel',
    styleTag: 'Relaxed · Pillow Arm',
    image: productUrl('customise/silhouette_esquel.webp'),
    basePrice: 55999,
  },
  {
    id: 'farina',
    name: 'Farina',
    styleTag: 'Tailored · Curved Lounge',
    image: productUrl('customise/silhouette_farina.webp'),
    basePrice: 61999,
  },
  {
    id: 'verona',
    name: 'Verona',
    styleTag: 'Minimalist · Tufted Back',
    image: productUrl('customise/silhouette_verona.webp'),
    basePrice: 57999,
  },
  {
    id: 'rubik',
    name: 'Rubik',
    styleTag: 'Modern · Architectural',
    image: productUrl('customise/silhouette_rubik.webp'),
    basePrice: 59999,
  },
  {
    id: 'sienna',
    name: 'Sienna',
    styleTag: 'Luxury · Channel Tufted',
    image: productUrl('customise/silhouette_sienna.webp'),
    basePrice: 66999,
  },
  {
    id: 'ophelia',
    name: 'Ophelia',
    styleTag: 'Classic · Rolled Arm',
    image: productUrl('customise/silhouette_ophelia.webp'),
    basePrice: 68999,
  },
  {
    id: 'adelaide',
    name: 'Adelaide',
    styleTag: 'Contemporary · Wide Arm',
    image: productUrl('customise/silhouette_adelaide.webp'),
    basePrice: 58999,
  },
];

export interface SofaConfigOption extends VisualOptionCard {
  id: SofaConfigId;
  defaultSeatingId: string;
  logicNote: string;
}

export const CONFIGURATIONS: SofaConfigOption[] = [
  {
    id: 'regular',
    title: 'Regular Sofas',
    description:
      'Classic and timeless, ideal for any space. Available in 1-Seater, 2-Seater, 3-Seater, and full 3+1+1 sets.',
    image: productUrl('customise/config_regular.webp'),
    priceDelta: 0,
    defaultSeatingId: '3-seater',
    logicNote: 'Showing linear 1, 2, 3-Seater & 3+1+1 set options',
  },
  {
    id: 'sectional',
    title: 'Sectional Sofas',
    description:
      'Spacious, versatile, and great for lounging with an extended chaise in right- or left-hand alignment.',
    image: productUrl('customise/config_sectional.webp'),
    priceDelta: 18000,
    defaultSeatingId: 'sectional-5',
    logicNote: 'Sectional sofas include a chaise lounger (4-Seater to 6-Seater L-Shape)',
  },
  {
    id: 'corner',
    title: 'Corner Sofas',
    description:
      'Make the most of your room with a 90° wrap-around corner design built for effortless entertaining.',
    image: productUrl('customise/config_corner.webp'),
    priceDelta: 24000,
    defaultSeatingId: 'corner-5',
    logicNote: 'Corner sofas start from 5-Seater wrap-around configurations',
  },
];

export interface SofaSeatingOption extends VisualOptionCard {
  configId: SofaConfigId;
  regularDims: string;
  compactDims: string;
}

export const SOFA_SEATING_BY_CONFIG: Record<SofaConfigId, SofaSeatingOption[]> = {
  regular: [
    {
      id: '1-seater',
      configId: 'regular',
      title: '1-Seater',
      subtitle: 'Single Lounge Armchair',
      description:
        'A cozy spot just for you. Perfect for reading nooks, bedrooms, or adding extra seating.',
      image: productUrl('customise/seating_1seater.webp'),
      priceDelta: -26000,
      regularDims: '38" W × 35" D × 32" H',
      compactDims: '33" W × 32" D × 31" H',
    },
    {
      id: '2-seater',
      configId: 'regular',
      title: '2-Seater',
      subtitle: 'Compact Loveseat',
      description:
        'Compact yet comfortable, ideal for apartment living spaces or intimate conversations.',
      image: productUrl('customise/seating_2seater.webp'),
      priceDelta: -12000,
      regularDims: '64" W × 35" D × 32" H',
      compactDims: '56" W × 32" D × 31" H',
    },
    {
      id: '3-seater',
      configId: 'regular',
      title: '3-Seater',
      subtitle: 'Classic Family Sofa',
      description:
        'Spacious and inviting, perfect for lounging, entertaining, and anchoring your living room.',
      image: productUrl('customise/seating_3seater.webp'),
      priceDelta: 0,
      regularDims: '84" W × 35" D × 32" H',
      compactDims: '72" W × 32" D × 31" H',
    },
  ],
  sectional: [
    {
      id: 'sectional-4',
      configId: 'sectional',
      title: '4-Seater L-Shape',
      subtitle: '2-Seater + Chaise Lounger',
      description:
        'Apartment-friendly L-shape pairing a two-seat span with a deep stretch-out chaise.',
      image: productUrl('customise/config_sectional.webp'),
      priceDelta: -4000,
      regularDims: '90" W × 62" D × 32" H',
      compactDims: '80" W × 58" D × 31" H',
    },
    {
      id: 'sectional-5',
      configId: 'sectional',
      title: '5-Seater L-Shape',
      subtitle: '3-Seater + Chaise Lounger',
      description:
        'Our signature living room sectional with generous three-seat width and full lounger.',
      image: productUrl('customise/config_sectional.webp'),
      priceDelta: 4000,
      regularDims: '104" W × 66" D × 32" H',
      compactDims: '94" W × 60" D × 31" H',
    },
    {
      id: 'sectional-6',
      configId: 'sectional',
      title: '6-Seater XL Sectional',
      subtitle: '4-Seater + Deep Chaise',
      description:
        'Expansive lounging span tailored for open-plan family rooms and home cinemas.',
      image: productUrl('customise/config_sectional.webp'),
      priceDelta: 12000,
      regularDims: '118" W × 68" D × 32" H',
      compactDims: '108" W × 62" D × 31" H',
    },
  ],
  corner: [
    {
      id: 'corner-5',
      configId: 'corner',
      title: '5-Seater Corner',
      subtitle: '2 + Corner + 2 Layout',
      description:
        'Balanced L-corner silhouette with full backrest wrap around both walls.',
      image: productUrl('customise/config_corner.webp'),
      priceDelta: 0,
      regularDims: '94" × 94" × 35" D',
      compactDims: '84" × 84" × 32" D',
    },
    {
      id: 'corner-6',
      configId: 'corner',
      title: '6-Seater Corner',
      subtitle: '3 + Corner + 2 Layout',
      description:
        'Asymmetrical corner layout giving extra stretch along the main living room wall.',
      image: productUrl('customise/config_corner.webp'),
      priceDelta: 8000,
      regularDims: '110" × 94" × 35" D',
      compactDims: '98" × 84" × 32" D',
    },
    {
      id: 'corner-7',
      configId: 'corner',
      title: '7-Seater Corner',
      subtitle: '3 + Corner + 3 Layout',
      description:
        'Grand wrap-around entertaining sofa seating seven comfortably across both wings.',
      image: productUrl('customise/config_corner.webp'),
      priceDelta: 16000,
      regularDims: '116" × 116" × 35" D',
      compactDims: '104" × 104" × 32" D',
    },
  ],
};

// ============================================================================
// SHARED UPHOLSTERY, TIMBER, COMFORT, SIZE & BACKREST OPTIONS
// ============================================================================

export const UPHOLSTERY_OPTIONS: UpholsteryOption[] = [
  {
    id: 'fabric',
    title: 'Fabric',
    badge: '30+ Options',
    materialKey: 'fabric',
    description:
      'Soft, breathable, and available in a wide range of textures and colours. Perfect for a cozy, inviting feel with easy care.',
    image: productUrl('customise/upholstery_fabric.webp'),
    priceDelta: 0,
    swatches: [
      { name: 'Oatmeal Linen', hex: '#E3DAC9' },
      { name: 'Warm Bouclé', hex: '#EFECE4' },
      { name: 'Botanical Sage', hex: '#2D5144' },
      { name: 'Terracotta Weave', hex: '#A94F3B' },
      { name: 'Mustard Chenille', hex: '#9E7728' },
      { name: 'Slate Indigo', hex: '#3B566E' },
    ],
  },
  {
    id: 'leatherette',
    title: 'Leatherette',
    badge: '5+ Options',
    materialKey: 'leatherette',
    description:
      'Sleek, durable, and easy to maintain. Offers a refined finish with a smooth touch, making it practical and stylish.',
    image: productUrl('customise/upholstery_leatherette.webp'),
    priceDelta: 6000,
    swatches: [
      { name: 'Midnight Navy', hex: '#26384B' },
      { name: 'Mist Grey', hex: '#C6D1CF' },
      { name: 'Cognac Tan', hex: '#96513C' },
      { name: 'Crimson Matte', hex: '#C6352E' },
      { name: 'Espresso', hex: '#3E2B23' },
    ],
  },
  {
    id: 'leather',
    title: 'Leather',
    badge: '10+ Options',
    materialKey: 'leather',
    description:
      'Luxurious, timeless, and exceptionally durable. Ages beautifully, developing a rich patina over time.',
    image: productUrl('customise/upholstery_leather.webp'),
    priceDelta: 22000,
    swatches: [
      { name: 'Olive Hide', hex: '#5D5A31' },
      { name: 'Saddle Chestnut', hex: '#633728' },
      { name: 'Dark Roast', hex: '#3E251B' },
      { name: 'Warm Caramel', hex: '#9C6847' },
    ],
  },
];

export const WOOD_FINISH_CHOICES: WoodChoiceOption[] = [
  { id: 'Deep Walnut', label: 'Deep Walnut', swatch: '#5E4232', priceDelta: 1500 },
  { id: 'Warm Teak', label: 'Warm Teak', swatch: '#8E623D', priceDelta: 0 },
  { id: 'Natural Honey', label: 'Natural Honey', swatch: '#B38554', priceDelta: 0 },
  { id: 'Smoked Oak', label: 'Smoked Oak', swatch: '#A98A63', priceDelta: 1000 },
  { id: 'Natural Ash', label: 'Natural Ash', swatch: '#D0B896', priceDelta: 1000 },
];

export const COMFORT_OPTIONS: VisualOptionCard[] = [
  {
    id: 'soft',
    title: 'Soft',
    description:
      'Plush, sink-in comfort that feels cozy and relaxed. Perfect for lounging and unwinding.',
    priceDelta: 0,
  },
  {
    id: 'firm',
    title: 'Firm',
    description:
      'Supportive and structured, offering a refined seating experience with excellent posture support.',
    priceDelta: 0,
  },
];

export const SIZE_OPTIONS: VisualOptionCard[] = [
  {
    id: 'regular',
    title: 'Regular',
    description:
      'Spacious and comfortable, perfect for living areas where you want to stretch out and relax.',
    priceDelta: 0,
  },
  {
    id: 'compact',
    title: 'Compact',
    description:
      'Smartly designed for smaller spaces, offering comfort without compromising on style.',
    priceDelta: -4000,
  },
];

export const BACKREST_OPTIONS: VisualOptionCard[] = [
  {
    id: 'regular',
    title: 'Regular',
    description:
      'A timeless choice with a clean, versatile design that blends seamlessly into any space.',
    image: productUrl('customise/backrest_regular.webp'),
    priceDelta: 0,
  },
  {
    id: 'tufted',
    title: 'Tufted',
    description:
      'Elegant and sophisticated, featuring classic detailing that adds depth and character to your sofa.',
    image: productUrl('customise/backrest_tufted.webp'),
    priceDelta: 3500,
  },
  {
    id: 'high',
    title: 'High',
    description:
      'With a taller-than-average backrest, enjoy superior support for your upper back, shoulders, and neck.',
    image: productUrl('customise/backrest_high.webp'),
    priceDelta: 4500,
  },
];

// ============================================================================
// NON-SOFA CATEGORY CONFIGURATIONS WITH DEDICATED IMAGES & LOGICAL RULES
// ============================================================================

export const CATEGORY_CONFIGS: Record<Exclude<CustomisablePieceType, 'Sofas'>, CategoryConfig> = {
  Beds: {
    pieceType: 'Beds',
    heroTitleStart: 'Customise a bed that’s ',
    heroTitleAccent: 'uniquely',
    heroTitleEnd: ' yours.',
    heroSubtitle:
      'Select your architectural solid-wood or upholstered bed silhouette, storage mechanism, mattress dimensions, and timber polish crafted to your bedroom.',
    heroImage: productUrl('customise/bed_hero.webp'),
    heroAlt: 'Handcrafted solid-wood fluted, upholstered wingback, and walnut platform beds',
    step1Title: 'Bed Silhouette',
    step1Subtitle: 'Choose your frame architecture. Compatible storage bases update automatically.',
    step2Title: 'Base & Storage Configuration',
    step2Subtitle: 'Select open platform joinery, hydraulic lift storage, or dual side drawers.',
    step3Title: 'Bed Size',
    step3Subtitle: 'Pick the mattress dimensions suited to your room.',
    silhouettes: [
      {
        id: 'venzia-fluted',
        name: 'Venzia Fluted Platform',
        styleTag: 'Solid Sheesham · Vertically Fluted',
        image: productUrl('customise/bed_fluted.webp'),
        basePrice: 54999,
        allowedLayouts: ['platform', 'hydraulic', 'drawers'],
        supportsUpholstery: false,
      },
      {
        id: 'aarav-wing',
        name: 'Aarav Wingback Bed',
        styleTag: 'Tailored Linen · Solid Walnut Legs',
        image: productUrl('customise/bed_upholstered.webp'),
        basePrice: 62999,
        allowedLayouts: ['platform', 'hydraulic', 'drawers'],
        supportsUpholstery: true,
      },
      {
        id: 'noor-poster',
        name: 'Noor Four-Poster Canopy',
        styleTag: 'Burma Teak · Architectural Frame',
        image: productUrl('customise/bed_poster.webp'),
        basePrice: 74999,
        allowedLayouts: ['platform', 'drawers'],
        allowedDetails: ['standard-42', 'rounded-safe'],
        supportsUpholstery: false,
      },
      {
        id: 'sora-minimal',
        name: 'Sora Minimalist Sheesham',
        styleTag: 'Low-Slung · Warm Teak Grain',
        image: productUrl('images/venzia_alt_detail_1796065920602.webp'),
        basePrice: 49999,
        allowedLayouts: ['platform', 'hydraulic', 'drawers'],
        supportsUpholstery: false,
      },
    ],
    layouts: [
      {
        id: 'platform',
        title: 'Open Platform',
        subtitle: 'Breathable Hardwood Slats',
        description:
          'Airy under-bed clearance for effortless sweeping and natural mattress ventilation.',
        image: productUrl('customise/bed_platform.jpg'),
        priceDelta: 0,
        allowedCapacities: ['single', 'queen', 'king', 'cal-king'],
      },
      {
        id: 'hydraulic',
        title: 'Hydraulic Lift Storage',
        subtitle: 'Full Under-Bed Vault',
        description:
          'Gas-assisted lift deck revealing full-span storage (available on Queen & King frames).',
        image: productUrl('customise/bed_hydraulic.jpg'),
        priceDelta: 11000,
        allowedCapacities: ['queen', 'king', 'cal-king'],
      },
      {
        id: 'drawers',
        title: 'Dual Side Drawers',
        subtitle: 'Soft-Close Pull-Out Storage',
        description:
          'Two deep solid-wood drawers on smooth telescopic channels for everyday linens.',
        image: productUrl('customise/bed_drawers.jpg'),
        priceDelta: 8500,
        allowedCapacities: ['single', 'queen', 'king'],
      },
    ],
    capacities: [
      {
        id: 'single',
        title: 'Single Bed',
        subtitle: '36" × 75" Mattress',
        dimensions: '40" W × 79" L × 42" H',
        description: 'Compact single-sleeper frame ideal for guest rooms and kids bedrooms.',
        visualKey: 'size-single',
        priceDelta: -14000,
      },
      {
        id: 'queen',
        title: 'Queen Size',
        subtitle: '60" × 78" Mattress',
        dimensions: '64" W × 83" L × 44" H',
        description: 'Balanced proportions for urban master bedrooms and guest suites.',
        visualKey: 'size-queen',
        priceDelta: -5000,
      },
      {
        id: 'king',
        title: 'King Size',
        subtitle: '72" × 78" Mattress',
        dimensions: '76" W × 83" L × 44" H',
        description: 'Generous flagship width for restful sleep without compromise.',
        visualKey: 'size-king',
        priceDelta: 0,
      },
      {
        id: 'cal-king',
        title: 'Extra-Long King',
        subtitle: '72" × 84" Mattress',
        dimensions: '76" W × 89" L × 44" H',
        description: 'Extended 7-foot mattress span for taller sleepers and large suites.',
        visualKey: 'size-cal-king',
        priceDelta: 7500,
      },
    ],
    detailsTitle: 'Headboard Height & Edge Profile',
    detailsOptions: [
      {
        id: 'standard-42',
        title: 'Standard 42" Headboard',
        description: 'Clean architectural proportion suited to windows and low ceilings.',
        image: productUrl('customise/bed_headboard_42.jpg'),
        priceDelta: 0,
      },
      {
        id: 'tall-50',
        title: 'Tall Statement 50"',
        description: 'Elevated headboard profile creating a hotel-suite focal wall.',
        image: productUrl('customise/bed_headboard_50.jpg'),
        priceDelta: 4500,
      },
      {
        id: 'rounded-safe',
        title: 'Soft Radius Corners',
        description: 'Gently bullnosed timber corners designed for family-friendly bedrooms.',
        image: productUrl('customise/bed_rounded_corner.jpg'),
        priceDelta: 2000,
      },
    ],
  },

  'Dining Sets': {
    pieceType: 'Dining Sets',
    heroTitleStart: 'Customise a dining set that’s ',
    heroTitleAccent: 'uniquely',
    heroTitleEnd: ' yours.',
    heroSubtitle:
      'Pair solid teak or live-edge walnut tabletops with hand-woven rattan cane chairs or dining benches tailored to your gathering size.',
    heroImage: productUrl('customise/dining_hero.webp'),
    heroAlt: 'Handcrafted solid teak and woven cane dining table set',
    step1Title: 'Tabletop Silhouette',
    step1Subtitle: 'Select your table profile. Seating sizes adapt to your chosen shape.',
    step2Title: 'Seating Pairing',
    step2Subtitle: 'Choose between all-chair arrangements, a dining bench side, or upholstered chairs.',
    step3Title: 'Dining Capacity',
    step3Subtitle: 'Pick the number of seats sized for your dining room.',
    silhouettes: [
      {
        id: 'nimbus-rect',
        name: 'Nimbus Rectangular Teak',
        styleTag: 'Beveled Edge · Cane Back Chairs',
        image: productUrl('customise/dining_rectangular.webp'),
        basePrice: 69999,
        allowedLayouts: ['all-chairs', 'bench-pair', 'upholstered'],
        supportsUpholstery: false,
      },
      {
        id: 'kaya-live-edge',
        name: 'Kaya Live-Edge Walnut',
        styleTag: 'Organic Slab · Bench & Chairs',
        image: productUrl('customise/dining_live_edge.webp'),
        basePrice: 78999,
        allowedLayouts: ['bench-pair', 'all-chairs', 'upholstered'],
        allowedDetails: ['matte-seal'],
        supportsUpholstery: false,
      },
      {
        id: 'sienna-cane',
        name: 'Sienna Cane Atelier Set',
        styleTag: 'Tapered Legs · Woven Rattan',
        image: productUrl('images/product_dining_set_1796031863149.webp'),
        basePrice: 66999,
        allowedLayouts: ['all-chairs', 'bench-pair', 'upholstered'],
        supportsUpholstery: false,
      },
      {
        id: 'sage-linen-set',
        name: 'Eucalyptus Linen Dining',
        styleTag: 'Solid Teak · Sage Upholstered',
        image: productUrl('images/nimbus_alt_detail_1796065915493.webp'),
        basePrice: 71999,
        allowedLayouts: ['upholstered', 'all-chairs'],
        supportsUpholstery: true,
      },
    ],
    layouts: [
      {
        id: 'all-chairs',
        title: 'All Matching Cane Chairs',
        subtitle: 'Breathable Rattan Backrests',
        description:
          'Hand-caned solid teak chairs around every side of the table for formal symmetry.',
        image: productUrl('customise/dining_rectangular.webp'),
        priceDelta: 0,
        allowedCapacities: ['4-seater', '6-seater', '8-seater'],
        supportsUpholstery: false,
      },
      {
        id: 'bench-pair',
        title: 'Chairs + Dining Bench',
        subtitle: 'Space-Saving Bench Side',
        description:
          'Swaps two side chairs for a solid-wood dining bench that tucks neatly underneath.',
        image: productUrl('customise/dining_live_edge.webp'),
        priceDelta: -2000,
        allowedCapacities: ['4-seater', '6-seater', '8-seater'],
        supportsUpholstery: false,
      },
      {
        id: 'upholstered',
        title: 'Upholstered Lounge Chairs',
        subtitle: 'Plush Seat & Back Pads',
        description:
          'Extra-cushioned linen or bouclé dining chairs built for long dinner conversations.',
        image: productUrl('images/nimbus_alt_detail_1796065915493.webp'),
        priceDelta: 4500,
        allowedCapacities: ['4-seater', '6-seater', '8-seater'],
        supportsUpholstery: true,
      },
    ],
    capacities: [
      {
        id: '4-seater',
        title: '4-Seater Compact',
        subtitle: '48" × 36" Tabletop',
        dimensions: '48" L × 36" W × 30" H',
        description: 'Ideal for cozy dining nooks and urban apartment open kitchens.',
        image: productUrl('customise/dining_4seater.jpg'),
        priceDelta: -16000,
      },
      {
        id: '6-seater',
        title: '6-Seater Classic',
        subtitle: '72" × 36" Tabletop',
        dimensions: '72" L × 36" W × 30" H',
        description: 'Our signature family dining size comfortably seating six.',
        image: productUrl('customise/dining_6seater.jpg'),
        priceDelta: 0,
      },
      {
        id: '8-seater',
        title: '8-Seater Hosting',
        subtitle: '88" × 40" Tabletop',
        dimensions: '88" L × 40" W × 30" H',
        description: 'Generous banquet-length solid timber surface for large gatherings.',
        image: productUrl('customise/dining_8seater.jpg'),
        priceDelta: 22000,
      },
    ],
    detailsTitle: 'Tabletop Edge & Finish Protection',
    detailsOptions: [
      {
        id: 'chamfered',
        title: 'Reverse Chamfer Edge',
        description: 'Sleek angled underside profile that keeps the thick solid slab light.',
        image: productUrl('customise/dining_edge_chamfer.jpg'),
        priceDelta: 0,
      },
      {
        id: 'bullnose',
        title: 'Rounded Bullnose Edge',
        description: 'Smoothly radiused corners for child-safe everyday family dining.',
        image: productUrl('customise/dining_edge_bullnose.jpg'),
        priceDelta: 1500,
      },
      {
        id: 'matte-seal',
        title: 'Spill-Guard Matte Lacquer',
        description: 'Zero-gloss natural sealant resisting hot mugs, tea rings, and curries.',
        image: productUrl('customise/dining_edge_matte_seal.jpg'),
        priceDelta: 2500,
      },
    ],
  },

  Storage: {
    pieceType: 'Storage',
    heroTitleStart: 'Customise storage that’s ',
    heroTitleAccent: 'uniquely',
    heroTitleEnd: ' yours.',
    heroSubtitle:
      'Design woven cane sideboards, fluted media consoles, crockery vitrines, and solid Sheesham wardrobes with custom door layouts and brass hardware.',
    heroImage: productUrl('customise/storage_hero.webp'),
    heroAlt: 'Handcrafted fluted walnut TV console, woven cane sideboard, and crockery cabinet',
    step1Title: 'Storage Silhouette',
    step1Subtitle: 'Choose the cabinet style. Door layouts and widths update automatically.',
    step2Title: 'Door & Compartment Layout',
    step2Subtitle: 'Select the door mechanism and internal shelving configuration.',
    step3Title: 'Width & Span',
    step3Subtitle: 'Pick a footprint sized cleanly to your wall.',
    silhouettes: [
      {
        id: 'amaira-cane',
        name: 'Amaira Cane Sideboard',
        styleTag: 'Woven Rattan · Brushed Brass',
        image: productUrl('images/amaira_alt_detail_1796065914064.webp'),
        basePrice: 42999,
        allowedLayouts: ['4-door-credenza', 'doors-drawers'],
      },
      {
        id: 'kaya-media',
        name: 'Kaya Media & Bar Console',
        styleTag: 'Solid Sheesham · Cable Ports',
        image: productUrl('images/product_media_console_1796031864094.webp'),
        basePrice: 38999,
        allowedLayouts: ['4-door-credenza', 'doors-drawers'],
      },
      {
        id: 'veda-crockery',
        name: 'Veda Glass Crockery Vitrine',
        styleTag: 'Burma Teak · Tempered Glass',
        image: productUrl('customise/storage_crockery.webp'),
        basePrice: 56999,
        allowedLayouts: ['glass-display'],
      },
      {
        id: 'taru-wardrobe',
        name: 'Taru Solid-Wood Wardrobe',
        styleTag: 'Full-Height · Sheesham Grain',
        image: productUrl('customise/storage_wardrobe.webp'),
        basePrice: 68999,
        allowedLayouts: ['hinged-wardrobe', 'sliding-wardrobe'],
      },
    ],
    layouts: [
      {
        id: '4-door-credenza',
        title: '4-Door Credenza',
        subtitle: 'Adjustable Interior Shelves',
        description:
          'Ventilated cane or fluted doors with soft-close hinges and dual spacious bays.',
        image: productUrl('images/amaira_alt_detail_1796065914064.webp'),
        priceDelta: 0,
        allowedCapacities: ['54-inch', '68-inch', '84-inch'],
      },
      {
        id: 'doors-drawers',
        title: 'Doors + Center Drawers',
        subtitle: 'Cutlery / Media Organiser',
        description:
          'Combines side cabinet bays with three soft-close center drawers for accessories.',
        image: productUrl('customise/storage_doors_drawers.jpg'),
        priceDelta: 4500,
        allowedCapacities: ['54-inch', '68-inch', '84-inch'],
      },
      {
        id: 'glass-display',
        title: 'Upper Glass + Lower Drawers',
        subtitle: 'Crockery & Stemware Showcase',
        description:
          'Tempered glass upper display shelves paired with concealed lower storage.',
        image: productUrl('customise/storage_crockery.webp'),
        priceDelta: 3000,
        allowedCapacities: ['42-inch', '54-vitrine'],
      },
      {
        id: 'hinged-wardrobe',
        title: 'Hinged Panel Doors',
        subtitle: 'Hanging Rail + Locker',
        description:
          'Full-depth solid wood hinged doors with internal drawer chest and brass pulls.',
        image: productUrl('customise/storage_wardrobe.webp'),
        priceDelta: 0,
        allowedCapacities: ['48-inch', 'wardrobe-68', 'wardrobe-84'],
      },
      {
        id: 'sliding-wardrobe',
        title: 'Smooth Sliding Doors',
        subtitle: 'Space-Smart Track System',
        description:
          'Zero-swing sliding shutters ideal for compact bedrooms with narrow walkways.',
        image: productUrl('customise/storage_sliding.jpg'),
        priceDelta: 6500,
        allowedCapacities: ['wardrobe-68', 'wardrobe-84'],
        allowedDetails: ['carved-wood'],
      },
    ],
    capacities: [
      {
        id: '42-inch',
        title: '42" Tall Vitrine',
        subtitle: 'Compact 2-Door Width',
        dimensions: '42" W × 17" D × 72" H',
        description: 'Slim vertical display footprint ideal for dining corners.',
        visualKey: 'span-42',
        priceDelta: -6000,
      },
      {
        id: '54-vitrine',
        title: '54" Tall Crockery Unit',
        subtitle: '3-Door Showcase Span',
        dimensions: '54" W × 17" D × 72" H',
        description: 'Wide tempered-glass crockery vitrine for full dinnerware sets.',
        visualKey: 'span-54',
        priceDelta: 0,
      },
      {
        id: '48-inch',
        title: '48" 2-Door Wardrobe',
        subtitle: 'Compact Tall Armoire',
        dimensions: '48" W × 22" D × 78" H',
        description: 'Balanced 2-door wardrobe tailored for guest rooms and studies.',
        visualKey: 'span-48',
        priceDelta: -10000,
      },
      {
        id: 'wardrobe-68',
        title: '68" 3-Door Wardrobe',
        subtitle: 'Full-Height Master Closet',
        dimensions: '68" W × 22" D × 78" H',
        description: 'Three-bay full-height solid hardwood wardrobe with hanging & shelf bays.',
        visualKey: 'span-68',
        priceDelta: 0,
      },
      {
        id: 'wardrobe-84',
        title: '84" 4-Door Wardrobe',
        subtitle: 'Wall-to-Wall Master Suite',
        dimensions: '84" W × 22" D × 78" H',
        description: 'Grand four-door solid timber wardrobe for master suites.',
        visualKey: 'span-84',
        priceDelta: 14000,
      },
      {
        id: '54-inch',
        title: '54" Three-Door Console',
        subtitle: 'Apartment Sideboard',
        dimensions: '54" W × 17" D × 29" H',
        description: 'Scaled cleanly for 55" TVs and cozy dining rooms.',
        visualKey: 'span-54',
        priceDelta: -5500,
      },
      {
        id: '68-inch',
        title: '68" Standard Console',
        subtitle: '4-Door Credenza Flagship',
        dimensions: '68" W × 18" D × 30" H',
        description: 'Our signature proportion anchoring 65"–75" living & dining walls.',
        visualKey: 'span-68',
        priceDelta: 0,
      },
      {
        id: '84-inch',
        title: '84" Grand Wall Console',
        subtitle: 'Extended Custom Build',
        dimensions: '84" W × 18" D × 30" H',
        description: 'Statement wall-to-wall credenza or media console configuration.',
        visualKey: 'span-84',
        priceDelta: 11500,
      },
    ],
    detailsTitle: 'Hardware Pulls & Backing',
    detailsOptions: [
      {
        id: 'brushed-brass',
        title: 'Solid Brushed Brass',
        description: 'Hand-turned satin brass pulls that warm up dark Sheesham & walnut.',
        image: productUrl('customise/hw_brass.jpg'),
        priceDelta: 0,
      },
      {
        id: 'matte-black',
        title: 'Matte Charcoal Iron',
        description: 'Architectural matte black bars suited to contemporary interiors.',
        image: productUrl('customise/hw_black.jpg'),
        priceDelta: 0,
      },
      {
        id: 'carved-wood',
        title: 'Concealed Finger Pull',
        description: 'Seamless routed wooden grooves for an uninterrupted minimalist front.',
        visualKey: 'hw-wood',
        priceDelta: 1500,
      },
    ],
  },

  'Center Tables': {
    pieceType: 'Center Tables',
    heroTitleStart: 'Customise a table that’s ',
    heroTitleAccent: 'uniquely',
    heroTitleEnd: ' yours.',
    heroSubtitle:
      'Choose sculpted solid-wood drums, two-piece nesting sets, or Carrara marble tops crafted to anchor your living room seating.',
    heroImage: productUrl('customise/table_hero.webp'),
    heroAlt: 'Sculptural fluted teak, slatted walnut, and nesting coffee tables',
    step1Title: 'Table Silhouette',
    step1Subtitle: 'Pick your centerpiece design. Proportions adapt to single vs nesting layouts.',
    step2Title: 'Set Configuration',
    step2Subtitle: 'Choose a standalone centerpiece or pair with a lower gallery / nesting table.',
    step3Title: 'Diameter / Span',
    step3Subtitle: 'Scale the footprint to match your sofa width.',
    silhouettes: [
      {
        id: 'aria-pedestal',
        name: 'Aria Fluted Pedestal',
        styleTag: 'Solid Teak · Architectural Drum',
        image: productUrl('customise/table_pedestal.webp'),
        basePrice: 21999,
        allowedLayouts: ['single-table', 'storage-shelf'],
      },
      {
        id: 'zoya-slatted',
        name: 'Zoya Slatted Walnut Drum',
        styleTag: 'Open Slats · Deep Walnut',
        image: productUrl('customise/table_slatted.webp'),
        basePrice: 23999,
        allowedLayouts: ['single-table', 'storage-shelf'],
      },
      {
        id: 'mira-nesting',
        name: 'Mira 2-Piece Nesting Set',
        styleTag: 'Walnut & Teak · Staggered Pair',
        image: productUrl('customise/table_nesting.webp'),
        basePrice: 26999,
        allowedLayouts: ['nesting-pair'],
        allowedDetails: ['solid-wood-top'],
      },
      {
        id: 'verona-marble',
        name: 'Verona Marble & Plinth',
        styleTag: 'Carrara Top · Twin Fluted Bases',
        image: productUrl('customise/table_marble_plinth.webp'),
        basePrice: 34999,
        allowedLayouts: ['single-table'],
        allowedDetails: ['carrara-top', 'travertine-top'],
      },
    ],
    layouts: [
      {
        id: 'single-table',
        title: 'Single Statement Table',
        subtitle: 'Clean Uncluttered Centerpiece',
        description:
          'Standalone sculpted centerpiece crafted for effortless movement around sofas.',
        image: productUrl('customise/table_pedestal.webp'),
        priceDelta: 0,
        allowedCapacities: ['32-inch', '38-inch', '46-inch'],
      },
      {
        id: 'storage-shelf',
        title: 'Lower Cane Gallery Shelf',
        subtitle: 'Magazine & Tray Storage',
        description:
          'Adds a hand-woven rattan or slatted lower tier for books and remotes.',
        image: productUrl('images/aria_alt_detail_1796065915911.webp'),
        priceDelta: 3000,
        allowedCapacities: ['38-inch', '46-inch'],
      },
      {
        id: 'nesting-pair',
        title: '2-Piece Nesting Pair',
        subtitle: 'Expandable Hosting Surface',
        description:
          'Smaller secondary table glides cleanly underneath when not entertaining.',
        image: productUrl('customise/table_nesting.webp'),
        priceDelta: 0,
        allowedCapacities: ['32-inch', '38-inch'],
      },
    ],
    capacities: [
      {
        id: '32-inch',
        title: '32" Compact',
        subtitle: 'Ideal for 2-Seaters',
        dimensions: '32" Dia × 16" H',
        description: 'Compact diameter sized neatly for 2-seater sofas and cozy corners.',
        visualKey: 'table-32',
        priceDelta: -2500,
      },
      {
        id: '38-inch',
        title: '38" Standard',
        subtitle: 'Ideal for 3-Seaters',
        dimensions: '38" Dia × 16" H',
        description: 'Balanced living room centerpiece for standard 3-seater layouts.',
        visualKey: 'table-38',
        priceDelta: 0,
      },
      {
        id: '46-inch',
        title: '46" Grand Lounge',
        subtitle: 'Ideal for L-Shape & Corners',
        dimensions: '46" W × 28" D × 16" H',
        description: 'Expansive top reaching every seat on sectional and corner sofas.',
        visualKey: 'table-46',
        priceDelta: 5500,
      },
    ],
    detailsTitle: 'Tabletop Material & Edge',
    detailsOptions: [
      {
        id: 'solid-wood-top',
        title: 'Seasoned Solid Timber Top',
        description: 'Continuous hand-matched planks with satin water-resistant oil finish.',
        image: productUrl('customise/table_pedestal.webp'),
        priceDelta: 0,
      },
      {
        id: 'travertine-top',
        title: 'Honed Beige Travertine',
        description: 'Natural Italian-style porous stone inset cleanly into a wooden rim.',
        image: productUrl('customise/table_top_travertine.jpg'),
        priceDelta: 6500,
      },
      {
        id: 'carrara-top',
        title: 'White Veined Marble',
        description: 'Polished white marble slab sealed against coffee and tea stains.',
        image: productUrl('customise/table_marble_plinth.webp'),
        priceDelta: 8500,
      },
    ],
  },

  'Lounge Chairs': {
    pieceType: 'Lounge Chairs',
    heroTitleStart: 'Customise a lounge chair that’s ',
    heroTitleAccent: 'uniquely',
    heroTitleEnd: ' yours.',
    heroSubtitle:
      'Select your ergonomic timber silhouette, add a matching footstool ottoman, and pair with breathable linens or rich full-grain leather.',
    heroImage: productUrl('customise/chair_hero.webp'),
    heroAlt: 'Handcrafted solid-wood lounge chairs in linen, sage velvet, and cognac leather',
    step1Title: 'Chair Silhouette',
    step1Subtitle: 'Pick your accent or reading chair frame.',
    step2Title: 'Set Configuration',
    step2Subtitle: 'Order a standalone chair, pair with an ottoman, or build a matched pair.',
    step3Title: 'Seat Width & Pitch',
    step3Subtitle: 'Tailor seat depth for compact reading nooks or deep lounging.',
    silhouettes: [
      {
        id: 'kavi-sling',
        name: 'Kavi Teak & Linen Sling',
        styleTag: 'Burma Teak · Ergonomic Pitch',
        image: productUrl('customise/chair_sling.webp'),
        basePrice: 24999,
        allowedLayouts: ['single-chair', 'chair-ottoman', 'pair-of-2'],
        allowedDetails: ['matching-lumbar', 'cane-side-inlay'],
        supportsUpholstery: true,
      },
      {
        id: 'rhea-walnut',
        name: 'Rhea Sculpted Walnut',
        styleTag: 'Curved Armrest · Botanical Velvet',
        image: productUrl('customise/chair_sage_armchair.webp'),
        basePrice: 26999,
        allowedLayouts: ['single-chair', 'pair-of-2'],
        allowedDetails: ['matching-lumbar', 'cane-side-inlay', 'swivel-base'],
        supportsUpholstery: true,
      },
      {
        id: 'winchester-wing',
        name: 'Winchester Tufted Wingback',
        styleTag: 'Classic High-Back · Brass Studs',
        image: productUrl('customise/chair_wingback.webp'),
        basePrice: 34999,
        allowedLayouts: ['single-chair', 'chair-ottoman', 'pair-of-2'],
        allowedDetails: ['matching-lumbar', 'swivel-base'],
        supportsUpholstery: true,
      },
      {
        id: 'noor-ottoman',
        name: 'Noor Curved Lounge & Footstool',
        styleTag: 'Bent Walnut · Ivory Bouclé',
        image: productUrl('customise/chair_ottoman.webp'),
        basePrice: 38999,
        allowedLayouts: ['chair-ottoman', 'single-chair'],
        allowedDetails: ['matching-lumbar', 'cane-side-inlay', 'swivel-base'],
        supportsUpholstery: true,
      },
    ],
    layouts: [
      {
        id: 'single-chair',
        title: 'Single Lounge Chair',
        subtitle: 'Solo Reading Accent',
        description: 'Standalone handcrafted accent chair sized for bedroom or living corners.',
        image: productUrl('customise/chair_sling.webp'),
        priceDelta: 0,
        allowedCapacities: ['compact-28', 'standard-31'],
      },
      {
        id: 'chair-ottoman',
        title: 'Chair + Matching Ottoman',
        subtitle: 'Full Leg-Rest Recline',
        description:
          'Includes an angled matching solid-wood & upholstered footstool ottoman.',
        image: productUrl('customise/chair_ottoman.webp'),
        priceDelta: 8500,
        allowedCapacities: ['standard-31'],
        allowedDetails: ['matching-lumbar', 'cane-side-inlay'],
      },
      {
        id: 'pair-of-2',
        title: 'Matched Pair (2 Chairs)',
        subtitle: 'Symmetric Conversation Set',
        description:
          'Two grain-matched chairs crafted from the same timber batch at set savings.',
        visualKey: 'chair-pair',
        priceDelta: 22000,
        allowedCapacities: ['compact-28', 'standard-31'],
      },
    ],
    capacities: [
      {
        id: 'compact-28',
        title: 'Compact 28" Width',
        subtitle: 'Bedroom & Nook Fit',
        dimensions: '28" W × 30" D × 31" H',
        description: 'Tidy footprint designed to tuck cleanly beside wardrobes or windows.',
        visualKey: 'chair-28',
        priceDelta: -1500,
      },
      {
        id: 'standard-31',
        title: 'Standard 31" Lounge',
        subtitle: 'Deep Living Room Comfort',
        dimensions: '31" W × 34" D × 32" H',
        description: 'Generous lounge width with room for a lumbar throw cushion.',
        visualKey: 'chair-31',
        priceDelta: 0,
      },
    ],
    detailsTitle: 'Armrest & Lumbar Cushion',
    detailsOptions: [
      {
        id: 'matching-lumbar',
        title: 'Matching Lumbar Pillow',
        description: 'Includes a zippered feather-touch lumbar bolster in your chosen swatch.',
        image: productUrl('customise/chair_lumbar.jpg'),
        priceDelta: 0,
      },
      {
        id: 'cane-side-inlay',
        title: 'Woven Cane Side Panels',
        description: 'Hand-woven natural rattan side inlays for airy tropical character.',
        image: productUrl('customise/chair_cane_panel.jpg'),
        priceDelta: 2500,
      },
      {
        id: 'swivel-base',
        title: '360° Concealed Swivel Base',
        description: 'Smooth steel swivel ring hidden cleanly inside the timber plinth.',
        image: productUrl('customise/chair_swivel.jpg'),
        priceDelta: 3500,
      },
    ],
  },
};

export const FOUR_STEP_JOURNEY = [
  {
    step: '1',
    title: 'Explore Customisation Options',
    description:
      'Browse our range of designs, fabrics, sizes, and configurations to find what suits your space and style.',
  },
  {
    step: '2',
    title: 'Ask the Expert',
    description:
      'Need help choosing? Our design specialists are happy to guide you over a video call or in our studio.',
  },
  {
    step: '3',
    title: 'Visit Our Studio',
    description:
      'Experience the timbers, test cushion firmness, and finalise your selection with our master craftsmen.',
  },
  {
    step: '4',
    title: 'Enjoy Seamless Delivery',
    description:
      'Once crafted, your piece is carefully packed and delivered to your home, ready to elevate your living space.',
  },
] as const;

export const WHY_CHOOSE_CUSTOM = [
  {
    title: '11-Step Quality Check',
    description:
      'Every piece undergoes an 11-step structural & finish check to ensure enduring joinery and comfort.',
    image: CUSTOMISE_ASSETS.whyQualityCheck,
  },
  {
    title: 'Designed by You, Crafted by Us',
    description:
      'From seasoned solid-wood framing to the final tailored stitch, your furniture is built from the ground up once ordered.',
    image: CUSTOMISE_ASSETS.whyCrafted,
  },
  {
    title: '2–3 Weeks Delivery',
    description:
      'We begin crafting only after your brief is confirmed, ensuring every proportion turns out exactly as you envision.',
    image: CUSTOMISE_ASSETS.whyDelivery,
  },
  {
    title: '3-Year Warranty',
    description:
      'Backed by our 3-year structural warranty and dedicated after-sales care across India.',
    image: CUSTOMISE_ASSETS.whyWarranty,
  },
] as const;
