import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
  is404View?: boolean;
  onResetHome?: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'websites', label: 'Websites' },
  { id: 'automation', label: 'Automation' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'faq', label: 'FAQ' },
  { id: 'intake', label: 'Project Brief' },
];

export const Header: React.FC<HeaderProps> = ({
  onNavigateSection,
  is404View = false,
  onResetHome,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (is404View && onResetHome) {
      onResetHome();
      setTimeout(() => onNavigateSection(id), 50);
    } else {
      onNavigateSection(id);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#432444] border-b-2 border-[#ECD0AA]/25 text-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white hover:text-[#EBD109] transition-colors whitespace-nowrap shrink-0"
        >
          build2host.in
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="text-sm font-medium text-[#ECD0AA] hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + mobile/tablet drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'intake')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-[#432444] bg-[#EBD109] border-2 border-[#ECD0AA] hover:bg-[#ECD0AA] hover:text-[#432444] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Discuss a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[#ECD0AA]/40 text-white hover:bg-[#683783] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#432444] border-t border-[#ECD0AA]/20 px-4 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="min-h-[44px] flex items-center px-3 text-base font-medium text-[#ECD0AA] hover:bg-[#683783] hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'intake')}
            className="mt-2 min-h-[44px] w-full flex items-center justify-center px-4 py-2.5 text-sm font-bold text-[#432444] bg-[#EBD109] hover:bg-[#ECD0AA] transition-colors cursor-pointer"
          >
            Discuss a Project
          </button>
        </nav>
      )}
    </header>
  );
};
