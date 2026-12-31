import { useState } from 'react';
import { Zap } from 'lucide-react';
import type { PreviewType } from '../../types/portfolio';

interface AgentAssistantPreviewProps {
  compact?: boolean;
}

const AGENT_SCENARIOS = [
  {
    id: 'island-stays',
    label: 'Island Stays',
    query: 'Suggest a 5-night coastal island stay for 2 adults with direct transfers.',
    tools: ['rails_mcp', 'elasticsearch', 'file_search_rag'],
    title: 'Benguerra Island Lodge · 5 Nights',
    status: 'Available',
    detail: 'Includes helicopter transfer from Vilankulo · Grounded via live inventory & RAG policy.',
  },
  {
    id: 'safari-lodge',
    label: 'Safari Lodge',
    query: 'Check family suite availability & deposit terms for Kruger in July.',
    tools: ['rails_mcp', 'conversations_api', 'promptfoo_eval'],
    title: 'Kruger Reserve · 4 Nights',
    status: 'Verified',
    detail: '30% deposit schedule · Conservation fees itemized deterministically.',
  },
];

export function AgentAssistantPreview({ compact = false }: AgentAssistantPreviewProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = AGENT_SCENARIOS[scenarioIdx];

  return (
    <div className={`rounded-xl border border-white/[0.08] bg-[#04060E] ${compact ? 'p-3.5' : 'p-4'}`}>
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
            Nawiri AI Widget · Shadow DOM
          </span>
        </div>
        {!compact ? (
          <div className="flex gap-1">
            {AGENT_SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setScenarioIdx(idx);
                }}
                className={`rounded px-1.5 py-0.5 font-mono text-[9px] transition-colors ${
                  idx === scenarioIdx
                    ? 'border border-[#00F0FF]/40 bg-[#00F0FF]/15 text-[#00F0FF]'
                    : 'border border-white/[0.08] text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          <span className="rounded border border-[#00F0FF]/25 bg-[#00F0FF]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#00F0FF]">
            Isolated
          </span>
        )}
      </div>

      <div className="mb-2.5 flex justify-end">
        <div className="max-w-[85%] rounded-xl rounded-tr-sm bg-[#00F0FF]/15 px-3 py-1.5 text-[11px] text-zinc-100 ring-1 ring-[#00F0FF]/25">
          {scenario.query}
        </div>
      </div>

      <div className="mb-2.5 flex flex-wrap gap-1.5">
        {scenario.tools.map((tool) => (
          <span
            key={tool}
            className="inline-flex items-center gap-1 rounded-md border border-[#00FF9D]/25 bg-[#00FF9D]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#00FF9D]"
          >
            <Zap className="h-2.5 w-2.5" aria-hidden="true" />
            {tool}
          </span>
        ))}
      </div>

      <div className="rounded-lg border border-white/[0.08] bg-[#0B101D] p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-zinc-100">{scenario.title}</span>
          <span className="font-mono text-[10px] text-[#00F0FF]">{scenario.status}</span>
        </div>
        <p className="mt-1 text-[10px] text-zinc-400">{scenario.detail}</p>
      </div>
    </div>
  );
}

const BUILDER_STEPS = [
  { num: '1', label: 'Accommodation' },
  { num: '2', label: 'Transport' },
  { num: '3', label: 'Activities' },
  { num: '4', label: 'Review' },
];

const MATRIX_DAYS = [
  { day: 'Wed', date: '17' },
  { day: 'Thu', date: '18' },
  { day: 'Fri', date: '19' },
  { day: 'Sat', date: '20' },
  { day: 'Sun', date: '21' },
];

export function QuickBuilderPreview() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedNights, setSelectedNights] = useState<boolean[]>([true, true, true, false, false]);

  const toggleNight = (idx: number) => {
    setSelectedNights((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  const activeNightCount = selectedNights.filter(Boolean).length;
  const sellTotal = 3820 + activeNightCount * 220;
  const profitPct = (38.4 + activeNightCount * 0.8).toFixed(2);

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#04060E] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
          Quick Builder · Multi-Day Matrix
        </span>
        <span className="font-mono text-[10px] text-[#00FF9D]">
          Step {activeStep + 1} / 4 · Mar 2027
        </span>
      </div>

      <div className="mb-3 grid grid-cols-4 gap-1.5">
        {BUILDER_STEPS.map((step, idx) => {
          const isActive = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <button
              key={step.num}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveStep(idx);
              }}
              className={`rounded-lg border px-1.5 py-1.5 text-center transition-colors ${
                isActive
                  ? 'border-[#00F0FF]/50 bg-[#00F0FF]/10 text-[#00F0FF]'
                  : isDone
                  ? 'border-[#00FF9D]/30 bg-[#00FF9D]/10 text-[#00FF9D]'
                  : 'border-white/[0.06] bg-white/[0.02] text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <p className="font-mono text-[9px] font-bold">0{step.num}</p>
              <p className="truncate text-[9px]">{step.label}</p>
            </button>
          );
        })}
      </div>

      {activeStep === 0 && (
        <div className="space-y-2 rounded-lg border border-white/[0.07] bg-[#0B101D] p-2.5 font-mono text-[9px]">
          <div className="grid grid-cols-[96px_repeat(5,minmax(0,1fr))] items-center gap-1 text-zinc-500">
            <span className="truncate text-[8px] uppercase tracking-wider text-zinc-400">
              Accommodation
            </span>
            {MATRIX_DAYS.map((d) => (
              <span key={d.date} className="text-center">
                {d.day} {d.date}
              </span>
            ))}
          </div>

          {/* Timeline selected span */}
          <div className="grid grid-cols-[96px_repeat(5,minmax(0,1fr))] items-center gap-1">
            <span className="truncate text-zinc-300">Savannah Inn</span>
            <div className="col-span-3 truncate rounded bg-violet-500/35 px-1.5 py-0.5 text-[8px] text-violet-200 ring-1 ring-violet-400/40">
              2x Garden Rooms
            </div>
            <div className="col-span-2 truncate rounded bg-violet-500/25 px-1.5 py-0.5 text-[8px] text-violet-200/90 ring-1 ring-violet-400/30">
              3x Suites
            </div>
          </div>

          {/* Clickable room-night cells */}
          <div className="grid grid-cols-[96px_repeat(5,minmax(0,1fr))] items-center gap-1">
            <span className="truncate pl-2 text-zinc-400">Garden Room</span>
            {selectedNights.map((isSelected, idx) => (
              <button
                key={MATRIX_DAYS[idx].date}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleNight(idx);
                }}
                aria-label={`Toggle Garden Room for ${MATRIX_DAYS[idx].day} ${MATRIX_DAYS[idx].date}`}
                className={`rounded border py-0.5 text-center transition-colors ${
                  isSelected
                    ? 'border-[#00FF9D]/45 bg-[#00FF9D]/20 text-[#00FF9D]'
                    : 'border-white/[0.06] bg-white/[0.02] text-zinc-500 hover:border-white/15 hover:text-zinc-300'
                }`}
              >
                $110
              </button>
            ))}
          </div>

          {/* Availability bar row */}
          <div className="grid grid-cols-[96px_repeat(5,minmax(0,1fr))] items-center gap-1">
            <span className="truncate text-zinc-400">Highland Camp</span>
            <div className="col-span-5 h-2.5 rounded bg-gradient-to-r from-[#00FF9D]/45 via-[#00FF9D]/30 to-[#00F0FF]/30 ring-1 ring-[#00FF9D]/25" />
          </div>
        </div>
      )}

      {activeStep === 1 && (
        <div className="space-y-1.5 rounded-lg border border-white/[0.07] bg-[#0B101D] p-2.5 font-mono text-[10px]">
          <div className="flex justify-between text-zinc-200">
            <span>Airport Hub → Savannah Inn (4x4 Transfer)</span>
            <span className="text-[#00F0FF]">Included</span>
          </div>
          <div className="flex justify-between text-zinc-400">
            <span>Savannah → Highland Airstrip (Bush Flight)</span>
            <span>$640</span>
          </div>
        </div>
      )}

      {activeStep === 2 && (
        <div className="space-y-1.5 rounded-lg border border-white/[0.07] bg-[#0B101D] p-2.5 font-mono text-[10px]">
          <div className="flex justify-between text-zinc-200">
            <span>Guided Sunrise Game Drive (2x Guests)</span>
            <span className="text-[#00FF9D]">Confirmed</span>
          </div>
          <div className="flex justify-between text-zinc-400">
            <span>Conservation Park Entry &amp; Sundowner</span>
            <span>$320</span>
          </div>
        </div>
      )}

      {activeStep === 3 && (
        <div className="space-y-1.5 rounded-lg border border-white/[0.07] bg-[#0B101D] p-2.5 font-mono text-[10px]">
          <div className="flex justify-between text-zinc-200">
            <span>Itinerary · {activeNightCount} Selected Room-Nights + Transfers</span>
            <span className="text-[#00FF9D]">Ready</span>
          </div>
          <div className="flex justify-between text-zinc-400">
            <span>30% Deposit Schedule &amp; Client PDF</span>
            <span>USD {Math.round(sellTotal * 0.3).toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Availability Key + Live Sell / Profit Footer */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2 font-mono text-[9px]">
        <div className="flex items-center gap-2 text-zinc-400">
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D]" />
            Full
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
            On Request
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
            Closed
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-zinc-300">
            SELL <strong className="text-zinc-100">USD {sellTotal.toLocaleString()}</strong>
          </span>
          <span className="text-[#00FF9D]">PROFIT {profitPct}%</span>
        </div>
      </div>
    </div>
  );
}

