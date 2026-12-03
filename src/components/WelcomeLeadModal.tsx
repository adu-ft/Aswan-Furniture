import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Copy, X } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { assetUrl } from '../lib/storage';
import { saveCustomerLead } from '../lib/supabase';
import { ResilientImage } from './ResilientImage';

const welcomeMobileBanner = assetUrl('images/welcome_mobile_banner.jpg');

interface WelcomeLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast?: (message: string) => void;
  onOpenPolicy?: (section: 'terms' | 'privacy') => void;
}

export function WelcomeLeadModal({
  isOpen,
  onClose,
  onShowToast,
  onOpenPolicy,
}: WelcomeLeadModalProps) {
  const [nameInput, setNameInput] = useState('');
  const [mobileInput, setMobileInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submittedPhone, setSubmittedPhone] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    let focusTimer: number | undefined;
    if (window.innerWidth >= 768) {
      focusTimer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 120);
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      if (focusTimer !== undefined) {
        window.clearTimeout(focusTimer);
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedName = nameInput.trim();
  const hasValidName = trimmedName.length >= 2;
  const digits = mobileInput.replace(/\D/g, '').slice(0, 10);
  const isValidIndianMobile = /^[6-9]\d{9}$/.test(digits);
  const hasTenDigits = digits.length === 10;
  const isFormReady = hasValidName && hasTenDigits;

  const handleChangeName = (value: string) => {
    setNameInput(value);
    if (errorMsg) setErrorMsg(null);
  };

  const handleChangePhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 10);
    setMobileInput(cleaned);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      nameInputRef.current?.focus();
      return;
    }
    if (!hasValidName) {
      setErrorMsg('Please enter a valid name (at least 2 characters).');
      nameInputRef.current?.focus();
      return;
    }
    if (!hasTenDigits) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!isValidIndianMobile) {
      setErrorMsg('Please enter a valid Indian mobile number starting with 6–9.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    await saveCustomerLead(digits, 'welcome_popup', trimmedName);

    try {
      window.localStorage.setItem('aswan_customer_name', trimmedName);
      window.localStorage.setItem('aswan_customer_phone', `+91${digits}`);
    } catch {
      // Ignore storage quota errors
    }

    setSubmitting(false);
    setSubmittedName(trimmedName);
    setSubmittedPhone(`+91 ${digits}`);
    onShowToast?.(`Welcome to Aswan, ${trimmedName}! Your ₹10,000* privilege entry is confirmed.`);
  };

  const handleCopyCode = () => {
    try {
      navigator.clipboard?.writeText('ASWAN10K');
      onShowToast?.('Copied privilege code ASWAN10K.');
    } catch {
      onShowToast?.('Use code ASWAN10K at checkout or studio consult.');
    }
  };

  return (
    <div
      className="aswan-fade-in fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#141715]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-lead-title"
      onClick={onClose}
    >
      <div
        className="aswan-modal-enter relative w-full max-w-[380px] md:max-w-[740px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button (top-right above card on md+, inside top-right on mobile) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close signup popup"
          className="absolute right-2.5 top-2.5 md:-top-9 md:right-0 z-20 w-8 h-8 rounded-full bg-white/95 md:bg-transparent hover:bg-white md:hover:bg-white/15 text-[#1A1D1B] md:text-white shadow-xs md:shadow-none flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden bg-white shadow-[0_24px_64px_rgba(14,17,15,0.34)] border border-[#E6E2DA]/60 max-h-[92dvh] overflow-y-auto">
          {/* Left Promotional Panel (seamless full-bleed banner on mobile, vertical arch on md+) */}
          <div className="relative bg-gradient-to-b from-[#AC7C61] via-[#A17156] to-[#8C5F47] text-white px-4 py-5 pr-12 md:pt-7 md:px-6 md:pb-0 md:pr-6 flex flex-row md:flex-col items-center text-left md:text-center justify-between gap-3 md:gap-0 overflow-hidden min-h-[138px] md:min-h-[410px]">
            {/* Mobile full-bleed custom studio banner */}
            <div className="absolute inset-0 md:hidden pointer-events-none" aria-hidden="true">
              <img
                src={welcomeMobileBanner}
                alt=""
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#7D4B32]/55 via-[#8D5A40]/20 via-[45%] to-transparent" />
            </div>

            <div className="relative z-10 min-w-0">
              <p className="text-[11.5px] sm:text-[13px] md:text-[14.5px] font-medium tracking-[0.01em] text-white/95 leading-snug">
                Signup &amp; Get a Chance to
              </p>
              <p className="mt-0.5 text-[32px] sm:text-[36px] md:text-[48px] font-extrabold leading-none tracking-tight text-[#F6CA44] drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
                WIN!
              </p>
              <div className="mt-1 md:mt-1.5 inline-flex items-center gap-1.5 md:gap-2">
                <span className="text-[9.5px] md:text-xs font-medium leading-tight text-white/90 text-left">
                  Worth
                  <br />
                  UPTO
                </span>
                <span className="text-[21px] sm:text-[24px] md:text-[30px] font-bold tracking-tight leading-none text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.18)]">
                  ₹10,000<sup className="text-xs md:text-sm font-semibold ml-0.5">*</sup>
                </span>
              </div>
              <p className="mt-1.5 md:hidden text-[8.5px] font-medium tracking-[0.06em] uppercase text-white/75">
                T&amp;C Apply*
              </p>
            </div>

            {/* Curved Arch Lifestyle Visual (Desktop md+) */}
            <div className="hidden md:block relative mt-5 w-[88%] max-w-[280px] aspect-[4/3.6] rounded-t-[999px] overflow-hidden border-t-2 border-x-2 border-white/25 shadow-lg bg-[#EFECE6]">
              <ResilientImage
                src={IMAGES.coffeeTable}
                alt="Handcrafted solid Sheesham coffee table in sunlit Aswan living space"
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute bottom-2 left-3 text-[9px] font-medium tracking-[0.04em] text-[#1A1D1B]/80 bg-white/80 px-1.5 py-0.5 rounded-sm">
                T&amp;C APPLY*
              </span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-4 sm:p-6 md:p-9 bg-white flex flex-col justify-center">
            {submittedPhone ? (
              <div className="text-center py-2 sm:py-4 space-y-3.5 sm:space-y-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#EBF1EE] text-[#244237] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-[#9A7B4F] mb-1">
                    Registered Successfully
                  </p>
                  <h2
                    id="welcome-lead-title"
                    className="font-serif text-xl sm:text-2xl font-medium text-[#1A1D1B]"
                  >
                    You&rsquo;re In{submittedName ? `, ${submittedName}` : ''}!
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4E5551] leading-relaxed">
                    We&rsquo;ve saved <strong>{submittedPhone}</strong> for your chance to win
                    up to ₹10,000* &amp; studio privileges.
                  </p>
                </div>

                <div className="rounded-xl bg-[#FAF9F7] border border-[#E6E2DA] px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-2">
                  <div className="text-left">
                    <span className="block text-[10px] font-semibold tracking-[0.08em] uppercase text-[#6C736F]">
                      Welcome Code
                    </span>
                    <span className="text-sm font-bold tracking-[0.1em] text-[#244237]">
                      ASWAN10K
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E6E2DA] hover:border-[#244237] text-xs font-semibold text-[#1A1D1B] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#244237]" />
                    Copy
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
                >
                  Continue Exploring
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <p className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#9A7B4F] mb-0.5 sm:mb-1">
                    Aswan Furniture &amp; Interiors
                  </p>
                  <h2
                    id="welcome-lead-title"
                    className="text-lg sm:text-[22px] font-medium text-[#1A1D1B]"
                  >
                    Login or Signup
                  </h2>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center rounded-lg border border-[#D4CFC5] focus-within:border-[#244237] bg-white px-3.5 h-11 sm:h-12 transition-colors">
                    <input
                      ref={nameInputRef}
                      type="text"
                      autoComplete="name"
                      enterKeyHint="next"
                      maxLength={80}
                      value={nameInput}
                      onChange={(e) => handleChangeName(e.target.value)}
                      placeholder="Enter Full Name"
                      aria-label="Enter Full Name"
                      className="w-full bg-transparent text-[16px] sm:text-sm text-[#1A1D1B] placeholder:text-[#8A8F8C] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center rounded-lg border border-[#D4CFC5] focus-within:border-[#244237] bg-white px-3.5 h-11 sm:h-12 transition-colors">
                    <span className="text-sm font-medium text-[#4E5551] pr-2.5 mr-2.5 border-r border-[#E6E2DA] select-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      enterKeyHint="done"
                      autoComplete="tel-national"
                      value={digits}
                      onChange={(e) => handleChangePhone(e.target.value)}
                      placeholder="Enter Mobile No"
                      aria-label="Enter Mobile Number"
                      className="w-full bg-transparent text-[16px] sm:text-sm text-[#1A1D1B] placeholder:text-[#8A8F8C] focus:outline-none tabular-nums"
                    />
                  </div>
                  {errorMsg && (
                    <p className="mt-1 text-xs text-[#A94F3B] font-medium">{errorMsg}</p>
                  )}
                </div>

                <p className="text-[10.5px] sm:text-[11px] leading-relaxed text-[#6C736F] text-center">
                  By continuing, I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPolicy?.('terms');
                    }}
                    className="text-[#9E6E52] hover:underline font-medium cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>{' '}
                  &amp;{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPolicy?.('privacy');
                    }}
                    className="text-[#9E6E52] hover:underline font-medium cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full h-11 rounded-md text-xs sm:text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                    isFormReady
                      ? 'bg-[#244237] hover:bg-[#1B332A] text-white shadow-xs'
                      : 'bg-[#C4C4C4] hover:bg-[#B4B4B4] text-white'
                  } disabled:opacity-60`}
                >
                  {submitting ? 'Submitting...' : 'Continue'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
