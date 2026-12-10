import { NEW_BEDROOM_VARIANTS } from './newCatalogueProducts';
import type { ProductVariantGroup } from './productVariants';

/**
 * Category-specific variant configurator definitions for Bedroom, Storage,
 * and Dining products. Each group maps cleanly to `ProductVariantGroup` so
 * live pricing, visual finish cards, and dimension links work consistently.
 */
export const BEDROOM_STORAGE_VARIANTS: Record<string, ProductVariantGroup[]> = {
  ...NEW_BEDROOM_VARIANTS,
};
