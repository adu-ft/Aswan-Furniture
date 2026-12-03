import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Armchair,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Headset,
  Info,
  Layers,
  MessageCircle,
  Palette,
  Ruler,
  Scissors,
  SlidersHorizontal,
  Store,
  Truck,
} from 'lucide-react';
import { formatINR } from '../data/catalog';
import {
  BACKREST_OPTIONS,
  CATEGORY_CONFIGS,
  COMFORT_OPTIONS,
  CONFIGURATIONS,
  CUSTOMISABLE_PIECES,
  CUSTOMISE_ASSETS,
  FOUR_STEP_JOURNEY,
  SILHOUETTES,
  SIZE_OPTIONS,
  SOFA_SEATING_BY_CONFIG,
  UPHOLSTERY_OPTIONS,
  WHY_CHOOSE_CUSTOM,
  WOOD_FINISH_CHOICES,
  type CustomisablePieceType,
  type SofaConfigId,
} from '../data/customiseOptions';
import type { CustomFurniturePreset } from './CustomiseFurnitureSection';
import { OptionVisual } from './OptionVisual';
import { ResilientImage } from './ResilientImage';

interface CustomiseStudioPageProps {
  initialPreset?: CustomFurniturePreset | null;
  onBackHome: () => void;
  onShowToast?: (message: string) => void;
}

function normalizePieceType(raw?: string | null): CustomisablePieceType {
  if (!raw) return 'Sofas';
  const lower = raw.toLowerCase();
  if (lower.includes('bed')) return 'Beds';
  if (lower.includes('dining')) return 'Dining Sets';
  if (lower.includes('storage') || lower.includes('console')) return 'Storage';
  if (lower.includes('center') || lower.includes('coffee') || lower.includes('table')) {
    return 'Center Tables';
  }
  if (lower.includes('chair')) return 'Lounge Chairs';
  return 'Sofas';
}

