import { productUrl } from '../lib/storage';
import { IMAGES } from './catalog';
import { PRODUCT_ALT_IMAGES } from './productDetails';
import type { ProductVariantGroup } from './productVariants';

/**
 * Category-specific variant configurator definitions for Living, Study & Balcony pieces.
 */
export const LIVING_VARIANTS: Record<string, ProductVariantGroup[]> = {
  'zenvora-walnut-sofa': [
    {
      id: 'upholstery',
      label: 'Upholstery & Fabric',
      kind: 'visual-cards',
      includeInTitle: true,
      defaultOptionId: 'ivory-boucle',
      options: [
        {
          id: 'ivory-boucle',
          label: 'Ivory Bouclé',
          priceDelta: 0,
          swatch: '#EDE8DC',
          image: IMAGES.sofaSet,
          subGroup: 'Plain Fabric',
        },
        {
          id: 'botanical-sage',
          label: 'Botanical Sage',
          priceDelta: 0,
          swatch: '#6B7D6A',
          image: PRODUCT_ALT_IMAGES.zenvoraAlt,
          subGroup: 'Plain Fabric',
        },
        {
          id: 'warm-sand',
          label: 'Warm Sand',
          priceDelta: -3000,
          swatch: '#CBBBA4',
          image: productUrl('customise/config_sectional.webp'),
          subGroup: 'Plain Fabric',
        },
        {
          id: 'ginger-terracotta',
          label: 'Ginger Terracotta',
          priceDelta: 3000,
          swatch: '#A86444',
          image: productUrl('customise/upholstery_fabric.webp'),
          subGroup: 'Plain Fabric',
        },
        {
          id: 'iris-slate-blue',
          label: 'Iris Slate Blue',
          priceDelta: 2000,
          swatch: '#3E5673',
          image: productUrl('customise/config_corner.webp'),
          subGroup: 'Plain Fabric',
        },
        {
          id: 'forest-emerald',
          label: 'Forest Emerald',
          priceDelta: 6000,
          swatch: '#244237',
          image: productUrl('customise/config_regular.webp'),
          subGroup: 'Premium Velvet',
        },
        {
          id: 'graphite-grey',
          label: 'Graphite Grey',
          priceDelta: 4000,
          swatch: '#4B4E52',
          image: productUrl('customise/hero_sofa_lineup.webp'),
          subGroup: 'Premium Velvet',
        },
        {
          id: 'dusty-rose',
          label: 'Dusty Rose',
          priceDelta: 4000,
          swatch: '#C4837E',
          image: productUrl('customise/upholstery_leatherette.webp'),
          subGroup: 'Premium Velvet',
        },
      ],
    },
    {
      id: 'finish',
      label: 'Wood Frame Finish',
      kind: 'visual-cards',
      includeInTitle: false,
      defaultOptionId: 'deep-walnut',
      options: [
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 0,
          swatch: '#5E4232',
          image: IMAGES.sofaSet,
        },
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: PRODUCT_ALT_IMAGES.zenvoraAlt,
        },
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 2000,
          swatch: '#B38554',
          image: IMAGES.sofaSet,
        },
      ],
    },
    {
      id: 'orientation',
      label: 'Orientation & Size',
      kind: 'price-pills',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      defaultOptionId: 'left-align-5-seater',
      options: [
        {
          id: 'left-align-5-seater',
          label: 'Left Align (5-Seater)',
          priceDelta: 0,
        },
        {
          id: 'right-align-5-seater',
          label: 'Right Align (5-Seater)',
          priceDelta: 0,
        },
        {
          id: '3-seater-linear',
          label: '3-Seater Linear',
          priceDelta: -18000,
        },
      ],
    },
  ],

  'sienna-3-seater-sofa': [
    {
      id: 'upholstery',
      label: 'Upholstery & Color',
      kind: 'visual-cards',
      includeInTitle: true,
      defaultOptionId: 'oatmeal-linen',
      options: [
        {
          id: 'oatmeal-linen',
          label: 'Oatmeal Linen',
          priceDelta: 0,
          swatch: '#E5DDD0',
          image: IMAGES.siennaSofa,
          subGroup: 'Plain Fabric',
        },
        {
          id: 'jade-ivory',
          label: 'Jade Ivory',
          priceDelta: 0,
          swatch: '#D8DFD5',
          image: productUrl('customise/seating_3seater.webp'),
          subGroup: 'Plain Fabric',
        },
        {
          id: 'sage-green',
          label: 'Sage Green',
          priceDelta: 1500,
          swatch: '#6B7D6A',
          image: productUrl('customise/upholstery_fabric.webp'),
          subGroup: 'Plain Fabric',
        },
        {
          id: 'graphite-grey',
          label: 'Graphite Grey',
          priceDelta: 3500,
          swatch: '#4B4E52',
          image: productUrl('customise/silhouette_sienna.webp'),
          subGroup: 'Premium Velvet',
        },
        {
          id: 'amber-rust',
          label: 'Amber Rust',
          priceDelta: 3500,
          swatch: '#A85D3B',
          image: productUrl('customise/upholstery_leather.webp'),
          subGroup: 'Premium Velvet',
        },
      ],
    },
    {
      id: 'finish',
      label: 'Wood Finish',
      kind: 'visual-cards',
      defaultOptionId: 'warm-teak',
      options: [
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: IMAGES.siennaSofa,
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 1500,
          swatch: '#5E4232',
          image: productUrl('customise/seating_3seater.webp'),
        },
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: productUrl('customise/seating_2seater.webp'),
        },
      ],
    },
    {
      id: 'size',
      label: 'Seating Size',
      kind: 'price-pills',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      defaultOptionId: '3-seater-84',
      options: [
        {
          id: '3-seater-84',
          label: '3-Seater (84" W)',
          priceDelta: 0,
        },
        {
          id: '2-seater-loveseat-62',
          label: '2-Seater Loveseat (62" W)',
          priceDelta: -11000,
        },
        {
          id: '3-1-1-sofa-set',
          label: '3+1+1 Sofa Set',
          priceDelta: 26000,
        },
      ],
    },
  ],

  'kavi-teak-lounge-chair': [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      includeInTitle: true,
      defaultOptionId: 'warm-teak',
      options: [
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: IMAGES.heroLounge,
        },
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: PRODUCT_ALT_IMAGES.kaviAlt,
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 1500,
          swatch: '#5E4232',
          image: productUrl('customise/chair_hero.webp'),
        },
      ],
    },
    {
      id: 'upholstery',
      label: 'Cushion Fabric',
      kind: 'visual-cards',
      defaultOptionId: 'oatmeal-linen',
      options: [
        {
          id: 'oatmeal-linen',
          label: 'Oatmeal Linen',
          priceDelta: 0,
          swatch: '#E5DDD0',
          image: IMAGES.heroLounge,
        },
        {
          id: 'sage-cotton',
          label: 'Sage Cotton',
          priceDelta: 1000,
          swatch: '#6B7D6A',
          image: productUrl('customise/chair_sage_armchair.webp'),
        },
        {
          id: 'warm-boucle',
          label: 'Warm Bouclé',
          priceDelta: 2000,
          swatch: '#EDE8DC',
          image: productUrl('customise/chair_wingback.webp'),
        },
      ],
    },
    {
      id: 'configuration',
      label: 'Configuration',
      kind: 'price-pills',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      defaultOptionId: 'single-lounge-chair',
      options: [
        {
          id: 'single-lounge-chair',
          label: 'Single Lounge Chair',
          priceDelta: 0,
        },
        {
          id: 'chair-footstool-set',
          label: 'Chair + Footstool Set',
          priceDelta: 8500,
        },
      ],
    },
  ],

  'aria-slatted-coffee-table': [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      includeInTitle: true,
      defaultOptionId: 'natural-honey',
      options: [
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: IMAGES.coffeeTable,
        },
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: PRODUCT_ALT_IMAGES.ariaAlt,
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 1000,
          swatch: '#5E4232',
          image: productUrl('customise/table_slatted.webp'),
        },
      ],
    },
    {
      id: 'size',
      label: 'Size',
      kind: 'price-pills',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      defaultOptionId: '38-diameter-standard',
      options: [
        {
          id: '38-diameter-standard',
          label: '38" Diameter (Standard)',
          priceDelta: 0,
        },
        {
          id: '44-diameter-large',
          label: '44" Diameter (Large)',
          priceDelta: 4500,
        },
      ],
    },
    {
      id: 'shelf',
      label: 'Lower Shelf',
      kind: 'price-pills',
      defaultOptionId: 'woven-rattan-shelf',
      options: [
        {
          id: 'woven-rattan-shelf',
          label: 'Woven Rattan Shelf',
          priceDelta: 0,
        },
        {
          id: 'solid-wood-shelf',
          label: 'Solid Wood Shelf',
          priceDelta: -1500,
        },
      ],
    },
  ],

  'tara-teak-study-desk': [
    {
      id: 'finish',
      label: 'Color & Finishes',
      kind: 'visual-cards',
      includeInTitle: true,
      defaultOptionId: 'warm-teak',
      options: [
        {
          id: 'warm-teak',
          label: 'Warm Teak',
          priceDelta: 0,
          swatch: '#8E623D',
          image: IMAGES.studyDesk,
        },
        {
          id: 'natural-honey',
          label: 'Natural Honey',
          priceDelta: 0,
          swatch: '#B38554',
          image: productUrl('customise/table_slatted.webp'),
        },
        {
          id: 'deep-walnut',
          label: 'Deep Walnut',
          priceDelta: 1500,
          swatch: '#5E4232',
          image: productUrl('customise/table_pedestal.webp'),
        },
      ],
    },
    {
      id: 'size',
      label: 'Desk Width',
      kind: 'price-pills',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      defaultOptionId: '54-standard',
      options: [
        {
          id: '48-compact',
          label: '48" Compact',
          priceDelta: -3500,
        },
        {
          id: '54-standard',
          label: '54" Standard',
          priceDelta: 0,
        },
        {
          id: '64-executive',
          label: '64" Executive',
          priceDelta: 5500,
        },
      ],
    },
    {
      id: 'storage',
      label: 'Storage Option',
      kind: 'price-pills',
      includeInTitle: true,
      defaultOptionId: '2-stationery-drawers',
      options: [
        {
          id: '2-stationery-drawers',
          label: '2 Stationery Drawers',
          priceDelta: 0,
        },
        {
          id: 'side-file-pedestal',
          label: 'With Side File Pedestal',
          priceDelta: 7500,
        },
      ],
    },
  ],

  'veranda-teak-balcony-set': [
    {
      id: 'finish',
      label: 'Wood & Cushion Shade',
      kind: 'visual-cards',
      includeInTitle: true,
      defaultOptionId: 'warm-teak-oatmeal',
      options: [
        {
          id: 'warm-teak-oatmeal',
          label: 'Warm Teak · Oatmeal',
          priceDelta: 0,
          swatch: '#8E623D',
          image: IMAGES.outdoorCat,
        },
        {
          id: 'natural-honey-sage',
          label: 'Natural Honey · Sage',
          priceDelta: 1000,
          swatch: '#B38554',
          image: productUrl('customise/chair_sling.webp'),
        },
        {
          id: 'teak-terracotta',
          label: 'Teak · Terracotta',
          priceDelta: 1500,
          swatch: '#A86444',
          image: productUrl('customise/chair_ottoman.webp'),
        },
      ],
    },
    {
      id: 'size',
      label: 'Set Configuration',
      kind: 'price-pills',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      defaultOptionId: '2-chairs-round-table',
      options: [
        {
          id: '2-chairs-round-table',
          label: '2 Chairs + Round Table',
          priceDelta: 0,
        },
        {
          id: '4-chairs-bistro-table',
          label: '4 Chairs + Bistro Table',
          priceDelta: 18000,
        },
      ],
    },
  ],
};
