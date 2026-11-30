import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ApproachAndWhySection } from './components/ApproachAndWhySection';
import { FaqSection } from './components/FaqSection';
import { ProjectBriefSection, ProjectScopeOption } from './components/ProjectBriefSection';
import { FooterAndLegal } from './components/FooterAndLegal';
import { NotFoundView } from './components/NotFoundView';

export default function App() {
  const [preselectedScope, setPreselectedScope] = useState<ProjectScopeOption | undefined>(
    undefined
  );
  const [missingPath, setMissingPath] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const p = window.location.pathname;
    if (p && p !== '/' && p !== '/index.html') {
      return p;
    }
    return null;
  });

  useEffect(() => {
    const handlePop = () => {
      const p = window.location.pathname;
      if (p && p !== '/' && p !== '/index.html') {
        setMissingPath(p);
      } else {
        setMissingPath(null);
      }
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (nodes.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [missingPath]);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home' || sectionId === 'top') {
      window.scrollTo({ top: 0 });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ block: 'start' });
    }
  };

  const handleSelectService = (scope: ProjectScopeOption) => {
    setPreselectedScope(scope);
    scrollToSection('intake');
  };

  const handleReturnFrom404 = (sectionId?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setMissingPath(null);
    if (sectionId) {
      setTimeout(() => scrollToSection(sectionId), 60);
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#432444]">
      <Header
        onNavigateSection={scrollToSection}
        is404View={Boolean(missingPath)}
        onResetHome={() => handleReturnFrom404()}
      />

      {missingPath ? (
        <NotFoundView
          missingPath={missingPath}
          onReturnHome={handleReturnFrom404}
        />
      ) : (
        <main className="flex-1">
          <HeroSection onNavigateSection={scrollToSection} />
          <ServicesSection onSelectService={handleSelectService} />
          <ApproachAndWhySection />
          <FaqSection />
          <ProjectBriefSection preselectedScope={preselectedScope} />
        </main>
      )}

      <FooterAndLegal
        onNavigateSection={scrollToSection}
        is404View={Boolean(missingPath)}
        onResetHome={() => handleReturnFrom404()}
      />
    </div>
  );
}
