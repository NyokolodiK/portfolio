import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/portfolio';
import { filterByPredicate } from '../../lib/utils';
import { SpotlightCard } from '../ui/SpotlightCard';

const FILTERS = ['All', 'Leadership & AI', 'Full-Stack', 'Cloud & Early Career'] as const;

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>('nawiri');

  const items = useMemo(
    () => filterByPredicate(EXPERIENCE_DATA, activeFilter, (role, f) => role.category === f),
    [activeFilter]
  );

  return (
    <section id="experience" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00F0FF]">
              Career History
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Experience{' '}
              <span className="font-serif italic font-normal text-[#00FF9D]">
                Timeline
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeFilter === filter
                    ? 'border-[#00F0FF]/55 bg-[#00F0FF]/10 text-[#00F0FF]'
                    : 'border-white/[0.08] bg-[#080B14] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="relative space-y-4 before:absolute before:left-4 before:top-4 before:hidden before:h-[calc(100%-2rem)] before:w-px before:bg-gradient-to-b before:from-[#00F0FF]/60 before:via-white/10 before:to-transparent sm:before:block">
          {items.map((role) => {
            const isExpanded = expandedId === role.id;
            const panelId = `exp-panel-${role.id}`;
            return (
              <div key={role.id} className="relative sm:pl-12">
                <span
                  aria-hidden="true"
                  className={`absolute left-[11px] top-7 hidden h-2.5 w-2.5 rounded-full sm:block ${
                    isExpanded
                      ? 'bg-[#00F0FF] shadow-[0_0_12px_#00F0FF]'
                      : 'border border-[#00F0FF]/60 bg-[#03040A]'
                  }`}
                />

                <SpotlightCard className="p-5 sm:p-6">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : role.id)}
                    className="flex w-full items-start justify-between gap-4 text-left"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-semibold text-zinc-100 sm:text-xl">
                          {role.company}
                        </h3>
                        <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                          {role.period}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-[#00F0FF]">{role.role}</p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-zinc-400 transition-transform ${
                        isExpanded ? 'rotate-180 text-[#00F0FF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{role.summary}</p>

                  {isExpanded && (
                    <div id={panelId} className="mt-4 border-t border-white/[0.07] pt-4">
                      <ul className="space-y-2">
                        {role.highlights.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FF9D]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {role.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.08] bg-[#04060E] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
