import { useCallback, useEffect, useMemo, useState } from 'react';
import { CASE_STUDIES, NAV_ITEMS, PROFILE } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useCaseStudyView } from './hooks/useCaseStudyView';
import { useCommandPalette } from './hooks/useCommandPalette';
import { useScrollProgress } from './hooks/useScrollProgress';
import { NeuralMeshCanvas } from './components/ui/NeuralMeshCanvas';
import { Toast } from './components/ui/Toast';
import { Navbar } from './components/layout/Navbar';
import { CommandPalette } from './components/layout/CommandPalette';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { CaseStudiesCarousel } from './components/sections/CaseStudiesCarousel';
import { CaseStudyFullPage } from './components/sections/CaseStudyFullPage';
import { AboutBentoSection } from './components/sections/AboutBentoSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { VenturesSection } from './components/sections/VenturesSection';
import { CredentialsSection } from './components/sections/CredentialsSection';
import { ContactSection } from './components/sections/ContactSection';

const DEFAULT_TITLE = `${PROFILE.name} — ${PROFILE.role}`;

export default function App() {
  const scrollProgress = useScrollProgress();
  const palette = useCommandPalette();
  const caseStudy = useCaseStudyView(CASE_STUDIES);
  const sectionIds = useMemo(() => NAV_ITEMS.map((n) => n.id), []);
  const activeSection = useActiveSection(sectionIds, !caseStudy.activeStudy);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.title = caseStudy.activeStudy
      ? `${caseStudy.activeStudy.title} · ${caseStudy.activeStudy.client} | ${PROFILE.shortName}`
      : DEFAULT_TITLE;
  }, [caseStudy.activeStudy]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((current) => (current === msg ? null : current)), 2600);
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    notify(`Copied ${PROFILE.email}`);
  }, [notify]);

  const handleCopyCaseStudyLink = useCallback(() => {
    const url = window.location.href;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    notify('Copied case study link');
  }, [notify]);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenContactFromStudy = useCallback(() => {
    caseStudy.closeStudy();
    setTimeout(() => handleNavigate('contact'), 120);
  }, [caseStudy, handleNavigate]);

  return (
    <div className="min-h-screen bg-[#03040A] font-sans text-zinc-100 antialiased selection:bg-[#00F0FF]/25 selection:text-[#00F0FF]">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-[#00F0FF]/[0.06] blur-[120px]" />
        <div className="absolute top-1/4 -right-40 h-[480px] w-[480px] rounded-full bg-[#00FF9D]/[0.045] blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-indigo-500/[0.04] blur-[120px]" />
      </div>

      <NeuralMeshCanvas />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenPalette={palette.open}
        progress={scrollProgress}
        inCaseStudy={Boolean(caseStudy.activeStudy)}
        onBack={caseStudy.closeStudy}
      />

      {caseStudy.activeStudy ? (
        <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
          <CaseStudyFullPage
            study={caseStudy.activeStudy}
            onBack={caseStudy.closeStudy}
            onPrev={caseStudy.goPrev}
            onNext={caseStudy.goNext}
            onNavigateContact={handleOpenContactFromStudy}
            onCopyLink={handleCopyCaseStudyLink}
          />
        </main>
      ) : (
        <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
          <HeroSection
            onExplore={() => handleNavigate('case-studies')}
            onContact={() => handleNavigate('contact')}
            onOpenPalette={palette.open}
          />
          <CaseStudiesCarousel
            studies={CASE_STUDIES}
            onOpenStudy={caseStudy.openStudy}
          />
          <AboutBentoSection onCopyEmail={handleCopyEmail} />
          <ExperienceSection />
          <VenturesSection />
          <CredentialsSection />
          <ContactSection onCopyEmail={handleCopyEmail} />
        </main>
      )}

      <Footer />

      <CommandPalette
        isOpen={palette.isOpen}
        onClose={palette.close}
        onNavigate={(id) => {
          if (caseStudy.activeStudy) {
            caseStudy.closeStudy();
            setTimeout(() => handleNavigate(id), 100);
          } else {
            handleNavigate(id);
          }
        }}
        onOpenStudy={caseStudy.openStudy}
        onCopyEmail={handleCopyEmail}
        studies={CASE_STUDIES}
      />

      <Toast message={toast} />
    </div>
  );
}
