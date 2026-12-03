import { useEffect, useState } from 'react';
import { Heart, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatINR, type Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface SearchModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({
  isOpen,
  products,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.wood.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : products;

  return (
    <div
      className="aswan-fade-in fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#141715]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalog"
      onClick={onClose}
    >
      <div
        className="aswan-modal-enter w-full max-w-2xl bg-[#FAF9F7] rounded-2xl border border-[#E6E2DA] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-white border-b border-[#E6E2DA] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#6C736F] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search solid teak, sofas, cane console, bedroom..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#1A1D1B] placeholder:text-[#8E9490] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#1A1D1B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
          {matches.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#6C736F]">
              No pieces found for "{query}". Try searching for "Teak", "Sofa", "Dining", or "Bed".
            </p>
          ) : (
            <div className="space-y-2">
              {matches.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="w-full flex items-center gap-4 p-3 rounded-xl bg-white hover:bg-[#F2EFEA]/70 border border-[#E6E2DA] text-left transition-colors cursor-pointer"
                >
                  <div className="w-16 h-14 rounded-lg overflow-hidden bg-[#F2EFEA] shrink-0">
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#6C736F]">
                      {product.category} · {product.wood}
                    </p>
                    <p className="text-sm font-semibold text-[#1A1D1B] truncate">
                      {product.name}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#1A1D1B] tabular-nums shrink-0">
                    {formatINR(product.price)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  products,
  onClose,
  onRemoveWishlist,
  onQuickAdd,
  onSelectProduct,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="aswan-fade-in fixed inset-0 z-50 flex justify-end bg-[#141715]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved pieces"
      onClick={onClose}
    >
      <div
        className="aswan-drawer-right w-full max-w-md bg-[#FAF9F7] h-full flex flex-col border-l border-[#E6E2DA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-white border-b border-[#E6E2DA] flex items-center justify-between">
          <h2 className="font-serif text-xl font-medium text-[#1A1D1B]">
            Saved Pieces ({products.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved pieces"
            className="w-9 h-9 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#1A1D1B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#F2EFEA] text-[#9A7B4F] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-xl text-[#1A1D1B] mb-2">
                No saved pieces yet
              </h3>
              <p className="text-sm text-[#4E5551] max-w-xs leading-relaxed">
                Tap the heart icon on any furniture piece to curate your room moodboard here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="p-4 rounded-xl bg-white border border-[#E6E2DA] flex gap-4"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="w-20 h-20 rounded-lg overflow-hidden bg-[#F2EFEA] shrink-0 cursor-pointer"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(product);
                          onClose();
                        }}
                        className="text-left text-sm font-semibold text-[#1A1D1B] hover:text-[#244237] leading-snug cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#6C736F] hover:text-[#1A1D1B] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6C736F] mt-1">{product.wood}</p>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#1A1D1B] tabular-nums">
                        {formatINR(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onQuickAdd(product);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-medium transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Move to Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
