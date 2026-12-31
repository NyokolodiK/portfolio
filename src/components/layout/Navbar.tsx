import { useState } from 'react';
import { Command, FileText, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenPalette: () => void;
  progress: number;
  inCaseStudy: boolean;
  onBack: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onOpenPalette,
  progress,
  inCaseStudy,
  onBack,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    if (inCaseStudy) {
      onBack();
      setTimeout(() => onNavigate(id), 80);
    } else {
      onNavigate(id);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#03040A]/80 backdrop-blur-xl">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-lg border border-[#00F0FF] bg-[#080B14] px-3 py-2 font-mono text-xs font-semibold text-[#00F0FF] shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Top gradient scroll-progress bar (compositor-friendly scaleX) */}
      <div className="h-[2px] w-full overflow-hidden bg-transparent" aria-hidden="true">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#00F0FF] to-[#00FF9D] transition-transform duration-100"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress / 100))})` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => (inCaseStudy ? onBack() : onNavigate('hero'))}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00F0FF]/35 bg-[#080B14] font-mono text-xs font-bold text-[#00F0FF] transition-all group-hover:border-[#00F0FF] group-hover:shadow-[0_0_16px_rgba(0,240,255,0.28)]">
            {PROFILE.initials}
          </span>
          <div className="text-left">
            <p className="text-sm font-semibold tracking-tight text-zinc-100">
              {PROFILE.shortName}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Principal Engineer
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = !inCaseStudy && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-white/[0.08] text-[#00F0FF]'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#080B14] px-2.5 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-[#00FF9D]/45 hover:text-[#00FF9D] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#00FF9D]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden items-center rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#00FF9D] px-3 py-1.5 text-xs font-semibold text-[#03040A] transition-opacity hover:opacity-90 lg:inline-flex"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#080B14] px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-[#00F0FF]/40 hover:text-white"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5 text-[#00F0FF]" aria-hidden="true" />
            <span className="hidden sm:inline">K</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex rounded-lg border border-white/[0.1] bg-[#080B14] p-2 text-zinc-300 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="border-t border-white/[0.08] bg-[#03040A] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="rounded-lg px-3 py-2 text-left text-sm text-zinc-300 hover:bg-white/[0.06] hover:text-[#00F0FF]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
