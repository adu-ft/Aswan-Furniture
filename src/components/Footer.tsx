import { ArrowUp, Ruler, Users } from 'lucide-react';
import { IMAGES, type RoomCategory } from '../data/catalog';
import { SHOWROOM_INFO, type PolicySectionId } from '../data/policies';
import {
  MailEnvelopeSvg,
  MastercardBadgeSvg,
  NetBankingBadgeSvg,
  PhoneSvg,
  RupayBadgeSvg,
  SealCheckSvg,
  UpiBadgeSvg,
  VisaBadgeSvg,
  WhatsAppSvg,
} from './AtelierSvgs';

interface FooterProps {
  onSelectRoom: (room: RoomCategory | 'All') => void;
  onOpenCustomCraft: () => void;
  onOpenLeads: () => void;
  onOpenPolicies: (sectionId?: PolicySectionId) => void;
  onShowToast: (message: string) => void;
}

export function Footer({
  onSelectRoom,
  onOpenCustomCraft,
  onOpenLeads,
  onOpenPolicies,
  onShowToast,
}: FooterProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRoomLink = (room: RoomCategory) => {
    onSelectRoom(room);
    scrollTo('catalog');
  };

  return (
    <footer className="bg-[#EFECE6] border-t border-[#DFDAD0] text-[#1A1D1B]">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-14 pb-10">
        {/* Top Row: Brand & 4 Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DDD8CE]">
          {/* Brand & Direct Studio Actions */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <img
                src={IMAGES.brandLockup}
                alt="Aswan Furniture & Interiors — Custom Design. Perfectly Yours."
                referrerPolicy="no-referrer"
                className="w-[220px] sm:w-[240px] h-auto mix-blend-multiply -ml-2 select-none"
              />
              <p className="text-sm text-[#4E5551] leading-relaxed mt-3 max-w-sm">
                Handcrafted solid-wood furniture &amp; bespoke interiors for modern Indian homes. Seasoned timbers, enduring joinery, delivered with care.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="tel:+917075485430"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#DDD8CE] hover:border-[#244237] text-xs font-medium text-[#1A1D1B] transition-colors tabular-nums"
              >
                <PhoneSvg className="w-3.5 h-3.5 text-[#244237]" />
                +91 70754 85430
              </a>
              <a
                href="mailto:aswanfurniture82@gmail.com"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#DDD8CE] hover:border-[#244237] text-xs font-medium text-[#1A1D1B] transition-colors"
              >
                <MailEnvelopeSvg className="w-3.5 h-3.5 text-[#244237]" />
                aswanfurniture82@gmail.com
              </a>
              <a
                href="https://wa.me/917075485430?text=Hello%20Aswan%20Furniture%20%26%20Interiors%2C%20I%20would%20like%20to%20enquire%20about%20your%20furniture."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  onShowToast('WhatsApp Concierge: +91 70754 85430 (Mon–Sat, 9 AM – 7 PM).')
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#DDD8CE] hover:border-[#244237] text-xs font-medium text-[#1A1D1B] transition-colors cursor-pointer"
              >
                <WhatsAppSvg className="w-3.5 h-3.5 text-[#244237]" />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={onOpenCustomCraft}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#244237] hover:bg-[#1B332A] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                Custom Consult
              </button>
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#6C736F] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4E5551]">
              <li>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('shop-the-room')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Shop the Room
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('about')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Our Manufacturing Unit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onShowToast(
                      `Showroom: ${SHOWROOM_INFO.floor}, ${SHOWROOM_INFO.location}`
                    )
                  }
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Visit Hyderabad Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#6C736F] mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4E5551]">
              <li>
                <button
                  type="button"
                  onClick={() => handleRoomLink('Living')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Living
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleRoomLink('Bedroom')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Bedroom
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleRoomLink('Storage')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Storage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleRoomLink('Dining')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Dining
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#6C736F] mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4E5551]">
              <li>
                <button
                  type="button"
                  onClick={onOpenCustomCraft}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Customise Your Product
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('faq')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onShowToast(
                      'Track any order by emailing aswanfurniture82@gmail.com or messaging +91 70754 85430 on WhatsApp.'
                    )
                  }
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicies('shipping')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Shipping &amp; Delivery Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicies('support')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Support &amp; Grievance
                </button>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#6C736F] mb-4">
              Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4E5551]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicies('cancellation')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Cancellation Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicies('returns')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Return &amp; Refund Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicies('warranty')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Warranty Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicies('customised')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Customised Furniture Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicies('privacy')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicies('terms')}
                  className="hover:text-[#1A1D1B] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Row: Heritage, Showroom Location & Quality Assurance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-9 border-b border-[#DDD8CE]">
          <div>
            <p className="font-serif text-lg font-medium text-[#1A1D1B] mb-1.5">
              Proudly Handcrafted in India
            </p>
            <p className="text-xs text-[#4E5551] leading-relaxed">
              Supporting family-run woodworking ateliers across Jodhpur and Telangana while preserving heirloom timber joinery.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[#6C736F] mb-1.5">
              Showroom &amp; Support Desk
            </p>
            <p className="text-sm font-medium text-[#1A1D1B]">
              {SHOWROOM_INFO.businessName}
            </p>
            <p className="text-xs text-[#4E5551] leading-relaxed mt-1">
              {SHOWROOM_INFO.floor}, {SHOWROOM_INFO.location} Support:{' '}
              <span className="tabular-nums font-medium text-[#1A1D1B]">
                {SHOWROOM_INFO.supportPhoneDisplay}
              </span>
            </p>
          </div>

          <div className="flex items-start md:justify-end">
            <div className="bg-white rounded-xl border border-[#DDD8CE] px-4 py-3 text-left flex items-start gap-2.5">
              <SealCheckSvg className="w-5 h-5 text-[#244237] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[#244237]">
                  ISO 9001:2015 Certified Quality
                </p>
                <p className="text-[11px] text-[#6C736F] mt-0.5">
                  Kiln-seasoned moisture verification &amp; structural load tested
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Payments, Copyright & Back to Top */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <span className="text-xs text-[#6C736F]">
              © 2026 Aswan Furniture &amp; Interiors. All rights reserved.
            </span>

            {/* Payment Method SVG Badges */}
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Accepted payment methods">
              <VisaBadgeSvg className="h-[24px] w-auto" />
              <MastercardBadgeSvg className="h-[24px] w-auto" />
              <RupayBadgeSvg className="h-[24px] w-auto" />
              <UpiBadgeSvg className="h-[24px] w-auto" />
              <NetBankingBadgeSvg className="h-[24px] w-auto" />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenLeads}
              aria-label="Open Leads Dashboard"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#DDD8CE] hover:border-[#244237] text-xs font-medium text-[#1A1D1B] transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#244237]" />
              Leads
            </button>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#DDD8CE] hover:border-[#244237] text-xs font-medium text-[#1A1D1B] transition-colors cursor-pointer"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
