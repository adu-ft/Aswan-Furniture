import type { Product, RoomCategory } from './catalog';
import { NAV_CATEGORIES, type NavGroup } from './navigation';

export type CatalogueCategoryId =
  | 'all'
  | 'living'
  | 'sofa'
  | 'beds'
  | 'mattress'
  | 'dining'
  | 'study-room'
  | 'tv-unit'
  | 'coffee-table'
  | 'outdoor';

export interface CatalogueCategoryMeta {
  id: CatalogueCategoryId;
  tabLabel: string;
  sidebarLabel: string;
  viewAllLabel: string;
  pageHeading: string;
  eyebrowLabel: string;
}

export const CATALOGUE_CATEGORIES: CatalogueCategoryMeta[] = [
  {
    id: 'all',
    tabLabel: 'All',
    sidebarLabel: 'All Furniture',
    viewAllLabel: 'View All Products',
    pageHeading: 'Browse All Handcrafted Solid-Wood Furniture',
    eyebrowLabel: 'Solid-Wood Collection',
  },
  {
    id: 'living',
    tabLabel: 'Living',
    sidebarLabel: 'Living Room',
    viewAllLabel: 'View Living Room',
    pageHeading: 'Browse Living Room Furniture',
    eyebrowLabel: 'Living Collection',
  },
  {
    id: 'sofa',
    tabLabel: 'Sofas',
    sidebarLabel: 'Sofas & Seating',
    viewAllLabel: 'View All Sofas',
    pageHeading: 'Browse Solid-Wood Sofas & Lounge Seating',
    eyebrowLabel: 'Living Room Seating',
  },
  {
    id: 'beds',
    tabLabel: 'Bedroom',
    sidebarLabel: 'Beds & Bedroom',
    viewAllLabel: 'View All Beds',
    pageHeading: 'Browse Solid-Wood Platform & Poster Beds',
    eyebrowLabel: 'Bedroom Collection',
  },
  {
    id: 'mattress',
    tabLabel: 'Mattress',
    sidebarLabel: 'Mattresses',
    viewAllLabel: 'View Mattresses',
    pageHeading: 'Browse Natural Latex & Orthopedic Mattresses',
    eyebrowLabel: 'Sleep Atelier',
  },
  {
    id: 'dining',
    tabLabel: 'Dining',
    sidebarLabel: 'Dining Sets',
    viewAllLabel: 'View All Dining',
    pageHeading: 'Browse Teak & Cane Dining Sets',
    eyebrowLabel: 'Dining Atelier',
  },
  {
    id: 'study-room',
    tabLabel: 'Study Room',
    sidebarLabel: 'Study & Home Office',
    viewAllLabel: 'View Study Room',
    pageHeading: 'Browse Solid-Wood Study Desks & Home Office',
    eyebrowLabel: 'Study Atelier',
  },
  {
    id: 'tv-unit',
    tabLabel: 'Storage',
    sidebarLabel: 'Storage & TV Units',
    viewAllLabel: 'View All Storage',
    pageHeading: 'Browse Wardrobes, TV Units & Sideboards',
    eyebrowLabel: 'Storage & Media',
  },
  {
    id: 'coffee-table',
    tabLabel: 'Coffee Table',
    sidebarLabel: 'Coffee & Center Tables',
    viewAllLabel: 'View Coffee Tables',
    pageHeading: 'Browse Solid-Wood Coffee & Center Tables',
    eyebrowLabel: 'Living Room Accents',
  },
  {
    id: 'outdoor',
    tabLabel: 'Outdoor',
    sidebarLabel: 'Outdoor & Balcony',
    viewAllLabel: 'View Outdoor Furniture',
    pageHeading: 'Browse Weather-Sealed Teak Outdoor & Balcony Sets',
    eyebrowLabel: 'Outdoor Collection',
  },
];

const getNavGroupsForNavId = (navId: string): NavGroup[] =>
  NAV_CATEGORIES.find((category) => category.id === navId)?.columns.flatMap(
    (column) => column.groups
  ) ?? [];

export const CATALOGUE_SUBCATEGORY_GROUPS: Record<CatalogueCategoryId, NavGroup[]> = {
  all: [],
  living: getNavGroupsForNavId('Living'),
  sofa: getNavGroupsForNavId('Sofas'),
  beds: getNavGroupsForNavId('Bedroom'),
  mattress: getNavGroupsForNavId('Mattress'),
  dining: getNavGroupsForNavId('Dining'),
  'study-room': getNavGroupsForNavId('Study Room'),
  'tv-unit': getNavGroupsForNavId('Storage'),
  'coffee-table': [
    {
      heading: 'TABLES',
      items: ['Center Table', 'Coffee Table', 'Side Table'],
    },
  ],
  outdoor: getNavGroupsForNavId('Outdoor'),
};