export function MigrationPreview() {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#04060E] p-4">
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
          Moment.js → Day.js Telemetry
        </span>
        <span className="font-mono text-[10px] text-[#00FF9D]">-100% Moment ES Imports</span>
      </div>

      <div className="space-y-3">
        <div>
          <div className="mb-1 flex justify-between font-mono text-[10px]">
            <span className="text-zinc-400">Before · Moment.js &amp; Moment TZ</span>
            <span className="text-rose-400">50 tracked files</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-900">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-rose-500/80 to-amber-400/80" />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between font-mono text-[10px]">
            <span className="text-zinc-300">After · Day.js (+ UTC &amp; duration plugins)</span>
            <span className="text-[#00FF9D]">0 direct Moment imports</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-900">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#00FF9D]" />
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-white/[0.06] bg-[#0B101D] p-2 text-center">
          <p className="font-mono text-sm font-bold text-zinc-100">34</p>
          <p className="font-mono text-[9px] text-zinc-400">Files Changed</p>
        </div>
        <div className="rounded-lg border border-[#00FF9D]/25 bg-[#00FF9D]/10 p-2 text-center">
          <p className="font-mono text-sm font-bold text-[#00FF9D]">72</p>
          <p className="font-mono text-[9px] text-zinc-300">Tests Passing</p>
        </div>
      </div>
    </div>
  );
}

