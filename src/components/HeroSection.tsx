import React from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateSection }) => {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-4rem)] flex items-center bg-gradient-to-b from-[#432444] via-[#8A2B82] to-[#D48168] text-white border-b-2 border-[#432444]"
    >
      <div className="max-w-[1380px] w-full mx-auto px-4 sm:px-8 py-12 lg:py-20">
        <div className="enter-rise w-full bg-[#432444] border-2 border-[#ECD0AA] p-8 sm:p-12 lg:p-16 hard-offset-yellow flex flex-col justify-between">
          <div className="max-w-4xl">
            <p className="font-mono-tabular text-xs sm:text-sm font-semibold tracking-wide text-[#EBD109] mb-5">
              WEBSITE DEVELOPMENT &amp; BUSINESS AUTOMATION STUDIO
            </p>

            <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight leading-[1.04] text-white text-balance">
              Business Website Development &amp; Workflow Automation
            </h1>

            <p className="mt-7 text-base sm:text-xl leading-relaxed text-[#ECD0AA] max-w-3xl">
              We build professional business websites and practical automation systems that save your team time, capture more leads, and cut repetitive manual work.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateSection('intake')}
                className="min-h-[48px] px-7 py-3.5 bg-[#EBD109] text-[#432444] font-bold text-sm sm:text-base hover:bg-[#ECD0AA] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Discuss a Project
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('services')}
                className="min-h-[48px] px-6 py-3.5 border-2 border-[#ECD0AA] text-[#ECD0AA] font-semibold text-sm sm:text-base hover:bg-[#683783] hover:text-white transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Services
                <ArrowDownRight className="w-4 h-4 text-[#EBD109]" />
              </button>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#ECD0AA]/25 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm sm:text-base font-medium text-[#ECD0AA]">
              Custom-built websites and automations, delivered efficiently and designed around your business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