export const TRENDING_DISPLAY_ORDER = [
  'terra-botanical-sectional-sofa',
  'azura-navy-wing-bed',
  'teal-fluted-lounge-sofa-set',
  'serena-channel-bed',
  'emerald-fluted-velvet-sofa',
  'kora-channel-storage-bed',
  'modena-modular-corner-set',
  'aranya-moss-brass-bed',
  'marigold-hairpin-channel-sofa',
  'elena-boucle-curve-bed',
  'espresso-saddle-corner-sofa',
  'noora-scallop-petal-bed',
  'aurelia-curved-sofa-set',
  'milo-bubble-tufted-bed',
  'solis-pillow-ribbed-sofa',
  'vedant-piped-wingback-bed',
  'alva-ivory-plinth-sofa',
  'cora-chesterfield-diamond-bed',
  'verona-tufted-lounge-set',
  'kiara-geometric-brass-bed',
  'neela-floral-sofa-set',
  'samrat-terracotta-clasp-bed',
  'ira-channel-wingback-bed',
  'ruha-arched-wingback-bed',
  'layla-wave-boucle-bed',
];

export function canonicalSubcategory(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\bl shaped\b/g, 'l shape')
    .replace(/\ball sofa cum beds?\b/g, 'sofa cum bed')
    .replace(/\bsets\b/g, 'set')
    .replace(/\bbeds\b/g, 'bed')
    .replace(/\bsofas\b/g, 'sofa')
    .replace(/\bchairs\b/g, 'chair')
    .replace(/\btables\b/g, 'table')
    .replace(/\bwardrobes\b/g, 'wardrobe')
    .replace(/\bmattresses\b/g, 'mattress')
    .replace(/\bott?omans\b/g, 'ottoman');
}

export function matchesCatalogueCategory(
  product: Product,
  categoryId: CatalogueCategoryId
): boolean {
  if (categoryId === 'all') return true;
  const searchable =
    `${product.id} ${product.name} ${product.subcategories.join(' ')}`.toLowerCase();

  switch (categoryId) {
    case 'living':
      return (
        product.category === 'Living' &&
        !searchable.includes('study') &&
        !searchable.includes('balcony') &&
        !searchable.includes('outdoor')
      );
    case 'sofa':
      return (
        (searchable.includes('sofa') || searchable.includes('lounge chair')) &&
        !searchable.includes('outdoor')
      );
    case 'beds':
      return (
        (product.category === 'Bedroom' || searchable.includes('bed')) &&
        !searchable.includes('mattress')
      );
    case 'mattress':
      return searchable.includes('mattress');
    case 'dining':
      return product.category === 'Dining' || searchable.includes('dining');
    case 'study-room':
      return (
        searchable.includes('study') ||
        searchable.includes('office') ||
        searchable.includes('desk')
      );
    case 'tv-unit':
      return (
        product.category === 'Storage' ||
        searchable.includes('console') ||
        searchable.includes('sideboard') ||
        searchable.includes('wardrobe') ||
        searchable.includes('tv')
      );
    case 'coffee-table':
      return searchable.includes('coffee') || searchable.includes('center table');
    case 'outdoor':
      return (
        searchable.includes('outdoor') ||
        searchable.includes('balcony') ||
        searchable.includes('swing')
      );
    default:
      return true;
  }
}

export function matchesCatalogueSubcategory(
  product: Product,
  subcategory: string | null
): boolean {
  if (!subcategory) return true;
  const target = canonicalSubcategory(subcategory);

  // Broad overview link "Sofas" matches any non-outdoor living seating/sofa
  if (target === 'sofa') {
    return (
      product.category === 'Living' ||
      product.subcategories.some((s) => canonicalSubcategory(s).includes('sofa'))
    );
  }

  // Exact canonical match only — avoids false substring matches like "Sofas" matching "Leather Sofas"
  if (product.subcategories.some((s) => canonicalSubcategory(s) === target)) {
    return true;
  }

  return false;
}

export function roomToCatalogueCategory(room: RoomCategory | 'All'): CatalogueCategoryId {
  switch (room) {
    case 'Living':
      return 'living';
    case 'Bedroom':
      return 'beds';
    case 'Dining':
      return 'dining';
    case 'Storage':
      return 'tv-unit';
    default:
      return 'all';
  }
}

export function getProductCategoryLabel(product: Product): string {
  const searchable = `${product.id} ${product.name} ${product.subcategories.join(' ')}`.toLowerCase();
  if (searchable.includes('mattress')) return 'MATTRESSES';
  if (searchable.includes('study') || searchable.includes('desk')) return 'STUDY ROOM';
  if (searchable.includes('outdoor') || searchable.includes('balcony')) return 'OUTDOOR & BALCONY';
  if (searchable.includes('coffee') || searchable.includes('center table')) {
    return 'COFFEE TABLES';
  }
  if (searchable.includes('wardrobe')) return 'WARDROBES & STORAGE';
  if (searchable.includes('sofa')) return 'SOLID-WOOD SOFAS';
  if (searchable.includes('lounge chair')) return 'LOUNGE SEATING';
  if (searchable.includes('bed')) return 'BEDROOM';
  if (searchable.includes('dining')) return 'DINING SETS';
  if (searchable.includes('console') || searchable.includes('sideboard')) {
    return 'TV UNITS & SIDEBOARDS';
  }
  return product.category.toUpperCase();
}
