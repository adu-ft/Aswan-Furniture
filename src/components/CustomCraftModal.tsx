import { useEffect, useState } from 'react';
import { CheckCircle2, Ruler, X } from 'lucide-react';
import { formatINR, IMAGES } from '../data/catalog';

import type { CustomFurniturePreset } from './CustomiseFurnitureSection';

interface CustomCraftModalProps {
  isOpen: boolean;
  initialSubject?: string | null;
  initialPreset?: CustomFurniturePreset | null;
  onClose: () => void;
}

const PIECE_TYPES = [
  { label: 'Modular / Linear Sofa', basePrice: 68000, defaultDims: { l: 84, d: 34, h: 31 } },
  { label: 'Solid Wood Platform Bed', basePrice: 54000, defaultDims: { l: 82, d: 76, h: 42 } },
  { label: 'Dining Table Set', basePrice: 64000, defaultDims: { l: 72, d: 36, h: 30 } },
  { label: 'TV Console / Sideboard', basePrice: 38000, defaultDims: { l: 66, d: 18, h: 28 } },
  { label: 'Coffee / Study Table', basePrice: 22000, defaultDims: { l: 42, d: 28, h: 16 } },
];

const WOOD_TONES = [
  { name: 'Natural Honey Sheesham', swatch: '#B38554', multiplier: 1 },
  { name: 'Warm Burma Teak', swatch: '#8E623D', multiplier: 1.15 },
  { name: 'Deep Indian Walnut', swatch: '#5E4232', multiplier: 1.1 },
];

const FABRICS = ['Oatmeal Linen', 'Warm Ivory Bouclé', 'Pale Sage Cotton', 'All-Wood (No Fabric)'];

