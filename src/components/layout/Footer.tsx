import { ArrowUp, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#03040A]/90 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-zinc-500">
          © 2026 {PROFILE.name}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#080B14] text-zinc-400 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#080B14] text-zinc-400 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Resume PDF"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#080B14] text-zinc-400 transition-colors hover:border-[#00FF9D]/40 hover:text-[#00FF9D]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#080B14] text-zinc-400 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#080B14] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
