import type { Product, RoomCategory } from './catalog';
import { NAV_CATEGORIES, type NavGroup } from './navigation';

export type CatalogueCategoryId =
  | 'all'
  | 'sofa'
  | 'beds'
  | 'dining'
  | 'tv-unit'
  | 'coffee-table';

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
    id: 'sofa',
    tabLabel: 'Sofa',
    sidebarLabel: 'Sofas & Lounge Seating',
    viewAllLabel: 'View All Sofas',
    pageHeading: 'Browse All Solid-Wood Sofas & Lounge Seating',
    eyebrowLabel: 'Living Room Seating',
  },
  {
    id: 'beds',
    tabLabel: 'Beds',
    sidebarLabel: 'Beds & Bedroom',
    viewAllLabel: 'View All Beds',
    pageHeading: 'Browse All Solid-Wood Platform Beds',
    eyebrowLabel: 'Bedroom Collection',
  },
  {
    id: 'dining',
    tabLabel: 'Dining',
    sidebarLabel: 'Dining Sets',
    viewAllLabel: 'View All Dining',
    pageHeading: 'Browse All Teak & Cane Dining Sets',
    eyebrowLabel: 'Dining Atelier',
  },
  {
    id: 'tv-unit',
    tabLabel: 'TV Unit',
    sidebarLabel: 'TV Units & Sideboards',
    viewAllLabel: 'View All TV Units',
    pageHeading: 'Browse All TV Units & Cane Sideboards',
    eyebrowLabel: 'Storage & Media',
  },
  {
    id: 'coffee-table',
    tabLabel: 'Coffee Table',
    sidebarLabel: 'Coffee & Center Tables',
    viewAllLabel: 'View All Coffee Tables',
    pageHeading: 'Browse All Solid-Wood Coffee & Center Tables',
    eyebrowLabel: 'Living Room Accents',
  },
];

const getNavGroupsForRoom = (room: RoomCategory): NavGroup[] =>
  NAV_CATEGORIES.find((category) => category.id === room)?.columns.flatMap(
    (column) => column.groups
  ) ?? [];

export const CATALOGUE_SUBCATEGORY_GROUPS: Record<CatalogueCategoryId, NavGroup[]> = {
  all: [],
  sofa: getNavGroupsForRoom('Living'),
  beds: getNavGroupsForRoom('Bedroom'),
  dining: getNavGroupsForRoom('Dining'),
  'tv-unit': getNavGroupsForRoom('Storage'),
  'coffee-table': [
    {
      heading: 'TABLES',
      items: ['Center Table', 'Coffee Table', 'Side Table'],
    },
  ],
};

export const TRENDING_DISPLAY_ORDER = [
  'zenvora-walnut-sofa',
  'nimbus-dining-set',
  'amaira-cane-console',
  'aria-slatted-coffee-table',
  'venzia-fluted-bed',
  'kavi-teak-lounge-chair',
];

export function matchesCatalogueCategory(
  product: Product,
  categoryId: CatalogueCategoryId
): boolean {
  if (categoryId === 'all') return true;
  const searchable =
    `${product.id} ${product.name} ${product.subcategories.join(' ')}`.toLowerCase();

  switch (categoryId) {
    case 'sofa':
      return searchable.includes('sofa') || searchable.includes('lounge chair');
    case 'beds':
      return product.category === 'Bedroom' || searchable.includes('bed');
    case 'dining':
      return product.category === 'Dining' || searchable.includes('dining');
    case 'tv-unit':
      return (
        product.category === 'Storage' ||
        searchable.includes('console') ||
        searchable.includes('sideboard') ||
        searchable.includes('tv')
      );
    case 'coffee-table':
      return searchable.includes('coffee') || searchable.includes('center table');
    default:
      return true;
  }
}

export function matchesCatalogueSubcategory(
  product: Product,
  subcategory: string | null
): boolean {
  if (!subcategory) return true;
  const subLower = subcategory.toLowerCase();

  if (product.subcategories.some((s) => s.toLowerCase() === subLower)) {
    return true;
  }

  const idAndName = `${product.id} ${product.name}`.toLowerCase();
  if (
    subLower === 'coffee table' &&
    (idAndName.includes('coffee') || idAndName.includes('center table'))
  ) {
    return true;
  }
  if (subLower === 'center table' && idAndName.includes('center table')) {
    return true;
  }
  if (subLower === 'side table' && idAndName.includes('side table')) {
    return true;
  }

  return false;
}

export function roomToCatalogueCategory(room: RoomCategory | 'All'): CatalogueCategoryId {
  switch (room) {
    case 'Living':
      return 'sofa';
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
  const searchable = `${product.id} ${product.name}`.toLowerCase();
  if (searchable.includes('coffee') || searchable.includes('center table')) {
    return 'COFFEE TABLES';
  }
  if (searchable.includes('sofa')) return 'SOLID-WOOD SOFAS';
  if (searchable.includes('lounge chair')) return 'LOUNGE SEATING';
  if (searchable.includes('bed')) return 'PLATFORM BEDS';
  if (searchable.includes('dining')) return 'DINING SETS';
  if (searchable.includes('console') || searchable.includes('sideboard')) {
    return 'TV UNITS & SIDEBOARDS';
  }
  return product.category.toUpperCase();
}
