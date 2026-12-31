import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Link2,
  ShieldCheck,
} from 'lucide-react';
import type { CaseStudy } from '../../types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { CaseStudyPreview } from '../previews/CaseStudyPreviews';
import { AgentArchitectureDiagram } from '../previews/AgentArchitectureDiagram';
import { MigrationArchitectureDiagram } from '../previews/MigrationArchitectureDiagram';

interface CaseStudyFullPageProps {
  study: CaseStudy;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
  onNavigateContact: () => void;
  onCopyLink: () => void;
}

export function CaseStudyFullPage({
  study,
  onBack,
  onPrev,
  onNext,
  onNavigateContact,
  onCopyLink,
}: CaseStudyFullPageProps) {
  return (
    <article className="relative z-10 min-h-screen pb-24">
      <div className="sticky top-[57px] z-30 border-b border-white/[0.08] bg-[#03040A]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#080B14] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCopyLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#080B14] px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-[#00FF9D]/40 hover:text-[#00FF9D]"
              aria-label="Copy case study link"
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Copy Link</span>
            </button>
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#080B14] px-2.5 py-1.5 font-mono text-xs text-zinc-300 hover:border-[#00F0FF]/40 hover:text-white"
              aria-label="Previous project"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Previous</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#080B14] px-2.5 py-1.5 font-mono text-xs text-zinc-300 hover:border-[#00F0FF]/40 hover:text-white"
              aria-label="Next project"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[#00F0FF]">{study.index}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-300">{study.client}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-[#00FF9D]">{study.year}</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {study.subtitle}
          </p>
          {(study.liveUrl || study.repoUrl) && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-3 py-1.5 font-mono text-xs text-[#00F0FF] transition-colors hover:border-[#00F0FF]/60 hover:bg-[#00F0FF]/15"
                >
                  Visit Live Site
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {study.repoUrl && (
                <a
                  href={study.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#080B14] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-[#00FF9D]/40 hover:text-[#00FF9D]"
                >
                  View on GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {study.metrics.map((m) => (
            <SpotlightCard key={m.label} className="p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {m.label}
              </p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-zinc-100 sm:text-xl">
                {m.value}
              </p>
            </SpotlightCard>
          ))}
        </div>

        <SpotlightCard className="mb-12 p-6 sm:p-8">
          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-[#00F0FF]">
            System Flow &amp; Architecture Overview
          </p>
          {study.previewType === 'agent' ? (
            <AgentArchitectureDiagram />
          ) : study.previewType === 'migration' ? (
            <MigrationArchitectureDiagram />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {study.architectureNodes.map((node, i) => (
                <div key={node.id} className="relative flex items-center">
                  <div
                    className={`w-full rounded-xl border p-4 ${
                      node.color === 'mint'
                        ? 'border-[#00FF9D]/30 bg-[#00FF9D]/5'
                        : node.color === 'cyan'
                        ? 'border-[#00F0FF]/30 bg-[#00F0FF]/5'
                        : 'border-white/[0.1] bg-white/[0.03]'
                    }`}
                  >
                    <p className="font-mono text-[10px] text-zinc-500">0{i + 1}</p>
                    <p className="mt-1 text-sm font-semibold text-zinc-100">{node.title}</p>
                    <p className="mt-1 font-mono text-[11px] text-zinc-400">{node.sub}</p>
                  </div>
                  {i < study.architectureNodes.length - 1 && (
                    <ArrowRight
                      className="mx-2 hidden h-4 w-4 shrink-0 text-zinc-600 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="mt-8">
            <CaseStudyPreview type={study.previewType} />
          </div>
        </SpotlightCard>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Context &amp; Challenge
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {study.context}
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Architecture &amp; Execution
              </h2>
              <ul className="mt-4 space-y-3">
                {study.architecture.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#080B14]/70 p-4 text-sm leading-relaxed text-zinc-300"
                  >
                    <ChevronRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Reliability &amp; Scope Notes
              </h2>
              <div className="mt-3 rounded-xl border border-[#00F0FF]/20 bg-[#00F0FF]/5 p-5 text-sm leading-relaxed text-zinc-300">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00F0FF]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Production Boundary</span>
                </div>
                {study.reliabilityNotes}
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <SpotlightCard className="p-5">
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#00FF9D]">
                Measurable Impact
              </h2>
              <ul className="mt-4 space-y-3">
                {study.impact.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00FF9D]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard className="p-5">
              <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onNext}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#00FF9D] px-4 py-3 text-sm font-semibold text-[#03040A] transition-opacity hover:opacity-90"
              >
                Next Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#080B14] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-[#00F0FF]/40 hover:text-white"
              >
                Start a Conversation
              </button>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
