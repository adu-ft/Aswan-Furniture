import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Package, User, X } from 'lucide-react';
import {
  cancelStoredOrder,
  canCancelWithin24Hours,
  getRemainingCancelLabel,
  getStoredOrders,
  type StoredOrder,
} from '../lib/orders';

interface TrackOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TrackOrderModal({ isOpen, onClose }: TrackOrderModalProps) {
  const [orderId, setOrderId] = useState('');
  const [trackedId, setTrackedId] = useState<string | null>(null);
  const [storedOrders, setStoredOrders] = useState<StoredOrder[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    setStoredOrders(getStoredOrders());
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedOrder = trackedId
    ? storedOrders.find((o) => o.orderRef.toUpperCase() === trackedId.toUpperCase()) ?? null
    : null;
  const isCancelable =
    matchedOrder !== null &&
    matchedOrder.status === 'confirmed' &&
    canCancelWithin24Hours(matchedOrder.createdAt);
  const remainingCancelText =
    matchedOrder && isCancelable ? getRemainingCancelLabel(matchedOrder.createdAt) : null;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = orderId.trim().toUpperCase();
    if (!cleaned) return;
    setStoredOrders(getStoredOrders());
    setTrackedId(cleaned);
  };

  const handleCancelOrder = (ref: string) => {
    const updated = cancelStoredOrder(ref);
    if (updated) {
      setStoredOrders(getStoredOrders());
    }
  };

  return (
    <div
      className="aswan-fade-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141715]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="track-order-title"
      onClick={onClose}
    >
      <div
        className="aswan-modal-enter w-full max-w-md bg-[#FAF9F7] rounded-2xl border border-[#E6E2DA] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-white border-b border-[#E6E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Package className="w-5 h-5 text-[#244237]" strokeWidth={1.75} />
            <h2 id="track-order-title" className="font-serif text-xl font-medium text-[#1A1D1B]">
              Track Your Order
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close track order modal"
            className="w-8 h-8 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#1A1D1B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <form onSubmit={handleTrack} className="space-y-3">
            <label htmlFor="order-id-input" className="block text-xs font-semibold text-[#1A1D1B]">
              Order Number
            </label>
            <div className="flex gap-2">
              <input
                id="order-id-input"
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. ASW-2026-4812"
                className="flex-1 px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] tabular-nums focus:border-[#244237]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                Track
              </button>
            </div>
            <p className="text-xs text-[#6C736F]">
              Try sample order{' '}
              <button
                type="button"
                onClick={() => {
                  setOrderId('ASW-2026-4812');
                  setTrackedId('ASW-2026-4812');
                }}
                className="underline font-medium text-[#244237] cursor-pointer"
              >
                ASW-2026-4812
              </button>{' '}
              to preview workshop dispatch milestones.
            </p>
          </form>

          {trackedId && (
            <div className="p-4 rounded-xl bg-white border border-[#E6E2DA] space-y-4">
              <div className="flex items-center justify-between border-b border-[#F0ECE4] pb-3">
                <span className="text-xs font-semibold text-[#1A1D1B] tabular-nums">
                  Order #{trackedId}
                </span>
                <span
                  className={`text-xs font-medium ${
                    matchedOrder?.status === 'cancelled' ? 'text-[#A94F3B]' : 'text-[#244237]'
                  }`}
                >
                  {matchedOrder?.status === 'cancelled'
                    ? 'Cancelled'
                    : matchedOrder
                      ? 'Order Confirmed'
                      : 'Hand-Finishing Stage'}
                </span>
              </div>

              <ol className="space-y-3 text-xs">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#244237] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1A1D1B]">Timber Selection &amp; Seasoning</p>
                    <p className="text-[#6C736F]">Completed · Moisture verified at 10.2%</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#244237] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1A1D1B]">Joinery &amp; Hand Sanding</p>
                    <p className="text-[#6C736F]">In progress · Natural matte oil coat scheduled</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 opacity-60">
                  <span className="w-4 h-4 rounded-full border border-[#B8B1A5] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#1A1D1B]">White-Glove Dispatch &amp; Assembly</p>
                    <p className="text-[#6C736F]">Estimated arrival in 6–8 business days</p>
                  </div>
                </li>
              </ol>

              <div className="pt-3 border-t border-[#F0ECE4] flex flex-wrap items-center justify-between gap-2 text-xs">
                {matchedOrder?.status === 'cancelled' ? (
                  <span className="text-[#A94F3B] font-medium">
                    Cancellation request recorded for this order.
                  </span>
                ) : isCancelable ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 text-[#4E5551]">
                      <Clock className="w-3.5 h-3.5 text-[#244237]" />
                      Before dispatch / before custom manufacturing starts
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCancelOrder(trackedId)}
                      className="px-3 py-1.5 rounded-lg border border-[#A94F3B]/40 text-[#A94F3B] hover:bg-[#A94F3B]/10 font-semibold transition-colors cursor-pointer"
                    >
                      Cancel Order
                    </button>
                  </>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#6C736F]">
                    <Clock className="w-3.5 h-3.5" />
                    For cancellation assistance after preparation/dispatch, contact WhatsApp +91 70754 85430 or aswanfurniture82@gmail.com.
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWishlist: () => void;
  onOpenTrackOrder: () => void;
}

export function AccountModal({
  isOpen,
  onClose,
  onOpenWishlist,
  onOpenTrackOrder,
}: AccountModalProps) {
  const [email, setEmail] = useState('');
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSignedInEmail(email.trim());
  };

  return (
    <div
      className="aswan-fade-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141715]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={onClose}
    >
      <div
        className="aswan-modal-enter w-full max-w-md bg-[#FAF9F7] rounded-2xl border border-[#E6E2DA] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-white border-b border-[#E6E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <User className="w-5 h-5 text-[#244237]" strokeWidth={1.75} />
            <h2 id="account-modal-title" className="font-serif text-xl font-medium text-[#1A1D1B]">
              Studio Account
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="w-8 h-8 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#1A1D1B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {signedInEmail ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white border border-[#E6E2DA]">
                <p className="text-xs text-[#6C736F]">Signed in as</p>
                <p className="text-sm font-semibold text-[#1A1D1B] mt-0.5">{signedInEmail}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTrackOrder();
                  }}
                  className="px-4 py-2.5 rounded-lg bg-white border border-[#E6E2DA] hover:border-[#244237] text-xs font-semibold text-[#1A1D1B] cursor-pointer"
                >
                  Track Orders
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenWishlist();
                  }}
                  className="px-4 py-2.5 rounded-lg bg-white border border-[#E6E2DA] hover:border-[#244237] text-xs font-semibold text-[#1A1D1B] cursor-pointer"
                >
                  Saved Pieces
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSignedInEmail(null);
                  setEmail('');
                }}
                className="w-full py-2.5 rounded-lg border border-[#E6E2DA] text-xs font-medium text-[#4E5551] hover:text-[#1A1D1B] cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <form onSubmit={handleSignIn} className="space-y-4">
              <p className="text-sm text-[#4E5551] leading-relaxed">
                Access your saved room moodboards, custom CAD drawings, and order delivery updates.
              </p>
              <div>
                <label htmlFor="account-email" className="block text-xs font-semibold text-[#1A1D1B] mb-1.5">
                  Email Address
                </label>
                <input
                  id="account-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] focus:border-[#244237]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Continue to Account
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
