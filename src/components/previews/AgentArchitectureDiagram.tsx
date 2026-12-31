export function AgentArchitectureDiagram() {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#04060E] p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
            AI Travel Assistant · System Architecture
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm border border-[#00F0FF]/60 bg-[#00F0FF]/20" />
            Service / API
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm border border-[#00FF9D]/60 bg-[#00FF9D]/20" />
            Knowledge &amp; Data Layer
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm border border-white/20 bg-white/[0.06]" />
            Quality &amp; Observability
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 1120 600"
        className="mx-auto block h-auto w-full min-w-[760px]"
        role="img"
        aria-label="AI Travel Assistant system architecture diagram showing AI Travel Assistant connecting to OpenAI Conversations API and OpenAI Responses API, branching to OpenAI file search and hosted Rails MCP into Core Travel Platform Public HTTP APIs and Application services and data, plus ChatGPT plus Custom Plugin connecting via separate OAuth Native Platform MCP, supported by Promptfoo, Arize Signal, and PostHog observability."
      >
        <defs>
          <marker
            id="arch-arrow-cyan"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#00F0FF" />
          </marker>
          <marker
            id="arch-arrow-mint"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#00FF9D" />
          </marker>
          <linearGradient id="platform-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0E1525" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#080C17" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="obs-bg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#0B1221" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00FF9D" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Subtle background grid */}
        <g stroke="rgba(255,255,255,0.03)" strokeWidth="1">
          <line x1="0" y1="120" x2="1120" y2="120" />
          <line x1="0" y1="240" x2="1120" y2="240" />
          <line x1="0" y1="360" x2="1120" y2="360" />
          <line x1="0" y1="480" x2="1120" y2="480" />
        </g>

        {/* Core Travel Platform outer container */}
        <rect
          x="772"
          y="74"
          width="332"
          height="360"
          rx="14"
          fill="url(#platform-bg)"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.25"
        />
        <text
          x="938"
          y="110"
          textAnchor="middle"
          fill="#F4F4F5"
          fontSize="18"
          fontWeight="700"
          fontFamily="Space Grotesk, Inter, sans-serif"
          letterSpacing="0.02em"
        >
          Core Travel Platform
        </text>

        {/* Node: OpenAI Conversations API */}
        <g>
          <rect
            x="16"
            y="24"
            width="284"
            height="68"
            rx="10"
            fill="#0A1624"
            stroke="#00F0FF"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <text
            x="158"
            y="53"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="15.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            OpenAI Conversations API
          </text>
          <text
            x="158"
            y="74"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Conversation state · when enabled
          </text>
        </g>

        {/* Node: AI Travel Assistant */}
        <g>
          <rect
            x="16"
            y="148"
            width="196"
            height="68"
            rx="10"
            fill="#0A1624"
            stroke="#00F0FF"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <text
            x="114"
            y="177"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="15.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            AI Travel Assistant
          </text>
          <text
            x="114"
            y="198"
            textAnchor="middle"
            fill="#00F0FF"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Embeddable Widget
          </text>
        </g>

        {/* Node: OpenAI Responses API */}
        <g>
          <rect
            x="248"
            y="148"
            width="222"
            height="68"
            rx="10"
            fill="#0A1624"
            stroke="#00F0FF"
            strokeOpacity="0.5"
            strokeWidth="1.25"
          />
          <text
            x="359"
            y="177"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="15.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            OpenAI Responses API
          </text>
          <text
            x="359"
            y="198"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Model &amp; tool orchestration
          </text>
        </g>

        {/* Node: Rails MCP */}
        <g>
          <rect
            x="564"
            y="148"
            width="190"
            height="68"
            rx="10"
            fill="#0A1624"
            stroke="#00F0FF"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <text
            x="659"
            y="177"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="15.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Rails MCP
          </text>
          <text
            x="659"
            y="198"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            Separate service · API key
          </text>
        </g>

        {/* Node: OpenAI file search (mint) */}
        <g>
          <rect
            x="236"
            y="264"
            width="318"
            height="80"
            rx="10"
            fill="#071B17"
            stroke="#00FF9D"
            strokeOpacity="0.5"
            strokeWidth="1.25"
          />
          <text
            x="395"
            y="291"
            textAnchor="middle"
            fill="#ECFDF5"
            fontSize="15.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            OpenAI file search
          </text>
          <text
            x="395"
            y="312"
            textAnchor="middle"
            fill="#A7F3D0"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Vector-store knowledge retrieval
          </text>
          <text
            x="395"
            y="330"
            textAnchor="middle"
            fill="#6EE7B7"
            fontSize="10.5"
            fontFamily="JetBrains Mono, monospace"
          >
            Curated markdown knowledge base
          </text>
        </g>

        {/* Node: ChatGPT + Custom Plugin */}
        <g>
          <rect
            x="16"
            y="354"
            width="220"
            height="68"
            rx="10"
            fill="#0A1624"
            stroke="#00F0FF"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <text
            x="126"
            y="383"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="14.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            ChatGPT + Custom Plugin
          </text>
          <text
            x="126"
            y="404"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Skills &amp; instructions
          </text>
        </g>

        {/* Platform Inner Node 1: Public HTTP APIs */}
        <g>
          <rect
            x="804"
            y="148"
            width="268"
            height="58"
            rx="10"
            fill="#0B192B"
            stroke="#00F0FF"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <text
            x="938"
            y="182"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="15.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Public HTTP APIs
          </text>
        </g>

        {/* Platform Inner Node 2: Application services & data (mint) */}
        <g>
          <rect
            x="788"
            y="246"
            width="300"
            height="66"
            rx="10"
            fill="#071B17"
            stroke="#00FF9D"
            strokeOpacity="0.5"
            strokeWidth="1.25"
          />
          <text
            x="938"
            y="274"
            textAnchor="middle"
            fill="#ECFDF5"
            fontSize="15"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Application services &amp; data
          </text>
          <text
            x="938"
            y="296"
            textAnchor="middle"
            fill="#6EE7B7"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            Business logic · permissions · Elasticsearch
          </text>
        </g>

        {/* Platform Inner Node 3: Native Platform MCP */}
        <g>
          <rect
            x="804"
            y="354"
            width="268"
            height="66"
            rx="10"
            fill="#0B192B"
            stroke="#00F0FF"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <text
            x="938"
            y="382"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="15.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Native Platform MCP
          </text>
          <text
            x="938"
            y="403"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Native MCP · OAuth
          </text>
        </g>

        {/* Connections & Labels */}
        {/* AI Travel Assistant -> OpenAI Conversations API (UP) */}
        <line
          x1="108"
          y1="148"
          x2="108"
          y2="96"
          stroke="#00F0FF"
          strokeWidth="1.8"
          markerEnd="url(#arch-arrow-cyan)"
        />
        <text
          x="120"
          y="126"
          fill="#CBD5E1"
          fontSize="12"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          Manage chats
        </text>

        {/* AI Travel Assistant -> OpenAI Responses API (RIGHT) */}
        <line
          x1="212"
          y1="182"
          x2="244"
          y2="182"
          stroke="#00F0FF"
          strokeWidth="1.8"
          markerEnd="url(#arch-arrow-cyan)"
        />

        {/* OpenAI Responses API -> OpenAI file search (DOWN) */}
        <line
          x1="359"
          y1="216"
          x2="359"
          y2="260"
          stroke="#00FF9D"
          strokeWidth="1.8"
          markerEnd="url(#arch-arrow-mint)"
        />
        <text
          x="371"
          y="243"
          fill="#A7F3D0"
          fontSize="12"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          Search knowledge
        </text>

        {/* OpenAI Responses API -> Rails MCP (RIGHT) */}
        <line
          x1="470"
          y1="182"
          x2="560"
          y2="182"
          stroke="#00F0FF"
          strokeWidth="1.8"
          markerEnd="url(#arch-arrow-cyan)"
        />
        <text
          x="517"
          y="168"
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          Hosted MCP
        </text>

        {/* Rails MCP -> Public HTTP APIs (RIGHT) */}
        <line
          x1="754"
          y1="182"
          x2="800"
          y2="182"
          stroke="#00F0FF"
          strokeWidth="1.8"
          markerEnd="url(#arch-arrow-cyan)"
        />

        {/* Public HTTP APIs -> Application services & data (DOWN) */}
        <line
          x1="938"
          y1="206"
          x2="938"
          y2="242"
          stroke="#00FF9D"
          strokeWidth="1.8"
          markerEnd="url(#arch-arrow-mint)"
        />

        {/* Native Platform MCP -> Application services & data (UP) */}
        <line
          x1="938"
          y1="354"
          x2="938"
          y2="316"
          stroke="#00FF9D"
          strokeWidth="1.8"
          markerEnd="url(#arch-arrow-mint)"
        />

        {/* ChatGPT + Custom Plugin -> Native Platform MCP (RIGHT) */}
        <line
          x1="236"
          y1="388"
          x2="800"
          y2="388"
          stroke="#00F0FF"
          strokeWidth="1.8"
          strokeDasharray="6 4"
          markerEnd="url(#arch-arrow-cyan)"
        />
        <text
          x="518"
          y="376"
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize="12"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          Separate MCP connection
        </text>

        {/* Bottom Band: Quality & Observability */}
        <g>
          <rect
            x="16"
            y="458"
            width="1088"
            height="128"
            rx="14"
            fill="url(#obs-bg)"
            stroke="rgba(0,240,255,0.22)"
            strokeWidth="1.25"
          />
          <text
            x="560"
            y="486"
            textAnchor="middle"
            fill="#00F0FF"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.14em"
          >
            AI ASSISTANT · QUALITY &amp; OBSERVABILITY
          </text>

          {/* Card 1: Promptfoo */}
          <rect
            x="36"
            y="502"
            width="336"
            height="68"
            rx="10"
            fill="#080B14"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <text
            x="204"
            y="526"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="14.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Promptfoo
          </text>
          <text
            x="204"
            y="545"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10.5"
            fontFamily="JetBrains Mono, monospace"
          >
            Regression evals: suggestion pills +
          </text>
          <text
            x="204"
            y="560"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10.5"
            fontFamily="JetBrains Mono, monospace"
          >
            supplementary cases
          </text>

          {/* Card 2: Arize Signal */}
          <rect
            x="392"
            y="502"
            width="336"
            height="68"
            rx="10"
            fill="#080B14"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <text
            x="560"
            y="528"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="14.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Arize Signal
          </text>
          <text
            x="560"
            y="550"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Production traces &amp; live evals
          </text>

          {/* Card 3: PostHog */}
          <rect
            x="748"
            y="502"
            width="336"
            height="68"
            rx="10"
            fill="#080B14"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <text
            x="916"
            y="528"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="14.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            PostHog
          </text>
          <text
            x="916"
            y="550"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Usage &amp; feedback
          </text>
        </g>
      </svg>
    </div>
  );
}
