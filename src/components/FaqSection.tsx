import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/studioData';

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="bg-[#432444] text-white border-b-2 border-[#ECD0AA]/25"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          }),
        }}
      />
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Header Column */}
          <div className="reveal lg:col-span-5">
            <p className="font-mono-tabular text-xs sm:text-sm font-bold text-[#EBD109] mb-3">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
              Website Development &amp; Automation FAQs
            </h2>
          </div>

          {/* Right Accordion Column */}
          <div className="reveal lg:col-span-7 border-t-2 border-[#ECD0AA]/30 divide-y-2 divide-[#ECD0AA]/30">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 font-display font-bold text-lg sm:text-xl text-white hover:text-[#EBD109] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#EBD109] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${faq.id}`}
                    aria-hidden={!isOpen}
                    className={`faq-panel ${isOpen ? 'is-open' : ''}`}
                  >
                    <div>
                      <p className="pb-6 text-sm sm:text-base leading-relaxed text-[#ECD0AA] max-w-2xl">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
