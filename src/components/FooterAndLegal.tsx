import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface FooterAndLegalProps {
  onNavigateSection: (sectionId: string) => void;
  onResetHome?: () => void;
  is404View?: boolean;
}

export const FooterAndLegal: React.FC<FooterAndLegalProps> = ({
  onNavigateSection,
  onResetHome,
  is404View = false,
}) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && privacyOpen) {
        setPrivacyOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [privacyOpen]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (is404View && onResetHome) {
      onResetHome();
      setTimeout(() => onNavigateSection(id), 50);
    } else {
      onNavigateSection(id);
    }
  };

  return (
    <footer className="bg-[#432444] text-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-12">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#ECD0AA]/25">
          <div>
            <div className="font-display text-2xl font-extrabold text-white">
              build2host.in
            </div>
            <p className="text-sm sm:text-base text-[#ECD0AA] mt-2 max-w-md">
              Website development and business automation, built around the way you work.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#ECD0AA]"
          >
            <a
              href="#home"
              onClick={(e) => handleLink(e, 'home')}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              Home
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#websites"
              onClick={(e) => handleLink(e, 'websites')}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              Websites
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#automation"
              onClick={(e) => handleLink(e, 'automation')}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              Automation
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#faq"
              onClick={(e) => handleLink(e, 'faq')}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              FAQ
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#intake"
              onClick={(e) => handleLink(e, 'intake')}
              className="hover:text-[#EBD109] underline-offset-4 hover:underline"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 text-xs text-[#ECD0AA]/90 flex flex-wrap items-center gap-2">
          <span>© 2026 build2host.in</span>
          <span aria-hidden="true">·</span>
          <span>All rights reserved</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Privacy Policy
          </button>
        </div>
      </div>

      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 bg-[#432444]/85 flex items-center justify-center p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="bg-[#ECD0AA] text-[#432444] border-2 border-[#432444] hard-offset-yellow max-w-lg w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#432444]">
              <h3 id="privacy-modal-title" className="font-display text-xl font-extrabold">
                Privacy Policy
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center bg-[#432444] text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <p>
                build2host.in uses the details submitted through the project intake form strictly to evaluate and reply to your inquiry.
              </p>
              <p>
                We never sell contact data, run third-party advertising trackers, or subscribe you to marketing lists.
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
