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
  isCustomSwatch?: boolean;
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

export const ASWAN_STANDARD_COLOR_SWATCHES: ReadonlyArray<{
  id: string;
  label: string;
  swatch: string;
}> = [
  { id: 'swatch-ivory-boucle', label: 'Ivory Bouclé', swatch: '#F1ECE2' },
  { id: 'swatch-warm-sand', label: 'Warm Sand', swatch: '#D8C8B4' },
  { id: 'swatch-oatmeal-linen', label: 'Oatmeal Linen', swatch: '#C4B6A1' },
  { id: 'swatch-taupe-suede', label: 'Taupe Suede', swatch: '#9E8C7D' },
  { id: 'swatch-blush-apricot', label: 'Blush Apricot', swatch: '#D8A582' },
  { id: 'swatch-terracotta-rust', label: 'Terracotta Rust', swatch: '#A65032' },
  { id: 'swatch-sage-olive', label: 'Sage Olive', swatch: '#7A866F' },
  { id: 'swatch-forest-green', label: 'Forest Green', swatch: '#244237' },
  { id: 'swatch-teal-peacock', label: 'Teal Peacock', swatch: '#2B5B5E' },
  { id: 'swatch-midnight-navy', label: 'Midnight Navy', swatch: '#1D3557' },
  { id: 'swatch-slate-grey', label: 'Slate Grey', swatch: '#6D747A' },
  { id: 'swatch-charcoal', label: 'Charcoal', swatch: '#2F3234' },
];

const FAKE_ROOM_VIEW_LABEL = /\b(suite view|room view|living view|living room suite|living suite)\b/i;

function parseHexRgb(hex?: string): [number, number, number] | null {
  if (!hex) return null;
  const clean = hex.trim().replace('#', '');
  if (clean.length !== 6) return null;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return null;
  return [r, g, b];
}

function colorDistance(a?: string, b?: string): number {
  const rgbA = parseHexRgb(a);
  const rgbB = parseHexRgb(b);
  if (!rgbA || !rgbB) return 999;
  return Math.hypot(rgbA[0] - rgbB[0], rgbA[1] - rgbB[1], rgbA[2] - rgbB[2]);
}

function enrichColorVariantGroup(
  group: ProductVariantGroup,
  variantGalleryIds?: Set<string>
): ProductVariantGroup {
  if (group.kind !== 'visual-cards') return group;

  const kept: ProductVariantOption[] = [];
  group.options.forEach((opt, idx) => {
    const hasOwnGallery = Boolean(variantGalleryIds?.has(opt.id));
    if (idx === 0 || hasOwnGallery || !FAKE_ROOM_VIEW_LABEL.test(opt.label)) {
      kept.push({ ...opt, isCustomSwatch: false });
    }
  });

  const maxSwatches = 10;
  for (const preset of ASWAN_STANDARD_COLOR_SWATCHES) {
    if (kept.length >= maxSwatches) break;
    const labelDup = kept.some(
      (opt) => opt.label.toLowerCase() === preset.label.toLowerCase()
    );
    const toneTooClose = kept.some((opt) => colorDistance(opt.swatch, preset.swatch) < 48);
    if (labelDup || toneTooClose) continue;
    kept.push({
      id: preset.id,
      label: preset.label,
      swatch: preset.swatch,
      priceDelta: 0,
      isCustomSwatch: true,
    });
  }

  return {
    ...group,
    defaultOptionId: kept.some((opt) => opt.id === group.defaultOptionId)
      ? group.defaultOptionId
      : kept[0]?.id,
    options: kept,
  };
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

export function getVariantGroupsForProduct(
  product: Product,
  variantGalleryIds?: Set<string>
): ProductVariantGroup[] {
  const raw = PRODUCT_VARIANT_MAP[product.id] ?? buildDefaultVariantGroups(product);
  return raw.map((group) => enrichColorVariantGroup(group, variantGalleryIds));
}
