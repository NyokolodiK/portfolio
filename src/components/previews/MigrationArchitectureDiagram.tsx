const TZ_PARSING_ROWS = [
  { zone: 'Johannesburg', localInUtc: '31 Oct, 22:30', explicitUtc: '1 Nov, 00:30', drifted: true },
  { zone: 'New York', localInUtc: '1 Nov, 04:30', explicitUtc: '1 Nov, 00:30', drifted: true },
  { zone: 'UTC', localInUtc: '1 Nov, 00:30', explicitUtc: '1 Nov, 00:30', drifted: false },
];

export function MigrationArchitectureDiagram() {
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#04060E] p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
              Frontend Architecture · From Moment.js to Day.js
            </span>
          </div>
          <span className="font-mono text-[10px] text-zinc-400">
            → Arrows point to dependencies
          </span>
        </div>

        <svg
          viewBox="0 0 1040 530"
          className="mx-auto block h-auto w-full min-w-[720px]"
          role="img"
          aria-label="Frontend architecture diagram showing migration from Moment.js and date-fns to Day.js across React and Webpack features, and Product Finder delegating its 62-day limit calculation to a shared date helper backed by Day.js end.diff(start, 'day')."
        >
          <defs>
            <marker
              id="mig-arrow-muted"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#94A3B8" />
            </marker>
            <marker
              id="mig-arrow-mint"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#00FF9D" />
            </marker>
          </defs>

          {/* Section 01 Header */}
          <text
            x="16"
            y="24"
            fill="#00F0FF"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.14em"
          >
            01 REACT / WEBPACK
          </text>

          {/* Left Panel: Before the Day.js switch */}
          <g>
            <rect
              x="16"
              y="38"
              width="492"
              height="294"
              rx="14"
              fill="#0A0E1A"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.25"
            />
            <text
              x="38"
              y="70"
              fill="#E4E4E7"
              fontSize="16"
              fontWeight="700"
              fontFamily="Space Grotesk, Inter, sans-serif"
            >
              Before the Day.js switch
            </text>

            {/* Top Box */}
            <rect
              x="38"
              y="88"
              width="448"
              height="48"
              rx="10"
              fill="#111827"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <text
              x="262"
              y="117"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Itineraries, availability and Product Finder
            </text>

            {/* Arrows down from Top Box */}
            <line
              x1="146"
              y1="136"
              x2="146"
              y2="162"
              stroke="#94A3B8"
              strokeWidth="1.6"
              markerEnd="url(#mig-arrow-muted)"
            />
            <line
              x1="378"
              y1="136"
              x2="378"
              y2="162"
              stroke="#94A3B8"
              strokeWidth="1.6"
              markerEnd="url(#mig-arrow-muted)"
            />

            {/* Middle Left: Shared helpers */}
            <rect
              x="38"
              y="166"
              width="214"
              height="62"
              rx="10"
              fill="#111827"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <text
              x="145"
              y="193"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="14"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Shared helpers
            </text>
            <text
              x="145"
              y="213"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="11.5"
              fontFamily="JetBrains Mono, monospace"
            >
              Dates and ranges
            </text>

            {/* Middle Right: Direct calls */}
            <rect
              x="272"
              y="166"
              width="214"
              height="62"
              rx="10"
              fill="#111827"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <text
              x="379"
              y="193"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="14"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Direct calls
            </text>
            <text
              x="379"
              y="213"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="11.5"
              fontFamily="JetBrains Mono, monospace"
            >
              Feature code
            </text>

            {/* Arrows down to Moment.js + date-fns */}
            <line
              x1="146"
              y1="228"
              x2="146"
              y2="254"
              stroke="#94A3B8"
              strokeWidth="1.6"
              markerEnd="url(#mig-arrow-muted)"
            />
            <line
              x1="378"
              y1="228"
              x2="378"
              y2="254"
              stroke="#94A3B8"
              strokeWidth="1.6"
              markerEnd="url(#mig-arrow-muted)"
            />

            {/* Bottom Box: Moment.js + date-fns */}
            <rect
              x="38"
              y="258"
              width="448"
              height="56"
              rx="10"
              fill="#1E1420"
              stroke="#F43F5E"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
            <text
              x="262"
              y="283"
              textAnchor="middle"
              fill="#FFE4E6"
              fontSize="15"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              Moment.js + date-fns
            </text>
            <text
              x="262"
              y="302"
              textAnchor="middle"
              fill="#FDA4AF"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              Moment Timezone for the app default
            </text>
          </g>

          {/* Right Panel: After the migration */}
          <g>
            <rect
              x="532"
              y="38"
              width="492"
              height="294"
              rx="14"
              fill="#071916"
              stroke="#00FF9D"
              strokeOpacity="0.3"
              strokeWidth="1.25"
            />
            <text
              x="554"
              y="70"
              fill="#00FF9D"
              fontSize="16"
              fontWeight="700"
              fontFamily="Space Grotesk, Inter, sans-serif"
            >
              After the migration
            </text>

            {/* Top Box */}
            <rect
              x="554"
              y="88"
              width="448"
              height="48"
              rx="10"
              fill="#0B141E"
              stroke="rgba(0,255,157,0.22)"
              strokeWidth="1"
            />
            <text
              x="778"
              y="117"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Itineraries, availability and Product Finder
            </text>

            {/* Arrows down */}
            <line
              x1="662"
              y1="136"
              x2="662"
              y2="162"
              stroke="#00FF9D"
              strokeWidth="1.6"
              markerEnd="url(#mig-arrow-mint)"
            />
            <line
              x1="894"
              y1="136"
              x2="894"
              y2="162"
              stroke="#00FF9D"
              strokeWidth="1.6"
              markerEnd="url(#mig-arrow-mint)"
            />

            {/* Middle Left: Shared helpers */}
            <rect
              x="554"
              y="166"
              width="214"
              height="62"
              rx="10"
              fill="#0B141E"
              stroke="rgba(0,255,157,0.22)"
              strokeWidth="1"
            />
            <text
              x="661"
              y="193"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="14"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Shared helpers
            </text>
            <text
              x="661"
              y="213"
              textAnchor="middle"
              fill="#A7F3D0"
              fontSize="11.5"
              fontFamily="JetBrains Mono, monospace"
            >
              Dates and ranges
            </text>

            {/* Middle Right: Direct calls */}
            <rect
              x="788"
              y="166"
              width="214"
              height="62"
              rx="10"
              fill="#0B141E"
              stroke="rgba(0,255,157,0.22)"
              strokeWidth="1"
            />
            <text
              x="895"
              y="193"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="14"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Direct calls
            </text>
            <text
              x="895"
              y="213"
              textAnchor="middle"
              fill="#A7F3D0"
              fontSize="11.5"
              fontFamily="JetBrains Mono, monospace"
            >
              Feature code
            </text>

            {/* Arrows down to Day.js */}
            <line
              x1="662"
              y1="228"
              x2="662"
              y2="254"
              stroke="#00FF9D"
              strokeWidth="1.6"
              markerEnd="url(#mig-arrow-mint)"
            />
            <line
              x1="894"
              y1="228"
              x2="894"
              y2="254"
              stroke="#00FF9D"
              strokeWidth="1.6"
              markerEnd="url(#mig-arrow-mint)"
            />

            {/* Bottom Box: Day.js */}
            <rect
              x="554"
              y="258"
              width="448"
              height="56"
              rx="10"
              fill="#062922"
              stroke="#00FF9D"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <text
              x="778"
              y="283"
              textAnchor="middle"
              fill="#ECFDF5"
              fontSize="15.5"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              Day.js
            </text>
            <text
              x="778"
              y="302"
              textAnchor="middle"
              fill="#6EE7B7"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              UTC, comparisons, durations and formatting
            </text>
          </g>

          {/* Section 02 Header */}
          <text
            x="16"
            y="376"
            fill="#00FF9D"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.14em"
          >
            02 PRODUCT FINDER / AFTER MIGRATION
          </text>

          {/* Bottom Band */}
          <g>
            <rect
              x="16"
              y="390"
              width="1008"
              height="122"
              rx="14"
              fill="#071916"
              stroke="#00FF9D"
              strokeOpacity="0.28"
              strokeWidth="1.25"
            />

            {/* Box 1: Product Finder */}
            <rect
              x="38"
              y="412"
              width="290"
              height="78"
              rx="10"
              fill="#0B141E"
              stroke="rgba(0,255,157,0.25)"
              strokeWidth="1.25"
            />
            <text
              x="183"
              y="445"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="15.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Product Finder
            </text>
            <text
              x="183"
              y="468"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="11.5"
              fontFamily="JetBrains Mono, monospace"
            >
              Applies the 62-day limit
            </text>

            {/* Arrow 1 -> 2 */}
            <line
              x1="328"
              y1="451"
              x2="370"
              y2="451"
              stroke="#00FF9D"
              strokeWidth="1.8"
              markerEnd="url(#mig-arrow-mint)"
            />

            {/* Box 2: Shared date helper */}
            <rect
              x="375"
              y="412"
              width="290"
              height="78"
              rx="10"
              fill="#0B141E"
              stroke="rgba(0,255,157,0.25)"
              strokeWidth="1.25"
            />
            <text
              x="520"
              y="445"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="15.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Shared date helper
            </text>
            <text
              x="520"
              y="468"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="11.5"
              fontFamily="JetBrains Mono, monospace"
            >
              Returns a signed day count
            </text>

            {/* Arrow 2 -> 3 */}
            <line
              x1="665"
              y1="451"
              x2="707"
              y2="451"
              stroke="#00FF9D"
              strokeWidth="1.8"
              markerEnd="url(#mig-arrow-mint)"
            />

            {/* Box 3: Day.js */}
            <rect
              x="712"
              y="412"
              width="290"
              height="78"
              rx="10"
              fill="#062922"
              stroke="#00FF9D"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <text
              x="857"
              y="445"
              textAnchor="middle"
              fill="#ECFDF5"
              fontSize="16"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              Day.js
            </text>
            <text
              x="857"
              y="468"
              textAnchor="middle"
              fill="#6EE7B7"
              fontSize="12"
              fontFamily="JetBrains Mono, monospace"
            >
              end.diff(start, &apos;day&apos;)
            </text>
          </g>
        </svg>
      </div>

      {/* What a UTC test run can miss: Parsing Comparison Table */}
      <div className="rounded-xl border border-white/[0.08] bg-[#04060E] p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#00F0FF]">
            Timezone Parsing Check · Input: &quot;2024-11-01 00:30&quot; (no offset)
          </p>
          <span className="font-mono text-[10px] text-zinc-400">
            Plain dayjs(val) vs ensureDay → dayjs.utc(val)
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-[10px] uppercase tracking-wider text-zinc-500">
                <th className="py-2 pr-4 font-medium">System Time Zone</th>
                <th className="py-2 pr-4 font-medium">Local Parse in UTC</th>
                <th className="py-2 font-medium">Explicit UTC Parse</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {TZ_PARSING_ROWS.map((row) => (
                <tr key={row.zone}>
                  <td className="py-2 pr-4 text-zinc-200">{row.zone}</td>
                  <td className={`py-2 pr-4 ${row.drifted ? 'text-rose-400' : 'text-zinc-300'}`}>
                    {row.localInUtc}
                  </td>
                  <td className="py-2 text-[#00FF9D]">{row.explicitUtc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
