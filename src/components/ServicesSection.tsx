import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AUTOMATION_WORK_ITEMS, WEBSITE_WORK_ITEMS } from '../data/studioData';
import type { ProjectScopeOption } from './ProjectBriefSection';

interface ServicesSectionProps {
  onSelectService: (scope: ProjectScopeOption) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="bg-[#ECD0AA] text-[#432444] border-b-2 border-[#432444]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-16 lg:py-24">
        {/* Section Header */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b-2 border-[#432444]">
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-xs sm:text-sm font-bold text-[#683783] mb-3">
              WHAT WE DO
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance">
              Website Development and Business Automation Services
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-base sm:text-lg leading-relaxed text-[#432444]/90 max-w-prose">
              Whether you need a professional website or a more efficient way to handle everyday operations, we build around what your business actually needs.
            </p>
          </div>
        </div>

        {/* Symmetrical 2-Column Service Grid using shared CSS Grid row tracks on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-flow-col lg:grid-rows-[auto_1fr_auto] border-b-2 border-[#432444]">
          {/* Column 1, Row 1: Website Development Intro */}
          <div
            id="websites"
            className="reveal p-6 sm:p-10 pb-6 sm:pb-8 bg-[#F4E1C5] border-b border-[#432444]/25 lg:border-r-2 lg:border-r-[#432444]"
          >
            <div className="font-mono-tabular text-xs font-bold text-[#683783]">
              01 — Website Development
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#432444] mt-2 text-balance">
              Custom Business Website Development
            </h3>
            <p className="text-base leading-relaxed text-[#432444]/90 mt-4">
              We design and develop fast, mobile-friendly business websites that explain what you do, present your services clearly, and turn visitors into enquiries.
            </p>
          </div>

          {/* Column 1, Row 2: Website Development Deliverables */}
          <div className="reveal px-6 sm:px-10 py-7 bg-[#F4E1C5] lg:border-r-2 lg:border-r-[#432444]">
            <h4 className="text-sm font-bold text-[#432444] mb-4">What we work on:</h4>
            <ul className="space-y-3">
              {WEBSITE_WORK_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#432444]">
                  <Check className="w-4 h-4 text-[#432444] bg-[#EBD109] p-0.5 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 1, Row 3: Website Development CTA */}
          <div className="reveal px-6 sm:px-10 pb-8 pt-2 bg-[#F4E1C5] border-b-2 lg:border-b-0 border-[#432444] lg:border-r-2 lg:border-r-[#432444]">
            <button
              type="button"
              onClick={() => onSelectService('Custom Business Website')}
              className="min-h-[44px] px-5 py-3 bg-[#432444] text-[#EBD109] font-bold text-sm hover:bg-[#683783] hover:text-white transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Discuss a Website Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Column 2, Row 1: Business Automation Intro */}
          <div
            id="automation"
            className="reveal p-6 sm:p-10 pb-6 sm:pb-8 bg-[#ECD0AA] border-b border-[#432444]/25"
          >
            <div className="font-mono-tabular text-xs font-bold text-[#683783]">
              02 — Business Automation
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#432444] mt-2 text-balance">
              Business Process &amp; Workflow Automation
            </h3>
            <p className="text-base leading-relaxed text-[#432444]/90 mt-4">
              We build automation systems that handle repetitive tasks, connect the tools you already use, and streamline daily operations.
            </p>
          </div>

          {/* Column 2, Row 2: Business Automation Deliverables */}
          <div className="reveal px-6 sm:px-10 py-7 bg-[#ECD0AA]">
            <h4 className="text-sm font-bold text-[#432444] mb-4">What we automate:</h4>
            <ul className="space-y-3">
              {AUTOMATION_WORK_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#432444]">
                  <Check className="w-4 h-4 text-[#432444] bg-[#D48168] p-0.5 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2, Row 3: Business Automation CTA */}
          <div className="reveal px-6 sm:px-10 pb-8 pt-2 bg-[#ECD0AA]">
            <button
              type="button"
              onClick={() => onSelectService('Back-Office / CRM Automation')}
              className="min-h-[44px] px-5 py-3 bg-[#432444] text-[#EBD109] font-bold text-sm hover:bg-[#683783] hover:text-white transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Discuss an Automation Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Closing Line Strip */}
        <div className="reveal mt-8 bg-[#432444] text-white border-2 border-[#432444] hard-offset p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-base sm:text-lg font-medium text-[#ECD0AA]">
            Not sure what to automate? Tell us what's slowing your business down and we'll suggest a practical solution.
          </p>
          <button
            type="button"
            onClick={() => onSelectService('Website + Automation Bundle')}
            className="min-h-[44px] px-5 py-2.5 bg-[#EBD109] text-[#432444] font-bold text-sm hover:bg-[#ECD0AA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Discuss a Project
          </button>
        </div>
      </div>
    </section>
  );
};
