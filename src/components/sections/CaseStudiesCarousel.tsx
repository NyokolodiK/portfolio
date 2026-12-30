import { useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CaseStudy } from '../../types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { CaseStudyPreview } from '../previews/CaseStudyPreviews';

interface CaseStudiesCarouselProps {
  studies: CaseStudy[];
  onOpenStudy: (id: string) => void;
}

export function CaseStudiesCarousel({ studies, onOpenStudy }: CaseStudiesCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(340, el.clientWidth * 0.72);
    el.scrollBy({ left: dir * distance, behavior: 'smooth' });
  };

  return (
    <section id="case-studies" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00F0FF]">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Featured{' '}
              <span className="font-serif italic font-normal text-[#00FF9D]">
                Case Studies
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-[#080B14] text-zinc-300 transition-colors hover:border-[#00F0FF]/45 hover:text-[#00F0FF]"
              aria-label="Scroll case studies left"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-[#080B14] text-zinc-300 transition-colors hover:border-[#00F0FF]/45 hover:text-[#00F0FF]"
              aria-label="Scroll case studies right"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {studies.map((study) => (
            <SpotlightCard
              key={study.id}
              onClick={() => onOpenStudy(study.id)}
              className="group flex w-[88vw] shrink-0 cursor-pointer snap-start flex-col justify-between p-6 sm:w-[460px] lg:w-[500px]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#00F0FF]">
                    {study.index} / {study.client}
                  </span>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    {study.year}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-[#00F0FF]">
                  {study.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#00FF9D]/90">{study.tag}</p>

                <div className="my-5">
                  <CaseStudyPreview type={study.previewType} />
                </div>

                <p className="text-sm leading-relaxed text-zinc-400">{study.subtitle}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {study.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenStudy(study.id);
                  }}
                  aria-label={`Open ${study.title} case study`}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-zinc-100 transition-colors group-hover:text-[#00FF9D]"
                >
                  Open
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
