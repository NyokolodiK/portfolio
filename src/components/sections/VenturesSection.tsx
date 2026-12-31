import { ExternalLink } from 'lucide-react';
import { VENTURES_DATA } from '../../data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';

export function VenturesSection() {
  return (
    <section id="ventures" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00F0FF]">
            Independent Builds
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Ventures &amp;{' '}
            <span className="font-serif italic font-normal text-[#00FF9D]">AI Lab</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {VENTURES_DATA.map((venture) => (
            <SpotlightCard key={venture.id} className="flex flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#00FF9D]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#00FF9D] shadow-[0_0_6px_#00FF9D]"
                      aria-hidden="true"
                    />
                    {venture.status}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">{venture.urlLabel}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-zinc-100">
                  {venture.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {venture.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {venture.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {(venture.url || venture.repoUrl) && (
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    {venture.url && (
                      <a
                        href={venture.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00F0FF] hover:underline"
                      >
                        {venture.linkLabel ?? 'Visit Live Site'}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {venture.repoUrl && (
                      <a
                        href={venture.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 transition-colors hover:text-[#00FF9D] hover:underline"
                      >
                        View on GitHub
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
