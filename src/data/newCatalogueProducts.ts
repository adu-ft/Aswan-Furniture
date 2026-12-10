import { productUrl } from '../lib/storage';
import type { CuratedTab, Product, WoodFinishOption } from './catalog';
import type { ProductExtendedInfo, ProductGallerySlide } from './productDetails';
import type { ProductVariantGroup, ProductVariantOption } from './productVariants';

interface GalleryAngleSpec {
  id: string;
  label: string;
  caption: string;
  file: string;
}

interface VariantColorSpec {
  id: string;
  label: string;
  swatch: string;
  priceDelta: number;
  imageFile: string;
  subGroup?: string;
}

interface NewBedSeed {
  id: string;
  sku: string;
  collectionName: string;
  name: string;
  wood: string;
  upholsterySpec: string;
  frameSpec: string;
  legSpec: string;
  price: number;
  compareAtPrice: number;
  tag?: Product['tag'];
  dimensions: string;
  width: string;
  depth: string;
  height: string;
  weight: string;
  subcategories: string[];
  description: string;
  highlights: [string, string, string];
  baseFolder: string;
  angles: GalleryAngleSpec[];
  extraColorVariant?: {
    defaultOptionId: string;
    altOptionId: string;
    angles: GalleryAngleSpec[];
  };
  colorVariants: VariantColorSpec[];
  defaultStorageId?: 'without-storage' | 'with-box-storage' | 'hydraulic-storage';
  rating: number;
  ratingCount: number;
  reviewCount: number;
  reviewerName: string;
  reviewerCity: string;
  reviewTitle: string;
  reviewBody: string;
}

interface NewSofaSeed {
  id: string;
  sku: string;
  collectionName: string;
  name: string;
  wood: string;
  upholsterySpec: string;
  frameSpec: string;
  legSpec: string;
  seatingType: 'sectional' | 'sofa-set' | '3-seater';
  price: number;
  compareAtPrice: number;
  tag?: Product['tag'];
  dimensions: string;
  width: string;
  depth: string;
  height: string;
  seatHeight: string;
  weight: string;
  doorwayClearance: string;
  subcategories: string[];
  description: string;
  highlights: [string, string, string];
  baseFolder: string;
  angles: GalleryAngleSpec[];
  extraColorVariant?: {
    defaultOptionId: string;
    altOptionId: string;
    angles: GalleryAngleSpec[];
  };
  colorVariants: VariantColorSpec[];
  configOptions: { id: string; label: string; priceDelta: number }[];
  defaultConfigId: string;
  rating: number;
  ratingCount: number;
  reviewCount: number;
  reviewerName: string;
  reviewerCity: string;
  reviewTitle: string;
  reviewBody: string;
}

