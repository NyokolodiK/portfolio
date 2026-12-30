import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#03040A]/90 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-zinc-500">
          © 2026 Kagiso Matthews Nyokolodi
        </p>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#080B14] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
        >
          Back to Top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
