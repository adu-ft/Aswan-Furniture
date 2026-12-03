import type { Product } from './catalog';
import { BEDROOM_STORAGE_VARIANTS } from './variantsBedroomStorage';
import { LIVING_VARIANTS } from './variantsLiving';

export type VariantGroupKind = 'visual-cards' | 'price-pills';

export interface ProductVariantOption {
  id: string;
  label: string;
  priceDelta: number;
  swatch?: string;
  image?: string;
  subGroup?: string;
  badge?: string;
}

export interface ProductVariantGroup {
  id: string;
  label: string;
  kind: VariantGroupKind;
  options: ProductVariantOption[];
  defaultOptionId?: string;
  showSizeBlueprintLink?: boolean;
  includeInTitle?: boolean;
}

/**
 * Fallback variant groups built from legacy `product.finishes` and `product.sizes`
 * so every product always renders cleanly.
 */
export function buildDefaultVariantGroups(product: Product): ProductVariantGroup[] {
  return [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      includeInTitle: true,
      options: product.finishes.map((finish, idx) => ({
        id: `finish-${idx}`,
        label: finish.name,
        priceDelta: finish.priceDelta,
        swatch: finish.swatch,
        image: product.image,
      })),
    },
    {
      id: 'size',
      label: 'Size & Configuration',
      kind: 'price-pills',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      options: product.sizes.map((size, idx) => ({
        id: `size-${idx}`,
        label: size.label,
        priceDelta: size.priceDelta,
      })),
    },
  ];
}

const PRODUCT_VARIANT_MAP: Record<string, ProductVariantGroup[]> = {
  ...LIVING_VARIANTS,
  ...BEDROOM_STORAGE_VARIANTS,
};

export function getVariantGroupsForProduct(product: Product): ProductVariantGroup[] {
  return PRODUCT_VARIANT_MAP[product.id] ?? buildDefaultVariantGroups(product);
}
