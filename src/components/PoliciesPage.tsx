import { useEffect } from 'react';
import { ArrowLeft, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import {
  POLICY_EFFECTIVE_DATE,
  POLICY_SECTIONS,
  SHOWROOM_INFO,
  type PolicySectionId,
} from '../data/policies';
import { WhatsAppSvg } from './AtelierSvgs';

interface PoliciesPageProps {
  activeSection?: PolicySectionId;
  onSelectSection: (sectionId: PolicySectionId) => void;
  onBackHome: () => void;
}

export function PoliciesPage({
  activeSection = 'shipping',
  onSelectSection,
  onBackHome,
}: PoliciesPageProps) {
  useEffect(() => {
    if (!activeSection) return;
    const target = document.getElementById(`policy-${activeSection}`);
    if (target) {
      const timer = window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [activeSection]);

  return (
    <div className="bg-[#FAF9F7] min-h-screen pb-16">
      {/* Top Editorial Header */}
      <div className="bg-[#F2EFEA]/80 border-b border-[#E6E2DA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#6C736F] hover:text-[#244237] transition-colors cursor-pointer mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Storefront
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A7B4F]">
                {SHOWROOM_INFO.businessName} · {SHOWROOM_INFO.tagline}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#1A1D1B] mt-1 leading-tight">
                Customer Policies &amp; Terms of Service
              </h1>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E6E2DA] text-xs text-[#4E5551] shrink-0 self-start lg:self-auto">
              <ShieldCheck className="w-4 h-4 text-[#244237]" />
              <span>
                Effective Date:{' '}
                <strong className="text-[#1A1D1B]">{POLICY_EFFECTIVE_DATE}</strong>
              </span>
            </div>
          </div>

          {/* Mobile Quick Section Pills */}
          <div className="mt-5 flex lg:hidden gap-2 overflow-x-auto no-scrollbar pb-1">
            {POLICY_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(sec.id)}
                  className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#244237] text-white border-[#244237]'
                      : 'bg-white text-[#4E5551] border-[#E6E2DA] hover:border-[#244237]'
                  }`}
                >
                  {sec.number}. {sec.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Layout: Desktop Sticky Index + Policy Sections */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-[96px]">
            <div className="rounded-2xl bg-white border border-[#E6E2DA] p-4 space-y-1.5 shadow-2xs">
              <p className="px-2.5 pb-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6C736F] border-b border-[#EFECE6]">
                Contents
              </p>
              {POLICY_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => onSelectSection(sec.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors flex items-center gap-2.5 cursor-pointer ${
                      isActive
                        ? 'bg-[#EBF1EE] text-[#244237] font-semibold'
                        : 'text-[#4E5551] hover:bg-[#FAF9F7] hover:text-[#1A1D1B]'
                    }`}
                  >
                    <span className="text-[11px] font-bold text-[#9A7B4F] tabular-nums w-4">
                      0{sec.number}
                    </span>
                    <span className="truncate">{sec.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Policy Document Body */}
          <div className="lg:col-span-9 space-y-6">
            {POLICY_SECTIONS.map((section) => (
              <article
                key={section.id}
                id={`policy-${section.id}`}
                className="scroll-mt-24 rounded-2xl bg-white border border-[#E6E2DA] p-5 sm:p-8 shadow-2xs space-y-5"
              >
                <div className="border-b border-[#EFECE6] pb-4">
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A7B4F]">
                    Section 0{section.number}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[26px] font-medium text-[#1A1D1B] mt-1">
                    {section.number}. {section.title}
                  </h2>
                  {section.intro?.map((para, idx) => (
                    <p
                      key={idx}
                      className="mt-2.5 text-sm sm:text-[15px] text-[#4E5551] leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {section.id === 'support' && (
                  <div className="rounded-xl bg-[#FAF9F7] border border-[#E6E2DA] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#6C736F]">
                        Business Name &amp; Showroom
                      </p>
                      <p className="font-semibold text-[#1A1D1B]">
                        {SHOWROOM_INFO.businessName}
                      </p>
                      <p className="text-[#4E5551] flex items-start gap-2 leading-relaxed">
                        <MapPin className="w-4 h-4 text-[#244237] shrink-0 mt-0.5" />
                        <span>
                          {SHOWROOM_INFO.floor}, {SHOWROOM_INFO.location}
                        </span>
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#6C736F]">
                        Direct Customer Support
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={SHOWROOM_INFO.supportTelHref}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#DDD8CE] hover:border-[#244237] text-xs font-semibold text-[#1A1D1B] tabular-nums transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#244237]" />
                          {SHOWROOM_INFO.supportPhoneDisplay}
                        </a>
                        <a
                          href={SHOWROOM_INFO.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#DDD8CE] hover:border-[#244237] text-xs font-semibold text-[#1A1D1B] transition-colors"
                        >
                          <WhatsAppSvg className="w-3.5 h-3.5 text-[#244237]" />
                          WhatsApp Support
                        </a>
                        <a
                          href={`mailto:${SHOWROOM_INFO.supportEmail}`}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#DDD8CE] hover:border-[#244237] text-xs font-semibold text-[#1A1D1B] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#244237]" />
                          {SHOWROOM_INFO.supportEmail}
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-5">
                  {section.subsections.map((sub, subIdx) => (
                    <div key={subIdx} className="space-y-2">
                      {sub.title && (
                        <h3 className="font-sans text-[15px] sm:text-base font-semibold text-[#1A1D1B]">
                          {sub.title}
                        </h3>
                      )}
                      {sub.paragraphs?.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm text-[#4E5551] leading-relaxed"
                        >
                          {para}
                        </p>
                      ))}
                      {sub.bullets && (
                        <ul className="space-y-1.5 pl-4 text-sm text-[#4E5551] leading-relaxed list-disc marker:text-[#244237]">
                          {sub.bullets.map((item, bIdx) => (
                            <li key={bIdx}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}

            {/* Our Commitment Closing Card */}
            <div className="rounded-2xl bg-[#244237] text-white p-6 sm:p-8 space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E6D5B8]">
                Our Commitment
              </p>
              <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed max-w-3xl">
                At Aswan Furniture &amp; Interiors, our goal is to make furniture buying simple,
                transparent and comfortable. Whether you choose a ready-made design or create
                something customised for your home, we aim to provide clear communication,
                quality products and reliable customer assistance.
              </p>
              <div className="pt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-white/80">
                <span className="font-semibold tracking-[0.08em] uppercase text-white">
                  {SHOWROOM_INFO.businessName}
                </span>
                <span className="italic font-serif text-sm text-[#E6D5B8]">
                  {SHOWROOM_INFO.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
