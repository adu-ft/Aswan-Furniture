import { productUrl } from '../lib/storage';
import { BATCH2_PRODUCT_EXTENDED_INFO } from './catalogueBatch2';
import { IMAGES } from './catalog';
import { NEW_PRODUCT_EXTENDED_INFO } from './newCatalogueProducts';

export const PRODUCT_ALT_IMAGES = {
  zenvoraAlt: productUrl('images/zenvora_alt_detail_1796065908993.webp'),
  kaviAlt: productUrl('images/kavi_alt_detail_1796065915137.webp'),
  venziaAlt: productUrl('images/venzia_alt_detail_1796065920602.webp'),
  amairaAlt: productUrl('images/amaira_alt_detail_1796065914064.webp'),
  nimbusAlt: productUrl('images/nimbus_alt_detail_1796065915493.webp'),
  ariaAlt: productUrl('images/aria_alt_detail_1796065915911.webp'),
} as const;

export interface ProductGallerySlide {
  id: string;
  label: string;
  caption: string;
  image?: string;
  type: 'photo' | 'blueprint';
}

export interface ProductSpecGroup {
  groupTitle: string;
  rows: { label: string; value: string }[];
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  variantPurchased: string;
  helpfulCount: number;
  verified: boolean;
}

export interface ProductQA {
  id: string;
  question: string;
  answer: string;
  askedBy: string;
  answeredBy: string;
  date: string;
}

export interface ProductDimensionBlueprint {
  width: string;
  depth: string;
  height: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  weight: string;
  doorwayClearance: string;
}

export interface ProductExtendedInfo {
  sku: string;
  collectionName: string;
  rating: number;
  ratingCount: number;
  reviewCount: number;
  ratingDistribution: [number, number, number, number, number]; // [5★, 4★, 3★, 2★, 1★]
  aspectRatings: { label: string; score: number }[];
  gallery: ProductGallerySlide[];
  variantGalleries?: Record<string, ProductGallerySlide[]>;
  dimensionBlueprint: ProductDimensionBlueprint;
  craftPillars: { title: string; detail: string }[];
  specGroups: ProductSpecGroup[];
  careInstructions: string[];
  reviews: ProductReview[];
  qna: ProductQA[];
}

export const PRODUCT_EXTENDED_INFO: Record<string, ProductExtendedInfo> = {
  ...NEW_PRODUCT_EXTENDED_INFO,
  ...BATCH2_PRODUCT_EXTENDED_INFO,
};

export function getEstimatedDeliveryInfo(pincode: string, leadTime: string): {
  city: string;
  dateLabel: string;
  serviceNote: string;
} {
  const prefix = pincode.slice(0, 2);
  const cityMap: Record<string, string> = {
    '11': 'New Delhi NCR',
    '12': 'Gurugram & Haryana',
    '20': 'Noida & Ghaziabad',
    '30': 'Jaipur',
    '34': 'Jodhpur',
    '38': 'Ahmedabad',
    '40': 'Mumbai',
    '41': 'Pune',
    '50': 'Hyderabad',
    '56': 'Bengaluru',
    '60': 'Chennai',
    '68': 'Kochi',
    '70': 'Kolkata',
  };

  const city = cityMap[prefix] || `PIN ${pincode}`;
  const match = leadTime.match(/(\d+)/g);
  const maxDays = match ? Number(match[match.length - 1]) : 14;
  const target = new Date();
  target.setDate(target.getDate() + maxDays);

  const dateLabel = target.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  const isMetro = Boolean(cityMap[prefix]);
  const serviceNote = isMetro
    ? 'Scheduled white-glove delivery & room-of-choice installation'
    : 'Dedicated insured furniture fleet delivery with protective crating';

  return { city, dateLabel, serviceNote };
}
