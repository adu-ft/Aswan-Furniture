import { NEW_LIVING_VARIANTS } from './newCatalogueProducts';
import type { ProductVariantGroup } from './productVariants';

/**
 * Category-specific variant configurator definitions for Living, Study & Balcony pieces.
 */
export const LIVING_VARIANTS: Record<string, ProductVariantGroup[]> = {
  ...NEW_LIVING_VARIANTS,
};
