import { useState } from 'react';
import { Clock, Copy, FileText, Github, Linkedin } from 'lucide-react';
import { PROFILE, TECH_STACK_TABS } from '../../data/portfolio';
import { useLiveSastClock } from '../../hooks/useLiveSastClock';
import { SpotlightCard } from '../ui/SpotlightCard';

interface AboutBentoSectionProps {
  onCopyEmail: () => void;
}

export function AboutBentoSection({ onCopyEmail }: AboutBentoSectionProps) {
  const clock = useLiveSastClock();
  const stackCategories = Object.keys(TECH_STACK_TABS);
  const [activeTab, setActiveTab] = useState(stackCategories[0]);

  return (
    <section id="about" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00F0FF]">
            Engineering Profile
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            About &amp;{' '}
            <span className="font-serif italic font-normal text-[#00FF9D]">
              Capabilities
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-8">
            <div className="flex items-center gap-4">
              <img
                src="/images/kagiso-nyokolodi.jpg"
                alt="Kagiso Matthews Nyokolodi"
                width={64}
                height={64}
                loading="lazy"
                className="h-14 w-14 shrink-0 rounded-2xl border border-[#00F0FF]/35 object-cover object-top shadow-[0_0_20px_rgba(0,240,255,0.12)] sm:h-16 sm:w-16"
              />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#00F0FF]">
                  {PROFILE.role}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-zinc-200">
                  {PROFILE.name}
                </p>
              </div>
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-zinc-100 sm:text-3xl">
              Building resilient interfaces and practical AI systems that hold up in production.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              With 13+ years spanning travel platforms, enterprise full-stack delivery (Node.js, Express.js, AWS), and founder-led SaaS, I specialize in React, TypeScript, Next.js, and modern web ecosystems. At Nawiri Group, I lead frontend architecture across core B2B travel and partner platforms—shipping payments-adjacent flows (pricing, invoices, fees, deposits), embeddable Preact/Shadow DOM AI assistants, and large-scale refactoring initiatives backed by automated tests.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              My strength lies at the intersection of crisp UI craft and pragmatic AI integration—connecting clean client architectures to Ruby on Rails APIs, FastAPI, Elasticsearch, OpenAI Responses &amp; Conversations APIs, RAG pipelines, and Model Context Protocol (MCP) tool servers backed by Promptfoo, Arize Signal, and PostHog observability.
            </p>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-[#00F0FF]" aria-hidden="true" />
                  Pretoria / Centurion
                </span>
                <span className="font-mono text-[10px] text-[#00FF9D]">SAST / UTC+2</span>
              </div>
              <p className="mt-5 font-mono text-4xl font-bold tracking-tight text-zinc-50">
                {clock.time}
              </p>
              <p className="mt-1 font-mono text-xs text-zinc-500">{clock.date}</p>
            </div>

            <div className="mt-6 space-y-2 border-t border-white/[0.08] pt-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Europe / UK Overlap</span>
                <span className={`font-mono ${clock.euOverlap ? 'text-[#00FF9D]' : 'text-zinc-500'}`}>
                  {clock.euOverlap ? '● Active now' : '○ Off-peak'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">US Eastern Overlap</span>
                <span className={`font-mono ${clock.usOverlap ? 'text-[#00FF9D]' : 'text-zinc-500'}`}>
                  {clock.usOverlap ? '● Active now' : '○ Off-peak'}
                </span>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6 sm:p-8 lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                Technical Stack
              </p>
              <div role="tablist" aria-label="Technical stack categories" className="flex flex-wrap gap-1.5">
                {stackCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === cat}
                    onClick={() => setActiveTab(cat)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      activeTab === cat
                        ? 'border-[#00F0FF]/50 bg-[#00F0FF]/10 text-[#00F0FF]'
                        : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div role="tabpanel" className="flex flex-wrap gap-2">
              {TECH_STACK_TABS[activeTab].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-[#04060E] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-[#00FF9D]/40 hover:text-[#00FF9D]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#00FF9D]">
                Quick Connect
              </p>
              <p className="mt-2 text-sm text-zinc-300">
                Reach out directly for remote Principal / Senior Frontend &amp; AI roles or advisory work.
              </p>
            </div>

            <div className="mt-5 space-y-2">
              <button
                type="button"
                onClick={onCopyEmail}
                className="flex w-full items-center justify-between rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-3.5 py-2.5 font-mono text-xs text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/20"
              >
                <span className="truncate">{PROFILE.email}</span>
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 font-mono text-[11px] text-zinc-300 hover:border-white/25 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 font-mono text-[11px] text-zinc-300 hover:border-white/25 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#00FF9D]/25 bg-[#00FF9D]/10 px-2.5 py-2 font-mono text-[11px] text-[#00FF9D] hover:border-[#00FF9D]/50 hover:bg-[#00FF9D]/15"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Resume
                </a>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