export function CustomCraftModal({
  isOpen,
  initialSubject,
  initialPreset,
  onClose,
}: CustomCraftModalProps) {
  const [pieceIndex, setPieceIndex] = useState(0);
  const [woodIndex, setWoodIndex] = useState(1);
  const [fabric, setFabric] = useState(FABRICS[0]);
  const [length, setLength] = useState('84');
  const [depth, setDepth] = useState('34');
  const [height, setHeight] = useState('31');
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (initialPreset) {
      const pieceLower = initialPreset.pieceType.toLowerCase();
      let matchedPieceIdx = 0;
      if (pieceLower.includes('bed')) matchedPieceIdx = 1;
      else if (pieceLower.includes('dining')) matchedPieceIdx = 2;
      else if (pieceLower.includes('storage') || pieceLower.includes('console')) matchedPieceIdx = 3;
      else if (pieceLower.includes('table')) matchedPieceIdx = 4;
      setPieceIndex(matchedPieceIdx);
      const dims = PIECE_TYPES[matchedPieceIdx].defaultDims;
      setLength(String(dims.l));
      setDepth(String(dims.d));
      setHeight(String(dims.h));

      const woodLower = initialPreset.woodFinish.toLowerCase();
      if (woodLower.includes('walnut')) setWoodIndex(2);
      else if (woodLower.includes('teak')) setWoodIndex(1);
      else setWoodIndex(0);

      const fabricLower = initialPreset.fabric.toLowerCase();
      if (fabricLower.includes('boucl')) setFabric(FABRICS[1]);
      else if (fabricLower.includes('sage') || fabricLower.includes('velvet') || fabricLower.includes('chenille')) {
        setFabric(FABRICS[2]);
      } else {
        setFabric(FABRICS[0]);
      }

      setNotes(
        `Custom ${initialPreset.pieceType} · Style: ${initialPreset.style} · Preferred Fabric: ${initialPreset.fabric} · Wood Finish: ${initialPreset.woodFinish}.`
      );
      return;
    }

    if (initialSubject) {
      setNotes(`Interested in custom ${initialSubject}.`);
    }
  }, [isOpen, initialSubject, initialPreset]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePiece = PIECE_TYPES[pieceIndex];
  const activeWood = WOOD_TONES[woodIndex];
  const estimatedMin = Math.round((activePiece.basePrice * activeWood.multiplier) / 1000) * 1000;
  const estimatedMax = estimatedMin + 12000;

  const handlePieceSelect = (idx: number) => {
    setPieceIndex(idx);
    const dims = PIECE_TYPES[idx].defaultDims;
    setLength(String(dims.l));
    setDepth(String(dims.d));
    setHeight(String(dims.h));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="aswan-fade-in fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141715]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-craft-title"
      onClick={handleResetAndClose}
    >
      <div
        className="aswan-modal-enter relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF9F7] rounded-2xl border border-[#E6E2DA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 bg-white border-b border-[#E6E2DA] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 overflow-hidden shrink-0 flex items-center justify-center">
              <img
                src={IMAGES.brandEmblem}
                alt="Aswan Furniture & Interiors"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain mix-blend-multiply scale-[1.3]"
              />
            </span>
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#9A7B4F]">
                Custom Design. Perfectly Yours.
              </p>
              <h2
                id="custom-craft-title"
                className="font-serif text-2xl font-medium text-[#1A1D1B]"
              >
                Craft Your Product
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close customisation studio"
            className="w-9 h-9 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#1A1D1B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="w-14 h-14 rounded-full bg-[#EBF1EE] text-[#244237] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#1A1D1B] mb-2">
                Custom Brief Received
              </h3>
              <p className="text-sm text-[#4E5551] max-w-md mx-auto leading-relaxed mb-6">
                Thank you, {name || 'there'}. Our studio carpenter will prepare a scaled CAD drawing for your {activePiece.label.toLowerCase()} ({length}" × {depth}" × {height}") in {activeWood.name} and reach out within 24 hours.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-3 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Back to Storefront
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Furniture Category */}
              <div>
                <span className="block text-xs font-semibold text-[#1A1D1B] mb-2.5">
                  1. Select Furniture Type
                </span>
                <div className="flex flex-wrap gap-2">
                  {PIECE_TYPES.map((piece, idx) => (
                    <button
                      key={piece.label}
                      type="button"
                      onClick={() => handlePieceSelect(idx)}
                      className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        idx === pieceIndex
                          ? 'border-[#244237] bg-[#244237] text-white'
                          : 'border-[#E6E2DA] bg-white text-[#4E5551] hover:border-[#C5BFB5]'
                      }`}
                    >
                      {piece.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timber Finish */}
              <div>
                <span className="block text-xs font-semibold text-[#1A1D1B] mb-2.5">
                  2. Timber &amp; Polish Tone
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {WOOD_TONES.map((tone, idx) => (
                    <button
                      key={tone.name}
                      type="button"
                      onClick={() => setWoodIndex(idx)}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                        idx === woodIndex
                          ? 'border-[#244237] bg-[#EBF1EE]/60 text-[#1A1D1B]'
                          : 'border-[#E6E2DA] bg-white text-[#4E5551] hover:border-[#C5BFB5]'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: tone.swatch }}
                        className="w-4 h-4 rounded-full shrink-0 ring-1 ring-black/15"
                      />
                      <span>{tone.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Dimensions */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold text-[#1A1D1B]">
                    3. Desired Dimensions (Inches)
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#6C736F]">
                    <Ruler className="w-3.5 h-3.5" />
                    Exact wall-to-wall fit
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-[#6C736F] mb-1">Length (in)</label>
                    <input
                      type="number"
                      min="12"
                      max="160"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm tabular-nums text-[#1A1D1B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#6C736F] mb-1">Depth (in)</label>
                    <input
                      type="number"
                      min="12"
                      max="120"
                      value={depth}
                      onChange={(e) => setDepth(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm tabular-nums text-[#1A1D1B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#6C736F] mb-1">Height (in)</label>
                    <input
                      type="number"
                      min="12"
                      max="96"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm tabular-nums text-[#1A1D1B]"
                    />
                  </div>
                </div>
              </div>

              {/* Fabric Option */}
              <div>
                <span className="block text-xs font-semibold text-[#1A1D1B] mb-2.5">
                  4. Upholstery / Cane Accent
                </span>
                <div className="flex flex-wrap gap-2">
                  {FABRICS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFabric(option)}
                      className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        fabric === option
                          ? 'border-[#244237] bg-[#EBF1EE]/60 text-[#1A1D1B]'
                          : 'border-[#E6E2DA] bg-white text-[#4E5551] hover:border-[#C5BFB5]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#1A1D1B] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Verma"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A1D1B] mb-1.5">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1D1B] mb-1.5">
                  Design Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share drawer requirements, cane panel preferences, or architectural references..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B]"
                />
              </div>

              {/* Live Estimate Bar */}
              <div className="p-4 rounded-xl bg-white border border-[#E6E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#6C736F]">Estimated Workshop Quote</p>
                  <p className="text-lg font-semibold text-[#1A1D1B] tabular-nums">
                    {formatINR(estimatedMin)} – {formatINR(estimatedMax)}
                  </p>
                  <p className="text-[11px] text-[#244237]">
                    Includes free timber swatches &amp; CAD drawing in 24 hrs
                  </p>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request Custom Quote
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
