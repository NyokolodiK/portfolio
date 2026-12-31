import { ArrowRight, Command, FileText, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';

interface HeroSectionProps {
  onExplore: () => void;
  onContact: () => void;
  onOpenPalette: () => void;
}

export function HeroSection({ onExplore, onContact, onOpenPalette }: HeroSectionProps) {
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
              13+ years shipping scalable React, TypeScript, Next.js, Ruby on Rails, and Node.js / FastAPI platforms — currently architecting travel booking ecosystems and embeddable AI agents at Nawiri Group.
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
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-tr from-[#00F0FF]/25 via-transparent to-[#00FF9D]/25 opacity-75 blur-xl"
              />
              <SpotlightCard className="group relative p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
                <div className="relative aspect-[4/4.4] max-h-[440px] w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#04060E]">
                  <img
                    src="/images/kagiso-nyokolodi.jpg"
                    alt={PROFILE.name}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full scale-[1.14] object-cover object-[50%_28%] brightness-[0.88] contrast-[1.14] saturate-[0.72] transition-transform duration-700 ease-out group-hover:scale-[1.18]"
                  />

                  {/* Subtle cool studio color grade, top fade & edge vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#03040A]/80 via-[#00F0FF]/[0.06] to-[#00FF9D]/[0.09]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#03040A]/80 via-[#03040A]/30 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_34%,rgba(3,4,10,0.88)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#03040A] via-[#03040A]/75 to-transparent"
                  />

                  {/* Top status pill */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#03040A]/70 px-2.5 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D]" />
                      Available · Remote
                    </span>
                    <span className="rounded-full border border-[#00F0FF]/30 bg-[#03040A]/70 px-2.5 py-1 font-mono text-[10px] text-[#00F0FF] backdrop-blur-md">
                      UTC+2
                    </span>
                  </div>

                  {/* Bottom identity overlay */}
                  <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/[0.1] bg-[#080B14]/80 px-3.5 py-3 backdrop-blur-md">
                    <p className="font-display text-sm font-semibold tracking-tight text-zinc-50">
                      {PROFILE.name}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-zinc-400">
                      <span className="text-[#00FF9D]">EU/UK &amp; US-East Overlap</span>
                      <span className="inline-flex items-center gap-1 text-zinc-300">
                        <MapPin className="h-3 w-3 text-[#00F0FF]" aria-hidden="true" />
                        Centurion, ZA
                      </span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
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
