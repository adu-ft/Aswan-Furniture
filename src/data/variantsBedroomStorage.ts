import { productUrl } from '../lib/storage';
import { IMAGES } from './catalog';
import { PRODUCT_ALT_IMAGES } from './productDetails';
import type { ProductVariantGroup } from './productVariants';

/**
 * Category-specific variant configurator definitions for Bedroom, Storage,
 * and Dining products. Each group maps cleanly to `ProductVariantGroup` so
 * live pricing, visual finish cards, and dimension links work consistently.
 */
export const BEDROOM_STORAGE_VARIANTS: Record<string, ProductVariantGroup[]> = {
  'venzia-fluted-bed': [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      defaultOptionId: 'warm-teak',
      includeInTitle: true,
      options: [
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: IMAGES.shopRoomBedroom,
        },
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: PRODUCT_ALT_IMAGES.venziaAlt,
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 0,
          swatch: '#5E4232',
          image: productUrl('customise/bed_fluted.webp'),
        },
      ],
    },
    {
      id: 'size',
      label: 'Size',
      kind: 'price-pills',
      defaultOptionId: 'king-size',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      options: [
        {
          id: 'king-size',
          label: 'King Size (72" × 78")',
          priceDelta: 0,
        },
        {
          id: 'queen-size',
          label: 'Queen Size (60" × 78")',
          priceDelta: -6000,
        },
        {
          id: 'single-size',
          label: 'Single Size (36" × 78")',
          priceDelta: -16000,
        },
      ],
    },
    {
      id: 'storage',
      label: 'Storage',
      kind: 'price-pills',
      defaultOptionId: 'without-storage',
      includeInTitle: true,
      options: [
        {
          id: 'without-storage',
          label: 'Without Storage',
          priceDelta: 0,
        },
        {
          id: 'with-box-storage',
          label: 'With Box Storage',
          priceDelta: 7500,
        },
        {
          id: 'hydraulic-storage',
          label: 'Hydraulic Storage',
          priceDelta: 11000,
        },
      ],
    },
  ],

  'alora-upholstered-bed': [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      defaultOptionId: 'warm-teak',
      includeInTitle: true,
      options: [
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: IMAGES.posterBed,
        },
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: productUrl('customise/bed_upholstered.webp'),
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 2500,
          swatch: '#5E4232',
          image: productUrl('customise/bed_hero.webp'),
        },
      ],
    },
    {
      id: 'size',
      label: 'Size',
      kind: 'price-pills',
      defaultOptionId: 'king-size',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      options: [
        {
          id: 'king-size',
          label: 'King Size',
          priceDelta: 0,
        },
        {
          id: 'queen-size',
          label: 'Queen Size',
          priceDelta: -6000,
        },
      ],
    },
    {
      id: 'storage',
      label: 'Storage',
      kind: 'price-pills',
      defaultOptionId: 'without-storage',
      includeInTitle: true,
      options: [
        {
          id: 'without-storage',
          label: 'Without Storage',
          priceDelta: 0,
        },
        {
          id: 'drawer-storage',
          label: 'Drawer Storage',
          priceDelta: 8000,
        },
        {
          id: 'hydraulic-storage',
          label: 'Hydraulic Storage',
          priceDelta: 12000,
        },
      ],
    },
  ],

  'aether-latex-mattress': [
    {
      id: 'size',
      label: 'Size',
      kind: 'price-pills',
      defaultOptionId: 'king',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      options: [
        {
          id: 'king',
          label: 'King (72" × 78")',
          priceDelta: 0,
        },
        {
          id: 'queen',
          label: 'Queen (60" × 78")',
          priceDelta: -4500,
        },
        {
          id: 'single',
          label: 'Single (36" × 78")',
          priceDelta: -10500,
        },
      ],
    },
    {
      id: 'thickness',
      label: 'Thickness',
      kind: 'price-pills',
      defaultOptionId: '8-inch',
      includeInTitle: true,
      options: [
        {
          id: '6-inch',
          label: '6 Inch',
          priceDelta: -3500,
        },
        {
          id: '8-inch',
          label: '8 Inch (Standard)',
          priceDelta: 0,
        },
        {
          id: '10-inch',
          label: '10 Inch Extra-Plush',
          priceDelta: 6500,
        },
      ],
    },
    {
      id: 'comfort',
      label: 'Comfort Feel',
      kind: 'price-pills',
      defaultOptionId: 'medium-firm',
      options: [
        {
          id: 'medium-firm',
          label: 'Medium Firm',
          priceDelta: 0,
        },
        {
          id: 'orthopedic-firm',
          label: 'Orthopedic Firm',
          priceDelta: 1500,
        },
      ],
    },
  ],

  'nimbus-dining-set': [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      defaultOptionId: 'warm-teak',
      includeInTitle: true,
      options: [
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: IMAGES.diningSet,
        },
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: PRODUCT_ALT_IMAGES.nimbusAlt,
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 3000,
          swatch: '#5E4232',
          image: productUrl('customise/dining_rectangular.webp'),
        },
      ],
    },
    {
      id: 'size',
      label: 'Seating Capacity',
      kind: 'price-pills',
      defaultOptionId: '6-seater',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      options: [
        {
          id: '4-seater',
          label: '4 Seater',
          priceDelta: -16000,
        },
        {
          id: '6-seater',
          label: '6 Seater',
          priceDelta: 0,
        },
        {
          id: '8-seater',
          label: '8 Seater',
          priceDelta: 22000,
        },
      ],
    },
    {
      id: 'seating',
      label: 'Chair Configuration',
      kind: 'price-pills',
      defaultOptionId: 'all-cane-chairs',
      includeInTitle: true,
      options: [
        {
          id: 'all-cane-chairs',
          label: 'All Cane Chairs',
          priceDelta: 0,
        },
        {
          id: 'chairs-dining-bench',
          label: 'Chairs + Dining Bench',
          priceDelta: -4500,
        },
      ],
    },
  ],

  'amaira-cane-console': [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      defaultOptionId: 'natural-honey',
      includeInTitle: true,
      options: [
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: IMAGES.mediaConsole,
        },
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: PRODUCT_ALT_IMAGES.amairaAlt,
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 2000,
          swatch: '#5E4232',
          image: productUrl('customise/storage_crockery.webp'),
        },
      ],
    },
    {
      id: 'size',
      label: 'Size & Doors',
      kind: 'price-pills',
      defaultOptionId: '68-four-door',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      options: [
        {
          id: '54-three-door',
          label: '54" Three-Door',
          priceDelta: -7500,
        },
        {
          id: '68-four-door',
          label: '68" Four-Door',
          priceDelta: 0,
        },
      ],
    },
    {
      id: 'panel',
      label: 'Door Panel Style',
      kind: 'price-pills',
      defaultOptionId: 'ventilated-cane-panels',
      options: [
        {
          id: 'ventilated-cane-panels',
          label: 'Ventilated Cane Panels',
          priceDelta: 0,
        },
        {
          id: 'solid-wood-panels',
          label: 'Solid Wood Panels',
          priceDelta: -2000,
        },
      ],
    },
  ],

  'meera-sheesham-wardrobe': [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      defaultOptionId: 'natural-honey',
      includeInTitle: true,
      options: [
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: IMAGES.wardrobeStorage,
        },
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: productUrl('customise/storage_hero.webp'),
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 3000,
          swatch: '#5E4232',
          image: IMAGES.wardrobeStorage,
        },
      ],
    },
    {
      id: 'size',
      label: 'Doors & Width',
      kind: 'price-pills',
      defaultOptionId: '3-door',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      options: [
        {
          id: '2-door',
          label: '2-Door (42" W)',
          priceDelta: -16000,
        },
        {
          id: '3-door',
          label: '3-Door (60" W)',
          priceDelta: 0,
        },
        {
          id: '4-door',
          label: '4-Door (78" W)',
          priceDelta: 22000,
        },
      ],
    },
    {
      id: 'mirror',
      label: 'Mirror Option',
      kind: 'price-pills',
      defaultOptionId: 'without-mirror',
      includeInTitle: true,
      options: [
        {
          id: 'without-mirror',
          label: 'Without Mirror',
          priceDelta: 0,
        },
        {
          id: 'with-full-length-mirror',
          label: 'With Full-Length Mirror',
          priceDelta: 4500,
        },
      ],
    },
  ],
};
