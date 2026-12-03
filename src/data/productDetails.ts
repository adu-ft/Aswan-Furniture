import { productUrl } from '../lib/storage';
import { IMAGES } from './catalog';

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
  dimensionBlueprint: ProductDimensionBlueprint;
  craftPillars: { title: string; detail: string }[];
  specGroups: ProductSpecGroup[];
  careInstructions: string[];
  reviews: ProductReview[];
  qna: ProductQA[];
}

export const PRODUCT_EXTENDED_INFO: Record<string, ProductExtendedInfo> = {
  'zenvora-walnut-sofa': {
    sku: 'ASW-LIV-ZNV104',
    collectionName: 'Zenvora Architectural Living',
    rating: 4.8,
    ratingCount: 184,
    reviewCount: 34,
    ratingDistribution: [148, 26, 7, 2, 1],
    aspectRatings: [
      { label: 'Wood Quality', score: 4.9 },
      { label: 'Seating Comfort', score: 4.8 },
      { label: 'Finish Accuracy', score: 4.8 },
      { label: 'Delivery & Setup', score: 4.7 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Zenvora solid Indian walnut L-shape sofa with ivory bouclé cushions',
        image: IMAGES.sofaSet,
        type: 'photo',
      },
      {
        id: 'armrest-detail',
        label: 'Armrest & Weave',
        caption: 'Closer 3/4 view highlighting the sculpted walnut armrest and piped bouclé weave',
        image: PRODUCT_ALT_IMAGES.zenvoraAlt,
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Architectural measurements, seat height, and doorway clearance guide',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '104 in (264 cm)',
      depth: '66 in Chaise / 35 in Seat',
      height: '32 in (81 cm)',
      secondaryMetricLabel: 'Seat Height',
      secondaryMetricValue: '17.5 in (44.5 cm)',
      weight: '92 kg (2 modular sections)',
      doorwayClearance: 'Min. 30 in doorway / standard lift',
    },
    craftPillars: [
      {
        title: 'Kiln-Dried Indian Walnut',
        detail:
          'Seasoned to 10–12% moisture content in Jodhpur kilns to stay warp-free across coastal humidity and dry northern summers.',
      },
      {
        title: '40-Density HR Foam Core',
        detail:
          'Multi-layer high-resilience pocketed cushions wrapped in soft microfiber batting keep their crisp silhouette for years.',
      },
      {
        title: 'Removable Tailored Covers',
        detail:
          'Concealed YKK zippers on every seat and back cushion make seasonal dry-cleaning effortless without dismantling the frame.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'General',
        rows: [
          { label: 'Model / SKU', value: 'ASW-LIV-ZNV104' },
          { label: 'Seating Capacity', value: '5 Seater (L-Shape Chaise) / 3 Seater Linear' },
          { label: 'Primary Frame Material', value: '100% Solid Kiln-Dried Indian Walnut' },
          { label: 'Upholstery Fabric', value: '480 GSM Textured Ivory Bouclé (Stain-Repellent)' },
          { label: 'Country of Craft', value: 'Handcrafted in India (Jodhpur Atelier)' },
        ],
      },
      {
        groupTitle: 'Dimensions & Weight',
        rows: [
          { label: 'Overall Dimensions', value: '104" W × 66" D × 32" H' },
          { label: 'Seat Height', value: '17.5 inches' },
          { label: 'Seat Depth', value: '23.5 inches (Chaise: 54 inches)' },
          { label: 'Under-Frame Clearance', value: '6.5 inches (Robot-vacuum friendly)' },
          { label: 'Net Weight', value: '92 kg (delivered in 2 interlocking modules)' },
        ],
      },
      {
        groupTitle: 'Materials & Cushioning',
        rows: [
          { label: 'Cushion Core', value: '40-Density HR Foam + Soft Feather-Feel Topper' },
          { label: 'Suspension System', value: 'High-Tensile Elastic Webbing + Solid Slats' },
          { label: 'Surface Coating', value: 'Low-VOC Hand-Rubbed Satin Matte Natural Oil' },
          { label: 'Cushion Covers', value: 'Removable with Concealed Zippers' },
        ],
      },
      {
        groupTitle: 'Delivery, Assembly & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '18–21 Business Days (Made to Order)' },
          { label: 'Assembly', value: 'Complimentary White-Glove Installation Included' },
          { label: 'Structural Warranty', value: '3 Years on Solid Wood Frame & Joinery' },
        ],
      },
    ],
    careInstructions: [
      'Vacuum bouclé upholstery weekly with a soft brush nozzle to preserve loop texture.',
      'Blot accidental spills immediately with a clean damp white cloth; avoid rubbing or harsh bleach.',
      'Dust exposed walnut frame along the wood grain and nourish once a year with natural beeswax balm.',
      'Keep away from direct harsh afternoon sunlight and damp exterior walls.',
    ],
    reviews: [
      {
        id: 'rev-z1',
        author: 'Ananya Deshmukh',
        city: 'Pune',
        rating: 5,
        title: 'Museum-grade walnut joinery and surprisingly supportive cushions',
        body: 'We ordered the Right Chaise in Deep Walnut after receiving the complimentary wood swatch kit. The exposed wooden frame looks architectural from every angle—even from behind in our open-plan living room. The bouclé cushions are firm enough for long conversations yet genuinely cozy.',
        date: '14 Oct 2026',
        variantPurchased: 'Deep Walnut · Right Chaise (5-Seater)',
        helpfulCount: 19,
        verified: true,
      },
      {
        id: 'rev-z2',
        author: 'Rohan Malhotra',
        city: 'Gurugram',
        rating: 5,
        title: 'Delivered in two sections, assembled in 20 minutes',
        body: 'Was worried about fitting a 104-inch sofa into our apartment elevator, so the 2-module design was a lifesaver. Zero creaking, gorgeous grain consistency, and the installation crew removed every scrap of packaging.',
        date: '29 Sep 2026',
        variantPurchased: 'Warm Teak · Left Chaise (5-Seater)',
        helpfulCount: 12,
        verified: true,
      },
      {
        id: 'rev-z3',
        author: 'Meera Krishnan',
        city: 'Bengaluru',
        rating: 4,
        title: 'Beautiful craftsmanship, took 19 days to arrive',
        body: 'The sofa itself is a 5/5—every guest asks where we got it. Took the full 19 days for custom stain curing and delivery to Indiranagar, though the WhatsApp workshop photo updates before dispatch kept us completely reassured.',
        date: '08 Sep 2026',
        variantPurchased: 'Deep Walnut · 3-Seater Linear',
        helpfulCount: 7,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-z1',
        question: 'Can the chaise orientation be reversed later, or is it fixed?',
        answer:
          'The chaise frame is custom-built for either Left-Facing or Right-Facing orientation (as viewed standing in front of the sofa) so the mortise-and-tenon armrest sits seamlessly flush. You can choose your orientation before checkout or consult our designer if unsure.',
        askedBy: 'Siddharth V.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '11 Oct 2026',
      },
      {
        id: 'qa-z2',
        question: 'Is the ivory bouclé easy to maintain in a home with kids or pets?',
        answer:
          'Yes — we treat the 480 GSM bouclé with a PFAS-free stain-resistant finish, and every seat and back cover unzips cleanly for dry-cleaning. We can also customize the sofa in performance sage linen or terracotta weave via our Craft Your Product service.',
        askedBy: 'Neha Kapoor',
        answeredBy: 'Aswan Workshop Atelier',
        date: '02 Oct 2026',
      },
      {
        id: 'qa-z3',
        question: 'Will it fit inside a standard 6-passenger apartment lift?',
        answer:
          'Yes. The 5-seater L-shape ships in two balanced modular sections (approx. 66" and 38") with protective felt crating, engineered specifically to pass through standard Indian apartment lifts and 30-inch doorways.',
        askedBy: 'Vikramaditya R.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '19 Sep 2026',
      },
    ],
  },

  'kavi-teak-lounge-chair': {
    sku: 'ASW-LIV-KVI208',
    collectionName: 'Kavi Teak Lounge Series',
    rating: 4.9,
    ratingCount: 129,
    reviewCount: 24,
    ratingDistribution: [112, 13, 3, 1, 0],
    aspectRatings: [
      { label: 'Wood Quality', score: 4.9 },
      { label: 'Ergonomics', score: 4.9 },
      { label: 'Linen Texture', score: 4.8 },
      { label: 'Delivery & Setup', score: 4.9 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Kavi solid Burma-grade teak lounge chair with oatmeal linen cushions',
        image: IMAGES.heroLounge,
        type: 'photo',
      },
      {
        id: 'side-profile',
        label: 'Side Profile',
        caption: 'Closer side angle highlighting the angled teak frame, armrest joinery, and linen weave',
        image: PRODUCT_ALT_IMAGES.kaviAlt,
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Full chair footprint, backrest pitch, and optional footstool sizing',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '30 in (76 cm)',
      depth: '33 in (84 cm)',
      height: '31 in (79 cm)',
      secondaryMetricLabel: 'Seat Height',
      secondaryMetricValue: '16.5 in (42 cm)',
      weight: '19 kg (Ready-assembled)',
      doorwayClearance: 'Min. 28 in doorway (Arrives assembled)',
    },
    craftPillars: [
      {
        title: 'Burma-Grade Solid Teak',
        detail:
          'Rich natural teak oils protect against moisture while giving each sculpted armrest a warm golden patina that deepens gracefully.',
      },
      {
        title: '104° Reading Recline',
        detail:
          'Engineered seat pitch and contoured lumbar pillow cradle the lower back for hours of effortless reading or evening tea.',
      },
      {
        title: 'Arrives Ready to Place',
        detail:
          'Single-piece factory-glued mortise joinery requires zero assembly — unbox, place by a sunlit window, and unwind immediately.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'General',
        rows: [
          { label: 'Model / SKU', value: 'ASW-LIV-KVI208' },
          { label: 'Primary Timber', value: 'Solid Seasoned Burma-Grade Teak' },
          { label: 'Upholstery', value: '100% Heavyweight Cotton-Linen Blend (Oatmeal)' },
          { label: 'Included Accessory', value: 'Matching Botanical Sage Lumbar Cushion' },
        ],
      },
      {
        groupTitle: 'Dimensions & Weight',
        rows: [
          { label: 'Chair Dimensions', value: '30" W × 33" D × 31" H' },
          { label: 'Optional Footstool', value: '24" W × 18" D × 16" H' },
          { label: 'Seat Height', value: '16.5 inches' },
          { label: 'Weight Capacity', value: '140 kg static load tested' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '10–14 Business Days' },
          { label: 'Assembly', value: 'No Assembly Required (Pre-Assembled)' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Unzip and cold-wash linen covers on gentle cycle; line dry in shade to preserve natural drape.',
      'Wipe teak armrests with a dry microfiber cloth; re-oil every 12–18 months if placed near sunlit windows.',
      'Avoid standing moisture or placing hot mugs directly on bare timber arms.',
    ],
    reviews: [
      {
        id: 'rev-k1',
        author: 'Priya Subramanian',
        city: 'Chennai',
        rating: 5,
        title: 'My favourite reading corner in the whole house',
        body: 'The ergonomics are spot on—the slight recline paired with the footstool makes it impossible to get up once you sit down. The teak grain feels silky smooth to the touch with zero sharp corners.',
        date: '19 Oct 2026',
        variantPurchased: 'Warm Teak · Chair + Footstool Set',
        helpfulCount: 15,
        verified: true,
      },
      {
        id: 'rev-k2',
        author: 'Kabir Sengupta',
        city: 'Mumbai',
        rating: 5,
        title: 'Zero assembly, packed like an art piece',
        body: 'Arrived in Worli within 11 days wrapped in heavy cotton felt and timber crating. The breathable linen is a blessing in Mumbai humidity compared to faux leather accent chairs.',
        date: '04 Oct 2026',
        variantPurchased: 'Natural Honey · Single Lounge Chair',
        helpfulCount: 9,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-k1',
        question: 'Does the single lounge chair come with the sage lumbar pillow?',
        answer:
          'Yes, every Kavi Lounge Chair includes the matching botanical sage linen lumbar cushion at no extra cost.',
        askedBy: 'Aarti N.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '15 Oct 2026',
      },
      {
        id: 'qa-k2',
        question: 'Can this be used on a covered balcony or veranda?',
        answer:
          'Solid teak handles covered semi-outdoor balconies very well as long as it is sheltered from direct rain and harsh afternoon sun. Bring linen cushions indoors during monsoon showers.',
        askedBy: 'Devansh M.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '26 Sep 2026',
      },
    ],
  },

  'venzia-fluted-bed': {
    sku: 'ASW-BED-VNZ302',
    collectionName: 'Venzia Serene Bedroom',
    rating: 4.9,
    ratingCount: 216,
    reviewCount: 41,
    ratingDistribution: [185, 22, 6, 2, 1],
    aspectRatings: [
      { label: 'Timber & Fluting', score: 4.9 },
      { label: 'Noise-Free Frame', score: 4.9 },
      { label: 'Storage Mechanism', score: 4.8 },
      { label: 'Installation', score: 4.8 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Suite View',
        caption: 'Venzia vertically fluted solid Sheesham king platform bed',
        image: IMAGES.shopRoomBedroom,
        type: 'photo',
      },
      {
        id: 'fluting-detail',
        label: 'Fluting & Frame',
        caption: 'Closer corner perspective showing the hand-milled vertical fluting and tapered Sheesham legs',
        image: PRODUCT_ALT_IMAGES.venziaAlt,
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'King & Queen mattress compatibility, headboard height, and storage volume',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '78 in King / 66 in Queen',
      depth: '84 in Length (213 cm)',
      height: '44 in Headboard (112 cm)',
      secondaryMetricLabel: 'Platform Height',
      secondaryMetricValue: '13.5 in (Fits 6"–10" mattress)',
      weight: '108 kg (Solid Sheesham)',
      doorwayClearance: 'Flat-packed panels · Fits all lifts',
    },
    craftPillars: [
      {
        title: 'Hand-Milled Vertical Fluting',
        detail:
          'Every individual flute on the solid Sheesham headboard is routed and hand-sanded smooth—never pasted veneer or MDF strips.',
      },
      {
        title: 'Silent Interlocking Joinery',
        detail:
          'Heavy-gauge concealed steel corner brackets paired with solid timber centre beams eliminate creaks for decades of quiet rest.',
      },
      {
        title: 'German Hydraulic Lift Option',
        detail:
          'Optional hydraulic storage uses dual 125 kg gas struts for effortless one-hand lifting with full ventilated under-bed volume.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'General',
        rows: [
          { label: 'Model / SKU', value: 'ASW-BED-VNZ302' },
          { label: 'Wood Species', value: '100% Solid Kiln-Dried North Indian Sheesham' },
          { label: 'Headboard Style', value: 'Solid Timber Vertically Fluted Panel' },
          { label: 'Mattress Support', value: 'Breathable Solid Hardwood Slat Deck' },
        ],
      },
      {
        groupTitle: 'Dimensions & Compatibility',
        rows: [
          { label: 'King Frame Size', value: '78" W × 84" L × 44" H' },
          { label: 'Recommended Mattress (King)', value: '72" × 78" (6" to 10" thickness)' },
          { label: 'Recommended Mattress (Queen)', value: '60" × 78" (6" to 10" thickness)' },
          { label: 'Static Load Capacity', value: '350 kg evenly distributed' },
        ],
      },
      {
        groupTitle: 'Delivery, Assembly & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '14–18 Business Days' },
          { label: 'Installation', value: 'Free On-Site Carpenter Assembly Included' },
          { label: 'Warranty', value: '3-Year Structural & Joinery Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Wipe fluted headboard grooves gently with a dry soft bristle brush or microfiber duster.',
      'Re-tighten concealed bed-rail bolts once after the first 6 months as timber settles.',
      'Avoid dragging the bed across tiled or wooden floors; lift evenly when repositioning.',
    ],
    reviews: [
      {
        id: 'rev-v1',
        author: 'Shreya & Aditya Nair',
        city: 'Bengaluru',
        rating: 5,
        title: 'Zero creaking, true solid Sheesham throughout',
        body: 'We inspected the slats and headboard underside during assembly—not a single piece of engineered particle board anywhere. The hydraulic storage opens smoothly even with our heavy 8-inch natural latex mattress on top.',
        date: '21 Oct 2026',
        variantPurchased: 'Warm Teak · King — Hydraulic Storage',
        helpfulCount: 24,
        verified: true,
      },
      {
        id: 'rev-v2',
        author: 'Dr. Vivek Kulkarni',
        city: 'Hyderabad',
        rating: 5,
        title: 'Turns the bedroom into a calm boutique hotel suite',
        body: 'The vertical fluting catches morning light beautifully. Aswan carpenters arrived on schedule, fitted everything cleanly in 40 minutes, and levelled the frame properly on our marble floor.',
        date: '09 Oct 2026',
        variantPurchased: 'Deep Walnut · King (72" × 78") — No Storage',
        helpfulCount: 14,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-v1',
        question: 'Is a 10-inch orthopedic mattress compatible with the hydraulic storage option?',
        answer:
          'Yes! Our hydraulic bed uses heavy-duty 125 kg dual gas pistons calibrated to lift 6" to 10" orthopedic, memory foam, or natural latex mattresses comfortably.',
        askedBy: 'Kunal B.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '18 Oct 2026',
      },
      {
        id: 'qa-v2',
        question: 'Does the mattress come included with the bed?',
        answer:
          'The price covers the solid Sheesham bed frame, hardwood slat deck, and complimentary home assembly. Mattresses and matching Venzia nightstands can be added separately.',
        askedBy: 'Ritu Verma',
        answeredBy: 'Aswan Workshop Atelier',
        date: '05 Oct 2026',
      },
    ],
  },

  'amaira-cane-console': {
    sku: 'ASW-STR-AMR410',
    collectionName: 'Amaira Cane & Brass Storage',
    rating: 4.8,
    ratingCount: 94,
    reviewCount: 19,
    ratingDistribution: [77, 13, 3, 1, 0],
    aspectRatings: [
      { label: 'Cane Weaving', score: 4.9 },
      { label: 'Brass Hardware', score: 4.9 },
      { label: 'Storage Utility', score: 4.8 },
      { label: 'Finish Accuracy', score: 4.7 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Front View',
        caption: 'Amaira four-door solid Sheesham sideboard with woven rattan cane panels',
        image: IMAGES.mediaConsole,
        type: 'photo',
      },
      {
        id: 'interior-detail',
        label: 'Interior & Cane',
        caption: 'Closer 3/4 view with cane door ajar revealing the solid Sheesham interior shelf and brass knobs',
        image: PRODUCT_ALT_IMAGES.amairaAlt,
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Cabinet width, internal shelf spacing, and TV/bar top clearance',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '68 in (4-Door) / 54 in (3-Door)',
      depth: '17 in (43 cm)',
      height: '29 in (74 cm)',
      secondaryMetricLabel: 'Leg Clearance',
      secondaryMetricValue: '7 in (Easy sweeping below)',
      weight: '54 kg (Ready-assembled)',
      doorwayClearance: 'Arrives fully assembled · 22 in clearance',
    },
    craftPillars: [
      {
        title: 'Natural Assam Rattan Webbing',
        detail:
          'Tightly hand-woven octagonal cane allows airflow for dining crockery, glassware, and media electronics while letting remote signals pass through.',
      },
      {
        title: 'Solid Brushed Brass Pulls',
        detail:
          'Custom sand-cast solid brass handles paired with European soft-close concealed hinges for whisper-quiet door closure.',
      },
      {
        title: 'Dual Dining or Media Utility',
        detail:
          'Discrete rear ventilation & cable grommets let Amaira transition effortlessly from a dining crockery sideboard to a 65"–75" TV console.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'General',
        rows: [
          { label: 'Model / SKU', value: 'ASW-STR-AMR410' },
          { label: 'Materials', value: 'Solid Sheesham, Natural Rattan Cane & Solid Brass' },
          { label: 'Door Hinges', value: 'Soft-Close Concealed Stainless Hinges' },
          { label: 'Interior Shelves', value: '2 Adjustable Solid-Wood Shelves (3 Height Levels)' },
        ],
      },
      {
        groupTitle: 'Dimensions & Capacity',
        rows: [
          { label: 'Four-Door Size', value: '68" W × 17" D × 29" H (Supports TVs up to 75")' },
          { label: 'Three-Door Size', value: '54" W × 17" D × 29" H (Supports TVs up to 60")' },
          { label: 'Top Surface Load', value: '85 kg static load' },
          { label: 'Rear Cable Cutouts', value: '2 Concealed Circular Pass-Throughs' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '14–18 Business Days' },
          { label: 'Assembly', value: 'Arrives Ready-Assembled (Attach Legs Only)' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Dust natural rattan panels lightly with a soft dry brush; never soak cane webbing in water.',
      'Use coasters under wine bottles, hot serving bowls, or ceramic planters on the top deck.',
      'Wipe brushed brass pulls with a dry cotton cloth to maintain their warm satin finish.',
    ],
    reviews: [
      {
        id: 'rev-a1',
        author: 'Nandini Rao',
        city: 'Bengaluru',
        rating: 5,
        title: 'Looks bespoke and holds our entire dinnerware & bar setup',
        body: 'We use the 68-inch Natural Honey sideboard in our dining space. The soft-close doors feel remarkably solid, the cane is drum-tight with no loose strands, and the interior shelves easily fit tall wine glasses.',
        date: '16 Oct 2026',
        variantPurchased: 'Natural Honey · 68" Four-Door Sideboard',
        helpfulCount: 11,
        verified: true,
      },
      {
        id: 'rev-a2',
        author: 'Arjun Khanna',
        city: 'New Delhi',
        rating: 5,
        title: 'Perfect under our 65-inch TV — remotes work right through the cane!',
        body: 'Huge plus: our Apple TV and soundbar hub sit neatly inside the cabinet and never overheat because of the woven cane ventilation and rear cable ports.',
        date: '27 Sep 2026',
        variantPurchased: 'Warm Teak · 68" Four-Door Sideboard',
        helpfulCount: 8,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-a1',
        question: 'Are the interior shelves removable if I want to store tall bottles upright?',
        answer:
          'Yes, the shelves rest on solid brass support pins with three height positions and can be lifted out completely to accommodate tall decanters or barware.',
        askedBy: 'Tanvi S.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '10 Oct 2026',
      },
    ],
  },

  'nimbus-dining-set': {
    sku: 'ASW-DIN-NMB506',
    collectionName: 'Nimbus Dining Atelier',
    rating: 4.9,
    ratingCount: 158,
    reviewCount: 29,
    ratingDistribution: [137, 16, 4, 1, 0],
    aspectRatings: [
      { label: 'Teak Tabletop', score: 4.9 },
      { label: 'Chair Comfort', score: 4.9 },
      { label: 'Cane Craft', score: 4.8 },
      { label: 'Assembly Service', score: 4.9 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Complete Set',
        caption: 'Nimbus 6-seater solid Burma teak table with hand-caned dining chairs',
        image: IMAGES.diningSet,
        type: 'photo',
      },
      {
        id: 'chair-detail',
        label: 'Chair & Tabletop',
        caption: 'Closer view of the woven rattan cane backrest, eucalyptus linen seat, and beveled teak table edge',
        image: PRODUCT_ALT_IMAGES.nimbusAlt,
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Table footprint, knee clearance, and recommended dining room size',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '72 in Length (6-Seater)',
      depth: '36 in Width (91 cm)',
      height: '30 in Height (76 cm)',
      secondaryMetricLabel: 'Chair Seat Height',
      secondaryMetricValue: '18 in (45.7 cm)',
      weight: '112 kg (Table + 6 Chairs)',
      doorwayClearance: 'Tabletop & legs ship detached · Easy lift access',
    },
    craftPillars: [
      {
        title: 'Spill-Sealed Solid Teak Top',
        detail:
          'Finished with three coats of food-safe matte polyurethane oil that shrugs off hot chai rings, turmeric splashes, and daily family meals.',
      },
      {
        title: 'Breathable Cane Backrests',
        detail:
          'Curved solid teak frames inlaid with hand-woven cane keep your back cool through long festive dinners.',
      },
      {
        title: 'Eucalyptus Linen Seat Pads',
        detail:
          'High-density contoured cushions upholstered in stain-treated pale eucalyptus linen invite unhurried dining conversations.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'General',
        rows: [
          { label: 'Model / SKU', value: 'ASW-DIN-NMB506' },
          { label: 'Set Includes', value: '1 Solid Teak Table + 6 (or 4 / 8) Cane Chairs' },
          { label: 'Timber & Backrest', value: 'Solid Seasoned Teak & Handwoven Rattan Cane' },
          { label: 'Seat Upholstery', value: 'Stain-Treated Eucalyptus Cotton-Linen' },
        ],
      },
      {
        groupTitle: 'Dimensions',
        rows: [
          { label: '6-Seater Table', value: '72" L × 36" W × 30" H' },
          { label: '4-Seater Table', value: '54" L × 36" W × 30" H' },
          { label: '8-Seater Table', value: '90" L × 40" W × 30" H' },
          { label: 'Dining Chair', value: '19.5" W × 21" D × 32" H (Seat: 18" H)' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '16–20 Business Days' },
          { label: 'Assembly', value: 'Complimentary On-Site Assembly Included' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Wipe dining surface after meals with a softly dampened cotton cloth and pat dry immediately.',
      'Use trivets beneath piping hot cast-iron or pressure-cooker vessels directly off the stove.',
      'Avoid silicone sprays; nourish annually with a light matte wood conditioner.',
    ],
    reviews: [
      {
        id: 'rev-n1',
        author: 'Sandeep & Kavita Menon',
        city: 'Kochi',
        rating: 5,
        title: 'Feels heirloom-worthy — chairs are light yet rock-solid',
        body: 'The beveled edge on the teak table makes it look remarkably graceful even in a medium-sized dining room. Six adults sit comfortably with elbow room to spare, and the cane chairs feel super airy.',
        date: '18 Oct 2026',
        variantPurchased: 'Warm Teak · 6 Seater Complete Set',
        helpfulCount: 17,
        verified: true,
      },
      {
        id: 'rev-n2',
        author: 'Harshvardhan Joshi',
        city: 'Ahmedabad',
        rating: 5,
        title: 'Turmeric & curry wipe right off the matte seal',
        body: 'Was slightly hesitant about a matte finish for an Indian dining table, but the lacquer protection works brilliantly. Zero glossiness, looks totally natural, and cleans up in seconds.',
        date: '01 Oct 2026',
        variantPurchased: 'Natural Honey · 8 Seater Extended Set',
        helpfulCount: 13,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-n1',
        question: 'Can I replace two chairs with a matching solid teak dining bench?',
        answer:
          'Yes! Select "Craft Your Product" or mention it after ordering and we can swap two chairs for a 60-inch solid teak bench at no extra cost on the 6-seater set.',
        askedBy: 'Pooja M.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '14 Oct 2026',
      },
    ],
  },

  'aria-slatted-coffee-table': {
    sku: 'ASW-LIV-ARI112',
    collectionName: 'Aria Sculptural Accents',
    rating: 4.8,
    ratingCount: 112,
    reviewCount: 21,
    ratingDistribution: [94, 14, 3, 1, 0],
    aspectRatings: [
      { label: 'Build & Stability', score: 4.9 },
      { label: 'Wood Grain', score: 4.8 },
      { label: 'Safe Rounded Edge', score: 4.9 },
      { label: 'Delivery Speed', score: 4.8 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Aria round solid honey Sheesham center table with woven lower rattan shelf',
        image: IMAGES.coffeeTable,
        type: 'photo',
      },
      {
        id: 'grain-detail',
        label: 'Slats & Shelf',
        caption: 'Closer elevated view showcasing the rounded bullnose wood grain, curved slotted legs, and lower cane shelf',
        image: PRODUCT_ALT_IMAGES.ariaAlt,
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Diameter options, shelf height, and sofa pairing spacing',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '38 in Std / 44 in Large Dia',
      depth: '38 in Circular Footprint',
      height: '16 in (40.6 cm)',
      secondaryMetricLabel: 'Lower Shelf Clearance',
      secondaryMetricValue: '8.5 in vertical opening',
      weight: '24 kg (Ready-assembled)',
      doorwayClearance: 'Arrives fully assembled · Fits all doors',
    },
    craftPillars: [
      {
        title: 'Family-Safe Bullnose Edge',
        detail:
          'Every circular edge is softly radiused by hand, eliminating sharp corners in active family living rooms.',
      },
      {
        title: 'Airy Lower Cane Shelf',
        detail:
          'Hand-caned lower tier keeps remotes, magazines, and ceramic trays neatly organised while keeping the silhouette visually light.',
      },
      {
        title: 'Fast 7–10 Day Dispatch',
        detail:
          'Crafted in small studio batches and kept ready for final oil curing so it arrives pre-assembled within 10 days.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'General',
        rows: [
          { label: 'Model / SKU', value: 'ASW-LIV-ARI112' },
          { label: 'Materials', value: 'Solid North Indian Sheesham & Natural Rattan' },
          { label: 'Shape', value: 'Circular with Architectural Slatted Base' },
          { label: 'Assembly', value: 'Pre-Assembled (Ready Out of the Box)' },
        ],
      },
      {
        groupTitle: 'Dimensions & Load',
        rows: [
          { label: 'Standard Diameter', value: '38" Dia × 16" H' },
          { label: 'Large Lounge Diameter', value: '44" Dia × 16" H' },
          { label: 'Tabletop Load', value: '60 kg static load' },
          { label: 'Lower Shelf Load', value: '18 kg (ideal for books & trays)' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '7–10 Business Days' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Use coasters under chilled drinks or hot teapots to preserve the satin oil sheen.',
      'Wipe daily with a clean dry microfiber cloth following the wood grain.',
      'Avoid placing heavy metal objects directly on the woven rattan lower shelf.',
    ],
    reviews: [
      {
        id: 'rev-ar1',
        author: 'Ritika Banerjee',
        city: 'Kolkata',
        rating: 5,
        title: 'Zero sharp edges and arrived in just 8 days!',
        body: 'Bought the 38-inch Natural Honey table because we have a toddler running around. The rounded bullnose edge and sturdy circular base are completely wobble-free, and the lower cane shelf hides all our clutter beautifully.',
        date: '12 Oct 2026',
        variantPurchased: 'Natural Honey · 38" Diameter (Standard)',
        helpfulCount: 10,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-ar1',
        question: 'Which diameter works best with an L-shape sofa?',
        answer:
          'For 3-seater linear sofas we recommend the 38" Standard diameter; for spacious L-shape sectionals like the Zenvora 5-seater, the 44" Large Lounge diameter fills the central space proportionally.',
        askedBy: 'Mayank G.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '09 Oct 2026',
      },
    ],
  },
  'sienna-3-seater-sofa': {
    sku: 'ASW-LIV-SN301',
    collectionName: 'Sienna Tailored Living',
    rating: 4.9,
    ratingCount: 118,
    reviewCount: 22,
    ratingDistribution: [96, 17, 4, 1, 0],
    aspectRatings: [
      { label: 'Frame Stability', score: 4.9 },
      { label: 'Cushion Support', score: 4.8 },
      { label: 'Fabric Finish', score: 4.9 },
      { label: 'Delivery & Setup', score: 4.8 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Sienna 3-seater solid Sheesham sofa in oatmeal linen',
        image: IMAGES.siennaSofa,
        type: 'photo',
      },
      {
        id: 'detail',
        label: 'Upholstery & Frame',
        caption: 'Tailored armrests and pocketed back cushions',
        image: productUrl('customise/seating_3seater.webp'),
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Width, seat depth, and doorway clearance guide',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '84 in (213 cm)',
      depth: '34 in (86 cm)',
      height: '31 in (79 cm)',
      secondaryMetricLabel: 'Seat Height',
      secondaryMetricValue: '17.5 in (44.5 cm)',
      weight: '64 kg',
      doorwayClearance: 'Min. 28 in doorway / standard lift',
    },
    craftPillars: [
      {
        title: 'Seasoned Sheesham Chassis',
        detail: 'Kiln-dried hardwood frame engineered to stay squeak-free for decades.',
      },
      {
        title: 'Pocketed Cushion Core',
        detail: 'Multi-density foam wrapped in breathable batting for lasting loft.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'Materials & Frame',
        rows: [
          { label: 'Timber', value: 'Kiln-Dried North Indian Sheesham' },
          { label: 'Upholstery', value: 'Breathable Oatmeal Linen (420 GSM)' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '14–18 Business Days' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Vacuum weekly using a soft brush upholstery attachment.',
      'Spot clean linen covers with mild pH-neutral soap and cold water.',
    ],
    reviews: [
      {
        id: 'rev-sn1',
        author: 'Neha Deshmukh',
        city: 'Pune',
        rating: 5,
        title: 'Firm, supportive, and fits our apartment living room cleanly',
        body: 'The 84-inch 3-seater proportion is spot on for urban apartments, and the oatmeal linen stays cool even in humid weather.',
        date: '18 Nov 2026',
        variantPurchased: 'Warm Teak · 3-Seater (84" W)',
        helpfulCount: 11,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-sn1',
        question: 'Are the seat cushion covers removable?',
        answer: 'Yes, both seat and back cushion covers have concealed zippers for easy dry-cleaning.',
        askedBy: 'Rohan S.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '14 Nov 2026',
      },
    ],
  },
  'aether-latex-mattress': {
    sku: 'ASW-SLP-AET802',
    collectionName: 'Aether Sleep Atelier',
    rating: 4.9,
    ratingCount: 152,
    reviewCount: 29,
    ratingDistribution: [128, 19, 4, 1, 0],
    aspectRatings: [
      { label: 'Back Support', score: 4.9 },
      { label: 'Cooling Airflow', score: 4.9 },
      { label: 'Motion Isolation', score: 4.8 },
      { label: 'Cover Softness', score: 4.9 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Aether 7-zone natural latex orthopedic mattress',
        image: IMAGES.mattressCat,
        type: 'photo',
      },
      {
        id: 'bed-pair',
        label: 'On Platform Bed',
        caption: 'Designed for breathable solid-wood slat bed frames',
        image: IMAGES.shopRoomBedroom,
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'King & Queen thickness and sizing guide',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '72 in (King) / 60 in (Queen)',
      depth: '78 in (198 cm)',
      height: '8 in (20 cm) / 10 in Plush',
      secondaryMetricLabel: 'Firmness',
      secondaryMetricValue: 'Medium-Firm (7 / 10)',
      weight: '36 kg (King 8")',
      doorwayClearance: 'Delivered rolled & vacuum-sealed',
    },
    craftPillars: [
      {
        title: '7-Zone Pin-Core Latex',
        detail: 'Responsive natural rubber latex contours shoulders while supporting lumbar alignment.',
      },
      {
        title: 'Cool Organic Knit',
        detail: 'Breathable bamboo-cotton quilted cover dissipates heat overnight.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'Sleep Construction',
        rows: [
          { label: 'Comfort Layer', value: '100% Natural Pin-Core Latex' },
          { label: 'Support Core', value: 'High-Resilience Orthopedic Base Foam' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '5–7 Business Days' },
          { label: 'Warranty', value: '7-Year Sag-Free Core Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Rotate head-to-toe once every 4 months for even wear.',
      'Use a breathable waterproof mattress protector.',
    ],
    reviews: [
      {
        id: 'rev-ae1',
        author: 'Dr. Kavita Rao',
        city: 'Hyderabad',
        rating: 5,
        title: 'Zero morning stiffness since switching to Aether',
        body: 'Paired the King 8-inch mattress with our Venzia Sheesham bed. Noticeably cooler than memory foam and genuinely supportive.',
        date: '22 Nov 2026',
        variantPurchased: 'King (72" × 78" × 8")',
        helpfulCount: 16,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-ae1',
        question: 'Can this be used on slatted solid-wood platform beds?',
        answer: 'Yes, Aether is engineered specifically for slatted hardwood bed bases like our Venzia and Alora beds.',
        askedBy: 'Siddharth M.',
        answeredBy: 'Aswan Sleep Specialist',
        date: '19 Nov 2026',
      },
    ],
  },
  'tara-teak-study-desk': {
    sku: 'ASW-STD-TAR405',
    collectionName: 'Tara Home Office',
    rating: 4.8,
    ratingCount: 74,
    reviewCount: 14,
    ratingDistribution: [61, 10, 2, 1, 0],
    aspectRatings: [
      { label: 'Timber Finish', score: 4.9 },
      { label: 'Worktop Space', score: 4.8 },
      { label: 'Drawer Smoothness', score: 4.8 },
      { label: 'Stability', score: 4.9 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Tara solid Burma teak writing and study desk',
        image: IMAGES.studyDesk,
        type: 'photo',
      },
      {
        id: 'grain',
        label: 'Joinery Detail',
        caption: 'Slatted architectural detailing and satin teak polish',
        image: productUrl('customise/table_slatted.webp'),
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Legroom clearance and desktop footprint',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '54 in (137 cm)',
      depth: '26 in (66 cm)',
      height: '30 in (76 cm)',
      secondaryMetricLabel: 'Knee Clearance',
      secondaryMetricValue: '24.5 in (62 cm)',
      weight: '42 kg',
      doorwayClearance: 'Min. 26 in doorway (legs detach)',
    },
    craftPillars: [
      {
        title: 'Concealed Cable Trough',
        detail: 'Rear pass-through keeps monitor and laptop chargers neatly tucked away.',
      },
      {
        title: 'Soft-Close Stationery Bays',
        detail: 'Twin dovetailed drawers glide effortlessly on concealed steel channels.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'Materials & Hardware',
        rows: [
          { label: 'Timber', value: 'Burma-Grade Solid Teak' },
          { label: 'Drawers', value: '2 Soft-Close Telescopic Drawers' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '10–14 Business Days' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Use a desk mat under hot mugs or sharp writing instruments.',
      'Dust daily with a dry microfiber cloth along the grain.',
    ],
    reviews: [
      {
        id: 'rev-tr1',
        author: 'Arjun Malhotra',
        city: 'Bengaluru',
        rating: 5,
        title: 'Clean workspace without ugly dangling wires',
        body: 'Fits my 27-inch monitor and laptop side by side with zero wobble. The warm teak grain feels far better than engineered veneer desks.',
        date: '15 Nov 2026',
        variantPurchased: 'Warm Teak · 54" Study Desk',
        helpfulCount: 9,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-tr1',
        question: 'Can the desk width be customized to 48 inches?',
        answer: 'Yes, tap Custom Size or Custom Craft to request any length between 44" and 72".',
        askedBy: 'Meera K.',
        answeredBy: 'Aswan Workshop Atelier',
        date: '11 Nov 2026',
      },
    ],
  },
  'veranda-teak-balcony-set': {
    sku: 'ASW-OUT-VER209',
    collectionName: 'Veranda Outdoor Atelier',
    rating: 4.8,
    ratingCount: 68,
    reviewCount: 15,
    ratingDistribution: [56, 9, 2, 1, 0],
    aspectRatings: [
      { label: 'Weather Resistance', score: 4.9 },
      { label: 'Comfort', score: 4.8 },
      { label: 'Balcony Fit', score: 4.9 },
      { label: 'Build Quality', score: 4.8 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Veranda weather-sealed Burma teak outdoor balcony set',
        image: IMAGES.outdoorCat,
        type: 'photo',
      },
      {
        id: 'chair',
        label: 'Chair Ergonomics',
        caption: 'Relaxed reclined angle crafted in oil-rich teak',
        image: productUrl('customise/chair_sling.webp'),
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Compact balcony layout footprint',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '26 in Chair / 20 in Table',
      depth: '28 in Chair',
      height: '30 in Chair / 19 in Table',
      secondaryMetricLabel: 'Weather Rating',
      secondaryMetricValue: 'UV & Monsoon Sealed Teak',
      weight: '34 kg (3-piece set)',
      doorwayClearance: 'Fits standard apartment balconies',
    },
    craftPillars: [
      {
        title: 'Oil-Rich Burma Teak',
        detail: 'Naturally resists moisture, warping, and outdoor humidity.',
      },
      {
        title: 'Quick-Dry Cushions',
        detail: 'Reticulated outdoor foam drains moisture rapidly after rain.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'Materials & Finish',
        rows: [
          { label: 'Timber', value: 'Marine-Oiled Solid Burma Teak' },
          { label: 'Fabric', value: 'Water-Repellent Outdoor Linen' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '10–14 Business Days' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Re-apply natural teak oil once before monsoon season for deep golden luster.',
      'Store removable cushions indoors during heavy storms.',
    ],
    reviews: [
      {
        id: 'rev-vr1',
        author: 'Shreya Nair',
        city: 'Mumbai',
        rating: 5,
        title: 'Held up wonderfully on our sea-facing balcony',
        body: 'Compact enough for a 4-foot wide balcony and super comfortable for morning coffee.',
        date: '10 Nov 2026',
        variantPurchased: 'Warm Teak · 2 Chairs + Table Set',
        helpfulCount: 8,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-vr1',
        question: 'Can this stay in an open balcony during rain?',
        answer: 'Yes, the marine-sealed teak frame handles sun and rain; we recommend bringing cushions inside during heavy downpours.',
        askedBy: 'Vikram T.',
        answeredBy: 'Aswan Outdoor Team',
        date: '07 Nov 2026',
      },
    ],
  },
  'alora-upholstered-bed': {
    sku: 'ASW-BED-ALR511',
    collectionName: 'Alora Bedroom Atelier',
    rating: 4.9,
    ratingCount: 64,
    reviewCount: 12,
    ratingDistribution: [54, 8, 2, 0, 0],
    aspectRatings: [
      { label: 'Craftsmanship', score: 4.9 },
      { label: 'Headboard Comfort', score: 4.9 },
      { label: 'Noise-Free Joinery', score: 4.9 },
      { label: 'Delivery & Setup', score: 4.8 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Alora solid teak four-poster canopy bed',
        image: IMAGES.posterBed,
        type: 'photo',
      },
      {
        id: 'headboard',
        label: 'Upholstered Headboard',
        caption: 'Linen-cushioned headboard inset into solid teak framing',
        image: productUrl('customise/bed_upholstered.webp'),
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Canopy post height and mattress clearance',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '78 in (King) / 66 in (Queen)',
      depth: '84 in (213 cm)',
      height: '78 in Canopy',
      secondaryMetricLabel: 'Recommended Mattress',
      secondaryMetricValue: '72" × 78" × 8"–10"',
      weight: '118 kg',
      doorwayClearance: 'Flat-packed canopy rails assemble in-room',
    },
    craftPillars: [
      {
        title: 'Architectural Canopy Posts',
        detail: 'Clean chamfered teak posts frame the bedroom without feeling heavy.',
      },
      {
        title: 'Silent Brass Hardware',
        detail: 'Precision interlocking corner brackets eliminate creaks.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'Materials & Construction',
        rows: [
          { label: 'Timber', value: 'Solid Burma-Grade Teak' },
          { label: 'Headboard', value: 'Removable Ivory Linen Cushion' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '18–22 Business Days' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Wipe timber posts with a dry cotton cloth.',
      'Spot clean linen headboard panels gently.',
    ],
    reviews: [
      {
        id: 'rev-al1',
        author: 'Priya Menon',
        city: 'Kochi',
        rating: 5,
        title: 'Statement piece that still feels light and airy',
        body: 'The tapered canopy rails fit our 9.5-foot ceiling effortlessly, and the cushioned headboard is super comfortable for reading.',
        date: '05 Nov 2026',
        variantPurchased: 'Warm Teak · King (72" × 78")',
        helpfulCount: 7,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-al1',
        question: 'What ceiling height is needed for the Alora bed?',
        answer: 'The canopy height is 78 inches (6.5 ft), so it comfortably clears standard 9-foot or higher ceilings.',
        askedBy: 'Nikhil B.',
        answeredBy: 'Aswan Bedroom Atelier',
        date: '02 Nov 2026',
      },
    ],
  },
  'meera-sheesham-wardrobe': {
    sku: 'ASW-STR-MER614',
    collectionName: 'Meera Solid-Wood Storage',
    rating: 4.8,
    ratingCount: 83,
    reviewCount: 16,
    ratingDistribution: [69, 11, 2, 1, 0],
    aspectRatings: [
      { label: 'Storage Capacity', score: 4.9 },
      { label: 'Door Alignment', score: 4.8 },
      { label: 'Wood Grain', score: 4.9 },
      { label: 'Assembly', score: 4.8 },
    ],
    gallery: [
      {
        id: 'studio',
        label: 'Full View',
        caption: 'Meera 3-door solid Sheesham wardrobe with brass pulls',
        image: IMAGES.wardrobeStorage,
        type: 'photo',
      },
      {
        id: 'sideboard',
        label: 'Matching Grain',
        caption: 'Satin-finished Sheesham timber and brushed brass hardware',
        image: productUrl('customise/storage_hero.webp'),
        type: 'photo',
      },
      {
        id: 'blueprint',
        label: 'Dimensions',
        caption: 'Internal shelving bays and hanging height',
        type: 'blueprint',
      },
    ],
    dimensionBlueprint: {
      width: '60 in (152 cm)',
      depth: '22 in (56 cm)',
      height: '82 in (208 cm)',
      secondaryMetricLabel: 'Hanging Drop',
      secondaryMetricValue: '50 in full-length rail',
      weight: '138 kg',
      doorwayClearance: 'Assembled on-site by our carpentry team',
    },
    craftPillars: [
      {
        title: 'Solid Timber Panels',
        detail: 'Built without particleboard so shelves never bow under heavy folded stacks.',
      },
      {
        title: 'European Soft-Close Hardware',
        detail: 'Doors and bottom drawers close quietly with brushed brass handles.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'Materials & Storage',
        rows: [
          { label: 'Timber', value: 'Kiln-Dried Solid Sheesham' },
          { label: 'Configuration', value: '3 Doors + 2 Lower Drawers + Locker' },
        ],
      },
      {
        groupTitle: 'Delivery & Warranty',
        rows: [
          { label: 'Delivery Timeline', value: '18–21 Business Days' },
          { label: 'Warranty', value: '3-Year Structural Timber Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Keep away from damp walls with a 1-inch rear air gap.',
      'Wipe brass handles with a soft dry cloth.',
    ],
    reviews: [
      {
        id: 'rev-mr1',
        author: 'Sandeep Kulkarni',
        city: 'Hyderabad',
        rating: 5,
        title: 'Massive storage and solid timber through and through',
        body: 'The carpenter team assembled it cleanly in 45 minutes. Shelves feel rock solid and the brass handles elevate the whole bedroom.',
        date: '20 Nov 2026',
        variantPurchased: 'Natural Honey · 3-Door Wardrobe',
        helpfulCount: 12,
        verified: true,
      },
    ],
    qna: [
      {
        id: 'qa-mr1',
        question: 'Can it fit through narrow apartment staircases?',
        answer: 'Yes, the wardrobe arrives in modular solid-wood sections and is assembled inside your bedroom by our team.',
        askedBy: 'Anjali P.',
        answeredBy: 'Aswan Storage Atelier',
        date: '16 Nov 2026',
      },
    ],
  },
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