const BED_SEEDS: NewBedSeed[] = [
  {
    id: 'azura-navy-wing-bed',
    sku: 'ASW-BED-AZR201',
    collectionName: 'Azura Royal Bedroom',
    name: 'Azura Midnight Navy Layered-Arch Upholstered Bed',
    wood: 'Midnight Navy Performance Velvet & Seasoned Sheesham Frame',
    upholsterySpec: '360 GSM Matte Navy Performance Velvet',
    frameSpec: 'Kiln-Dried Solid Sheesham & Hardwood Slats',
    legSpec: 'Upholstered Cylindrical Bun Feet & Recessed Gold Ferrules',
    price: 58999,
    compareAtPrice: 79999,
    tag: 'Best Seller',
    dimensions: '78" W × 85" L × 48" H (King)',
    width: '78 in (King)',
    depth: '85 in',
    height: '48 in (Headboard)',
    weight: '96 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Defined by a triple-stepped arched border headboard in deep midnight navy performance velvet, built over a kiln-dried solid Sheesham deck with softly padded rails.',
    highlights: [
      'Triple-tiered sculpted headboard border with high-density acoustic foam',
      'Seasoned solid Sheesham perimeter joinery engineered for zero squeak',
      'Compatible with box storage or pneumatic hydraulic lift upgrade',
    ],
    baseFolder: 'catalogue/azura-navy-wing-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: '3/4 front studio profile in midnight navy velvet', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Low-clearance side silhouette and cushioned side rails', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Styled in a contemporary master bedroom suite', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'fabric', label: 'Weave Closeup', caption: 'Textured sapphire-navy weave along the layered border', file: '04_headboard_fabric_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Overhead perspective showing mattress deck depth', file: '05_high_angle_perspective_view.webp' },
      { id: 'leg-close', label: 'Base Trim', caption: 'Mitered navy corner wrap for barefoot comfort', file: '06_footboard_leg_detail_closeup.webp' },
    ],
    colorVariants: [
      { id: 'midnight-navy', label: 'Midnight Navy', swatch: '#1E3A5F', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'room-navy', label: 'Sapphire Velvet (Suite View)', swatch: '#294973', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.9,
    ratingCount: 112,
    reviewCount: 24,
    reviewerName: 'Rohan Malhotra',
    reviewerCity: 'Gurugram',
    reviewTitle: 'Rich navy velvet with rock-solid frame stability',
    reviewBody: 'The layered headboard anchors the whole master bedroom. Zero creaking and the velvet cleans effortlessly with a soft brush.',
  },
  {
    id: 'noora-scallop-petal-bed',
    sku: 'ASW-BED-NRA202',
    collectionName: 'Noora Atelier Bedroom',
    name: 'Noora Scalloped Petal & Diamond-Quilt Velvet Bed',
    wood: 'Warm Taupe Velvet & Solid Teak Frame',
    upholsterySpec: 'Plush Champagne-Taupe Cotton Velvet with Diamond Center',
    frameSpec: 'Kiln-Dried Burma-Grade Teak Perimeter',
    legSpec: 'Brushed Brass Tapered Feet',
    price: 64999,
    compareAtPrice: 87999,
    tag: 'New Launch',
    dimensions: '79" W × 85" L × 50" H (King)',
    width: '79 in (King)',
    depth: '85 in',
    height: '50 in (Headboard)',
    weight: '98 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Sculptural shell-petal headboard and matching scalloped footboard flanking a hand-quilted diamond center inlay, elevated on slim brushed-brass legs.',
    highlights: [
      'Hand-contoured five-petal headboard silhouette with diamond center panel',
      'Matching sculpted scalloped footboard creates a bespoke suite centerpiece',
      'Solid teak slatted deck resting on matte brass hardware feet',
    ],
    baseFolder: 'catalogue/noora-scallop-petal-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Full petal headboard and matching quilted footboard', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Sculpted rail flow and brass leg elevation', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Warm taupe velvet paired with soft ivory bedding', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'quilt', label: 'Petal & Diamond', caption: 'Diamond-quilted center petal and piped scalloped ear closeup', file: '04_headboard_quilting_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Symmetrical high angle showing petal depth and brass feet', file: '05_high_angle_perspective_view.webp' },
      { id: 'gold-leg', label: 'Brass Foot & Petal', caption: 'Scalloped footboard flutes atop brushed brass tapered leg', file: '06_footboard_gold_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'warm-taupe', label: 'Warm Taupe', swatch: '#B39F91', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'champagne-taupe', label: 'Taupe Suite View', swatch: '#C2B0A3', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.8,
    ratingCount: 64,
    reviewCount: 15,
    reviewerName: 'Neha Agarwal',
    reviewerCity: 'Mumbai',
    reviewTitle: 'Statement headboard that looks custom boutique-made',
    reviewBody: 'The brass legs and scalloped diamond quilting look even finer in natural sunlight than in photos.',
  },
  {
    id: 'serena-channel-bed',
    sku: 'ASW-BED-SRN203',
    collectionName: 'Serena Linear Bedroom',
    name: 'Serena Vertical Channel-Tufted Upholstered Bed',
    wood: 'Soft Suede Velvet & Seasoned Sheesham Frame',
    upholsterySpec: 'Vertical Channel-Tufted Velvet (Sand Beige / Terracotta Suede)',
    frameSpec: 'Seasoned Solid Sheesham & Steel Corner Brackets',
    legSpec: 'Matte Black Angled Steel Stiletto Legs',
    price: 53999,
    compareAtPrice: 72999,
    tag: 'Most Popular',
    dimensions: '77" W × 84" L × 47" H (King)',
    width: '77 in (King)',
    depth: '84 in',
    height: '47 in (Headboard)',
    weight: '89 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds', 'Single Beds'],
    description:
      'Uniform vertical channel fluting wraps smoothly from the tall rounded headboard down the cushioned footboard, lifted cleanly off the floor on matte black angled legs for robotic vacuum clearance.',
    highlights: [
      'Continuous wraparound vertical channel fluting across headboard and footboard',
      '6-inch high matte black legs make under-bed sweeping effortless',
      'Available in two curated tones: Warm Sand Beige and Terracotta Suede',
    ],
    baseFolder: 'catalogue/serena-channel-bed',
    angles: [
      { id: 'hero', label: 'Sand Front', caption: 'Serena bed in Warm Sand channel velvet', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Crisp linear channel side rail with high clearance', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Sand Suite', caption: 'Styled in a minimalist oak and linen bedroom', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'tufting', label: 'Channel Detail', caption: 'Plump individual stitched vertical pleats', file: '04_headboard_channel_tufting_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Wraparound rounded footboard geometry', file: '05_high_angle_perspective_view.webp' },
      { id: 'legs', label: 'Matte Legs', caption: 'Powder-coated angled black steel corner legs', file: '06_footboard_matte_black_leg_detail.webp' },
    ],
    extraColorVariant: {
      defaultOptionId: 'warm-sand',
      altOptionId: 'terracotta-suede',
      angles: [
        { id: 'terracotta-hero', label: 'Terracotta Front', caption: 'Terracotta Suede edition with matching channel footboard', file: 'terracotta/01_main_hero_3_4_angle_white_bg.webp' },
        { id: 'terracotta-side', label: 'Terracotta Side', caption: 'Terracotta Suede side rail elevation', file: 'terracotta/02_side_profile_white_bg.webp' },
        { id: 'terracotta-room', label: 'Terracotta Suite', caption: 'Terracotta Suede edition in warm sunlit bedroom', file: 'terracotta/03_lifestyle_bedroom_view.webp' },
        { id: 'terracotta-tufting', label: 'Terracotta Pleats', caption: 'Deep rust channel stitching closeup', file: 'terracotta/04_headboard_channel_tufting_closeup.webp' },
        { id: 'terracotta-perspective', label: 'Terracotta Angle', caption: 'Terracotta Suede overhead deck angle', file: 'terracotta/05_high_angle_perspective_view.webp' },
        { id: 'terracotta-legs', label: 'Terracotta Leg', caption: 'Terracotta corner wrap and black steel foot', file: 'terracotta/06_footboard_matte_black_leg_detail.webp' },
      ],
    },
    colorVariants: [
      { id: 'warm-sand', label: 'Warm Sand', swatch: '#C6B9AA', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'terracotta-suede', label: 'Terracotta Suede', swatch: '#A6522E', priceDelta: 1500, imageFile: 'terracotta/01_main_hero_3_4_angle_white_bg.webp' },
    ],
    rating: 4.9,
    ratingCount: 146,
    reviewCount: 29,
    reviewerName: 'Ananya Deshmukh',
    reviewerCity: 'Pune',
    reviewTitle: 'Airy under-bed clearance and gorgeous channel stitching',
    reviewBody: 'We picked the Terracotta Suede shade and it warms up the entire room. Our robot vacuum glides right underneath with zero trouble.',
  },
  {
    id: 'kora-channel-storage-bed',
    sku: 'ASW-BED-KRA205',
    collectionName: 'Kora Storage Atelier',
    name: 'Kora Oatmeal Channel Hydraulic Storage Bed',
    wood: 'Oatmeal Heavy-Weave Linen & Solid Sheesham Storage Box',
    upholsterySpec: 'Oatmeal Heavyweight Chenille-Linen',
    frameSpec: 'Full-Depth Kiln-Dried Sheesham Hydraulic Box Chassis',
    legSpec: 'Floor-Flush Recessed Glides',
    price: 63999,
    compareAtPrice: 84999,
    tag: 'Best Seller',
    dimensions: '77" W × 85" L × 48" H (King)',
    width: '77 in (King)',
    depth: '85 in',
    height: '48 in (Headboard)',
    weight: '112 kg',
    subcategories: ['Hydraulic Storage Beds', 'Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Designed specifically for high-capacity bedroom organization, combining full vertical channel upholstery across headboard and plinth base with effortless dual-piston hydraulic storage.',
    highlights: [
      'Full floor-resting channel-tufted plinth conceals deep winter-bedding storage',
      'Smooth twin gas-strut hydraulic lift mechanism rated for easy single-hand opening',
      'Dust-free sealed base keeps luggage, quilts, and linens protected year-round',
    ],
    baseFolder: 'catalogue/kora-channel-storage-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Kora oatmeal storage bed with floor-flush channel plinth', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Full-height channel-tufted side box enclosure', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Minimalist serene bedroom styling in oatmeal tones', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'tufting', label: 'Channel Closeup', caption: 'Dense oatmeal weave across vertical headboard ribs', file: '04_headboard_channel_tufting_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Seamless chamfered storage box alignment', file: '05_high_angle_perspective_view.webp' },
      { id: 'storage-base', label: 'Storage Plinth', caption: 'Floor-flush upholstered storage box corner finish', file: '06_footboard_storage_base_detail.webp' },
    ],
    colorVariants: [
      { id: 'oatmeal-cream', label: 'Oatmeal Cream', swatch: '#D8CFC2', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'warm-linen', label: 'Warm Linen (Suite)', swatch: '#CABFB0', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    defaultStorageId: 'hydraulic-storage',
    rating: 4.9,
    ratingCount: 98,
    reviewCount: 21,
    reviewerName: 'Siddharth Nair',
    reviewerCity: 'Bengaluru',
    reviewTitle: 'So much storage without looking bulky',
    reviewBody: 'Most storage beds look boxy, but the vertical flutes all around the bottom frame hide the storage cavity completely.',
  },
  {
    id: 'milo-bubble-tufted-bed',
    sku: 'ASW-BED-MLO206',
    collectionName: 'Milo Modular Bedroom',
    name: 'Milo Mocha Cloud Bubble-Tufted Platform Bed',
    wood: 'Warm Mocha Velvet & Solid Hardwood Frame',
    upholsterySpec: 'Deep Grid Bubble-Tufted Matte Velvet',
    frameSpec: 'Kiln-Dried Seasoned Hardwood & Teak Internal Ribs',
    legSpec: 'Concealed Hardwood Recessed Plinth',
    price: 67999,
    compareAtPrice: 89999,
    tag: 'New Launch',
    dimensions: '82" W × 88" L × 46" H (King)',
    width: '82 in (King)',
    depth: '88 in',
    height: '46 in (Headboard)',
    weight: '104 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds', 'Hydraulic Storage Beds'],
    description:
      'Generously scaled European grid-tufted cushions form a cloud-soft headboard and wraparound bumper rails, ideal for relaxed evening reading and barefoot lounging.',
    highlights: [
      'Hand-pulled deep grid bubble quilting packed with multi-density cloud foam',
      '360-degree cushioned perimeter prevents stubbed shins and corners',
      'Warm mocha taupe matte velvet resists daily pilling and fading',
    ],
    baseFolder: 'catalogue/milo-bubble-tufted-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Bold grid-tufted bubble silhouette in warm mocha', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Cushioned wraparound grid side profile', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Architectural luxury bedroom mood in earthy taupe', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'bubble', label: 'Bubble Tufting', caption: 'Deep pocket-tufted grid blocks with crisp seams', file: '04_headboard_bubble_tufting_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Generous cushioned deck border', file: '05_high_angle_perspective_view.webp' },
      { id: 'corner', label: 'Corner Grid', caption: 'Padded rounded corner wrap at the footboard', file: '06_footboard_corner_detail.webp' },
    ],
    colorVariants: [
      { id: 'mocha-latte', label: 'Mocha Latte', swatch: '#A29285', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'espresso-taupe', label: 'Espresso Taupe (Suite)', swatch: '#857569', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.8,
    ratingCount: 73,
    reviewCount: 18,
    reviewerName: 'Meera Kapoor',
    reviewerCity: 'New Delhi',
    reviewTitle: 'Feels like a boutique Milanese hotel bed',
    reviewBody: 'The padded bumper rails all around are wonderful for our toddler and the headboard feels remarkably supportive.',
  },
  {
    id: 'elena-boucle-curve-bed',
    sku: 'ASW-BED-ELN207',
    collectionName: 'Elena Bouclé Collection',
    name: 'Elena Ivory Bouclé Soft-Arch Platform Bed',
    wood: 'Ivory Loop Bouclé & Seasoned Teak Chassis',
    upholsterySpec: '440 GSM Pebble-Weave Ivory Bouclé',
    frameSpec: 'Solid Seasoned Burma Teak & Birch Slat Platform',
    legSpec: 'Low-Profile Matte Hardwood Glides',
    price: 59999,
    compareAtPrice: 79999,
    tag: 'Most Popular',
    dimensions: '79" W × 86" L × 43" H (King)',
    width: '79 in (King)',
    depth: '86 in',
    height: '43 in (Headboard)',
    weight: '94 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Wrapped cleanly in tactile ivory pebble bouclé with soft waterfall corners and an organically arched headboard that brings calm Japandi minimalism into the bedroom.',
    highlights: [
      'Subtle asymmetric soft-shoulder headboard curve in heavy-duty ivory bouclé',
      'Plush wrapped platform rails with rounded corners for effortless movement',
      'Breathable slatted timber base engineered for latex & hybrid mattresses',
    ],
    baseFolder: 'catalogue/elena-boucle-curve-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Curved minimalist silhouette in tactile ivory bouclé', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Sleek waterfall side rail curve', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Calm cream and linen bedroom styling', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'boucle', label: 'Bouclé Texture', caption: 'Macro view of knotted ivory bouclé loops', file: '04_headboard_boucle_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Smooth wraparound base geometry', file: '05_high_angle_perspective_view.webp' },
      { id: 'corner', label: 'Rounded Corner', caption: 'Padded footboard corner over low wood feet', file: '06_footboard_corner_detail.webp' },
    ],
    colorVariants: [
      { id: 'ivory-boucle', label: 'Ivory Bouclé', swatch: '#ECE7DD', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'pearl-linen', label: 'Pearl Suite View', swatch: '#DFD9CE', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.9,
    ratingCount: 89,
    reviewCount: 19,
    reviewerName: 'Kavya Menon',
    reviewerCity: 'Hyderabad',
    reviewTitle: 'So peaceful and refined',
    reviewBody: 'The bouclé texture looks rich without feeling loud. Assembly team finished in under 30 minutes.',
  },
  {
    id: 'vedant-piped-wingback-bed',
    sku: 'ASW-BED-VDT208',
    collectionName: 'Vedant Tailored Bedroom',
    name: 'Vedant Slate Blue Piped Wingback Upholstered Bed',
    wood: 'Powder Slate Twill & Solid Sheesham Frame',
    upholsterySpec: 'Matte Slate Twill Weave with Contrast Flange Piping',
    frameSpec: 'Kiln-Dried Solid Sheesham Perimeter',
    legSpec: 'Matte Black Tapered Steel Corner Legs',
    price: 55999,
    compareAtPrice: 74999,
    dimensions: '78" W × 85" L × 46" H (King)',
    width: '78 in (King)',
    depth: '85 in',
    height: '46 in (Headboard)',
    weight: '88 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Clean architectural wingback bed accented by bespoke corded piping around its tapered ears, floating lightly above the floor on matte black angled steel legs.',
    highlights: [
      'Cradled wingback side ears gently frame reading pillows and bedside lamps',
      'Tailored corded seam piping along headboard contours and corner seams',
      'High-clearance black metal legs ensure open airflow under the mattress deck',
    ],
    baseFolder: 'catalogue/vedant-piped-wingback-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Powder slate wingback frame with corded piping', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Floating platform rails on matte black steel legs', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Crisp navy-and-slate coastal modern bedroom', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'piping', label: 'Piped Wingback', caption: 'Crisp welt piping along the angled wing ear', file: '04_headboard_piping_wingback_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Recessed slat bedframe profile', file: '05_high_angle_perspective_view.webp' },
      { id: 'legs', label: 'Corner Steel Leg', caption: 'Flush mitered rail joint on black steel leg', file: '06_footboard_matte_black_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'powder-slate', label: 'Powder Slate Blue', swatch: '#6F7E94', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'coastal-slate', label: 'Slate Suite View', swatch: '#5B6A80', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.8,
    ratingCount: 58,
    reviewCount: 12,
    reviewerName: 'Arjun Subramanian',
    reviewerCity: 'Chennai',
    reviewTitle: 'Crisp tailoring and cool slate tone',
    reviewBody: 'Fits cleanly in a compact bedroom without feeling heavy visually because of the slim steel legs.',
  },
  {
    id: 'aranya-moss-brass-bed',
    sku: 'ASW-BED-ARY209',
    collectionName: 'Aranya Brass & Velvet',
    name: 'Aranya Olive Moss Ribbed Velvet & Brass Inlay Bed',
    wood: 'Olive Moss Velvet & Deep Walnut Solid Feet',
    upholsterySpec: 'Plush Olive Moss Velvet with Horizontal Brass Inlay Strip',
    frameSpec: 'Kiln-Dried Solid Indian Walnut & Hardwood Chassis',
    legSpec: 'Wide Espresso Walnut Block Feet',
    price: 62999,
    compareAtPrice: 83999,
    tag: 'Most Popular',
    dimensions: '79" W × 86" L × 46" H (King)',
    width: '79 in (King)',
    depth: '86 in',
    height: '46 in (Headboard)',
    weight: '95 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Botanical olive moss velvet meets an inset brushed-brass horizontal bar bisecting crisp vertical flutes along the curved headboard, anchored on solid espresso walnut block legs.',
    highlights: [
      'Inset satin-brass accent strip highlights bespoke fluted velvet paneling',
      'Solid Indian walnut block legs stained dark espresso for grounded contrast',
      'Botanical moss shade pairs effortlessly with cane and teak nightstands',
    ],
    baseFolder: 'catalogue/aranya-moss-brass-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Olive moss velvet bed with brushed brass headboard bar', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Low tailored side rail resting on espresso block legs', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Styled in an earthy olive and warm oak bedroom', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'brass-bar', label: 'Brass & Flutes', caption: 'Horizontal brushed brass bar recessed into ribbed velvet', file: '04_headboard_ribbed_velvet_gold_bar_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Generous padded perimeter and deck geometry', file: '05_high_angle_perspective_view.webp' },
      { id: 'espresso-leg', label: 'Walnut Foot', caption: 'Low-slung espresso solid walnut corner leg', file: '06_footboard_corner_espresso_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'olive-moss', label: 'Olive Moss Velvet', swatch: '#525A34', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'forest-olive', label: 'Olive Suite View', swatch: '#424929', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.9,
    ratingCount: 84,
    reviewCount: 19,
    reviewerName: 'Divya Krishnan',
    reviewerCity: 'Bengaluru',
    reviewTitle: 'The olive velvet and brass line is stunning',
    reviewBody: 'Rich earthy green that shifts nicely between day and warm evening bedside lighting.',
  },
  {
    id: 'cora-chesterfield-diamond-bed',
    sku: 'ASW-BED-CRA210',
    collectionName: 'Cora Heritage Tufted',
    name: 'Cora Blush Coral Diamond Chesterfield Tufted Bed',
    wood: 'Coral Rose Velvet & Solid Teak Frame',
    upholsterySpec: 'Deep Button-Tufted Diamond Chesterfield Velvet',
    frameSpec: 'Kiln-Dried Burma-Grade Teak Chassis',
    legSpec: 'Brushed Brass Cylindrical Corner Legs',
    price: 66999,
    compareAtPrice: 88999,
    dimensions: '79" W × 86" L × 52" H (King)',
    width: '79 in (King)',
    depth: '86 in',
    height: '52 in (Headboard)',
    weight: '101 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Tall jewel-toned blush coral velvet bed adorned with deep hand-pulled diamond Chesterfield button tufting across both the grand headboard and footboard.',
    highlights: [
      'Deep artisan hand-tied button pleats across 52-inch tall headboard and footboard',
      'Brushed gold cylindrical legs lend regal poise to soft coral velvet',
      'Heavy-gauge teak frame engineered for zero creaking over decades',
    ],
    baseFolder: 'catalogue/cora-chesterfield-diamond-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Blush coral diamond-tufted Chesterfield bed', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Full diamond-tufted side rail continuation', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Bright luxury suite styling in warm coral tones', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'diamond', label: 'Diamond Tufting', caption: 'Precision-pleated fabric button diamonds', file: '04_headboard_diamond_tufting_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Overhead view of tall tufted headboard & footboard', file: '05_high_angle_perspective_view.webp' },
      { id: 'corner', label: 'Gold Leg Corner', caption: 'Tufted wrap corner over brushed brass foot', file: '06_footboard_corner_detail.webp' },
    ],
    colorVariants: [
      { id: 'blush-coral', label: 'Blush Coral Velvet', swatch: '#DA7E72', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'coral-suite', label: 'Coral Suite View', swatch: '#C96F63', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.8,
    ratingCount: 62,
    reviewCount: 14,
    reviewerName: 'Pooja Sharma',
    reviewerCity: 'Jaipur',
    reviewTitle: 'Grand Chesterfield presence with plush padding',
    reviewBody: 'Bought for our guest suite and every visitor compliments the diamond tufting on both headboard and footboard.',
  },
  {
    id: 'kiara-geometric-brass-bed',
    sku: 'ASW-BED-KRA211',
    collectionName: 'Kiara Champagne Series',
    name: 'Kiara Champagne Geometric Quilted Brass-Frame Bed',
    wood: 'Champagne Velvet & Brushed Gold Steel-Trimmed Teak Chassis',
    upholsterySpec: 'Geometric Honeycomb Quilted Velvet with Gold PVD Borders',
    frameSpec: 'Seasoned Burma Teak Core with PVD Brass Vertical Trim',
    legSpec: 'Continuous Gold Trim Wrap Pillars',
    price: 69999,
    compareAtPrice: 92999,
    tag: 'New Launch',
    dimensions: '80" W × 86" L × 52" H (King)',
    width: '80 in (King)',
    depth: '86 in',
    height: '52 in (Headboard)',
    weight: '105 kg',
    subcategories: ['Hydraulic Storage Beds', 'Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Crisp honeycomb-geometric quilting stitched over champagne cream velvet, framed by brushed PVD titanium-gold side pillars from headboard crown to floor-flush footboard.',
    highlights: [
      'Tarnish-resistant brushed gold PVD trim borders headboard and footboard',
      'Architectural honeycomb quilting padded with resilient memory quilting foam',
      'Floor-flush skirt easily upgrades to box or hydraulic lift storage',
    ],
    baseFolder: 'catalogue/kiara-geometric-brass-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Champagne honeycomb bed framed in brushed gold pillars', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Gold vertical side pillar edge and upholstered apron', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Luminous champagne suite with warm indirect sconces', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'inlay', label: 'Hex & Gold Inlay', caption: 'Crisp stitched geometric cells alongside gold PVD edge', file: '04_headboard_geometric_gold_inlay_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Clean low-profile deck enclosed by quilted rails', file: '05_high_angle_perspective_view.webp' },
      { id: 'corner', label: 'Footboard Corner', caption: 'Mitered geometric quilting wrapped cleanly to floor', file: '06_footboard_corner_detail.webp' },
    ],
    colorVariants: [
      { id: 'champagne-cream', label: 'Champagne Cream', swatch: '#E7DEC8', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'champagne-suite', label: 'Warm Champagne Suite', swatch: '#D8CDB3', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.9,
    ratingCount: 68,
    reviewCount: 16,
    reviewerName: 'Vikramaditya Rao',
    reviewerCity: 'Hyderabad',
    reviewTitle: 'Refined gold PVD detailing without looking flashy',
    reviewBody: 'The champagne velvet and thin brass vertical columns pair remarkably well with our beige marble flooring.',
  },
  {
    id: 'samrat-terracotta-clasp-bed',
    sku: 'ASW-BED-SMT212',
    collectionName: 'Samrat Signature Heritage',
    name: 'Samrat Burnt Rust Diamond-Quilt & Brass Clasp Bed',
    wood: 'Burnt Rust Suede Velvet & Solid Walnut Structure',
    upholsterySpec: 'Tri-Panel Fluted Wing & Diamond Center Velvet with Brass Crown Clasp',
    frameSpec: 'Kiln-Dried Solid Indian Walnut & Reinforced Center Beam',
    legSpec: 'Plinth-Supported Gold Trim Corners',
    price: 71999,
    compareAtPrice: 95999,
    dimensions: '81" W × 86" L × 52" H (King)',
    width: '81 in (King)',
    depth: '86 in',
    height: '52 in (Headboard)',
    weight: '108 kg',
    subcategories: ['Hydraulic Storage Beds', 'Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Regal three-zone architectural headboard featuring a fine diamond-quilted center crowned by a signature gold clasp, framed by fluted wings and brushed brass side pillars.',
    highlights: [
      'Signature gold crown medallion and dual fluted + diamond-quilted headboard zones',
      'Matching dual-textured footboard echoes the headboard craft at the foot of the bed',
      'Built over heavy Indian walnut structural rails suited for hydraulic storage',
    ],
    baseFolder: 'catalogue/samrat-terracotta-clasp-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Burnt rust velvet tri-panel bed with brass crown detail', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Brushed brass side edge along full plinth profile', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Grand terracotta bedroom ambience with warm brass sconces', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'clasp', label: 'Crown & Quilt', caption: 'Gold medallion clasp above diamond suede stitching', file: '04_headboard_quilting_gold_clasp_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Balanced architectural footboard & wing proportions', file: '05_high_angle_perspective_view.webp' },
      { id: 'corner', label: 'Footboard Wrap', caption: 'Diagonal diamond corners meeting vertical center flutes', file: '06_footboard_corner_detail.webp' },
    ],
    colorVariants: [
      { id: 'burnt-rust', label: 'Burnt Rust Suede', swatch: '#A24B2D', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'terracotta-suite', label: 'Rust Suite View', swatch: '#8D3D23', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.9,
    ratingCount: 54,
    reviewCount: 13,
    reviewerName: 'Rajeshwari Singhania',
    reviewerCity: 'Kolkata',
    reviewTitle: 'Heritage luxury with exquisite brasswork',
    reviewBody: 'Makes a commanding centerpiece in a high-ceiling bedroom. Craftsmanship around the gold clasp is super clean.',
  },
  {
    id: 'ira-channel-wingback-bed',
    sku: 'ASW-BED-IRA213',
    collectionName: 'Ira Urban Wingback',
    name: 'Ira Stone Beige Channel Wingback Upholstered Bed',
    wood: 'Stone Beige Linen-Blend & Solid Sheesham Frame',
    upholsterySpec: 'Tall Wingback Vertical Channels in Stone Linen',
    frameSpec: 'Seasoned Solid Sheesham Perimeter & Slat System',
    legSpec: 'Walnut-Stained Block Timber Feet',
    price: 57999,
    compareAtPrice: 76999,
    tag: 'Most Popular',
    dimensions: '79" W × 85" L × 52" H (King)',
    width: '79 in (King)',
    depth: '85 in',
    height: '52 in (Headboard)',
    weight: '93 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'High-backed cocooning wingback ears enclose vertical upholstered channels tailored in breathable stone-beige linen, supported by low-profile walnut timber feet.',
    highlights: [
      'Generous angled side wings block bedside drafts and hold pillows securely',
      'Breathable textured stone-beige fabric suits all Indian climates',
      'Discreet walnut timber block legs complement natural wood bedrooms',
    ],
    baseFolder: 'catalogue/ira-channel-wingback-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Ira tall channel wingback bed in stone-beige linen', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Swept wing profile flowing down the upholstered side rail', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Styled with warm woven throw and neutral drapery', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'wingback', label: 'Wingback Detail', caption: 'Vertical fluted upholstery tucked inside wing curve', file: '04_headboard_channel_wingback_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Tall headboard envelope and clean platform deck', file: '05_high_angle_perspective_view.webp' },
      { id: 'wood-leg', label: 'Wood Foot Detail', caption: 'Tapered dark wood block leg at the footboard corner', file: '06_footboard_corner_wood_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'stone-beige', label: 'Stone Beige Linen', swatch: '#D2C6B5', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'oat-stone', label: 'Oatmeal Suite View', swatch: '#C0B4A2', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.8,
    ratingCount: 91,
    reviewCount: 20,
    reviewerName: 'Pranav Joshi',
    reviewerCity: 'Ahmedabad',
    reviewTitle: 'Tall comfortable backrest for late-night reading',
    reviewBody: 'The tall wings give great side support when propped up with a book, and the beige fabric hides dust surprisingly well.',
  },
  {
    id: 'ruha-arched-wingback-bed',
    sku: 'ASW-BED-RHA214',
    collectionName: 'Ruha Arch Collection',
    name: 'Ruha Cocoa Mocha Arched Channel Wingback Bed',
    wood: 'Cocoa Velvet & Seasoned Solid Walnut Chassis',
    upholsterySpec: 'Arched Dome Channel-Tufted Velvet Wingback',
    frameSpec: 'Kiln-Dried Solid Walnut Joinery',
    legSpec: 'Dark Stained Timber Corner Blocks',
    price: 61999,
    compareAtPrice: 82999,
    dimensions: '79" W × 85" L × 52" H (King)',
    width: '79 in (King)',
    depth: '85 in',
    height: '52 in (Headboard)',
    weight: '96 kg',
    subcategories: ['Hydraulic Storage Beds', 'Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'Graceful dome-arched silhouette in velvety cocoa mocha featuring tailored vertical channels tucked neatly within softly curved wingback sides.',
    highlights: [
      'Signature arched dome crown softens tall bedroom walls cleanly',
      'Micro-suede velvet pile shifts subtly with ambient evening lighting',
      'Clean low-profile walnut corner blocks anchor the upholstered base',
    ],
    baseFolder: 'catalogue/ruha-arched-wingback-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Cocoa mocha arched wingback bed with vertical channels', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Sweeping arch wing flowing seamlessly into base frame', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Moody cocoa palette in a warm neutral suite', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'arched', label: 'Arched Channel', caption: 'Curved arch stitch line along channel tops', file: '04_headboard_arched_channel_wingback_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Deep wingback curve and uniform slat foundation', file: '05_high_angle_perspective_view.webp' },
      { id: 'base', label: 'Base Corner', caption: 'Clean upholstered lower apron over dark timber block', file: '06_footboard_corner_base_detail.webp' },
    ],
    colorVariants: [
      { id: 'cocoa-mocha', label: 'Cocoa Mocha Velvet', swatch: '#7A5B4B', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'espresso-mocha', label: 'Mocha Suite View', swatch: '#65493B', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.9,
    ratingCount: 66,
    reviewCount: 15,
    reviewerName: 'Shreya Chatterji',
    reviewerCity: 'Mumbai',
    reviewTitle: 'Rich chocolate tone with a soft curved arch',
    reviewBody: 'Feels cozy, substantial, and very thoughtfully proportioned.',
  },
  {
    id: 'layla-wave-boucle-bed',
    sku: 'ASW-BED-LYL215',
    collectionName: 'Layla Sculpted Atelier',
    name: 'Layla Pearl Bouclé Asymmetric S-Wave Curve Bed',
    wood: 'Pearl Cream Bouclé & Seasoned Teak Chassis',
    upholsterySpec: '440 GSM Heavyweight Pearl Cream Bouclé',
    frameSpec: 'Kiln-Dried Burma-Grade Teak Core Frame',
    legSpec: 'Matte Black Concealed Timber Blocks',
    price: 62999,
    compareAtPrice: 83999,
    tag: 'New Launch',
    dimensions: '79" W × 86" L × 46" H (King)',
    width: '79 in (King)',
    depth: '86 in',
    height: '46 in (Headboard)',
    weight: '95 kg',
    subcategories: ['Upholstered Beds', 'King Size Beds', 'Queen Size Beds'],
    description:
      'An organic undulating S-wave headboard upholstered end-to-end in creamy pearl bouclé, sculpting quiet architectural rhythm across the master suite.',
    highlights: [
      'One-piece sculpted S-wave headboard silhouette with high-resilience padding',
      'Soft pearl bouclé upholstery resists static and cleans gently with a vacuum brush',
      'Clean low deck with hidden black solid-wood block supports',
    ],
    baseFolder: 'catalogue/layla-wave-boucle-bed',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Layla asymmetric wave headboard in pearl bouclé', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Contoured slim side rails and curved headboard taper', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Room View', caption: 'Gallery-like minimal bedroom in serene cream layers', file: '03_lifestyle_bedroom_view.webp' },
      { id: 'wave', label: 'Wave Bouclé', caption: 'Hand-upholstered curve in textured pearl bouclé', file: '04_headboard_boucle_wave_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Seamless deck proportions with recessed base', file: '05_high_angle_perspective_view.webp' },
      { id: 'foot', label: 'Footboard Block', caption: 'Cleanly tailored lower corner on matte black block foot', file: '06_footboard_corner_block_foot_detail.webp' },
    ],
    colorVariants: [
      { id: 'pearl-boucle', label: 'Pearl Cream Bouclé', swatch: '#EAE3D7', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'cream-suite', label: 'Warm Cream Suite', swatch: '#DBD3C5', priceDelta: 0, imageFile: '03_lifestyle_bedroom_view.webp' },
    ],
    rating: 4.9,
    ratingCount: 52,
    reviewCount: 11,
    reviewerName: 'Ishaan Verma',
    reviewerCity: 'Bengaluru',
    reviewTitle: 'Artful sculptural curve without looking overstated',
    reviewBody: 'Everyone asks where we sourced this bed. The gentle asymmetric wave makes wall art above it unnecessary.',
  },
];

const SOFA_SEEDS: NewSofaSeed[] = [
  {
    id: 'terra-botanical-sectional-sofa',
    sku: 'ASW-LIV-TRR301',
    collectionName: 'Terra Jacquard Living',
    name: 'Terra Rust Velvet & Botanical L-Shape Chaise Sofa',
    wood: 'Burnt Terracotta Velvet, Jacquard Accent & Solid Sheesham Frame',
    upholsterySpec: 'Matte Terracotta Suede with Teal-Gold Botanical Jacquard Contrast',
    frameSpec: 'Kiln-Dried Solid Sheesham & Pocket-Spring Deck',
    legSpec: 'Matte Black Angled Steel Corner Legs',
    seatingType: 'sectional',
    price: 76999,
    compareAtPrice: 102999,
    tag: 'Best Seller',
    dimensions: '108" W × 68" D × 36" H',
    width: '108 in',
    depth: '68 in (Chaise)',
    height: '36 in (Headrests Up)',
    seatHeight: '17.5 in',
    weight: '118 kg',
    doorwayClearance: '32 in (Modular Two-Piece)',
    subcategories: ['L-Shape Sofas', 'L Shaped Sofas', 'Chaise Loungers', 'Fabric Sofas'],
    description:
      'Dual-tone architectural L-shape chaise sectional pairing vibrant terracotta velvet with woven botanical teal-gold jacquard cushions, complete with three multi-angle articulating bolster headrests.',
    highlights: [
      'Three independent multi-position cylindrical ratchet headrests for cinema posture',
      'Botanical teal & terracotta jacquard throw cushions with zippered washable covers',
      'High-clearance black angled steel legs simplify under-sofa cleaning',
    ],
    baseFolder: 'catalogue/terra-botanical-sectional-sofa',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Terracotta chaise sectional with contrast jacquard pillows', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Deep chaise lounger depth and wide squared track arm', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Styled with low walnut coffee table in sunlit living room', file: '03_lifestyle_living_room_view.webp' },
      { id: 'bolster', label: 'Bolster & Weave', caption: 'Closeup of botanical jacquard weave and stitched bolster', file: '04_upholstery_bolster_cushion_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Full sectional seating depth and bolster placement', file: '05_high_angle_perspective_view.webp' },
      { id: 'base-leg', label: 'Chaise Base', caption: 'Patterned apron rail over matte black angled steel foot', file: '06_chaise_corner_base_trim_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'rust-jacquard', label: 'Rust & Botanical Teal', swatch: '#B34D25', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'rust-living', label: 'Living Room Suite View', swatch: '#9E401C', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: 'left-chaise-5s', label: 'Left Chaise (5-Seater)', priceDelta: 0 },
      { id: 'right-chaise-5s', label: 'Right Chaise (5-Seater)', priceDelta: 0 },
      { id: 'left-chaise-6s', label: 'Extended 6-Seater L-Shape', priceDelta: 14000 },
    ],
    defaultConfigId: 'left-chaise-5s',
    rating: 4.9,
    ratingCount: 129,
    reviewCount: 27,
    reviewerName: 'Gaurav Bansal',
    reviewerCity: 'Gurugram',
    reviewTitle: 'Articulated headrests make binge-watching unbeatable',
    reviewBody: 'The jacquard blue-gold middle section breaks up the rust tone nicely without overwhelming our neutral living room.',
  },
  {
    id: 'emerald-fluted-velvet-sofa',
    sku: 'ASW-LIV-EMR302',
    collectionName: 'Emerald Studio Seating',
    name: 'Emerald Forest Velvet Fluted 3-Seater Sofa',
    wood: 'Deep Emerald Velvet & Seasoned Teak Internal Frame',
    upholsterySpec: '420 GSM Emerald Matte Silk-Velvet',
    frameSpec: 'Kiln-Dried Burma-Grade Teak Chassis',
    legSpec: 'Brushed Brass Slim Stiletto Legs',
    seatingType: '3-seater',
    price: 49999,
    compareAtPrice: 67999,
    tag: 'Most Popular',
    dimensions: '84" W × 35" D × 33" H',
    width: '84 in',
    depth: '35 in',
    height: '33 in',
    seatHeight: '17.5 in',
    weight: '56 kg',
    doorwayClearance: '31 in',
    subcategories: ['3-Seater Sofas', '3 Seater Sofas', 'Fabric Sofas'],
    description:
      'Rich jewel-emerald velvet finely channeled down both the curved wraparound backrest and inside track arms, poised elegantly atop slim brushed gold legs.',
    highlights: [
      'Continuous vertical channels across backrest and inward armrest faces',
      '40-density HR seat cores resist sagging across two generous cushions',
      'Slim gold titanium legs keep sightlines open in apartment living rooms',
    ],
    baseFolder: 'catalogue/emerald-fluted-velvet-sofa',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Emerald channel-tufted 3-seater on slim gold stiletto legs', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Swept tapered track arm and gold leg pitch', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Jewel emerald centerpiece in warm timber apartment', file: '03_lifestyle_living_room_view.webp' },
      { id: 'channel', label: 'Velvet Flutes', caption: 'Sharp vertical pleats meeting arm transition', file: '04_backrest_armrest_channel_tufting_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Deep lounge cushions and continuous inner channels', file: '05_high_angle_perspective_view.webp' },
      { id: 'gold-leg', label: 'Brass Stiletto', caption: 'Polished corner flange over slim gold steel leg', file: '06_lower_corner_gold_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'emerald-forest', label: 'Emerald Forest', swatch: '#144D3D', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'emerald-room', label: 'Emerald Suite View', swatch: '#0E3B2E', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: '3-seater', label: '3-Seater Sofa (84" W)', priceDelta: 0 },
      { id: '2-seater', label: '2-Seater Loveseat (62" W)', priceDelta: -11000 },
      { id: '3-plus-1', label: '3 + 1 Sofa + Lounge Chair', priceDelta: 19500 },
    ],
    defaultConfigId: '3-seater',
    rating: 4.9,
    ratingCount: 108,
    reviewCount: 22,
    reviewerName: 'Aishwarya Nair',
    reviewerCity: 'Mumbai',
    reviewTitle: 'Instant showstopper color with firm supportive seat',
    reviewBody: 'Not overly soft—you stay upright comfortably for coffee conversations yet deep enough to stretch out.',
  },
  {
    id: 'solis-pillow-ribbed-sofa',
    sku: 'ASW-LIV-SLS303',
    collectionName: 'Solis Comfort Lounge',
    name: 'Solis Warm Greige Pillow-Back Ribbed 3-Seater Sofa',
    wood: 'Warm Greige Chenille & Seasoned Teak Frame',
    upholsterySpec: 'Soft Greige Chenille with Vertical Fluted Fascia & Cushion Arms',
    frameSpec: 'Kiln-Dried Burma Teak Frame & Zig-Zag Springs',
    legSpec: 'Brushed Brass Stiletto Corner Legs',
    seatingType: '3-seater',
    price: 48999,
    compareAtPrice: 65999,
    dimensions: '85" W × 36" D × 37" H',
    width: '85 in',
    depth: '36 in',
    height: '37 in',
    seatHeight: '18 in',
    weight: '58 kg',
    doorwayClearance: '32 in',
    subcategories: ['3-Seater Sofas', '3 Seater Sofas', 'Fabric Sofas'],
    description:
      'Engineered for high-back neck relaxation with double-bolster pillow cushions, pillow-top padded track arms, and crisp vertical ribbing along the seat front and deck.',
    highlights: [
      'Ergonomic pillow-top armrests double as cozy headrests when lying flat',
      'Split lumbar & neck cushions give full shoulder support for taller adults',
      'Subtle vertical seat-front ribbing paired with champagne-gold angled feet',
    ],
    baseFolder: 'catalogue/solis-pillow-ribbed-sofa',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Solis warm greige high-back sofa with ribbed apron', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Padded arm pillow and sculpted high headrest back', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Bright contemporary drawing room styling', file: '03_lifestyle_living_room_view.webp' },
      { id: 'pillow', label: 'Arm Pillow Detail', caption: 'Piped chenille pillow arm and striped lumbar bolster', file: '04_headrest_armrest_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Two deep plush seat cushions with striped throw pillows', file: '05_high_angle_perspective_view.webp' },
      { id: 'gold-leg', label: 'Brass Leg Corner', caption: 'Ribbed lower edge over brushed gold angled leg', file: '06_lower_corner_gold_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'warm-greige', label: 'Warm Greige Chenille', swatch: '#C9BCB0', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'oat-greige', label: 'Greige Suite View', swatch: '#B8A99C', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: '3-seater', label: '3-Seater Sofa (85" W)', priceDelta: 0 },
      { id: '2-seater', label: '2-Seater Compact (63" W)', priceDelta: -10500 },
      { id: '3-plus-2', label: '3 + 2 Sofa Set', priceDelta: 34000 },
    ],
    defaultConfigId: '3-seater',
    rating: 4.8,
    ratingCount: 79,
    reviewCount: 17,
    reviewerName: 'Karanveer Gill',
    reviewerCity: 'Chandigarh',
    reviewTitle: 'Proper head and neck rest for parents',
    reviewBody: 'My parents love the higher back support and soft arm cushions. Looks chic yet genuinely comfortable.',
  },
  {
    id: 'alva-ivory-plinth-sofa',
    sku: 'ASW-LIV-ALV304',
    collectionName: 'Alva Minimalist Living',
    name: 'Alva Ivory Bouclé Deep-Channel 3-Seater Plinth Sofa',
    wood: 'Ivory Bouclé & Solid Sheesham Internal Frame',
    upholsterySpec: '440 GSM Heavyweight Ivory Bouclé',
    frameSpec: 'Seasoned Solid Sheesham Box Structure',
    legSpec: 'Recessed Solid Wood Block Feet',
    seatingType: '3-seater',
    price: 51999,
    compareAtPrice: 69999,
    tag: 'New Launch',
    dimensions: '88" W × 37" D × 32" H',
    width: '88 in',
    depth: '37 in',
    height: '32 in',
    seatHeight: '17 in',
    weight: '64 kg',
    doorwayClearance: '32 in',
    subcategories: ['3-Seater Sofas', '3 Seater Sofas', 'Fabric Sofas'],
    description:
      'Architectural low-slung 3-seater featuring continuous vertical fluted upholstery flowing all the way down the seat edge onto a clean floor-hugging silhouette.',
    highlights: [
      'Deep ribbed seat deck eliminates loose seat-gap crumbs and cushion shifting',
      'Generous three-cushion removable back backrests with geometric lumbar pillows',
      'Clean low stance anchors wide living rooms and open-plan media dens',
    ],
    baseFolder: 'catalogue/alva-ivory-plinth-sofa',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Alva ivory bouclé 3-seater with continuous seat flutes', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Boxy tailored track arm and ground-hugging stance', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Serene neutral limestone living room mood', file: '03_lifestyle_living_room_view.webp' },
      { id: 'fabric', label: 'Weave Closeup', caption: 'Textured bouclé weave & geometric ikat pillow accent', file: '04_fabric_armrest_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Extra-deep seating deck across 88 inches width', file: '05_high_angle_perspective_view.webp' },
      { id: 'base', label: 'Ribbed Base', caption: 'Deep channel ribbing down to discreet block feet', file: '06_lower_corner_ribbed_base_foot_detail.webp' },
    ],
    colorVariants: [
      { id: 'ivory-boucle', label: 'Ivory Bouclé', swatch: '#EAE5DC', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'stone-ivory', label: 'Stone Suite View', swatch: '#DCD6CA', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: '3-seater', label: '3-Seater Sofa (88" W)', priceDelta: 0 },
      { id: '2-seater', label: '2-Seater Sofa (66" W)', priceDelta: -11500 },
      { id: '4-seater', label: '4-Seater Grand (104" W)', priceDelta: 12000 },
    ],
    defaultConfigId: '3-seater',
    rating: 4.8,
    ratingCount: 64,
    reviewCount: 14,
    reviewerName: 'Ritika Sengupta',
    reviewerCity: 'Bengaluru',
    reviewTitle: 'Super clean silhouette — cushions never slip forward',
    reviewBody: 'Because the seat deck is one seamless channel-tufted surface, it always looks tidy even after movie nights.',
  },
  {
    id: 'teal-fluted-lounge-sofa-set',
    sku: 'ASW-LIV-TLF305',
    collectionName: 'Teal Manor Lounge',
    name: 'Ocean Teal Velvet Fluted 3+1+1 Sofa & Coffee Table Set',
    wood: 'Peacock Teal Velvet & Solid Walnut Brushed-Brass Frame',
    upholsterySpec: '420 GSM Peacock Teal Velvet with Continuous Channel Back',
    frameSpec: 'Seasoned Solid Walnut Apron & Steel Subframe',
    legSpec: 'Brushed Brass Perimeter Base & Angled Brass Legs',
    seatingType: 'sofa-set',
    price: 89999,
    compareAtPrice: 119999,
    tag: 'Best Seller',
    dimensions: '3-Seater (84" W) + Two 1-Seaters + Coffee Table',
    width: '84 in (Sofa) / 48 in (Table)',
    depth: '35 in',
    height: '33 in',
    seatHeight: '17.5 in',
    weight: '132 kg (Full Set)',
    doorwayClearance: '31 in',
    subcategories: ['3+1+1 Sofa Sets', 'Sofa Set', 'Fabric Sofas'],
    description:
      'Complete 5-seater conversational living room ensemble featuring a curved channel-tufted 3-seater sofa, a pair of deep cocooning 1-seater accent chairs, and a coordinating glass-top fluted velvet coffee table trimmed in brushed brass.',
    highlights: [
      'Complete coordinated 4-piece ensemble: 3-seater + two 1-seaters + matching table',
      'Architectural curved wraparound backs create an inviting conversation circle',
      'Brushed gold base rim runs uninterrupted around every piece in the suite',
    ],
    baseFolder: 'catalogue/teal-fluted-lounge-sofa-set',
    angles: [
      { id: 'hero', label: 'Complete Set', caption: 'Ocean teal 3+1+1 velvet suite with matching fluted table', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Angle', caption: 'Scooped arm profile and gold base apron', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Formal drawing room arrangement around tempered glass table', file: '03_lifestyle_living_room_view.webp' },
      { id: 'velvet', label: 'Channel Velvet', caption: 'Teal velvet vertical channels and tailored seat piping', file: '04_velvet_channel_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Full aerial layout spacing across the 4-piece suite', file: '05_high_angle_perspective_view.webp' },
      { id: 'gold-trim', label: 'Gold Trim Base', caption: 'Continuous brushed gold trim collar and tapered leg', file: '06_lower_corner_gold_trim_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'ocean-teal', label: 'Ocean Peacock Teal', swatch: '#18545C', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'teal-suite', label: 'Formal Drawing Room View', swatch: '#124248', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: '3-1-1-with-table', label: '3+1+1 Set + Matching Table', priceDelta: 0 },
      { id: '3-1-1-only', label: '3+1+1 Sofa Set Only', priceDelta: -12000 },
      { id: '3-seater-only', label: '3-Seater Sofa Only', priceDelta: -42000 },
    ],
    defaultConfigId: '3-1-1-with-table',
    rating: 4.9,
    ratingCount: 95,
    reviewCount: 21,
    reviewerName: 'Harshvardhan Reddy',
    reviewerCity: 'Hyderabad',
    reviewTitle: 'Turnkey drawing room setup—even the center table matches',
    reviewBody: 'Saved weeks of trying to match accent chairs and a coffee table. Everyone who walks into our flat notices the teal velvet.',
  },
  {
    id: 'espresso-saddle-corner-sofa',
    sku: 'ASW-LIV-ESP306',
    collectionName: 'Espresso Heritage Leather',
    name: 'Espresso Saddle Stitched Leatherette L-Shape Corner Sofa',
    wood: 'Full-Grain Saddle Leatherette & Solid Walnut Internal Frame',
    upholsterySpec: 'Distressed Espresso Pull-Up Leatherette with Contrast Piping',
    frameSpec: 'Kiln-Dried Solid Indian Walnut Frame',
    legSpec: 'Matte Espresso Hardwood Block Feet',
    seatingType: 'sectional',
    price: 78999,
    compareAtPrice: 105999,
    tag: 'Most Popular',
    dimensions: '110" W × 92" D × 33" H',
    width: '110 in',
    depth: '92 in (Corner Return)',
    height: '33 in',
    seatHeight: '17.5 in',
    weight: '126 kg',
    doorwayClearance: '32 in (Modular Corner Sections)',
    subcategories: ['L-Shape Sofas', 'L Shaped Sofas', 'Leather Sofas'],
    description:
      'Expansive L-shaped family corner sectional upholstered in wipe-clean distressed espresso leatherette, styled with baseball contrast seam stitching and plush corner back cushions.',
    highlights: [
      'Spill-proof distressed saddle leatherette wipes clean in seconds—ideal for families',
      'Seats 6 adults generously across equal deep-corner returns',
      'Built on solid kiln-dried walnut hardwood joinery with interlocking alligator clips',
    ],
    baseFolder: 'catalogue/espresso-saddle-corner-sofa',
    angles: [
      { id: 'hero', label: '3/4 Front', caption: 'Full-scale espresso saddle leatherette L-shape corner sectional', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Substantial wide track armrest and stitched leather apron', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Warm cognac and espresso den styling with timber coffee table', file: '03_lifestyle_living_room_view.webp' },
      { id: 'seam', label: 'Leather Seams', caption: 'Closeup of saddle stitching and lumbar throw bolsters', file: '04_leather_seam_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Symmetrical 6-seat corner sectional blueprint layout', file: '05_high_angle_perspective_view.webp' },
      { id: 'foot', label: 'Corner Stitching', caption: 'French-stitched lower skirt resting on low espresso block foot', file: '06_lower_corner_stitching_foot_detail.webp' },
    ],
    colorVariants: [
      { id: 'espresso-saddle', label: 'Espresso Saddle', swatch: '#4E3427', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'cognac-espresso', label: 'Den Living View', swatch: '#614233', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: 'right-return-6s', label: 'Right-Return Corner (6-Seater)', priceDelta: 0 },
      { id: 'left-return-6s', label: 'Left-Return Corner (6-Seater)', priceDelta: 0 },
      { id: 'corner-plus-ottoman', label: 'Corner Set + Matching Ottoman', priceDelta: 11500 },
    ],
    defaultConfigId: 'right-return-6s',
    rating: 4.9,
    ratingCount: 117,
    reviewCount: 25,
    reviewerName: 'Vivek Deshpande',
    reviewerCity: 'Pune',
    reviewTitle: 'Kids spill juice, wipes clean in ten seconds',
    reviewBody: 'The matte saddle texture looks like top-grain leather without high maintenance. Easily seats six of us comfortably.',
  },
  {
    id: 'modena-modular-corner-set',
    sku: 'ASW-LIV-MDN307',
    collectionName: 'Modena Modular Hospitality',
    name: 'Modena Two-Tone Modular Corner Sofa, Table & Ottomans Set',
    wood: 'Dual-Tone Fluted Velvet & Seasoned Sheesham Core',
    upholsterySpec: 'Two-Tone Ribbed Frame & Contrasting Smooth Seats (Mocha or Dusty Rose)',
    frameSpec: 'Kiln-Dried Solid Sheesham Structural Chassis',
    legSpec: 'Matte Hardwood Recessed Glides',
    seatingType: 'sectional',
    price: 84999,
    compareAtPrice: 114999,
    tag: 'Best Seller',
    dimensions: '112" W × 92" D × 34" H + Table & 2 Ottomans',
    width: '112 in',
    depth: '92 in',
    height: '34 in',
    seatHeight: '17.5 in',
    weight: '142 kg (8-Piece Set)',
    doorwayClearance: '30 in (Modular Sections)',
    subcategories: ['L-Shape Sofas', 'L Shaped Sofas', 'Sofa Set', 'Fabric Sofas', 'Ottomans & Pouffes', 'Ottomans'],
    description:
      'Complete 8-seat entertaining suite uniting an L-shape two-tone corner sofa, a matching fluted glass-top center table, and two stowable cubic pouf ottomans that slide neatly beneath the table or expand seating for guests.',
    highlights: [
      'Complete turnkey hosting suite: corner sectional + matching coffee table + 2 ottomans',
      'Two curated contrast palettes: Espresso Mocha & Ivory or Dusty Rose & Ivory',
      'Heavy vertical-ribbed suede side & outer fascia resists scuff marks cleanly',
    ],
    baseFolder: 'catalogue/modena-modular-corner-set',
    angles: [
      { id: 'hero', label: 'Mocha Full Set', caption: 'Espresso Mocha & Ivory L-shape corner set with table & 2 ottomans', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Contrasting ivory inner arm and ribbed mocha outer fascia', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Mocha Room', caption: 'Mocha two-tone corner set in modern wood-paneled living room', file: '03_lifestyle_living_room_view.webp' },
      { id: 'seam', label: 'Seam & Fabric', caption: 'Contrast two-tone joinery between ribbed suede and bouclé linen', file: '04_material_seam_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: '8-seater traffic layout around matching center table', file: '05_high_angle_perspective_view.webp' },
      { id: 'foot', label: 'Base Trim', caption: 'Fluted lower corner seam over solid wood glides', file: '06_lower_corner_stitching_foot_detail.webp' },
    ],
    extraColorVariant: {
      defaultOptionId: 'espresso-mocha',
      altOptionId: 'dusty-rose',
      angles: [
        { id: 'rose-hero', label: 'Dusty Rose Set', caption: 'Dusty Mauve Rose & Ivory complete suite with matching table & ottomans', file: 'dusty-rose/01_main_hero_3_4_angle_white_bg.webp' },
        { id: 'rose-side', label: 'Rose Side', caption: 'Dusty Rose ribbed exterior side rail profile', file: 'dusty-rose/02_side_profile_white_bg.webp' },
        { id: 'rose-room', label: 'Rose Suite View', caption: 'Dusty Rose & Ivory edition in sunlit Scandinavian living room', file: 'dusty-rose/03_lifestyle_living_room_view.webp' },
        { id: 'rose-seam', label: 'Rose Fabric', caption: 'Soft mauve ribbed contrast alongside cream upholstery', file: 'dusty-rose/04_material_seam_pillow_closeup.webp' },
        { id: 'rose-perspective', label: 'Rose High Angle', caption: 'Dusty Rose overhead conversational footprint', file: 'dusty-rose/05_high_angle_perspective_view.webp' },
        { id: 'rose-foot', label: 'Rose Corner Foot', caption: 'Mitered mauve lower corner stitching detail', file: 'dusty-rose/06_lower_corner_stitching_foot_detail.webp' },
      ],
    },
    colorVariants: [
      { id: 'espresso-mocha', label: 'Espresso Mocha & Ivory', swatch: '#5E3D2E', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'dusty-rose', label: 'Dusty Rose & Ivory', swatch: '#BA8587', priceDelta: 0, imageFile: 'dusty-rose/01_main_hero_3_4_angle_white_bg.webp' },
    ],
    configOptions: [
      { id: 'full-corner-table-ottomans', label: 'Corner Sofa + Table + 2 Ottomans', priceDelta: 0 },
      { id: 'corner-sofa-only', label: 'Corner Sofa Only (No Table)', priceDelta: -14000 },
    ],
    defaultConfigId: 'full-corner-table-ottomans',
    rating: 4.9,
    ratingCount: 141,
    reviewCount: 31,
    reviewerName: 'Neha & Karthik Iyer',
    reviewerCity: 'Bengaluru',
    reviewTitle: 'Hosts 8 guests effortlessly during family gatherings',
    reviewBody: 'The two ottomans pull right out when friends come over and tuck cleanly near the glass coffee table on weekdays. Both the Mocha and Dusty Rose fabrics look luxe.',
  },
  {
    id: 'aurelia-curved-sofa-set',
    sku: 'ASW-LIV-ARL308',
    collectionName: 'Aurelia Curved Salon',
    name: 'Aurelia Champagne Velvet Curved 3+2 Sofa Set',
    wood: 'Champagne Velvet & Solid Walnut Brass-Tipped Legs',
    upholsterySpec: 'Scalloped Vertical Channel Velvet with Gold Accent Piping',
    frameSpec: 'Steam-Bent Solid Teak Back Rail & Walnut Stretcher',
    legSpec: 'Solid Indian Walnut Tapered Legs with Brass Sabot Tips',
    seatingType: 'sofa-set',
    price: 79999,
    compareAtPrice: 106999,
    tag: 'New Launch',
    dimensions: '3-Seater (84" W) + 2-Seater Loveseat (62" W)',
    width: '84 in & 62 in',
    depth: '34 in',
    height: '33 in',
    seatHeight: '17.5 in',
    weight: '96 kg (Set)',
    doorwayClearance: '31 in',
    subcategories: ['Sofa Set', '3-Seater Sofas', '3 Seater Sofas', '2-Seater Sofas', '2 Seater Sofas', 'Fabric Sofas'],
    description:
      'Fluid crescent-curved 3+2 salon set crafted in soft champagne velvet with fine vertical back channels, brushed-gold piping along the arm crest, and brass-capped walnut legs.',
    highlights: [
      'Organic curved wraparound arms soften rectangular apartment living rooms',
      'Turned solid Indian walnut legs tipped in solid brushed-brass caps',
      'Matched 3-seater and 2-seater pair scales cleanly for formal salons',
    ],
    baseFolder: 'catalogue/aurelia-curved-sofa-set',
    angles: [
      { id: 'hero', label: '3+2 Ensemble', caption: 'Aurelia champagne curved 3+2 set on brass-tipped walnut legs', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Graceful crescent curve wrapping to the flared arm', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Warm champagne suite styled against travertine accents', file: '03_lifestyle_living_room_view.webp' },
      { id: 'piping', label: 'Brass Piping', caption: 'Champagne channel seams edged with fine gold cord piping', file: '04_velvet_channel_piping_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Continuous wraparound curve across 3-seat and 2-seat pieces', file: '05_high_angle_perspective_view.webp' },
      { id: 'walnut-leg', label: 'Walnut & Brass Leg', caption: 'Solid walnut cone leg finished with brass ferrule sleeve', file: '06_lower_corner_walnut_brass_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'champagne-velvet', label: 'Champagne Velvet', swatch: '#D5C3AE', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'champagne-salon', label: 'Champagne Suite View', swatch: '#C5B29B', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: '3-plus-2-set', label: '3 + 2 Sofa Set (5-Seater)', priceDelta: 0 },
      { id: '3-seater-only', label: '3-Seater Sofa Only', priceDelta: -32000 },
      { id: '2-seater-only', label: '2-Seater Loveseat Only', priceDelta: -42000 },
    ],
    defaultConfigId: '3-plus-2-set',
    rating: 4.9,
    ratingCount: 72,
    reviewCount: 16,
    reviewerName: 'Sonal Chawla',
    reviewerCity: 'New Delhi',
    reviewTitle: 'Soft curves and walnut legs look genuinely mid-century',
    reviewBody: 'The champagne velvet catches daylight beautifully and the brass leg ferrules tie right into our brass pendant lamps.',
  },
  {
    id: 'marigold-hairpin-channel-sofa',
    sku: 'ASW-LIV-MRG309',
    collectionName: 'Marigold Studio Sofa',
    name: 'Marigold Vertical-Channel Velvet 3-Seater Sofa',
    wood: 'Matte Silk-Velvet & Seasoned Sheesham Chassis',
    upholsterySpec: 'Vertical Channel Backrest in Mustard Ochre or Warm Ivory Velvet',
    frameSpec: 'Kiln-Dried Solid Sheesham Base & Webbing Suspension',
    legSpec: 'Matte Black U-Hairpin Steel Corner Legs',
    seatingType: '3-seater',
    price: 44999,
    compareAtPrice: 61999,
    tag: 'Most Popular',
    dimensions: '84" W × 34" D × 33" H',
    width: '84 in',
    depth: '34 in',
    height: '33 in',
    seatHeight: '17.5 in',
    weight: '52 kg',
    doorwayClearance: '30 in',
    subcategories: ['3-Seater Sofas', '3 Seater Sofas', 'Fabric Sofas'],
    description:
      'Crisp modern linear track-arm 3-seater with a tailored channel-tufted backrest, three plush square velvet scatter pillows, and airy matte black double-rod hairpin legs—crafted in rich Mustard Ochre or serene Warm Ivory.',
    highlights: [
      'Clean architectural track arms maximize usable interior seat width (74 inches inside)',
      'Two curated velvet colorways: Mustard Ochre Velvet and Warm Ivory Velvet',
      'Powder-coated matte black U-hairpin legs give effortless lightness & stability',
    ],
    baseFolder: 'catalogue/marigold-hairpin-channel-sofa',
    angles: [
      { id: 'hero', label: 'Mustard Front', caption: 'Marigold sofa in Mustard Ochre velvet on hairpin steel legs', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Mustard Side', caption: 'Crisp rectilinear track arm with double-rod U-leg', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Mustard Room', caption: 'Warm marigold focal point styled with oak furniture', file: '03_lifestyle_living_room_view.webp' },
      { id: 'pillow', label: 'Velvet Detail', caption: 'Uniform fluted channels paired with matching piped pillows', file: '04_velvet_channel_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Wide two-cushion deck and tall square backrest', file: '05_high_angle_perspective_view.webp' },
      { id: 'hairpin', label: 'Hairpin Leg', caption: 'Matte gunmetal-black steel hairpin corner frame', file: '06_lower_corner_gunmetal_leg_detail.webp' },
    ],
    extraColorVariant: {
      defaultOptionId: 'mustard-ochre',
      altOptionId: 'warm-ivory',
      angles: [
        { id: 'ivory-hero', label: 'Ivory Front', caption: 'Warm Ivory Velvet colorway on hairline steel legs', file: 'warm-ivory/01_main_hero_3_4_angle_white_bg.webp' },
        { id: 'ivory-side', label: 'Ivory Side', caption: 'Warm Ivory side track arm & cushioned profile', file: 'warm-ivory/02_side_profile_white_bg.webp' },
        { id: 'ivory-room', label: 'Ivory Room', caption: 'Warm Ivory edition in bright Scandinavian apartment', file: 'warm-ivory/03_lifestyle_living_room_view.webp' },
        { id: 'ivory-pillow', label: 'Ivory Closeup', caption: 'Warm Ivory fluted channel velvet and piped cushions', file: 'warm-ivory/04_velvet_channel_pillow_closeup.webp' },
        { id: 'ivory-perspective', label: 'Ivory Angle', caption: 'Warm Ivory deep deck perspective', file: 'warm-ivory/05_high_angle_perspective_view.webp' },
        { id: 'ivory-leg', label: 'Ivory Base', caption: 'Warm Ivory lower apron & subtle wood/steel support', file: 'warm-ivory/06_lower_corner_wood_block_foot_detail.webp' },
      ],
    },
    colorVariants: [
      { id: 'mustard-ochre', label: 'Mustard Ochre Velvet', swatch: '#B9781D', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'warm-ivory', label: 'Warm Ivory Velvet', swatch: '#DCD5CA', priceDelta: 0, imageFile: 'warm-ivory/01_main_hero_3_4_angle_white_bg.webp' },
    ],
    configOptions: [
      { id: '3-seater', label: '3-Seater Sofa (84" W)', priceDelta: 0 },
      { id: '2-seater', label: '2-Seater Compact (62" W)', priceDelta: -9500 },
      { id: '3-plus-1', label: '3 + 1 Sofa & Armchair', priceDelta: 17500 },
    ],
    defaultConfigId: '3-seater',
    rating: 4.9,
    ratingCount: 134,
    reviewCount: 28,
    reviewerName: 'Tanya Kulkarni',
    reviewerCity: 'Pune',
    reviewTitle: 'Clean lines that never crowd a medium living room',
    reviewBody: 'We debated between Mustard Ochre and Warm Ivory and went with Ochre—the narrow arms fit three adults easily without consuming excess wall space.',
  },
  {
    id: 'verona-tufted-lounge-set',
    sku: 'ASW-LIV-VRN310',
    collectionName: 'Verona Classic Lounge',
    name: 'Verona Champagne Tufted 3+1+1 Sofa Set',
    wood: 'Champagne Velvet & Seasoned Teak Chassis',
    upholsterySpec: 'Channel & Button-Tufted Velvet Across Back & Seats',
    frameSpec: 'Kiln-Dried Burma-Grade Teak Perimeter',
    legSpec: 'Brushed Brass V-Bracket Corner Legs',
    seatingType: 'sofa-set',
    price: 82999,
    compareAtPrice: 109999,
    dimensions: '3-Seater (84" W) + Two 1-Seaters (34" W each)',
    width: '84 in (3S) / 34 in (1S)',
    depth: '35 in',
    height: '34 in',
    seatHeight: '18 in',
    weight: '116 kg (Set)',
    doorwayClearance: '31 in',
    subcategories: ['3+1+1 Sofa Sets', 'Sofa Set', 'Fabric Sofas'],
    description:
      'Refined classic-modern 3+1+1 drawing room ensemble with vertical pleated channels anchored by tailored tufting along both seat and back cushions, finished on architectural brushed-brass V-legs.',
    highlights: [
      'Complete 5-seater 3+1+1 suite tailored identically in soft champagne velvet',
      'Subtle button-tufted seat and backrest pleats hold cushion loft year after year',
      'Brushed brass angled corner V-legs elevate the clean mitered front apron',
    ],
    baseFolder: 'catalogue/verona-tufted-lounge-set',
    angles: [
      { id: 'hero', label: '3+1+1 Set', caption: 'Verona champagne velvet 3+1+1 sofa set on gold V-legs', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Clean perpendicular track arm profile on gold bracket legs', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Balanced symmetrical formal living room arrangement', file: '03_lifestyle_living_room_view.webp' },
      { id: 'tufting', label: 'Button Channels', caption: 'Tailored channel tufting with neat recessed buttons', file: '04_velvet_channel_button_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Overhead conversational grouping of 3+1+1 suite', file: '05_high_angle_perspective_view.webp' },
      { id: 'apron-leg', label: 'Apron & Gold Leg', caption: 'Structured apron seam atop geometric brass leg', file: '06_lower_corner_apron_gold_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'champagne-beige', label: 'Champagne Beige Velvet', swatch: '#D1C3B4', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'taupe-suite', label: 'Formal Suite View', swatch: '#BFAEA0', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: '3-1-1-set', label: 'Complete 3+1+1 Sofa Set', priceDelta: 0 },
      { id: '3-seater-only', label: '3-Seater Sofa Only', priceDelta: -36000 },
      { id: 'pair-of-armchairs', label: 'Pair of 1-Seater Lounge Chairs', priceDelta: -42000 },
    ],
    defaultConfigId: '3-1-1-set',
    rating: 4.8,
    ratingCount: 61,
    reviewCount: 14,
    reviewerName: 'Deepak Khanna',
    reviewerCity: 'Gurugram',
    reviewTitle: 'Classic symmetry that works beautifully in large halls',
    reviewBody: 'Very neat stitching lines and the seat firmness is ideal for older family members getting up effortlessly.',
  },
  {
    id: 'neela-floral-sofa-set',
    sku: 'ASW-LIV-NLA311',
    collectionName: 'Neela Heritage Botanical',
    name: 'Neela Cobalt & Botanical Floral Two-Tone 3+2 Sofa Set',
    wood: 'Botanical Jacquard, Cobalt Chenille & Solid Walnut Legs',
    upholsterySpec: 'Heavy Printed Botanical Backrest, Cool Grey Frame & Cobalt Blue Seats',
    frameSpec: 'Seasoned Solid Sheesham & Indian Walnut Legs',
    legSpec: 'Solid Walnut Stained Block & Turned Feet',
    seatingType: 'sofa-set',
    price: 72999,
    compareAtPrice: 97999,
    tag: 'New Launch',
    dimensions: '3-Seater (84" W) + 2-Seater (60" W)',
    width: '84 in & 60 in',
    depth: '35 in',
    height: '35 in',
    seatHeight: '18 in',
    weight: '94 kg (Set)',
    doorwayClearance: '31 in',
    subcategories: ['Sofa Set', '3-Seater Sofas', '3 Seater Sofas', '2-Seater Sofas', '2 Seater Sofas', 'Fabric Sofas'],
    description:
      'Charming heritage-botanical 3+2 family sofa set blending a dove-grey linen chassis, cobalt blue corded seat cushions, and printed botanical floral back cushions crafted for bright sunlit homes.',
    highlights: [
      'Pre-coordinated 3-color palette: Dove Grey frame, Cobalt Blue seats & botanical floral backs',
      'Zippered cushion casings allow individual dry-cleaning and seasonal rotation',
      'Grounded by sturdy solid Indian walnut turned corner legs',
    ],
    baseFolder: 'catalogue/neela-floral-sofa-set',
    angles: [
      { id: 'hero', label: '3+2 Ensemble', caption: 'Neela cobalt blue and botanical floral 3+2 sofa set', file: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'side', label: 'Side Profile', caption: 'Dove grey tailored track arm over dark walnut block legs', file: '02_side_profile_white_bg.webp' },
      { id: 'lifestyle', label: 'Living Room', caption: 'Bright transitional Indian living room arrangement', file: '03_lifestyle_living_room_view.webp' },
      { id: 'floral', label: 'Botanical Print', caption: 'Closeup of porcelain blue-and-cream floral weave & cobalt piping', file: '04_upholstery_floral_pillow_closeup.webp' },
      { id: 'perspective', label: 'High Angle', caption: 'Generous cushioned proportions across 3-seat and 2-seat pieces', file: '05_high_angle_perspective_view.webp' },
      { id: 'walnut-leg', label: 'Seam & Walnut Leg', caption: 'Tailored dove-grey seam over solid walnut timber leg', file: '06_lower_corner_seam_walnut_leg_detail.webp' },
    ],
    colorVariants: [
      { id: 'cobalt-botanical', label: 'Cobalt & Botanical Floral', swatch: '#2F658E', priceDelta: 0, imageFile: '01_main_hero_3_4_angle_white_bg.webp' },
      { id: 'floral-room', label: 'Living Suite View', swatch: '#4B7CA0', priceDelta: 0, imageFile: '03_lifestyle_living_room_view.webp' },
    ],
    configOptions: [
      { id: '3-plus-2-set', label: '3 + 2 Sofa Set (5-Seater)', priceDelta: 0 },
      { id: '3-seater-only', label: '3-Seater Sofa Only', priceDelta: -29000 },
      { id: '2-seater-only', label: '2-Seater Loveseat Only', priceDelta: -39000 },
    ],
    defaultConfigId: '3-plus-2-set',
    rating: 4.8,
    ratingCount: 57,
    reviewCount: 13,
    reviewerName: 'Madhuri Deshmukh',
    reviewerCity: 'Pune',
    reviewTitle: 'Fresh bright palette with zero monotony',
    reviewBody: 'The cobalt seats keep everyday stains invisible while the floral back cushions soften the room naturally.',
  },
];

function img(folder: string, file: string): string {
  return productUrl(`${folder}/${file}`);
}

function toFinishes(variants: VariantColorSpec[]): WoodFinishOption[] {
  return variants.map((v) => ({
    name: v.label,
    swatch: v.swatch,
    priceDelta: v.priceDelta,
  }));
}

function resolveTabs(tag?: Product['tag']): CuratedTab[] {
  if (tag === 'Best Seller' || tag === 'Most Popular') {
    return ['all', 'bestseller', 'popular', 'new'];
  }
  if (tag === 'New Launch') {
    return ['all', 'new', 'popular'];
  }
  return ['all', 'new'];
}

function buildBedProduct(seed: NewBedSeed): Product {
  return {
    id: seed.id,
    name: seed.name,
    category: 'Bedroom',
    subcategories: seed.subcategories,
    wood: seed.wood,
    price: seed.price,
    compareAtPrice: seed.compareAtPrice,
    image: img(seed.baseFolder, seed.angles[0].file),
    imagePosition: 'object-center',
    tag: seed.tag,
    tabs: resolveTabs(seed.tag),
    dimensions: seed.dimensions,
    leadTime: '14–18 days · White-glove installation',
    description: seed.description,
    highlights: [...seed.highlights],
    finishes: toFinishes(seed.colorVariants),
    sizes: [
      { label: 'King (72" × 78")', priceDelta: 0 },
      { label: 'Queen (60" × 78")', priceDelta: -6000 },
      { label: 'King · Hydraulic Storage', priceDelta: 11000 },
    ],
  };
}

function buildSofaProduct(seed: NewSofaSeed): Product {
  return {
    id: seed.id,
    name: seed.name,
    category: 'Living',
    subcategories: seed.subcategories,
    wood: seed.wood,
    price: seed.price,
    compareAtPrice: seed.compareAtPrice,
    image: img(seed.baseFolder, seed.angles[0].file),
    imagePosition: 'object-center',
    tag: seed.tag,
    tabs: resolveTabs(seed.tag),
    dimensions: seed.dimensions,
    leadTime: '16–20 days · White-glove installation',
    description: seed.description,
    highlights: [...seed.highlights],
    finishes: toFinishes(seed.colorVariants),
    sizes: seed.configOptions.map((c) => ({ label: c.label, priceDelta: c.priceDelta })),
  };
}

function toGallerySlides(folder: string, angles: GalleryAngleSpec[]): ProductGallerySlide[] {
  return angles.map((a) => ({
    id: a.id,
    label: a.label,
    caption: a.caption,
    image: img(folder, a.file),
    type: 'photo',
  }));
}

function buildGalleries(
  baseFolder: string,
  angles: GalleryAngleSpec[],
  blueprintCaption: string,
  extraColorVariant?: { defaultOptionId: string; altOptionId: string; angles: GalleryAngleSpec[] }
): {
  gallery: ProductGallerySlide[];
  variantGalleries?: Record<string, ProductGallerySlide[]>;
} {
  const blueprintSlide: ProductGallerySlide = {
    id: 'blueprint',
    label: 'Dimensions',
    caption: blueprintCaption,
    type: 'blueprint',
  };
  const gallery: ProductGallerySlide[] = [...toGallerySlides(baseFolder, angles), blueprintSlide];

  if (!extraColorVariant) {
    return { gallery };
  }

  const variantGalleries: Record<string, ProductGallerySlide[]> = {
    [extraColorVariant.defaultOptionId]: gallery,
    [extraColorVariant.altOptionId]: [
      ...toGallerySlides(baseFolder, extraColorVariant.angles),
      blueprintSlide,
    ],
  };

  return { gallery, variantGalleries };
}

function buildBedExtendedInfo(seed: NewBedSeed): ProductExtendedInfo {
  const { gallery, variantGalleries } = buildGalleries(
    seed.baseFolder,
    seed.angles,
    'Technical elevation & room clearance blueprint',
    seed.extraColorVariant
  );

  return {
    sku: seed.sku,
    collectionName: seed.collectionName,
    rating: seed.rating,
    ratingCount: seed.ratingCount,
    reviewCount: seed.reviewCount,
    ratingDistribution: [
      Math.round(seed.ratingCount * 0.78),
      Math.round(seed.ratingCount * 0.16),
      Math.round(seed.ratingCount * 0.04),
      Math.round(seed.ratingCount * 0.01),
      Math.max(0, seed.ratingCount - Math.round(seed.ratingCount * 0.99)),
    ],
    aspectRatings: [
      { label: 'Upholstery & Stitching', score: 4.9 },
      { label: 'Frame Rigidity', score: 4.9 },
      { label: 'Backrest Support', score: 4.8 },
      { label: 'Delivery & Assembly', score: 4.8 },
    ],
    gallery,
    variantGalleries,
    dimensionBlueprint: {
      width: seed.width,
      depth: seed.depth,
      height: seed.height,
      secondaryMetricLabel: 'Recommended Mattress Size',
      secondaryMetricValue: '72" × 78" (8"–12" Thickness)',
      weight: seed.weight,
      doorwayClearance: 'Modular knocked-down delivery fits standard 28" lifts & staircases',
    },
    craftPillars: [
      {
        title: 'Kiln-Dried Timber Core',
        detail: `${seed.frameSpec} seasoned to 8–10% moisture to eliminate warping and squeaks.`,
      },
      {
        title: 'Tailored Upholstery Craft',
        detail: `${seed.upholsterySpec} double-stitched over resilient acoustic and ergonomic padding.`,
      },
      {
        title: 'Bespoke Size & Storage',
        detail: 'Available in Single, Queen, or King footprints with optional box or hydraulic storage.',
      },
    ],
    specGroups: [
      {
        groupTitle: 'Materials & Joinery',
        rows: [
          { label: 'Upholstery', value: seed.upholsterySpec },
          { label: 'Internal Chassis', value: seed.frameSpec },
          { label: 'Legs / Base', value: seed.legSpec },
        ],
      },
      {
        groupTitle: 'Dimensions & Delivery',
        rows: [
          { label: 'Overall Dimensions', value: seed.dimensions },
          { label: 'Warranty', value: '3-Year Structural Frame & Joinery Warranty' },
          { label: 'Assembly', value: 'Complimentary White-Glove Room Assembly' },
        ],
      },
    ],
    careInstructions: [
      'Vacuum upholstered panels weekly with a soft brush nozzle.',
      'Blot liquid spills immediately with a dry microfiber cloth; avoid harsh chemical solvents.',
      'Protect fabrics from continuous midday direct UV exposure to preserve pigment richness.',
    ],
    reviews: [
      {
        id: `rev-${seed.id}-1`,
        author: seed.reviewerName,
        city: seed.reviewerCity,
        rating: 5,
        title: seed.reviewTitle,
        body: seed.reviewBody,
        date: '26 Nov 2026',
        variantPurchased: `${seed.colorVariants[0].label} · King Size (72" × 78")`,
        helpfulCount: 11,
        verified: true,
      },
    ],
    qna: [
      {
        id: `qa-${seed.id}-1`,
        question: 'Can I upgrade this bed to hydraulic lift storage or custom Queen dimensions?',
        answer: 'Yes—select Queen or King size and choose between Platform, Box Storage, or Hydraulic Lift Storage directly in the configurator above.',
        askedBy: 'Ankit B.',
        answeredBy: 'Aswan Bedroom Atelier',
        date: '22 Nov 2026',
      },
    ],
  };
}

function buildSofaExtendedInfo(seed: NewSofaSeed): ProductExtendedInfo {
  const { gallery, variantGalleries } = buildGalleries(
    seed.baseFolder,
    seed.angles,
    'Technical seating depth & doorway clearance blueprint',
    seed.extraColorVariant
  );

  return {
    sku: seed.sku,
    collectionName: seed.collectionName,
    rating: seed.rating,
    ratingCount: seed.ratingCount,
    reviewCount: seed.reviewCount,
    ratingDistribution: [
      Math.round(seed.ratingCount * 0.77),
      Math.round(seed.ratingCount * 0.17),
      Math.round(seed.ratingCount * 0.04),
      Math.round(seed.ratingCount * 0.01),
      Math.max(0, seed.ratingCount - Math.round(seed.ratingCount * 0.99)),
    ],
    aspectRatings: [
      { label: 'Seat Comfort & Loft', score: 4.9 },
      { label: 'Upholstery Tailoring', score: 4.9 },
      { label: 'Frame Stability', score: 4.8 },
      { label: 'White-Glove Setup', score: 4.8 },
    ],
    gallery,
    variantGalleries,
    dimensionBlueprint: {
      width: seed.width,
      depth: seed.depth,
      height: seed.height,
      secondaryMetricLabel: 'Seat Height',
      secondaryMetricValue: seed.seatHeight,
      weight: seed.weight,
      doorwayClearance: `Minimum ${seed.doorwayClearance} clear hallway/doorway recommended`,
    },
    craftPillars: [
      {
        title: 'Solid Timber Subframe',
        detail: `${seed.frameSpec} interlocked with corner-blocked dowels and pocket-coil suspension.`,
      },
      {
        title: 'High-Resilience Cushioning',
        detail: '40-density HR urethane cores wrapped in virgin polyfill fiber for structured bounce-back.',
      },
      {
        title: 'Bespoke Tailored Finish',
        detail: `${seed.upholsterySpec} set cleanly over ${seed.legSpec.toLowerCase()}.`,
      },
    ],
    specGroups: [
      {
        groupTitle: 'Upholstery & Structure',
        rows: [
          { label: 'Primary Upholstery', value: seed.upholsterySpec },
          { label: 'Internal Timber Frame', value: seed.frameSpec },
          { label: 'Legs / Base Trim', value: seed.legSpec },
        ],
      },
      {
        groupTitle: 'Dimensions & Warranty',
        rows: [
          { label: 'Dimensions', value: seed.dimensions },
          { label: 'Seat Height', value: seed.seatHeight },
          { label: 'Warranty', value: '3-Year Structural Timber & Suspension Warranty' },
        ],
      },
    ],
    careInstructions: [
      'Rotate loose back cushions monthly to promote uniform wear.',
      'Brush velvet fabrics gently with a soft garment brush along the pile direction.',
      'Avoid placing heating appliances directly against upholstered side panels.',
    ],
    reviews: [
      {
        id: `rev-${seed.id}-1`,
        author: seed.reviewerName,
        city: seed.reviewerCity,
        rating: 5,
        title: seed.reviewTitle,
        body: seed.reviewBody,
        date: '28 Nov 2026',
        variantPurchased: `${seed.colorVariants[0].label} · ${seed.configOptions[0].label}`,
        helpfulCount: 14,
        verified: true,
      },
    ],
    qna: [
      {
        id: `qa-${seed.id}-1`,
        question: 'Can we order custom fabric shades or request left vs. right chaise alignment?',
        answer: 'Yes—choose your preferred shade and layout above, or tap Customise to specify custom dimensions and fabric swatches.',
        askedBy: 'Sandeep R.',
        answeredBy: 'Aswan Living Atelier',
        date: '24 Nov 2026',
      },
    ],
  };
}

function buildBedVariantGroups(seed: NewBedSeed): ProductVariantGroup[] {
  const finishOptions: ProductVariantOption[] = seed.colorVariants.map((c) => ({
    id: c.id,
    label: c.label,
    priceDelta: c.priceDelta,
    swatch: c.swatch,
    image: img(seed.baseFolder, c.imageFile),
  }));

  return [
    {
      id: 'finish',
      label: 'Upholstery Shade',
      kind: 'visual-cards',
      defaultOptionId: finishOptions[0].id,
      includeInTitle: true,
      options: finishOptions,
    },
    {
      id: 'size',
      label: 'Bed Size',
      kind: 'price-pills',
      defaultOptionId: 'king-size',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      options: [
        { id: 'king-size', label: 'King Size (72" × 78")', priceDelta: 0 },
        { id: 'queen-size', label: 'Queen Size (60" × 78")', priceDelta: -6000 },
        { id: 'single-size', label: 'Single Size (36" × 78")', priceDelta: -15000 },
      ],
    },
    {
      id: 'storage',
      label: 'Storage Base',
      kind: 'price-pills',
      defaultOptionId: seed.defaultStorageId ?? 'without-storage',
      includeInTitle: true,
      options: [
        { id: 'without-storage', label: 'Platform (Without Storage)', priceDelta: 0 },
        { id: 'with-box-storage', label: 'With Box Storage', priceDelta: 7500 },
        { id: 'hydraulic-storage', label: 'Hydraulic Lift Storage', priceDelta: 11000 },
      ],
    },
  ];
}

function buildSofaVariantGroups(seed: NewSofaSeed): ProductVariantGroup[] {
  const finishOptions: ProductVariantOption[] = seed.colorVariants.map((c) => ({
    id: c.id,
    label: c.label,
    priceDelta: c.priceDelta,
    swatch: c.swatch,
    image: img(seed.baseFolder, c.imageFile),
  }));

  return [
    {
      id: 'upholstery',
      label: 'Colorway & Upholstery',
      kind: 'visual-cards',
      defaultOptionId: finishOptions[0].id,
      includeInTitle: true,
      options: finishOptions,
    },
    {
      id: 'configuration',
      label: seed.seatingType === 'sectional' ? 'Alignment & Size' : 'Set & Size Configuration',
      kind: 'price-pills',
      showSizeBlueprintLink: true,
      includeInTitle: true,
      defaultOptionId: seed.defaultConfigId,
      options: seed.configOptions,
    },
  ];
}

export const NEW_CATALOGUE_PRODUCTS: Product[] = [
  ...BED_SEEDS.map(buildBedProduct),
  ...SOFA_SEEDS.map(buildSofaProduct),
];

export const NEW_PRODUCT_EXTENDED_INFO: Record<string, ProductExtendedInfo> = {
  ...Object.fromEntries(BED_SEEDS.map((s) => [s.id, buildBedExtendedInfo(s)])),
  ...Object.fromEntries(SOFA_SEEDS.map((s) => [s.id, buildSofaExtendedInfo(s)])),
};

export const NEW_BEDROOM_VARIANTS: Record<string, ProductVariantGroup[]> = Object.fromEntries(
  BED_SEEDS.map((s) => [s.id, buildBedVariantGroups(s)])
);

export const NEW_LIVING_VARIANTS: Record<string, ProductVariantGroup[]> = Object.fromEntries(
  SOFA_SEEDS.map((s) => [s.id, buildSofaVariantGroups(s)])
);
