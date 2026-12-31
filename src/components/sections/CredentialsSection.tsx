import { useMemo, useState } from 'react';
import { Award, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS_DATA, EDUCATION_DATA } from '../../data/portfolio';
import { filterByPredicate } from '../../lib/utils';
import { SpotlightCard } from '../ui/SpotlightCard';

const PROVIDERS = ['All', 'DataCamp', 'LinkedIn Learning'] as const;
const INITIAL_VISIBLE_CERTS = 6;

export function CredentialsSection() {
  const [activeProvider, setActiveProvider] = useState<string>('All');
  const [showAll, setShowAll] = useState(false);

  const certs = useMemo(
    () =>
      filterByPredicate(CERTIFICATIONS_DATA, activeProvider, (c, p) => c.provider === p),
    [activeProvider]
  );

  const isCollapsed = activeProvider === 'All' && !showAll && certs.length > INITIAL_VISIBLE_CERTS;
  const visibleCerts = isCollapsed ? certs.slice(0, INITIAL_VISIBLE_CERTS) : certs;

  return (
    <section id="credentials" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00F0FF]">
            Academic &amp; Verified Learning
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Education &amp;{' '}
            <span className="font-serif italic font-normal text-[#00FF9D]">
              Certifications
            </span>
          </h2>
        </div>

        <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-300">
          <GraduationCap className="h-4 w-4 text-[#00F0FF]" aria-hidden="true" />
          Education
        </h3>
        <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {EDUCATION_DATA.map((edu) => (
            <SpotlightCard key={edu.id} className="p-6">
              <p className="font-display text-lg font-semibold text-zinc-100">{edu.degree}</p>
              <p className="mt-1.5 font-mono text-xs text-[#00F0FF]">{edu.institution}</p>
            </SpotlightCard>
          ))}
        </div>

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-300">
            <Award className="h-4 w-4 text-[#00FF9D]" aria-hidden="true" />
            Certifications ({certs.length})
          </h3>

          <div className="flex flex-wrap gap-2">
            {PROVIDERS.map((provider) => (
              <button
                key={provider}
                type="button"
                onClick={() => setActiveProvider(provider)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeProvider === provider
                    ? 'border-[#00FF9D]/55 bg-[#00FF9D]/10 text-[#00FF9D]'
                    : 'border-white/[0.08] bg-[#080B14] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {provider}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert) => (
            <SpotlightCard key={cert.id} className="flex flex-col justify-between p-4">
              <p className="text-sm font-medium leading-snug text-zinc-100">{cert.title}</p>
              <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
                <span
                  className={
                    cert.provider === 'DataCamp' ? 'text-[#00FF9D]' : 'text-[#00F0FF]'
                  }
                >
                  {cert.provider}
                </span>
                <span className="text-zinc-500">{cert.date}</span>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {activeProvider === 'All' && certs.length > INITIAL_VISIBLE_CERTS && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#080B14] px-4 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#00FF9D]/45 hover:text-[#00FF9D]"
            >
              {showAll ? (
                <>
                  Show fewer certifications
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              ) : (
                <>
                  Show all {certs.length} certifications
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
