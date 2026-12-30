import { useState } from 'react';
import { ArrowRight, Command, FileText } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import {
  AgentAssistantPreview,
  QuickBuilderPreview,
  TransitMapPreview,
} from '../previews/CaseStudyPreviews';

interface HeroSectionProps {
  onExplore: () => void;
  onContact: () => void;
  onOpenPalette: () => void;
}

const CONSOLE_TABS = [
  { id: 'agent', label: 'Agent Assistant' },
  { id: 'builder', label: 'Quick Builder' },
  { id: 'transit', label: 'Fleet Pricing' },
] as const;

type ConsoleTabId = (typeof CONSOLE_TABS)[number]['id'];

export function HeroSection({ onExplore, onContact, onOpenPalette }: HeroSectionProps) {
  const [consoleTab, setConsoleTab] = useState<ConsoleTabId>('agent');

  return (
    <section id="hero" className="relative z-10 overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#080B14]/85 px-3.5 py-1.5 backdrop-blur-md">
              <span className="status-pulse h-2 w-2 shrink-0 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D]" />
              <span className="truncate font-mono text-[11px] text-zinc-300">
                {PROFILE.status}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-zinc-50 sm:text-6xl">
              Principal Frontend, Senior Full-Stack &amp;{' '}
              <span className="font-serif bg-gradient-to-r from-[#00F0FF] to-[#00FF9D] bg-clip-text italic font-normal text-transparent">
                AI
              </span>{' '}
              Engineer
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              13+ years shipping scalable React, TypeScript, Next.js, and Node.js / FastAPI platforms — currently architecting travel booking ecosystems and embeddable AI agents at Nawiri Group.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#00FF9D] px-5 py-3 text-sm font-semibold text-[#03040A] shadow-[0_0_24px_rgba(0,240,255,0.22)] transition-transform hover:scale-[1.02]"
              >
                Explore Case Studies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContact}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#080B14] px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-[#00F0FF]/40"
              >
                Start a Conversation
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#080B14] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-[#00FF9D]/45 hover:text-[#00FF9D]"
              >
                <FileText className="h-4 w-4 text-[#00FF9D]" aria-hidden="true" />
                Resume
              </a>

              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-[#00F0FF]/35 hover:text-zinc-200"
              >
                <Command className="h-3 w-3 text-[#00F0FF]" aria-hidden="true" />
                Press K to navigate
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SpotlightCard className="p-4 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00FF9D]/70" />
                </div>
                <span className="font-mono text-[10px] text-zinc-500">Live Craft Preview</span>
              </div>

              <div
                role="tablist"
                aria-label="Live Craft Preview"
                className="mb-3 grid grid-cols-3 gap-1 rounded-lg border border-white/[0.06] bg-[#03040A] p-1"
              >
                {CONSOLE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={consoleTab === tab.id}
                    onClick={() => setConsoleTab(tab.id)}
                    className={`rounded-md px-2 py-1.5 font-mono text-[10px] font-medium transition-colors ${
                      consoleTab === tab.id
                        ? 'bg-white/[0.09] text-[#00F0FF]'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div role="tabpanel">
                {consoleTab === 'agent' && <AgentAssistantPreview />}
                {consoleTab === 'builder' && <QuickBuilderPreview />}
                {consoleTab === 'transit' && <TransitMapPreview />}
              </div>
            </SpotlightCard>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {PROFILE.metrics.map((metric) => (
            <SpotlightCard key={metric.label} className="p-5">
              <p className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 font-mono text-xs text-zinc-400">{metric.label}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
