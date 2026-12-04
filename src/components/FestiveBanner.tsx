import { Sparkles, Wallet } from 'lucide-react';

interface FestiveBannerProps {
  onOpenRegister?: () => void;
}

const SLAB_OFFERS = [
  { range: '₹10,000 – ₹1,00,000', badge: '2% Off', accent: false },
  { range: '₹1,00,000 – ₹3,00,000', badge: '3% Off', accent: false },
  { range: '₹3,00,000 – ₹5,00,000', badge: '4% Off', accent: true },
  { range: '₹5,00,000 and above', badge: '5% Off', accent: false },
] as const;

export function FestiveBanner({ onOpenRegister }: FestiveBannerProps) {
  return (
    <div className="relative mb-3 sm:mb-4 rounded-xl overflow-hidden border border-[#E4D7C3] bg-gradient-to-r from-[#F4ECDF] via-[#FCF9F3] to-[#F3E9D8] shadow-[0_6px_20px_rgba(36,66,55,0.06)]">
      {/* Left Crisp Vector Pine, Holly & Gold Ornament Corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        fill="none"
        className="pointer-events-none absolute -left-2 inset-y-0 h-full w-auto opacity-85 select-none"
      >
        <path
          d="M-8 38C22 44 48 32 72 14M-6 58C28 60 62 46 86 24M0 20C18 32 42 54 58 82"
          stroke="#4E6655"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M18 14L28 34M34 8L40 28M50 4L52 24M10 42L32 48M22 56L46 58"
          stroke="#6A806E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M52 52C64 38 78 36 86 48C72 56 62 60 52 52Z"
          fill="#C5A36A"
          fillOpacity="0.45"
        />
        <path
          d="M28 64C42 56 54 62 58 76C44 78 34 74 28 64Z"
          fill="#5B7260"
          fillOpacity="0.6"
        />
        <circle cx="14" cy="94" r="14" fill="#E3CEAA" stroke="#C4A167" strokeWidth="1.5" />
        <path d="M14 70V80" stroke="#A6824C" strokeWidth="1.5" />
        <path
          d="M-4 176C26 164 56 172 78 194C58 206 32 206 8 194C18 212 34 222 52 224"
          stroke="#2E4C3E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 184C26 172 44 174 52 186C38 194 24 194 12 184Z"
          fill="#2E4C3E"
          fillOpacity="0.82"
        />
        <path
          d="M26 200C38 188 56 190 62 204C48 210 34 210 26 200Z"
          fill="#3E614F"
          fillOpacity="0.75"
        />
        <circle cx="38" cy="176" r="4" fill="#9E3B2B" />
        <circle cx="46" cy="183" r="3.5" fill="#B54937" />
        <circle cx="34" cy="184" r="3" fill="#8C3123" />
      </svg>

      {/* Right Crisp Vector Botanical Foliage Corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        fill="none"
        className="pointer-events-none absolute -right-2 inset-y-0 h-full w-auto opacity-85 select-none"
      >
        <path
          d="M188 18C152 38 128 66 112 96M186 58C154 68 134 86 120 112"
          stroke="#9E7B4F"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M148 26C134 24 124 34 126 48C140 48 148 38 148 26Z"
          fill="#C29B63"
          fillOpacity="0.52"
        />
        <path
          d="M128 56C114 54 106 64 110 78C124 76 130 66 128 56Z"
          fill="#A8744B"
          fillOpacity="0.55"
        />
        <path
          d="M188 164C158 166 134 182 116 208"
          stroke="#8A6B45"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M146 184C132 182 124 192 128 206C142 204 148 194 146 184Z"
          fill="#B68B56"
          fillOpacity="0.55"
        />
        <path
          d="M170 152C156 150 148 160 152 174C166 172 172 162 170 152Z"
          fill="#5B7260"
          fillOpacity="0.45"
        />
      </svg>

      {/* Responsive Foreground Content Grid */}
      <div className="relative z-10 px-4 py-3.5 sm:px-8 sm:py-4 lg:px-14 lg:py-4 flex flex-col lg:flex-row items-center justify-between gap-3.5 lg:gap-4">
        {/* Zone 1: Christmas & New Year Home Refresh */}
        <div className="text-center lg:pr-4 shrink-0">
          <div className="inline-flex items-start gap-1">
            <p className="font-serif text-[20px] sm:text-[23px] xl:text-[26px] font-semibold leading-[1.06] text-[#1D392E] tracking-tight">
              Christmas
              <span className="block">&amp; New Year</span>
            </p>
            <Sparkles
              className="w-4 h-4 text-[#9A6340] shrink-0 mt-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>
          <p className="font-serif italic text-[19px] sm:text-[22px] xl:text-[24px] font-medium leading-none text-[#8E4F2F] mt-1">
            Home Refresh
          </p>
          <span
            aria-hidden="true"
            className="mx-auto mt-1 block w-28 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#B47D56] to-transparent"
          />
        </div>

        <div className="hidden lg:block w-px h-24 bg-[#D8C8B0]/80 shrink-0" aria-hidden="true" />

        {/* Zone 2 & 3 Combined Wrapper on Mobile, Separate on Desktop */}
        <div className="w-full lg:w-auto flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 sm:gap-5">
          {/* Zone 2: Up to 50% Off */}
          <div className="text-center shrink-0">
            <span className="block text-[12px] sm:text-[13px] font-medium text-[#3A4740]">
              Up to
            </span>
            <div className="flex items-baseline justify-center gap-1 mt-0.5 text-[#1D392E] font-serif">
              <span className="text-[32px] sm:text-[38px] xl:text-[42px] font-semibold leading-none tracking-tight tabular-nums">
                50
              </span>
              <span className="flex flex-col leading-none text-left">
                <span className="text-[14px] sm:text-[16px] font-bold">%</span>
                <span className="text-[12px] sm:text-[14px] font-semibold">Off</span>
              </span>
            </div>
          </div>

          <div className="hidden lg:block w-px h-24 bg-[#D8C8B0]/80 shrink-0" aria-hidden="true" />

          {/* Zone 3: Festive Additional Offers Slab Card */}
          <div className="shrink-0 text-center">
            <p className="font-serif text-[13px] sm:text-[14px] font-semibold text-[#1D392E] mb-1.5">
              Festive Additional Offers
            </p>
            <div className="rounded-xl bg-[#EFE2CE]/95 border border-[#E2CFAF] px-2.5 py-2 space-y-1 shadow-2xs">
              {SLAB_OFFERS.map((slab) => (
                <div
                  key={slab.range}
                  className="flex items-center justify-between gap-2.5 text-[11px] sm:text-[11.5px] font-medium text-[#2A2622] tabular-nums"
                >
                  <span className="whitespace-nowrap">{slab.range}</span>
                  <span
                    className={`px-2 py-0.5 rounded-[5px] text-[10.5px] font-semibold text-white whitespace-nowrap ${
                      slab.accent ? 'bg-[#8E4F2F]' : 'bg-[#244237]'
                    }`}
                  >
                    {slab.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:block w-px h-24 bg-[#D8C8B0]/80 shrink-0" aria-hidden="true" />

        {/* Zone 4: NO Cost EMI */}
        <div className="text-center shrink-0">
          <p className="font-serif text-[14px] sm:text-[15px] font-semibold text-[#1D392E] mb-1.5">
            NO Cost EMI
          </p>
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-white border border-[#E4DACB] shadow-2xs">
            <span className="text-[11px] sm:text-[11.5px] font-bold tracking-tight text-[#9B271B]">
              ICICI Bank
            </span>
            <span className="h-3.5 w-px bg-[#E6E0D6]" aria-hidden="true" />
            <span className="text-[11px] sm:text-[11.5px] font-bold tracking-tight text-[#00529B]">
              YES BANK
            </span>
            <span className="h-3.5 w-px bg-[#E6E0D6]" aria-hidden="true" />
            <span className="text-[11px] sm:text-[11.5px] font-bold tracking-tight text-[#97144D]">
              AXIS BANK
            </span>
          </div>
        </div>

        <div className="hidden lg:block w-px h-24 bg-[#D8C8B0]/80 shrink-0" aria-hidden="true" />

        {/* Zone 5: Register Now CTA */}
        <button
          type="button"
          onClick={onOpenRegister}
          className="group text-left flex items-center gap-2.5 sm:gap-3 rounded-xl px-2.5 py-1.5 hover:bg-white/60 transition-colors cursor-pointer shrink-0"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#244237] text-[#E6C596] flex items-center justify-center shadow-xs shrink-0 transition-transform duration-200 group-hover:scale-105">
            <Wallet className="w-5 h-5" strokeWidth={1.8} />
          </span>
          <div className="leading-snug">
            <p className="font-serif text-[15px] sm:text-[16px] font-semibold text-[#1D392E] group-hover:text-[#244237]">
              Register Now
            </p>
            <p className="text-[11.5px] sm:text-[12px] font-semibold text-[#8E4F2F]">
              &amp; get a chance to win
            </p>
            <p className="text-[11px] sm:text-[11.5px] text-[#333333] max-w-[175px]">
              additional discount coupon on your first purchase
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
