import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { cancelStoredOrder, savePlacedOrder } from '../lib/orders';
import {
  MastercardBadgeSvg,
  NetBankingBadgeSvg,
  RupayBadgeSvg,
  UpiBadgeSvg,
  VisaBadgeSvg,
} from './AtelierSvgs';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  finish: string;
  size: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type PaymentMethod = 'UPI / Cards' | 'No-Cost EMI (6 Months)' | 'Cash on Delivery';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI / Cards');
  const [orderRef, setOrderRef] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [confirmedCount, setConfirmedCount] = useState(0);
  const [orderCancelled, setOrderCancelled] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee = subtotal >= 25000 || subtotal === 0 ? 0 : 999;
  const grandTotal = subtotal + deliveryFee;

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    setErrorMsg(null);
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !/^\d{6}$/.test(pincode.trim())) {
      setErrorMsg('Please complete your name, phone number, delivery address, and a 6-digit PIN code.');
      return;
    }
    setErrorMsg(null);
    const generatedRef = `ASW-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(generatedRef);
    setConfirmedTotal(grandTotal);
    setConfirmedCount(totalCount);
    setOrderCancelled(false);
    savePlacedOrder({
      orderRef: generatedRef,
      createdAt: Date.now(),
      total: grandTotal,
      itemCount: totalCount,
      status: 'confirmed',
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      className="aswan-fade-in fixed inset-0 z-50 flex justify-end bg-[#141715]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={handleClose}
    >
      <div
        className="aswan-drawer-right w-full max-w-md bg-[#FAF9F7] h-full flex flex-col border-l border-[#E6E2DA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#E6E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="w-8 h-8 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#1A1D1B] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-serif text-xl font-medium text-[#1A1D1B]">
              {step === 'bag' && `Shopping Bag (${totalCount})`}
              {step === 'checkout' && 'Delivery & Payment'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-lg hover:bg-[#F2EFEA] flex items-center justify-center text-[#1A1D1B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-2xl bg-[#F2EFEA] text-[#244237] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-serif text-xl text-[#1A1D1B] mb-2">
                    Your bag is currently empty
                  </h3>
                  <p className="text-sm text-[#4E5551] max-w-xs mb-6 leading-relaxed">
                    Explore handcrafted solid-wood seating, beds, and dining pieces tailored for calm interiors.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-5 py-2.5 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-[#EBF1EE] text-[#244237] text-xs font-medium leading-relaxed">
                    {deliveryFee === 0
                      ? 'Your order qualifies for complimentary white-glove delivery and home assembly.'
                      : `Add ${formatINR(25000 - subtotal)} more for complimentary white-glove delivery.`}
                  </div>

                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="p-4 rounded-xl bg-white border border-[#E6E2DA] flex gap-4"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F2EFEA] shrink-0">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#1A1D1B] leading-snug">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#6C736F] hover:text-[#1A1D1B] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-[#6C736F] mt-1">
                          {item.finish} · {item.size}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-[#E6E2DA] bg-[#FAF9F7]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#1A1D1B] hover:bg-[#F2EFEA] rounded-l-lg cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#1A1D1B] hover:bg-[#F2EFEA] rounded-r-lg cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#1A1D1B] tabular-nums">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#1A1D1B] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ananya Sharma"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] focus:border-[#244237]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#1A1D1B] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] focus:border-[#244237]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A1D1B] mb-1.5">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="500033"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] tabular-nums focus:border-[#244237]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1D1B] mb-1.5">
                  Delivery Address
                </label>
                <textarea
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment / House number, street, landmark, and city"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E6E2DA] text-sm text-[#1A1D1B] focus:border-[#244237]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#1A1D1B] mb-2">
                  Payment Method
                </span>
                <div className="space-y-2">
                  {(['UPI / Cards', 'No-Cost EMI (6 Months)', 'Cash on Delivery'] as PaymentMethod[]).map(
                    (method) => (
                      <label
                        key={method}
                        className={`flex items-center justify-between p-3.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                          paymentMethod === method
                            ? 'border-[#244237] bg-[#EBF1EE]/50 text-[#1A1D1B] font-medium'
                            : 'border-[#E6E2DA] bg-white text-[#4E5551]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === method}
                            onChange={() => setPaymentMethod(method)}
                            className="accent-[#244237]"
                          />
                          {method}
                        </span>
                        {method === 'No-Cost EMI (6 Months)' && (
                          <span className="text-xs text-[#244237] tabular-nums">
                            {formatINR(Math.round(grandTotal / 6))}/mo
                          </span>
                        )}
                      </label>
                    )
                  )}
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && (
            <div className="py-8 text-center">
              <div className="w-14 h-14 rounded-full bg-[#EBF1EE] text-[#244237] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <p className="text-xs font-semibold tracking-[0.06em] text-[#244237] mb-1">
                Order #{orderRef} Confirmed
              </p>
              <h3 className="font-serif text-2xl font-medium text-[#1A1D1B] mb-2">
                Preparing Your Craftsmanship Order
              </h3>
              <p className="text-sm text-[#4E5551] leading-relaxed mb-6">
                Thank you, {customerName}. Our Hyderabad workshop coordinator will confirm your delivery window for PIN {pincode} shortly.
              </p>

              <div className="text-left p-5 rounded-xl bg-white border border-[#E6E2DA] space-y-2.5 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-[#6C736F]">Pieces Ordered</span>
                  <span className="font-medium text-[#1A1D1B] tabular-nums">{confirmedCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6C736F]">Payment Method</span>
                  <span className="font-medium text-[#1A1D1B]">{paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6C736F]">Status</span>
                  <span
                    className={`font-semibold ${
                      orderCancelled ? 'text-[#A94F3B]' : 'text-[#244237]'
                    }`}
                  >
                    {orderCancelled ? 'Cancelled' : 'Confirmed'}
                  </span>
                </div>
                <div className="flex justify-between pt-2.5 border-t border-[#E6E2DA]">
                  <span className="font-semibold text-[#1A1D1B]">Total Payable</span>
                  <span className="font-semibold text-[#1A1D1B] tabular-nums">
                    {formatINR(confirmedTotal)}
                  </span>
                </div>
              </div>

              <div className="text-left p-3.5 rounded-xl bg-[#F5F3EF] border border-[#E6E2DA] text-xs text-[#4E5551] space-y-2 mb-5">
                <p className="inline-flex items-center gap-1.5 font-semibold text-[#1A1D1B]">
                  <Clock className="w-3.5 h-3.5 text-[#244237]" />
                  Cancellation Policy
                </p>
                <p className="leading-relaxed">
                  {orderCancelled
                    ? `Order #${orderRef} has been marked as cancelled.`
                    : 'Ready-made orders may be requested for cancellation before dispatch; customised orders before manufacturing begins. Submit via WhatsApp (+91 70754 85430) or aswanfurniture82@gmail.com.'}
                </p>
                {!orderCancelled && (
                  <button
                    type="button"
                    onClick={() => {
                      const res = cancelStoredOrder(orderRef);
                      if (res) setOrderCancelled(true);
                    }}
                    className="text-xs font-semibold text-[#A94F3B] hover:underline cursor-pointer"
                  >
                    Request Pre-Dispatch Cancellation
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Return to Storefront
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E6E2DA] space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#4E5551]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#4E5551]">
                <span>White-Glove Delivery</span>
                <span className="tabular-nums text-[#244237] font-medium">
                  {deliveryFee === 0 ? 'Complimentary' : formatINR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#E6E2DA] text-base font-semibold text-[#1A1D1B]">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(grandTotal)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3.5 rounded-xl bg-[#244237] hover:bg-[#1B332A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Confirm Order · {formatINR(grandTotal)}
              </button>
            )}

            {/* Accepted Payment SVG Badges */}
            <div
              className="pt-1 flex flex-wrap items-center justify-center gap-1.5"
              aria-label="Accepted payment methods"
            >
              <VisaBadgeSvg className="h-[22px] w-auto" />
              <MastercardBadgeSvg className="h-[22px] w-auto" />
              <RupayBadgeSvg className="h-[22px] w-auto" />
              <UpiBadgeSvg className="h-[22px] w-auto" />
              <NetBankingBadgeSvg className="h-[22px] w-auto" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