const CORRIDORS = [
  { id: 'ortambo', label: 'OR Tambo', km: 44, fare: 'R660' },
  { id: 'lanseria', label: 'Lanseria', km: 38, fare: 'R570' },
  { id: 'sandton', label: 'Sandton', km: 32, fare: 'R480' },
];

export function TransitMapPreview() {
  const [selected, setSelected] = useState(CORRIDORS[0]);

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#04060E] p-4">
      <div className="mb-2 flex items-center justify-between border-b border-white/[0.06] pb-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
          Gauteng Corridor Map
        </span>
        <span className="font-mono text-[10px] text-[#00F0FF]">
          Centurion → {selected.label} ({selected.km} km · {selected.fare})
        </span>
      </div>

      <svg
        viewBox="0 0 320 120"
        className="h-28 w-full"
        role="img"
        aria-label="Stylized route map connecting Centurion Hub to OR Tambo, Lanseria, Sandton, Midrand, and Pretoria"
      >
        <defs>
          <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="100%" stopColor="#00FF9D" />
          </linearGradient>
        </defs>

        <path d="M0 30 H320 M0 60 H320 M0 90 H320" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

        <path d="M155 60 Q145 30 160 18" stroke="url(#routeGlow)" strokeWidth="1.8" fill="none" strokeDasharray="4 3" />
        <path d="M155 60 Q100 42 52 38" stroke="url(#routeGlow)" strokeWidth="1.8" fill="none" />
        <path d="M155 60 Q215 48 272 42" stroke="url(#routeGlow)" strokeWidth="2.2" fill="none" />
        <path d="M155 60 Q140 82 115 98" stroke="rgba(0,240,255,0.55)" strokeWidth="1.5" fill="none" />
        <path d="M155 60 Q190 82 222 96" stroke="rgba(0,255,157,0.55)" strokeWidth="1.5" fill="none" />

        <circle cx="155" cy="60" r="5.5" fill="#00F0FF" />
        <circle cx="155" cy="60" r="10" fill="none" stroke="#00F0FF" strokeOpacity="0.4" />
        <text x="165" y="63" fill="#e4e4e7" fontSize="8" fontFamily="JetBrains Mono, monospace">Centurion</text>

        <circle cx="160" cy="18" r="3.5" fill="#00FF9D" />
        <text x="168" y="21" fill="#a1a1aa" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Pretoria</text>

        <circle cx="52" cy="38" r="3.5" fill="#00F0FF" />
        <text x="14" y="29" fill="#a1a1aa" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Lanseria</text>

        <circle cx="272" cy="42" r="4" fill="#00FF9D" />
        <text x="234" y="30" fill="#00FF9D" fontSize="7.5" fontFamily="JetBrains Mono, monospace">OR Tambo</text>

        <circle cx="115" cy="98" r="3.2" fill="#00F0FF" />
        <text x="72" y="108" fill="#a1a1aa" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Sandton</text>

        <circle cx="222" cy="96" r="3.2" fill="#00FF9D" />
        <text x="200" y="110" fill="#a1a1aa" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Midrand</text>
      </svg>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px]">
        <div className="flex gap-1">
          {CORRIDORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelected(c);
              }}
              className={`rounded border px-2 py-0.5 transition-colors ${
                selected.id === c.id
                  ? 'border-[#00F0FF]/40 bg-[#00F0FF]/15 text-[#00F0FF]'
                  : 'border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <span className="rounded border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 text-zinc-300">
          Haval H6 GT · R15/km
        </span>
      </div>
    </div>
  );
}

interface CaseStudyPreviewProps {
  type: PreviewType;
}

export function CaseStudyPreview({ type }: CaseStudyPreviewProps) {
  switch (type) {
    case 'agent':
      return <AgentAssistantPreview compact />;
    case 'builder':
      return <QuickBuilderPreview />;
    case 'migration':
      return <MigrationPreview />;
    case 'transit':
      return <TransitMapPreview />;
  }
}
