import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface NotFoundViewProps {
  missingPath: string;
  onReturnHome: (sectionId?: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({
  missingPath,
  onReturnHome,
}) => {
  return (
    <main className="min-h-[75vh] bg-[#ECD0AA] text-[#432444] flex items-center">
      <div className="max-w-[900px] mx-auto px-4 sm:px-8 py-20 w-full">
        <div className="bg-[#F4E1C5] border-2 border-[#432444] hard-offset p-8 sm:p-12">
          <div className="font-mono-tabular text-sm font-bold text-[#683783]">
            HTTP 404 · Route not found
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#432444] mt-3">
            No page lives at <span className="font-mono-tabular text-[#8A2B82]">{missingPath}</span>
          </h1>
          <p className="text-base text-[#432444]/90 mt-4 max-w-xl leading-relaxed">
            The route you requested does not exist or has moved. Return to build2host.in home or jump directly to services, FAQ, or project intake.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onReturnHome('home')}
              className="min-h-[44px] px-5 py-2.5 bg-[#432444] text-[#EBD109] font-bold text-sm hover:bg-[#683783] hover:text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to build2host.in
            </button>
            <button
              type="button"
              onClick={() => onReturnHome('services')}
              className="min-h-[44px] px-4 py-2.5 bg-white border-2 border-[#432444] text-[#432444] font-bold text-sm hover:bg-[#EBD109] transition-colors cursor-pointer"
            >
              Explore Our Services
            </button>
            <button
              type="button"
              onClick={() => onReturnHome('intake')}
              className="min-h-[44px] px-4 py-2.5 bg-white border-2 border-[#432444] text-[#432444] font-bold text-sm hover:bg-[#EBD109] transition-colors cursor-pointer"
            >
              Discuss a Project
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
