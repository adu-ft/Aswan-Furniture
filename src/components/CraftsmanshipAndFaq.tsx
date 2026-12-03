import { useState } from 'react';
import { FAQ_CATEGORIES } from '../data/catalog';
import {
  ChevronDownSvg,
  HandPlaneSketchSvg,
  TimberPlankSketchSvg,
  WoodChiselSketchSvg,
  WoodClampSketchSvg,
} from './AtelierSvgs';
import { ParallaxLayer } from './Parallax';
import { Reveal } from './Reveal';

interface CraftsmanshipAndFaqProps {
  onOpenCustomCraft?: () => void;
}

export function CraftsmanshipAndFaq({ onOpenCustomCraft: _onOpenCustomCraft }: CraftsmanshipAndFaqProps) {
  const [activeCategoryId, setActiveCategoryId] = useState(FAQ_CATEGORIES[0].id);
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    FAQ_CATEGORIES[0].items[0].question
  );

  const activeCategory =
    FAQ_CATEGORIES.find((c) => c.id === activeCategoryId) || FAQ_CATEGORIES[0];

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    const nextCat = FAQ_CATEGORIES.find((c) => c.id === categoryId);
    setOpenQuestion(nextCat?.items[0]?.question ?? null);
  };

  return (
    <>

      {/* Editorial FAQ Section */}
      <section
        id="faq"
        className="cv-auto relative overflow-hidden py-14 lg:py-20 bg-[#F2EFEA]/65 border-t border-[#E6E2DA]"
      >
        {/* Subtle Carpentry Line-Art Watermarks with Parallax Depth */}
        <ParallaxLayer speed={-0.12} maxOffset={22} className="pointer-events-none absolute hidden lg:block left-[2%] top-[14%]">
          <HandPlaneSketchSvg className="h-14 w-32 rotate-[5deg] text-[#9A7B4F]/[0.12]" />
        </ParallaxLayer>
        <ParallaxLayer speed={0.14} maxOffset={24} className="pointer-events-none absolute hidden xl:block left-[4%] bottom-[12%]">
          <WoodClampSketchSvg className="h-24 w-[4.5rem] -rotate-[8deg] text-[#244237]/[0.09]" />
        </ParallaxLayer>
        <ParallaxLayer speed={-0.12} maxOffset={22} className="pointer-events-none absolute hidden lg:block right-[3%] top-[16%]">
          <WoodChiselSketchSvg className="h-24 w-11 rotate-[12deg] text-[#244237]/[0.09]" />
        </ParallaxLayer>
        <ParallaxLayer speed={0.12} maxOffset={22} className="pointer-events-none absolute hidden xl:block right-[3%] bottom-[10%]">
          <TimberPlankSketchSvg className="h-12 w-36 -rotate-[5deg] text-[#9A7B4F]/[0.12]" />
        </ParallaxLayer>

        <Reveal className="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Column: Heading & Topic Navigation */}
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.08em] text-[#244237] mb-2">
                Answers, Quietly Crafted
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1D1B] mb-3">
                FAQ
              </h2>
              <p className="text-[15px] text-[#4E5551] leading-relaxed mb-8">
                Delivery windows, custom sizing, warranty, and how to reach our studio when something needs a human.
              </p>

              <nav aria-label="FAQ topics" className="space-y-0.5 mb-8">
                {FAQ_CATEGORIES.map((category) => {
                  const isActive = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategoryChange(category.id)}
                      className={`w-full text-left py-3 px-1 border-b text-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#244237] text-[#1A1D1B] font-semibold'
                          : 'border-[#E6E2DA] text-[#6C736F] hover:text-[#1A1D1B] font-medium'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </nav>

              <div className="text-sm space-y-1">
                <p className="text-[#6C736F]">Need personal assistance?</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href="mailto:aswanfurniture82@gmail.com"
                    className="font-medium text-[#1A1D1B] underline underline-offset-4 decoration-[#244237]/50 hover:text-[#244237] transition-colors"
                  >
                    aswanfurniture82@gmail.com
                  </a>
                  <span aria-hidden="true" className="text-[#B8B1A5]">·</span>
                  <a
                    href="tel:+917075485430"
                    className="font-medium text-[#1A1D1B] hover:text-[#244237] transition-colors tabular-nums"
                  >
                    +91 70754 85430
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Hairline Accordion List */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-[#E6E2DA] divide-y divide-[#E6E2DA] px-6 sm:px-8">
                {activeCategory.items.map((item) => {
                  const isOpen = openQuestion === item.question;
                  return (
                    <div key={item.question} className="py-5 sm:py-6">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : item.question)
                        }
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-6 text-left cursor-pointer"
                      >
                        <span className="text-[16px] sm:text-[17px] font-medium text-[#1A1D1B] leading-snug">
                          {item.question}
                        </span>
                        <ChevronDownSvg
                          className={`w-[18px] h-[18px] text-[#4E5551] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#244237]' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="aswan-fade-in pt-3.5 pr-8 text-[15px] text-[#4E5551] leading-relaxed">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
