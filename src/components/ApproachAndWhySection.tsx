import React from 'react';
import { APPROACH_STEPS, WHY_POINTS } from '../data/studioData';

export const ApproachAndWhySection: React.FC = () => {
  return (
    <>
      {/* 04. OUR APPROACH */}
      <section
        id="approach"
        className="bg-[#432444] text-white border-b-2 border-[#ECD0AA]/25"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-16 lg:py-24">
          <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#ECD0AA]/25">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs sm:text-sm font-bold text-[#EBD109] mb-3">
                HOW WE WORK
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
                Our Website &amp; Automation Development Process
              </h2>
            </div>
            <div className="lg:col-span-5 flex items-end">
              <p className="text-base sm:text-lg leading-relaxed text-[#ECD0AA] max-w-prose">
                Every project starts with understanding the problem, not pushing a predefined package.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#ECD0AA]/25 border-b border-[#ECD0AA]/25">
            {APPROACH_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className="reveal py-8 sm:px-6 flex flex-col gap-3"
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <h3 className="font-display text-2xl font-extrabold text-white">
                  {step.number} — {step.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#ECD0AA]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. WHY BUILD2HOST — Full-Width Responsive Architectural Layout */}
      <section
        id="why"
        className="bg-[#ECD0AA] text-[#432444] border-b-2 border-[#432444]"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-16 lg:py-24">
          {/* Top Header Row matching Section 03 & Section 04 */}
          <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b-2 border-[#432444]">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs sm:text-sm font-bold text-[#683783] mb-3">
                THE WAY WE WORK
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#432444] text-balance">
                Why Businesses Choose build2host for Websites and Automation
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end gap-2">
              <p className="text-base sm:text-lg leading-relaxed text-[#432444]/90">
                A small team with direct communication and no unnecessary complexity.
              </p>
              <p className="text-sm sm:text-base font-bold text-[#432444]">
                Here's what you can expect when working with us:
              </p>
            </div>
          </div>

          {/* Responsive Structured Principle Rows */}
          <div className="divide-y-2 divide-[#432444] border-b-2 border-[#432444]">
            {WHY_POINTS.map((point, idx) => (
              <div
                key={point.id}
                className="reveal py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div className="md:col-span-1 font-mono-tabular text-sm font-bold text-[#683783]">
                  0{idx + 1}
                </div>
                <h3 className="md:col-span-4 font-display text-xl sm:text-2xl font-extrabold text-[#432444]">
                  {point.title}
                </h3>
                <p className="md:col-span-7 text-base leading-relaxed text-[#432444]/90 max-w-2xl">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