function CushionIcon({ kind, isActive }: { kind: 'soft' | 'firm'; isActive: boolean }) {
  const stroke = isActive ? '#244237' : '#6C736F';
  return (
    <div
      className={`w-20 h-20 rounded-full border-2 flex items-center justify-center mx-auto transition-colors ${
        isActive ? 'border-[#244237] bg-[#EBF1EE]' : 'border-[#D8D1C4] bg-[#FAF9F7]'
      }`}
    >
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
        <path
          d="M24 10V20M24 20L19.5 15.5M24 20L28.5 15.5"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {kind === 'soft' ? (
          <>
            <path d="M12 26C18 29 30 29 36 26" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M12 31.5C18 34.5 30 34.5 36 31.5" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M12 37C18 39 30 39 36 37" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M12 26C18 27.4 30 27.4 36 26" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M12 31.5H36" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M12 37H36" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}

function StepSectionHeading({
  stepNumber,
  title,
  subtitle,
  selectedLabel,
}: {
  stepNumber: string;
  title: string;
  subtitle?: string;
  selectedLabel: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-[#EBF1EE] text-[#244237] text-[10.5px] font-bold tracking-[0.08em] uppercase">
            Step {stepNumber}
          </span>
          <span className="text-xs font-medium text-[#9A7B4F]">
            Selected: {selectedLabel}
          </span>
        </div>
        <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#1A1D1B]">
          {title}
        </h3>
        {subtitle && <p className="text-sm text-[#4E5551] mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}

export function CustomiseStudioPage({
  initialPreset,
  onBackHome,
  onShowToast,
}: CustomiseStudioPageProps) {
  const [pieceType, setPieceType] = useState<CustomisablePieceType>(() =>
    normalizePieceType(initialPreset?.pieceType)
  );

  // Sofa-specific state
  const [silhouetteId, setSilhouetteId] = useState<string>('apollo');
  const [configId, setConfigId] = useState<SofaConfigId>('regular');
  const [chaiseSide, setChaiseSide] = useState<'Left-Hand Chaise' | 'Right-Hand Chaise'>(
    'Right-Hand Chaise'
  );
  const [seatingId, setSeatingId] = useState<string>('3-seater');
  const [comfortId, setComfortId] = useState<string>('soft');
  const [sizeId, setSizeId] = useState<string>('regular');
  const [backrestId, setBackrestId] = useState<string>('regular');

  // Non-sofa category state
  const [catSilhouetteId, setCatSilhouetteId] = useState<string>('');
  const [catLayoutId, setCatLayoutId] = useState<string>('');
  const [catCapacityId, setCatCapacityId] = useState<string>('');
  const [catDetailId, setCatDetailId] = useState<string>('');

  // Shared material & form state
  const [upholsteryId, setUpholsteryId] = useState<string>('fabric');
  const [swatchName, setSwatchName] = useState<string>('Warm Bouclé');
  const [woodFinishId, setWoodFinishId] = useState<string>('Warm Teak');
  const [customDims, setCustomDims] = useState<string>('');

  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const formNameRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  // Apply preset when arriving from homepage studio
  useEffect(() => {
    if (!initialPreset) return;
    const normalized = normalizePieceType(initialPreset.pieceType);
    setPieceType(normalized);

    const styleLower = initialPreset.style.toLowerCase();
    if (styleLower.includes('classic')) setSilhouetteId('winchester');
    else if (styleLower.includes('contemporary')) setSilhouetteId('abbey');
    else if (styleLower.includes('minimal')) setSilhouetteId('verona');
    else if (styleLower.includes('luxury')) setSilhouetteId('sienna');
    else setSilhouetteId('apollo');

    const fabricLower = initialPreset.fabric.toLowerCase();
    if (fabricLower.includes('leather')) {
      setUpholsteryId('leather');
      setSwatchName(UPHOLSTERY_OPTIONS[2].swatches[1].name);
    } else {
      setUpholsteryId('fabric');
      if (fabricLower.includes('linen')) setSwatchName('Oatmeal Linen');
      else if (fabricLower.includes('velvet') || fabricLower.includes('chenille')) {
        setSwatchName('Botanical Sage');
      } else {
        setSwatchName('Warm Bouclé');
      }
    }

    const matchedWood = WOOD_FINISH_CHOICES.find(
      (w) => w.id.toLowerCase() === initialPreset.woodFinish.toLowerCase()
    );
    if (matchedWood) {
      setWoodFinishId(matchedWood.id);
    }
  }, [initialPreset]);

  // Reset non-sofa defaults cleanly when pieceType changes
  useEffect(() => {
    setSubmitted(false);
    setCustomDims('');
    if (pieceType === 'Sofas') return;

    const cfg = CATEGORY_CONFIGS[pieceType];
    const firstSil = cfg.silhouettes[0];
    setCatSilhouetteId(firstSil.id);
    const firstLayout =
      cfg.layouts.find((l) => firstSil.allowedLayouts.includes(l.id)) ?? cfg.layouts[0];
    setCatLayoutId(firstLayout.id);
    const allowedCaps = firstLayout.allowedCapacities
      ? cfg.capacities.filter((c) => firstLayout.allowedCapacities?.includes(c.id))
      : cfg.capacities;
    setCatCapacityId((allowedCaps[1] ?? allowedCaps[0]).id);
    const allowedDetails = cfg.detailsOptions.filter((d) => {
      if (firstSil.allowedDetails && !firstSil.allowedDetails.includes(d.id)) return false;
      if (firstLayout.allowedDetails && !firstLayout.allowedDetails.includes(d.id)) return false;
      return true;
    });
    setCatDetailId((allowedDetails[0] ?? cfg.detailsOptions[0]).id);
  }, [pieceType]);

  // ============================================================================
  // SOFA LOGIC: Configuration -> Valid Seating -> Valid Dimensions
  // ============================================================================
  const activeSilhouette = useMemo(
    () => SILHOUETTES.find((s) => s.id === silhouetteId) ?? SILHOUETTES[0],
    [silhouetteId]
  );

  const activeConfig = useMemo(
    () => CONFIGURATIONS.find((c) => c.id === configId) ?? CONFIGURATIONS[0],
    [configId]
  );

  const availableSofaSeatings = useMemo(
    () => SOFA_SEATING_BY_CONFIG[configId],
    [configId]
  );

  const activeSeating = useMemo(
    () =>
      availableSofaSeatings.find((s) => s.id === seatingId) ?? availableSofaSeatings[0],
    [availableSofaSeatings, seatingId]
  );

  const handleSofaConfigChange = (nextConfigId: SofaConfigId) => {
    setConfigId(nextConfigId);
    const validOptions = SOFA_SEATING_BY_CONFIG[nextConfigId];
    if (!validOptions.some((opt) => opt.id === seatingId)) {
      const configMeta = CONFIGURATIONS.find((c) => c.id === nextConfigId);
      setSeatingId(configMeta?.defaultSeatingId ?? validOptions[0].id);
    }
  };

  // ============================================================================
  // NON-SOFA LOGIC: Silhouette -> Valid Layouts -> Valid Capacities
  // ============================================================================
  const activeCategoryConfig =
    pieceType === 'Sofas' ? null : CATEGORY_CONFIGS[pieceType];

  const activeCatSilhouette = useMemo(() => {
    if (!activeCategoryConfig) return null;
    return (
      activeCategoryConfig.silhouettes.find((s) => s.id === catSilhouetteId) ??
      activeCategoryConfig.silhouettes[0]
    );
  }, [activeCategoryConfig, catSilhouetteId]);

  const availableCatLayouts = useMemo(() => {
    if (!activeCategoryConfig || !activeCatSilhouette) return [];
    return activeCategoryConfig.layouts.filter((l) =>
      activeCatSilhouette.allowedLayouts.includes(l.id)
    );
  }, [activeCategoryConfig, activeCatSilhouette]);

  const activeCatLayout = useMemo(() => {
    if (availableCatLayouts.length === 0) return null;
    return (
      availableCatLayouts.find((l) => l.id === catLayoutId) ?? availableCatLayouts[0]
    );
  }, [availableCatLayouts, catLayoutId]);

  const availableCatCapacities = useMemo(() => {
    if (!activeCategoryConfig) return [];
    if (!activeCatLayout?.allowedCapacities) return activeCategoryConfig.capacities;
    return activeCategoryConfig.capacities.filter((c) =>
      activeCatLayout.allowedCapacities?.includes(c.id)
    );
  }, [activeCategoryConfig, activeCatLayout]);

  const activeCatCapacity = useMemo(() => {
    if (availableCatCapacities.length === 0) return null;
    return (
      availableCatCapacities.find((c) => c.id === catCapacityId) ??
      availableCatCapacities[0]
    );
  }, [availableCatCapacities, catCapacityId]);

  const availableCatDetails = useMemo(() => {
    if (!activeCategoryConfig) return [];
    const silAllowed = activeCatSilhouette?.allowedDetails;
    const layoutAllowed = activeCatLayout?.allowedDetails;
    return activeCategoryConfig.detailsOptions.filter((d) => {
      if (silAllowed && !silAllowed.includes(d.id)) return false;
      if (layoutAllowed && !layoutAllowed.includes(d.id)) return false;
      return true;
    });
  }, [activeCategoryConfig, activeCatSilhouette, activeCatLayout]);

  const activeCatDetail = useMemo(() => {
    if (availableCatDetails.length === 0) return null;
    return (
      availableCatDetails.find((d) => d.id === catDetailId) ??
      availableCatDetails[0]
    );
  }, [availableCatDetails, catDetailId]);

  const handleCatSilhouetteSelect = (nextSilId: string) => {
    if (!activeCategoryConfig) return;
    setCatSilhouetteId(nextSilId);
    const sil =
      activeCategoryConfig.silhouettes.find((s) => s.id === nextSilId) ??
      activeCategoryConfig.silhouettes[0];
    const nextLayouts = activeCategoryConfig.layouts.filter((l) =>
      sil.allowedLayouts.includes(l.id)
    );
    const resolvedLayout = nextLayouts.some((l) => l.id === catLayoutId)
      ? nextLayouts.find((l) => l.id === catLayoutId)!
      : nextLayouts[0];
    setCatLayoutId(resolvedLayout.id);

    const nextCaps = resolvedLayout.allowedCapacities
      ? activeCategoryConfig.capacities.filter((c) =>
          resolvedLayout.allowedCapacities?.includes(c.id)
        )
      : activeCategoryConfig.capacities;
    if (!nextCaps.some((c) => c.id === catCapacityId)) {
      setCatCapacityId((nextCaps[1] ?? nextCaps[0]).id);
    }

    const nextDetails = activeCategoryConfig.detailsOptions.filter((d) => {
      if (sil.allowedDetails && !sil.allowedDetails.includes(d.id)) return false;
      if (resolvedLayout.allowedDetails && !resolvedLayout.allowedDetails.includes(d.id)) {
        return false;
      }
      return true;
    });
    if (nextDetails.length > 0 && !nextDetails.some((d) => d.id === catDetailId)) {
      setCatDetailId(nextDetails[0].id);
    }
  };

  const handleCatLayoutSelect = (nextLayoutId: string) => {
    if (!activeCategoryConfig) return;
    setCatLayoutId(nextLayoutId);
    const layout = activeCategoryConfig.layouts.find((l) => l.id === nextLayoutId);
    if (layout?.allowedCapacities && !layout.allowedCapacities.includes(catCapacityId)) {
      const nextCaps = activeCategoryConfig.capacities.filter((c) =>
        layout.allowedCapacities?.includes(c.id)
      );
      if (nextCaps.length > 0) {
        setCatCapacityId((nextCaps[1] ?? nextCaps[0]).id);
      }
    }

    const nextDetails = activeCategoryConfig.detailsOptions.filter((d) => {
      if (
        activeCatSilhouette?.allowedDetails &&
        !activeCatSilhouette.allowedDetails.includes(d.id)
      ) {
        return false;
      }
      if (layout?.allowedDetails && !layout.allowedDetails.includes(d.id)) return false;
      return true;
    });
    if (nextDetails.length > 0 && !nextDetails.some((d) => d.id === catDetailId)) {
      setCatDetailId(nextDetails[0].id);
    }
  };

  const availableSofaBackrests = useMemo(() => {
    if (!activeSilhouette.allowedBackrests) return BACKREST_OPTIONS;
    return BACKREST_OPTIONS.filter((b) =>
      activeSilhouette.allowedBackrests?.includes(b.id)
    );
  }, [activeSilhouette]);

  const handleSofaSilhouetteSelect = (nextId: string) => {
    setSilhouetteId(nextId);
    const sil = SILHOUETTES.find((s) => s.id === nextId);
    if (sil?.allowedBackrests && !sil.allowedBackrests.includes(backrestId)) {
      setBackrestId(sil.allowedBackrests[0]);
    }
  };

  // Shared options
  const activeUpholstery = useMemo(
    () => UPHOLSTERY_OPTIONS.find((u) => u.id === upholsteryId) ?? UPHOLSTERY_OPTIONS[0],
    [upholsteryId]
  );
  const activeWood = useMemo(
    () => WOOD_FINISH_CHOICES.find((w) => w.id === woodFinishId) ?? WOOD_FINISH_CHOICES[1],
    [woodFinishId]
  );
  const activeComfort = useMemo(
    () => COMFORT_OPTIONS.find((c) => c.id === comfortId) ?? COMFORT_OPTIONS[0],
    [comfortId]
  );
  const activeSize = useMemo(
    () => SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[0],
    [sizeId]
  );
  const activeBackrest = useMemo(
    () =>
      availableSofaBackrests.find((b) => b.id === backrestId) ??
      availableSofaBackrests[0],
    [availableSofaBackrests, backrestId]
  );

  const showUpholsteryControls =
    pieceType === 'Sofas'
      ? true
      : pieceType === 'Storage' || pieceType === 'Center Tables'
        ? false
        : Boolean(
            activeCatLayout?.supportsUpholstery ?? activeCatSilhouette?.supportsUpholstery
          );

  const estimatedPrice = useMemo(() => {
    if (pieceType === 'Sofas') {
      const total =
        activeSilhouette.basePrice +
        activeConfig.priceDelta +
        activeSeating.priceDelta +
        activeUpholstery.priceDelta +
        activeWood.priceDelta +
        activeSize.priceDelta +
        activeBackrest.priceDelta;
      return Math.max(24999, Math.round(total / 100) * 100 - 1);
    }

    const total =
      (activeCatSilhouette?.basePrice ?? 45000) +
      (activeCatLayout?.priceDelta ?? 0) +
      (activeCatCapacity?.priceDelta ?? 0) +
      (activeCatDetail?.priceDelta ?? 0) +
      (showUpholsteryControls ? activeUpholstery.priceDelta : 0) +
      activeWood.priceDelta;
    return Math.max(16999, Math.round(total / 100) * 100 - 1);
  }, [
    pieceType,
    activeSilhouette,
    activeConfig,
    activeSeating,
    activeUpholstery,
    activeWood,
    activeSize,
    activeBackrest,
    activeCatSilhouette,
    activeCatLayout,
    activeCatCapacity,
    activeCatDetail,
    showUpholsteryControls,
  ]);

  const handleUpholsterySelect = (optionId: string) => {
    setUpholsteryId(optionId);
    const found = UPHOLSTERY_OPTIONS.find((u) => u.id === optionId);
    if (found && !found.swatches.some((s) => s.name === swatchName)) {
      setSwatchName(found.swatches[0].name);
    }
  };

  const scrollToQuoteForm = () => {
    summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      formNameRef.current?.focus();
    }, 350);
  };

  const activeDimensionsLabel =
    pieceType === 'Sofas'
      ? sizeId === 'compact'
        ? activeSeating.compactDims
        : activeSeating.regularDims
      : activeCatCapacity?.dimensions ?? '';

  const previewImage =
    pieceType === 'Sofas'
      ? configId === 'regular'
        ? activeSilhouette.image
        : activeConfig.image ?? activeSilhouette.image
      : activeCatSilhouette?.image ?? CUSTOMISE_ASSETS.heroLineup;

  const previewTitle =
    pieceType === 'Sofas'
      ? `${activeSilhouette.name} · Sofas`
      : `${activeCatSilhouette?.name ?? pieceType}`;

  const whatsappBriefUrl = useMemo(() => {
    const parts =
      pieceType === 'Sofas'
        ? [
            `Piece: Sofas`,
            `Silhouette: ${activeSilhouette.name}`,
            `Configuration: ${activeConfig.title}${configId === 'sectional' ? ` (${chaiseSide})` : ''}`,
            `Seating: ${activeSeating.title}`,
            `Upholstery: ${activeUpholstery.title} (${swatchName})`,
            `Timber Finish: ${activeWood.label}`,
            `Cushion Comfort: ${activeComfort.title}`,
            `Size: ${activeSize.title} (${activeDimensionsLabel})${customDims ? ` | Wall: ${customDims}` : ''}`,
            `Backrest: ${activeBackrest.title}`,
            `Estimated: ${formatINR(estimatedPrice)}`,
          ]
        : [
            `Piece: ${pieceType}`,
            `Design: ${activeCatSilhouette?.name ?? ''}`,
            `Configuration: ${activeCatLayout?.title ?? ''}`,
            `Size: ${activeCatCapacity?.title ?? ''} (${activeDimensionsLabel})${customDims ? ` | Custom: ${customDims}` : ''}`,
            showUpholsteryControls ? `Upholstery: ${activeUpholstery.title} (${swatchName})` : null,
            `Timber Finish: ${activeWood.label}`,
            `Detailing: ${activeCatDetail?.title ?? ''}`,
            `Estimated: ${formatINR(estimatedPrice)}`,
          ].filter(Boolean);

    return `https://wa.me/917075485430?text=${encodeURIComponent(
      `Hello Aswan Furniture & Interiors, I would like a custom quote for: ${parts.join(' | ')}`
    )}`;
  }, [
    pieceType,
    activeSilhouette,
    activeConfig,
    configId,
    chaiseSide,
    activeSeating,
    activeUpholstery,
    swatchName,
    activeWood,
    activeComfort,
    activeSize,
    activeDimensionsLabel,
    customDims,
    activeBackrest,
    estimatedPrice,
    activeCatSilhouette,
    activeCatLayout,
    activeCatCapacity,
    activeCatDetail,
    showUpholsteryControls,
  ]);

  const handleSubmitBrief = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onShowToast?.(
      `Custom ${previewTitle} brief received — our designer will reach out within 24 hours.`
    );
  };

  const heroImage =
    pieceType === 'Sofas'
      ? CUSTOMISE_ASSETS.heroLineup
      : activeCategoryConfig?.heroImage ?? CUSTOMISE_ASSETS.heroLineup;

  const heroAlt =
    pieceType === 'Sofas'
      ? 'Custom-crafted sofas upholstered in indigo, botanical green, ochre, and blush textured weaves'
      : activeCategoryConfig?.heroAlt ?? 'Custom furniture showcase';

  const jumpLinks =
    pieceType === 'Sofas'
      ? [
          { id: 'step-silhouette', label: '1. Silhouette' },
          { id: 'step-configuration', label: '2. Configuration' },
          { id: 'step-seating', label: '3. Seating' },
          { id: 'step-upholstery', label: '4. Upholstery' },
          { id: 'step-comfort', label: '5. Comfort' },
          { id: 'step-size', label: '6. Size' },
          { id: 'step-backrest', label: '7. Backrest' },
        ]
      : [
          { id: 'step-cat-silhouette', label: '1. Silhouette' },
          { id: 'step-cat-layout', label: '2. Configuration' },
          { id: 'step-cat-capacity', label: '3. Dimensions' },
          { id: 'step-cat-materials', label: '4. Timber & Finish' },
          { id: 'step-cat-details', label: '5. Detailing' },
        ];

  return (
    <div className="bg-[#FAF9F7] min-h-screen text-[#1A1D1B]">
      {/* Sticky Top Breadcrumb & Step Jump Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#E6E2DA] sticky top-[66px] lg:top-[74px] z-30">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4E5551] hover:text-[#244237] transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Storefront</span>
          </button>

          <nav
            aria-label="Customisation steps"
            className="hidden lg:flex items-center gap-5 overflow-x-auto no-scrollbar"
          >
            {jumpLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(link.id)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="text-xs font-medium text-[#4E5551] hover:text-[#244237] whitespace-nowrap transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToQuoteForm}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
          >
            <span>Est. {formatINR(estimatedPrice)}</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-10">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#9A7B4F] mb-2.5">
            Custom Design. Perfectly Yours.
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] text-[#1A1D1B] tracking-tight">
            {pieceType === 'Sofas' ? (
              <>
                Customise a sofa that&rsquo;s{' '}
                <span className="text-[#244237] italic font-normal">uniquely</span> yours.
              </>
            ) : (
              <>
                {activeCategoryConfig?.heroTitleStart}
                <span className="text-[#244237] italic font-normal">
                  {activeCategoryConfig?.heroTitleAccent}
                </span>
                {activeCategoryConfig?.heroTitleEnd}
              </>
            )}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#4E5551] leading-relaxed">
            {pieceType === 'Sofas'
              ? 'Choose from a wide range of handcrafted silhouettes, premium fabrics, solid-wood finishes, and configurations to match your space. Pick the size, select the comfort level, and tailor every detail down to cushions and backrest style.'
              : activeCategoryConfig?.heroSubtitle}
          </p>

          {/* Furniture Category Switcher Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {CUSTOMISABLE_PIECES.map((piece) => {
              const active = pieceType === piece;
              return (
                <button
                  key={piece}
                  type="button"
                  onClick={() => setPieceType(piece)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#244237] text-white border-[#244237] shadow-2xs'
                      : 'bg-white text-[#4E5551] border-[#E6E2DA] hover:border-[#244237]/50'
                  }`}
                >
                  {piece}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category-Matched Hero Showcase Banner */}
        <div className="mt-8 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E6E2DA] bg-white shadow-[0_14px_40px_rgba(26,29,27,0.06)]">
          <ResilientImage
            src={heroImage}
            alt={heroAlt}
            className="w-full max-h-[440px] object-cover object-center"
          />
        </div>

        {/* 3 Value Pillars Strip */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#E6E2DA]">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A1D1B] mb-7">
            Why Choose Made-to-Order {pieceType}?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl border border-[#E6E2DA] p-6">
              <div className="w-11 h-11 rounded-xl bg-[#EBF1EE] text-[#244237] flex items-center justify-center mb-4">
                <Armchair className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <h3 className="text-base font-semibold text-[#1A1D1B] mb-1.5">
                Created Your Way
              </h3>
              <p className="text-sm text-[#4E5551] leading-relaxed">
                From start to finish, every detail is yours to customise, making your{' '}
                {pieceType.toLowerCase()} a true reflection of your home and taste.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6E2DA] p-6">
              <div className="w-11 h-11 rounded-xl bg-[#EBF1EE] text-[#244237] flex items-center justify-center mb-4">
                <Scissors className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <h3 className="text-base font-semibold text-[#1A1D1B] mb-1.5">
                Fits Your Needs
              </h3>
              <p className="text-sm text-[#4E5551] leading-relaxed">
                Compatible dimensions, storage layouts, and seating proportions adapt automatically
                so every choice works harmoniously together.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6E2DA] p-6">
              <div className="w-11 h-11 rounded-xl bg-[#EBF1EE] text-[#244237] flex items-center justify-center mb-4">
                <SlidersHorizontal className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <h3 className="text-base font-semibold text-[#1A1D1B] mb-1.5">
                Designed with Ease
              </h3>
              <p className="text-sm text-[#4E5551] leading-relaxed">
                Our step-by-step visual customiser makes designing bespoke solid-wood furniture
                effortless from concept to delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Visual Customiser + Sticky Summary Sidebar */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 border-t border-[#E6E2DA]">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9A7B4F] mb-1.5">
            Interactive Studio Builder · {pieceType}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1D1B]">
            Design Every Detail, Your Way
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 8 Cols */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-14">
            {pieceType === 'Sofas' ? (
              <>
                {/* SOFA STEP 1: Silhouette */}
                <div id="step-silhouette" className="scroll-mt-32">
                  <StepSectionHeading
                    stepNumber="01"
                    title="Silhouette"
                    subtitle="Discover our finest sofa frames and choose the arm & leg profile that fits your style."
                    selectedLabel={`${activeSilhouette.name} (${activeSilhouette.styleTag})`}
                  />

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
                    {SILHOUETTES.map((item) => {
                      const isActive = item.id === silhouetteId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSofaSilhouetteSelect(item.id)}
                          aria-pressed={isActive}
                          className={`group relative text-left rounded-2xl bg-white border p-3.5 sm:p-4 transition-all duration-150 cursor-pointer ${
                            isActive
                              ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                              : 'border-[#E6E2DA] hover:border-[#244237]/45'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                            </span>
                          )}
                          <div className="aspect-[16/10] rounded-xl bg-white overflow-hidden flex items-center justify-center p-1">
                            <ResilientImage
                              src={item.image}
                              alt={`${item.name} sofa silhouette`}
                              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="mt-3 pt-2.5 border-t border-[#F0ECE4]">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-sm sm:text-[15px] font-semibold ${
                                  isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                                }`}
                              >
                                {item.name}
                              </span>
                              <span className="text-[11px] font-medium text-[#6C736F] tabular-nums">
                                From {formatINR(item.basePrice)}
                              </span>
                            </div>
                            <p className="text-[11.5px] text-[#6C736F] mt-0.5 truncate">
                              {item.styleTag}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* SOFA STEP 2: Configuration */}
                <div id="step-configuration" className="scroll-mt-32">
                  <StepSectionHeading
                    stepNumber="02"
                    title="Configuration"
                    subtitle="Choose your layout first—compatible seating capacities update automatically below."
                    selectedLabel={
                      configId === 'sectional'
                        ? `${activeConfig.title} · ${chaiseSide}`
                        : activeConfig.title
                    }
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {CONFIGURATIONS.map((item) => {
                      const isActive = item.id === configId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSofaConfigChange(item.id)}
                          aria-pressed={isActive}
                          className={`group relative text-left rounded-2xl bg-white border p-4 transition-all duration-150 cursor-pointer flex flex-col ${
                            isActive
                              ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                              : 'border-[#E6E2DA] hover:border-[#244237]/45'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                            </span>
                          )}
                          {item.image && (
                            <OptionVisual
                              image={item.image}
                              alt={item.title}
                            />
                          )}
                          <h4
                            className={`text-base font-semibold mb-1.5 ${
                              isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed flex-1">
                            {item.description}
                          </p>
                          <span className="mt-3 text-[11.5px] font-semibold text-[#9A7B4F]">
                            {item.priceDelta === 0
                              ? 'Standard layout'
                              : `+ ${formatINR(item.priceDelta)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {configId === 'sectional' && (
                    <div className="mt-4 p-4 rounded-xl bg-white border border-[#E6E2DA] flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#1A1D1B]">
                        Select Chaise Alignment (facing sofa):
                      </span>
                      <div className="flex items-center gap-2">
                        {(['Left-Hand Chaise', 'Right-Hand Chaise'] as const).map((side) => (
                          <button
                            key={side}
                            type="button"
                            onClick={() => setChaiseSide(side)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              chaiseSide === side
                                ? 'bg-[#244237] text-white border-[#244237]'
                                : 'bg-[#FAF9F7] text-[#4E5551] border-[#E6E2DA] hover:border-[#244237]/50'
                            }`}
                          >
                            {side}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* SOFA STEP 3: Logical Seating (filtered by Configuration) */}
                <div id="step-seating" className="scroll-mt-32">
                  <StepSectionHeading
                    stepNumber="03"
                    title="Seating"
                    subtitle={`Showing seating capacities compatible with ${activeConfig.title}.`}
                    selectedLabel={`${activeSeating.title} (${activeSeating.subtitle})`}
                  />

                  <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#EBF1EE]/80 border border-[#244237]/15 text-xs font-medium text-[#244237]">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    <span>{activeConfig.logicNote}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {availableSofaSeatings.map((item) => {
                      const isActive = item.id === activeSeating.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSeatingId(item.id)}
                          aria-pressed={isActive}
                          className={`group relative text-left rounded-2xl bg-white border p-4 transition-all duration-150 cursor-pointer flex flex-col ${
                            isActive
                              ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                              : 'border-[#E6E2DA] hover:border-[#244237]/45'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                            </span>
                          )}
                          {item.image && (
                            <OptionVisual
                              image={item.image}
                              alt={item.title}
                              badgeText={
                                configId !== 'regular' ? item.subtitle : undefined
                              }
                            />
                          )}
                          <h4
                            className={`text-base font-semibold ${
                              isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          {item.subtitle && (
                            <span className="text-[11px] font-medium text-[#9A7B4F] mb-1.5">
                              {item.subtitle}
                            </span>
                          )}
                          <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed flex-1">
                            {item.description}
                          </p>
                          <span className="mt-3 text-[11px] font-medium text-[#6C736F] tabular-nums">
                            {item.regularDims}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              activeCategoryConfig && (
                <>
                  {/* NON-SOFA STEP 1: Category Silhouette */}
                  <div id="step-cat-silhouette" className="scroll-mt-32">
                    <StepSectionHeading
                      stepNumber="01"
                      title={activeCategoryConfig.step1Title}
                      subtitle={activeCategoryConfig.step1Subtitle}
                      selectedLabel={activeCatSilhouette?.name ?? ''}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeCategoryConfig.silhouettes.map((item) => {
                        const isActive = item.id === activeCatSilhouette?.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleCatSilhouetteSelect(item.id)}
                            aria-pressed={isActive}
                            className={`group relative text-left rounded-2xl bg-white border p-4 transition-all duration-150 cursor-pointer ${
                              isActive
                                ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                                : 'border-[#E6E2DA] hover:border-[#244237]/45'
                            }`}
                          >
                            {isActive && (
                              <span className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                                <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                              </span>
                            )}
                            <div className="aspect-[16/10] rounded-xl bg-[#FAF9F7] overflow-hidden flex items-center justify-center">
                              <ResilientImage
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-[#F0ECE4]">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-sm sm:text-base font-semibold ${
                                    isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                                  }`}
                                >
                                  {item.name}
                                </span>
                                <span className="text-xs font-medium text-[#6C736F] tabular-nums">
                                  From {formatINR(item.basePrice)}
                                </span>
                              </div>
                              <p className="text-xs text-[#6C736F] mt-0.5">{item.styleTag}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* NON-SOFA STEP 2: Compatible Layout / Configuration */}
                  <div id="step-cat-layout" className="scroll-mt-32">
                    <StepSectionHeading
                      stepNumber="02"
                      title={activeCategoryConfig.step2Title}
                      subtitle={activeCategoryConfig.step2Subtitle}
                      selectedLabel={activeCatLayout?.title ?? ''}
                    />

                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        availableCatLayouts.length === 1
                          ? 'sm:grid-cols-1 max-w-md'
                          : availableCatLayouts.length === 2
                            ? 'sm:grid-cols-2'
                            : 'sm:grid-cols-3'
                      }`}
                    >
                      {availableCatLayouts.map((item) => {
                        const isActive = item.id === activeCatLayout?.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleCatLayoutSelect(item.id)}
                            aria-pressed={isActive}
                            className={`group relative text-left rounded-2xl bg-white border p-5 transition-all duration-150 cursor-pointer flex flex-col ${
                              isActive
                                ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                                : 'border-[#E6E2DA] hover:border-[#244237]/45'
                            }`}
                          >
                            {isActive && (
                              <span className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                                <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                              </span>
                            )}
                            <OptionVisual
                              image={item.image}
                              visualKey={item.visualKey}
                              alt={item.title}
                            />
                            <h4
                              className={`text-base font-semibold ${
                                isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                              }`}
                            >
                              {item.title}
                            </h4>
                            {item.subtitle && (
                              <span className="text-[11px] font-medium text-[#9A7B4F] mt-0.5 mb-2">
                                {item.subtitle}
                              </span>
                            )}
                            <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed flex-1">
                              {item.description}
                            </p>
                            <span className="mt-3 text-[11.5px] font-semibold text-[#244237]">
                              {item.priceDelta === 0
                                ? 'Included'
                                : item.priceDelta > 0
                                  ? `+ ${formatINR(item.priceDelta)}`
                                  : `Save ${formatINR(Math.abs(item.priceDelta))}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* NON-SOFA STEP 3: Compatible Dimensions / Capacity */}
                  <div id="step-cat-capacity" className="scroll-mt-32">
                    <StepSectionHeading
                      stepNumber="03"
                      title={activeCategoryConfig.step3Title}
                      subtitle={activeCategoryConfig.step3Subtitle}
                      selectedLabel={`${activeCatCapacity?.title ?? ''} (${activeCatCapacity?.dimensions ?? ''})`}
                    />

                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        availableCatCapacities.length === 2
                          ? 'sm:grid-cols-2'
                          : availableCatCapacities.length >= 4
                            ? 'sm:grid-cols-2 xl:grid-cols-4'
                            : 'sm:grid-cols-3'
                      }`}
                    >
                      {availableCatCapacities.map((item) => {
                        const isActive = item.id === activeCatCapacity?.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCatCapacityId(item.id)}
                            aria-pressed={isActive}
                            className={`group relative text-left rounded-2xl bg-white border p-5 transition-all duration-150 cursor-pointer flex flex-col ${
                              isActive
                                ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                                : 'border-[#E6E2DA] hover:border-[#244237]/45'
                            }`}
                          >
                            {isActive && (
                              <span className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                                <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                              </span>
                            )}
                            <OptionVisual
                              image={item.image}
                              visualKey={item.visualKey}
                              alt={item.title}
                            />
                            <h4
                              className={`text-base font-semibold ${
                                isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                              }`}
                            >
                              {item.title}
                            </h4>
                            <span className="text-[11.5px] font-medium text-[#9A7B4F] mt-0.5 mb-2 tabular-nums">
                              {item.dimensions}
                            </span>
                            <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed flex-1">
                              {item.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 rounded-xl bg-white border border-[#E6E2DA] p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                      <label
                        htmlFor="custom-wall-dims"
                        className="text-xs font-semibold text-[#1A1D1B] shrink-0"
                      >
                        Exact Custom Dimensions (Optional):
                      </label>
                      <input
                        id="custom-wall-dims"
                        type="text"
                        value={customDims}
                        onChange={(e) => setCustomDims(e.target.value)}
                        placeholder={`e.g. ${activeDimensionsLabel}`}
                        className="flex-1 px-3.5 py-2 rounded-lg border border-[#E6E2DA] bg-[#FAF9F7] text-xs sm:text-sm text-[#1A1D1B] placeholder:text-[#7D837F] focus:outline-none focus:border-[#244237]"
                      />
                    </div>
                  </div>
                </>
              )
            )}

            {/* SHARED STEP 4: Upholstery & Timber Finish */}
            <div
              id={pieceType === 'Sofas' ? 'step-upholstery' : 'step-cat-materials'}
              className="scroll-mt-32"
            >
              <StepSectionHeading
                stepNumber="04"
                title={
                  showUpholsteryControls
                    ? 'Upholstery & Timber Finish'
                    : 'Seasoned Timber Polish'
                }
                subtitle={
                  showUpholsteryControls
                    ? 'Choose your upholstery material, colour swatch, and solid-wood finish.'
                    : 'Select the hand-rubbed natural timber tone for your solid-wood piece.'
                }
                selectedLabel={
                  showUpholsteryControls
                    ? `${activeUpholstery.title} (${swatchName}) · ${activeWood.label}`
                    : activeWood.label
                }
              />

              {showUpholsteryControls && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  {UPHOLSTERY_OPTIONS.map((item) => {
                    const isActive = item.id === upholsteryId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleUpholsterySelect(item.id)}
                        aria-pressed={isActive}
                        className={`group relative text-left rounded-2xl bg-white border p-4 transition-all duration-150 cursor-pointer flex flex-col ${
                          isActive
                            ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                            : 'border-[#E6E2DA] hover:border-[#244237]/45'
                        }`}
                      >
                        {isActive && (
                          <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                            <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                          </span>
                        )}
                        {item.image && (
                          <div className="aspect-[16/11] rounded-xl overflow-hidden bg-[#F4F0E8] mb-3">
                            <ResilientImage
                              src={item.image}
                              alt={`${item.title} upholstery swatches`}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                            />
                          </div>
                        )}
                        <div className="flex items-baseline gap-2 mb-1.5">
                          <h4
                            className={`text-base font-semibold ${
                              isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <span className="text-xs font-medium text-[#9A7B4F]">
                            ({item.badge})
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed flex-1">
                          {item.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              <div
                className={`grid grid-cols-1 gap-4 ${
                  showUpholsteryControls ? 'md:grid-cols-2' : 'md:grid-cols-1'
                }`}
              >
                {showUpholsteryControls && (
                  <div className="rounded-2xl bg-white border border-[#E6E2DA] p-4 sm:p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#1A1D1B]">
                        {activeUpholstery.title} Shade
                      </span>
                      <span className="text-xs font-semibold text-[#244237]">{swatchName}</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {activeUpholstery.swatches.map((swatch) => {
                        const active = swatchName === swatch.name;
                        return (
                          <button
                            key={swatch.name}
                            type="button"
                            onClick={() => setSwatchName(swatch.name)}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                              active
                                ? 'border-[#244237] bg-[#EBF1EE] text-[#244237] font-semibold'
                                : 'border-[#E6E2DA] bg-[#FAF9F7] text-[#4E5551] hover:border-[#244237]/50'
                            }`}
                          >
                            <span
                              style={{ backgroundColor: swatch.hex }}
                              className="w-3.5 h-3.5 rounded-full ring-1 ring-black/15 shrink-0"
                            />
                            <span>{swatch.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="rounded-2xl bg-white border border-[#E6E2DA] p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#1A1D1B]">
                      Solid-Wood Polish &amp; Tone
                    </span>
                    <span className="text-xs font-semibold text-[#244237]">
                      {activeWood.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {WOOD_FINISH_CHOICES.map((wood) => {
                      const active = woodFinishId === wood.id;
                      return (
                        <button
                          key={wood.id}
                          type="button"
                          onClick={() => setWoodFinishId(wood.id)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'border-[#244237] bg-[#EBF1EE] text-[#244237] font-semibold'
                              : 'border-[#E6E2DA] bg-[#FAF9F7] text-[#4E5551] hover:border-[#244237]/50'
                          }`}
                        >
                          <span
                            style={{ backgroundColor: wood.swatch }}
                            className="w-3.5 h-3.5 rounded-full ring-1 ring-black/15 shrink-0"
                          />
                          <span>{wood.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Mid-Page Aswan Theme Editorial Banner */}
            <div className="rounded-2xl bg-[#244237] text-white px-6 sm:px-8 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_14px_32px_rgba(36,66,55,0.20)]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D6C19E] mb-1">
                  Aswan Bespoke Atelier
                </p>
                <p className="font-serif text-xl sm:text-2xl font-medium leading-snug">
                  Want to know more about custom-crafted {pieceType.toLowerCase()}?
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToQuoteForm}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FAF9F7] text-[#1A1D1B] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>Request a callback</span>
                <ArrowUpRight className="w-4 h-4 text-[#244237]" />
              </button>
            </div>

            {pieceType === 'Sofas' ? (
              <>
                {/* SOFA STEP 5: Cushion Comfort */}
                <div id="step-comfort" className="scroll-mt-32">
                  <StepSectionHeading
                    stepNumber="05"
                    title="Cushion Comfort"
                    subtitle="Select the foam density & feel suited to how you lounge."
                    selectedLabel={activeComfort.title}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {COMFORT_OPTIONS.map((item) => {
                      const isActive = item.id === comfortId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setComfortId(item.id)}
                          aria-pressed={isActive}
                          className={`relative text-left rounded-2xl bg-white border p-6 transition-all duration-150 cursor-pointer ${
                            isActive
                              ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                              : 'border-[#E6E2DA] hover:border-[#244237]/45'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                            </span>
                          )}
                          <div className="py-2 mb-4">
                            <CushionIcon
                              kind={item.id === 'soft' ? 'soft' : 'firm'}
                              isActive={isActive}
                            />
                          </div>
                          <h4
                            className={`text-base font-semibold mb-1.5 ${
                              isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* SOFA STEP 6: Size (Dynamically Reflects Config + Seating) */}
                <div id="step-size" className="scroll-mt-32">
                  <StepSectionHeading
                    stepNumber="06"
                    title="Size"
                    subtitle={`Scaled automatically for your ${activeSeating.title} ${activeConfig.title} selection.`}
                    selectedLabel={`${activeSize.title} (${activeDimensionsLabel})`}
                  />

                  <div className="rounded-2xl bg-white border border-[#E6E2DA] p-5 sm:p-6 mb-4 flex flex-col items-center">
                    <div
                      className={`transition-all duration-300 ease-out flex items-center justify-center ${
                        sizeId === 'compact' ? 'w-[78%] sm:w-[70%]' : 'w-full sm:w-[88%]'
                      }`}
                    >
                      <ResilientImage
                        src={
                          configId === 'regular'
                            ? CUSTOMISE_ASSETS.sizeShowcase
                            : activeConfig.image ?? CUSTOMISE_ASSETS.sizeShowcase
                        }
                        alt={`${activeSize.title} sofa proportion preview`}
                        className="w-full max-h-[230px] object-contain"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-xs text-[#6C736F]">
                      <Ruler className="w-3.5 h-3.5 text-[#244237]" />
                      <span>
                        Previewing{' '}
                        <strong className="text-[#1A1D1B]">
                          {activeSize.title} {activeSeating.title}
                        </strong>{' '}
                        ({activeDimensionsLabel})
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SIZE_OPTIONS.map((item) => {
                      const isActive = item.id === sizeId;
                      const dims =
                        item.id === 'compact'
                          ? activeSeating.compactDims
                          : activeSeating.regularDims;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSizeId(item.id)}
                          aria-pressed={isActive}
                          className={`relative text-left rounded-2xl bg-white border p-5 transition-all duration-150 cursor-pointer ${
                            isActive
                              ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                              : 'border-[#E6E2DA] hover:border-[#244237]/45'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                            </span>
                          )}
                          <div className="flex items-baseline justify-between gap-2 pr-8 mb-1.5">
                            <h4
                              className={`text-base font-semibold ${
                                isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                              }`}
                            >
                              {item.title}
                            </h4>
                            <span className="text-[11px] font-medium text-[#6C736F] tabular-nums">
                              {dims}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-xl bg-white border border-[#E6E2DA] p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                    <label
                      htmlFor="custom-wall-dims"
                      className="text-xs font-semibold text-[#1A1D1B] shrink-0"
                    >
                      Exact Wall-to-Wall Size (Optional):
                    </label>
                    <input
                      id="custom-wall-dims"
                      type="text"
                      value={customDims}
                      onChange={(e) => setCustomDims(e.target.value)}
                      placeholder={`e.g. ${activeDimensionsLabel}`}
                      className="flex-1 px-3.5 py-2 rounded-lg border border-[#E6E2DA] bg-[#FAF9F7] text-xs sm:text-sm text-[#1A1D1B] placeholder:text-[#7D837F] focus:outline-none focus:border-[#244237]"
                    />
                  </div>
                </div>

                {/* SOFA STEP 7: Backrest */}
                <div id="step-backrest" className="scroll-mt-32">
                  <StepSectionHeading
                    stepNumber="07"
                    title="Backrest"
                    subtitle="Tailor the backrest height and stitching detail to match your posture and aesthetic."
                    selectedLabel={activeBackrest.title}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {availableSofaBackrests.map((item) => {
                      const isActive = item.id === backrestId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setBackrestId(item.id)}
                          aria-pressed={isActive}
                          className={`group relative text-left rounded-2xl bg-white border p-4 transition-all duration-150 cursor-pointer flex flex-col ${
                            isActive
                              ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                              : 'border-[#E6E2DA] hover:border-[#244237]/45'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                            </span>
                          )}
                          {item.image && (
                            <div className="aspect-[16/10] rounded-xl bg-white overflow-hidden flex items-center justify-center mb-3">
                              <ResilientImage
                                src={item.image}
                                alt={`${item.title} sofa backrest`}
                                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            </div>
                          )}
                          <h4
                            className={`text-base font-semibold mb-1.5 ${
                              isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed flex-1">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              activeCategoryConfig && (
                /* NON-SOFA STEP 5: Category-Specific Detailing */
                <div id="step-cat-details" className="scroll-mt-32">
                  <StepSectionHeading
                    stepNumber="05"
                    title={activeCategoryConfig.detailsTitle}
                    subtitle="Fine-tune craftsmanship details, edges, and hardware finishes."
                    selectedLabel={activeCatDetail?.title ?? ''}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {availableCatDetails.map((item) => {
                      const isActive = item.id === activeCatDetail?.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCatDetailId(item.id)}
                          aria-pressed={isActive}
                          className={`group relative text-left rounded-2xl bg-white border p-5 transition-all duration-150 cursor-pointer flex flex-col ${
                            isActive
                              ? 'border-[#244237] ring-2 ring-[#244237]/20 shadow-[0_10px_28px_rgba(36,66,55,0.10)]'
                              : 'border-[#E6E2DA] hover:border-[#244237]/45'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-[#244237] text-white flex items-center justify-center shadow-xs z-10">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                            </span>
                          )}
                          <OptionVisual
                            image={item.image}
                            visualKey={item.visualKey}
                            alt={item.title}
                          />
                          <h4
                            className={`text-base font-semibold mb-1.5 ${
                              isActive ? 'text-[#244237]' : 'text-[#1A1D1B]'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-[13px] text-[#4E5551] leading-relaxed flex-1">
                            {item.description}
                          </p>
                          <span className="mt-3 text-[11.5px] font-semibold text-[#9A7B4F]">
                            {item.priceDelta === 0
                              ? 'Included'
                              : `+ ${formatINR(item.priceDelta)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )
            )}
          </div>

          {/* Right 4 Cols: Sticky Live Configuration Summary & Quote Submission */}
          <aside
            ref={summaryRef}
            className="lg:col-span-4 lg:sticky lg:top-[136px] scroll-mt-32"
          >
            <div className="rounded-2xl bg-white border border-[#E6E2DA] shadow-[0_16px_42px_rgba(26,29,27,0.08)] overflow-hidden">
              <div className="px-5 py-4 bg-[#F5F3EF] border-b border-[#E6E2DA] flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#9A7B4F]">
                    Your Bespoke Specification
                  </p>
                  <h3 className="font-serif text-xl font-medium text-[#1A1D1B] truncate">
                    {previewTitle}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#EBF1EE] text-[#244237] text-[11px] font-semibold shrink-0">
                  2–3 Weeks
                </span>
              </div>

              <div className="p-5 space-y-5">
                {/* Live Selected Preview */}
                <div className="rounded-xl border border-[#EFECE6] bg-[#FAF9F7] p-3 flex flex-col items-center">
                  <ResilientImage
                    src={previewImage}
                    alt={`${previewTitle} preview`}
                    className="w-full h-36 object-contain rounded-lg"
                  />
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
                    {pieceType === 'Sofas' ? (
                      <>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E2DA] text-[11px] font-medium text-[#4E5551]">
                          {activeConfig.title}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E2DA] text-[11px] font-medium text-[#4E5551]">
                          {activeSeating.title}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E2DA] text-[11px] font-medium text-[#4E5551]">
                          {swatchName}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E2DA] text-[11px] font-medium text-[#4E5551]">
                          {activeCatLayout?.title}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E2DA] text-[11px] font-medium text-[#4E5551]">
                          {activeCatCapacity?.title}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E2DA] text-[11px] font-medium text-[#4E5551]">
                          {activeWood.label}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Summary Rows */}
                <dl className="divide-y divide-[#F0ECE4] text-xs">
                  {pieceType === 'Sofas' ? (
                    <>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Silhouette</dt>
                        <dd className="font-semibold text-[#1A1D1B]">{activeSilhouette.name}</dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Configuration</dt>
                        <dd className="font-semibold text-[#1A1D1B] text-right">
                          {activeConfig.title}
                          {configId === 'sectional' ? ` (${chaiseSide})` : ''}
                        </dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Seating</dt>
                        <dd className="font-semibold text-[#1A1D1B]">{activeSeating.title}</dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Upholstery</dt>
                        <dd className="font-semibold text-[#1A1D1B] text-right">
                          {activeUpholstery.title} · {swatchName}
                        </dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Timber Finish</dt>
                        <dd className="font-semibold text-[#1A1D1B] inline-flex items-center gap-1.5">
                          <span
                            style={{ backgroundColor: activeWood.swatch }}
                            className="w-2.5 h-2.5 rounded-full inline-block ring-1 ring-black/15"
                          />
                          {activeWood.label}
                        </dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Comfort &amp; Back</dt>
                        <dd className="font-semibold text-[#1A1D1B] text-right">
                          {activeComfort.title} · {activeBackrest.title} Back
                        </dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Dimensions</dt>
                        <dd className="font-semibold text-[#1A1D1B] text-right tabular-nums">
                          {activeSize.title} ({activeDimensionsLabel})
                        </dd>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Category</dt>
                        <dd className="font-semibold text-[#1A1D1B]">{pieceType}</dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Design</dt>
                        <dd className="font-semibold text-[#1A1D1B] text-right">
                          {activeCatSilhouette?.name}
                        </dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Configuration</dt>
                        <dd className="font-semibold text-[#1A1D1B] text-right">
                          {activeCatLayout?.title}
                        </dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Size</dt>
                        <dd className="font-semibold text-[#1A1D1B] text-right tabular-nums">
                          {activeCatCapacity?.title} ({activeDimensionsLabel})
                        </dd>
                      </div>
                      {showUpholsteryControls && (
                        <div className="py-2 flex items-center justify-between gap-2">
                          <dt className="text-[#6C736F]">Upholstery</dt>
                          <dd className="font-semibold text-[#1A1D1B] text-right">
                            {activeUpholstery.title} · {swatchName}
                          </dd>
                        </div>
                      )}
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Timber Polish</dt>
                        <dd className="font-semibold text-[#1A1D1B] inline-flex items-center gap-1.5">
                          <span
                            style={{ backgroundColor: activeWood.swatch }}
                            className="w-2.5 h-2.5 rounded-full inline-block ring-1 ring-black/15"
                          />
                          {activeWood.label}
                        </dd>
                      </div>
                      <div className="py-2 flex items-center justify-between gap-2">
                        <dt className="text-[#6C736F]">Detailing</dt>
                        <dd className="font-semibold text-[#1A1D1B] text-right">
                          {activeCatDetail?.title}
                        </dd>
                      </div>
                    </>
                  )}
                  {customDims && (
                    <div className="py-2 flex items-center justify-between gap-2">
                      <dt className="text-[#6C736F]">Custom Fit</dt>
                      <dd className="font-semibold text-[#244237] text-right">{customDims}</dd>
                    </div>
                  )}
                </dl>

                {/* Estimated Investment */}
                <div className="rounded-xl bg-[#F5F3EF] border border-[#E6E2DA] px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-medium text-[#6C736F]">Estimated Build</p>
                    <p className="text-lg font-semibold text-[#1A1D1B] tabular-nums">
                      {formatINR(estimatedPrice)}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#4E5551] text-right">
                    Free CAD sketch
                    <br />
                    &amp; timber swatches
                  </span>
                </div>

                {/* Request Form or Confirmation */}
                {submitted ? (
                  <div className="rounded-xl bg-[#EBF1EE] border border-[#244237]/25 p-4 text-center space-y-2.5">
                    <CheckCircle2 className="w-8 h-8 text-[#244237] mx-auto" />
                    <p className="font-serif text-lg font-medium text-[#1A1D1B]">
                      Custom Brief Submitted
                    </p>
                    <p className="text-xs text-[#4E5551] leading-relaxed">
                      Thank you{customerName ? `, ${customerName}` : ''}. Our atelier craftsman
                      will prepare a scaled CAD drawing for your{' '}
                      <strong>{previewTitle}</strong> in <strong>{activeWood.label}</strong> and
                      contact you within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold text-[#244237] hover:underline cursor-pointer"
                    >
                      Modify selections or send another brief
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitBrief} className="space-y-3">
                    <input
                      ref={formNameRef}
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Name"
                      aria-label="Your Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F7] text-xs sm:text-sm text-[#1A1D1B] placeholder:text-[#7D837F] focus:outline-none focus:border-[#244237]"
                    />
                    <input
                      type="text"
                      required
                      value={customerContact}
                      onChange={(e) => setCustomerContact(e.target.value)}
                      placeholder="Phone / WhatsApp or Email"
                      aria-label="Phone, WhatsApp, or Email"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E2DA] bg-[#FAF9F7] text-xs sm:text-sm text-[#1A1D1B] placeholder:text-[#7D837F] focus:outline-none focus:border-[#244237]"
                    />
                    <textarea
                      rows={2}
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                      placeholder="Room layout notes or delivery city (optional)"
                      aria-label="Room layout notes"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#E6E2DA] bg-[#FAF9F7] text-xs sm:text-sm text-[#1A1D1B] placeholder:text-[#7D837F] focus:outline-none focus:border-[#244237] resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 rounded-full bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-semibold shadow-[0_8px_20px_rgba(36,66,55,0.22)] transition-colors cursor-pointer"
                    >
                      Submit Custom Design Brief
                    </button>
                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-full border border-[#E6E2DA] bg-white hover:bg-[#F5F3EF] text-[#1A1D1B] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#244237]" />
                      <span>Send Configuration on WhatsApp</span>
                    </a>
                  </form>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 4-Step Journey + Why Choose Us Section */}
      <section className="bg-[#F2EFEA]/80 border-t border-[#E6E2DA] py-12 sm:py-16 mt-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A1D1B] mb-6">
              Your Custom Piece, Just 4 Steps Away
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {FOUR_STEP_JOURNEY.map((step, idx) => {
                const icons = [Palette, Headset, Store, Truck];
                const Icon = icons[idx] ?? Layers;
                return (
                  <div
                    key={step.step}
                    className="rounded-2xl bg-white border border-[#E6E2DA] p-5 sm:p-6 flex items-start gap-4"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#EBF1EE] text-[#244237] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#1A1D1B]">
                        {step.step}. {step.title}
                      </h3>
                      <p className="text-sm text-[#4E5551] leading-relaxed mt-1">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A1D1B] mb-6">
              Why Choose Aswan?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_CUSTOM.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-white border border-[#E6E2DA] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/8] bg-[#FAF9F7] overflow-hidden">
                    <ResilientImage
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-base sm:text-lg font-semibold text-[#1A1D1B]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#4E5551] leading-relaxed mt-1.5">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Expert Assistance Banner */}
          <div className="rounded-2xl bg-[#244237] text-white px-6 sm:px-10 py-7 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_16px_38px_rgba(36,66,55,0.22)]">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D6C19E] mb-1">
                Personalised Studio Guidance
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                Need expert assistance?
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToQuoteForm}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FAF9F7] text-[#1A1D1B] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Speak with a Designer</span>
                <ArrowUpRight className="w-4 h-4 text-[#244237]" />
              </button>
              <a
                href={whatsappBriefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
