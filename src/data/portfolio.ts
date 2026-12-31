import type {
  CaseStudy,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavItem,
  Profile,
  VentureItem,
} from '../types/portfolio';

export const PROFILE: Profile = {
  name: 'Kagiso Matthews Nyokolodi',
  shortName: 'K. Nyokolodi',
  initials: 'KN',
  role: 'Principal Frontend, Senior Full-Stack & AI Engineer',
  focus: 'Frontend Focused · Full-Stack Delivery',
  location: 'Pretoria / Centurion, South Africa',
  timezoneLabel: 'SAST / UTC+2',
  status: 'Open to Remote Principal Frontend, Full-Stack & AI Roles',
  email: 'knyokolodi@gmail.com',
  phoneDisplay: '+27 72 382 8823',
  whatsappNumber: '27723828823',
  githubHandle: '@NyokolodiK',
  githubUrl: 'https://github.com/NyokolodiK',
  linkedinHandle: 'in/kagiso-nyokolodi',
  linkedinUrl: 'https://www.linkedin.com/in/kagiso-nyokolodi',
  resumeUrl: 'https://drive.google.com/file/d/15AO2Kp8wzoYP3Vex8s3O9P3mdzRuumhv/view?usp=sharing',
  metrics: [
    { value: '13+', label: 'Years Engineering' },
    { value: '50+', label: 'Projects Delivered' },
    { value: 'AI + MCP', label: 'Production Agent Systems' },
    { value: 'UTC+2', label: 'EU/UK & US-East Overlap' },
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'nawiri-ai-agent',
    index: '01',
    client: 'Nawiri Group',
    title: 'AI Agent Assistant',
    subtitle:
      'Embeddable Shadow DOM conversational assistant powering travel discovery across core B2B travel and partner platforms.',
    tag: 'Flagship AI & Frontend · Travel Platforms',
    year: '2025 – Present',
    previewType: 'agent',
    metrics: [
      { label: 'Isolation', value: 'Shadow DOM' },
      { label: 'Orchestration', value: 'Responses API' },
      { label: 'Tooling', value: 'Hosted + OAuth MCP' },
      { label: 'Quality & Ops', value: 'Promptfoo + Arize' },
    ],
    stack: [
      'Preact',
      'TypeScript',
      'Vite',
      '@preact/signals',
      'Shadow DOM',
      'OpenAI Responses API',
      'OpenAI Conversations API',
      'OpenAI File Search',
      'Rails MCP',
      'Native Platform MCP (OAuth)',
      'Elasticsearch',
      'Promptfoo',
      'Arize Signal',
      'PostHog',
    ],
    architectureNodes: [
      { id: 'assistant', title: 'AI Travel Assistant', sub: 'Embeddable Widget · Shadow DOM', color: 'zinc' },
      { id: 'openai', title: 'OpenAI Orchestration', sub: 'Responses · Conversations · File Search', color: 'cyan' },
      { id: 'mcp', title: 'MCP Tool Layer', sub: 'Rails MCP · Native Platform MCP', color: 'mint' },
      { id: 'platform', title: 'Core Travel Platform', sub: 'Public APIs · Services · Elasticsearch', color: 'cyan' },
    ],
    context:
      'Travel consultants and guests navigating complex safari ecosystems needed instant, grounded answers without leaving the booking flow. The AI Travel Assistant had to embed cleanly inside heterogeneous host applications with zero CSS collisions while orchestrating live platform inventory, curated product knowledge, and production-grade observability.',
    architecture: [
      'Built the embeddable AI Travel Assistant widget with Preact, TypeScript, Vite, and @preact/signals inside a Shadow DOM boundary, managing persistent chat state via the OpenAI Conversations API when enabled.',
      'Orchestrated model reasoning and tool execution through the OpenAI Responses API, combining OpenAI file search vector-store retrieval (backed by a curated markdown knowledge base) with a separate hosted Rails MCP service authenticated via API key.',
      'Connected the assistant through Rails MCP to the core travel platform’s Public HTTP APIs and application services, permissions, and Elasticsearch—while supporting a separate native platform MCP (OAuth) connection for ChatGPT + Custom Plugin with tailored skills and instructions.',
      'Established end-to-end quality and observability using Promptfoo for regression evals (suggestion pills and supplementary cases), Arize Signal for production traces and live evals, and PostHog for usage analytics and user feedback.',
    ],
    reliabilityNotes:
      'Both the hosted Rails MCP path (via Public HTTP APIs) and the native OAuth platform MCP path flow through core application services, permissions, and Elasticsearch. Promptfoo regression suites, Arize Signal live evals, and PostHog feedback loops continuously verify grounding and answer quality.',
    impact: [
      'Zero style or runtime leakage across host platforms via strict Shadow DOM encapsulation and lightweight Preact signals.',
      'Dual-channel MCP architecture cleanly serving both the embedded AI Travel Assistant (hosted Rails MCP) and ChatGPT + Custom Plugin (native OAuth MCP).',
      'Full-lifecycle quality visibility combining Promptfoo pre-release regression gates, Arize Signal production traces, and PostHog feedback.',
    ],
  },
  {
    id: 'nawiri-quick-builder',
    index: '02',
    client: 'Nawiri Group',
    title: 'Quick Builder',
    subtitle:
      'Four-step safari itinerary builder (Accommodation → Transport → Activities → Review) with a live multi-day availability matrix and real-time sell/margin calculation.',
    tag: 'Travel Platform Architecture',
    year: '2023 – 2025',
    previewType: 'builder',
    metrics: [
      { label: 'Workflow', value: '4 Guided Steps' },
      { label: 'Core UI', value: 'Timeline Matrix' },
      { label: 'State Layer', value: 'Zustand + Query' },
      { label: 'Live Pricing', value: 'Sell & Margin' },
    ],
    stack: ['React', 'TypeScript', 'Next.js', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Ruby on Rails API'],
    architectureNodes: [
      { id: 'accommodation', title: '01 Accommodation', sub: 'Availability Matrix & Rooms', color: 'zinc' },
      { id: 'transport', title: '02 Transport', sub: 'Hubs, Transfers & Flights', color: 'cyan' },
      { id: 'activities', title: '03 Activities', sub: 'Excursions & Add-Ons', color: 'mint' },
      { id: 'review', title: '04 Review', sub: 'Sell Total, Margin & Quote', color: 'cyan' },
    ],
    context:
      'Assembling multi-night safari itineraries manually across disconnected property, transport, and pricing views slowed down travel consultants and made it hard to spot availability gaps or track profit margins in real time.',
    architecture: [
      'Architected a guided four-step safari itinerary workflow (Accommodation → Transport → Activities → Review) with a persistent top stepper, product search, arrival-point filtering, and travel date range controls.',
      'Engineered an interactive multi-day timeline matrix displaying selected stay spans across dates, expandable properties with nested room categories, per-night rate cells, and color-coded availability states (Full, Partial, On Request, No Availability, Closed).',
      'Decoupled live availability, room-rate, and itinerary synchronization against the Ruby on Rails API via TanStack Query from step-local builder state in Zustand, supporting instant room-night toggles, bulk expand/collapse, and one-click removal of unused properties without stale availability flashes.',
      'Built a persistent live financial footer computing Total (Sell) and Profit % deterministically as consultants add accommodations, transport legs, and activities.',
    ],
    reliabilityNotes:
      'Owned frontend architecture for availability-matrix interactions and payments-adjacent pricing workflows—including live sell totals, profit margins, invoices, fees, and deposit schedules—ensuring deterministic UI totals across step transitions. (Card acquiring, PSP infrastructure, and chargeback systems remain outside frontend scope.)',
    impact: [
      'Unified multi-night accommodation, transport, and activity assembly into one interactive timeline workflow.',
      'Eliminated cross-step state drift with strict Zustand and TanStack Query boundaries across dense availability grids.',
      'Gave travel consultants instant visibility into room-night availability, sell totals, and profit margins while building quotes.',
    ],
  },
  {
    id: 'nawiri-dayjs-migration',
    index: '03',
    client: 'Nawiri Group',
    title: 'Moment.js to Day.js Migration',
    subtitle:
      'Eliminated all 50 direct Moment.js & Moment Timezone ES imports across itinerary planning, availability searches, and transfer scheduling while separating calendar, timezone, and signed-window rules.',
    tag: 'Frontend Architecture & Refactoring',
    year: 'Nov 2023 – Nov 2024',
    previewType: 'migration',
    metrics: [
      { label: 'Moment Imports', value: '50 → 0' },
      { label: 'Main Switch', value: '34 Files' },
      { label: 'Date Util Tests', value: '72 Passing' },
      { label: 'Window Rule', value: '62-Day Signed' },
    ],
    stack: ['React', 'TypeScript', 'Day.js', 'Webpack', 'UTC / TZ Plugins', 'Automated Tests'],
    architectureNodes: [
      { id: 'audit', title: 'Dependency Audit', sub: '50 Tracked Files', color: 'zinc' },
      { id: 'adapter', title: 'Shared Helpers', sub: 'Day.js + ensureDay UTC', color: 'cyan' },
      { id: 'finder', title: 'Product Finder', sub: '62-Day Signed Limit', color: 'mint' },
      { id: 'ship', title: 'Zero Moment ES', sub: '72 Utility Tests Passing', color: 'cyan' },
    ],
    context:
      'A traveller checks in on 1 November, a flight departs at 00:30, and an agent searches rooms from 1 to 5 November—three dates on screen with three different rules: a location-independent calendar day, a timezone-bound instant, and a 4-day signed difference rendered across a 5-column availability grid. Legacy Moment.js and Moment Timezone imports spanned 50 JS/TS files across itinerary planning, availability search, and transfer scheduling.',
    architecture: [
      'Settled on Day.js after an initial incremental date-fns pass introduced duplicate calendar format constants (yyyy-MM-dd vs Moment’s YYYY-MM-DD); Day.js preserved existing formatting tokens while supporting plugins for UTC, range comparisons, relative time, and durations across 34 core files.',
      'Preserved Product Finder’s 62-day maximum availability window without importing any third-party date library in screen code—keeping the 62-day business rule in Product Finder while delegating signed day-count arithmetic (+4 vs −4 via end.diff(start, "day")) to shared TypeScript helpers.',
      'Removed date-fns and its timezone companion cleanly after moving Product Finder’s five direct imports into tested shared helpers covering both distance and direction.',
      'Hardened timezone parsing after identifying that plain dayjs("2024-11-01 00:30") parses offset-less strings in the host system timezone (producing 31 Oct 22:30 UTC in Johannesburg vs 1 Nov 04:30 UTC in New York), enforcing dayjs.utc inside the shared ensureDay helper.',
    ],
    reliabilityNotes:
      'Because the app default timezone only applies to dayjs.tz(value) and not plain dayjs(value), a UTC-only CI runner can mask host-timezone drift. In addition to 72 date utility tests passing in UTC, offset-less string parsing was verified separately across Johannesburg, New York, and UTC environments.',
    impact: [
      'Reduced direct ES imports of Moment.js and Moment Timezone from 50 → 16 → 0 across tracked JS/TS files.',
      'Completed the main Day.js switch across 34 files and fully removed date-fns and its timezone companion.',
      '72 date utility tests passing in UTC with clear ownership boundaries: Product Finder owns the 62-day rule, shared helpers own signed differences, and Day.js owns underlying arithmetic.',
    ],
  },
  {
    id: 'nyokolodi-transit',
    index: '04',
    client: 'Nyokolodi Transit',
    title: 'Hybrid Quoting & Booking Platform',
    subtitle:
      'Commercial Centurion shuttle & airport transfer SaaS featuring hybrid corridor + distance pricing.',
    tag: 'Founder & Production SaaS · nyokolodi-transit.co.za',
    year: '2026',
    previewType: 'transit',
    metrics: [
      { label: 'Hub', value: 'Centurion, GP' },
      { label: 'Fleet Pricing', value: 'R15 / km' },
      { label: 'Email Engine', value: 'Resend API' },
      { label: 'Hosting', value: 'Vercel + Afrihost' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Afrihost DNS', 'Resend'],
    architectureNodes: [
      { id: 'client', title: 'Rider Booking UI', sub: 'Next.js · Tailwind', color: 'zinc' },
      { id: 'engine', title: 'Pricing Engine', sub: 'Corridor + Distance', color: 'cyan' },
      { id: 'dispatch', title: 'Transactional Flow', sub: 'Resend Confirmations', color: 'mint' },
      { id: 'edge', title: 'Production Edge', sub: 'Vercel · Afrihost DNS', color: 'cyan' },
    ],
    context:
      'Private airport transfers across Gauteng often rely on slow manual WhatsApp quoting. Nyokolodi Transit needed an automated, transparent, production-ready web platform capable of delivering instant fares across both fixed corridors and custom distance routes.',
    architecture: [
      'Designed and launched the full commercial web platform at nyokolodi-transit.co.za, hosted on Vercel with custom Afrihost DNS configuration.',
      'Engineered a hybrid distance-and-corridor pricing engine connecting the Centurion Hub to OR Tambo Airport, Lanseria Airport, Sandton, Midrand, and Pretoria.',
      'Configured transparent fleet tiers including Haval H6 GT (R15/km) and Suzuki Dzire with instant quote calculations.',
      'Integrated Resend for automated transactional booking confirmations and operator dispatch notifications.',
    ],
    reliabilityNotes:
      'All corridor rules and kilometer estimates are evaluated deterministically on submission, ensuring riders and dispatch operators receive identical itemized quote records.',
    impact: [
      'Instant, transparent fare quoting across major Gauteng airport and business corridors.',
      'Automated end-to-end booking confirmation emails powered by Resend.',
      'Fast, reliable production deployment serving real commercial transfer inquiries.',
    ],
    liveUrl: 'https://nyokolodi-transit.co.za',
    repoUrl: 'https://github.com/NyokolodiK/nyokolodi-transit',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'nawiri',
    company: 'Nawiri Group',
    role: 'Principal Software Engineer & AI Engineer (Frontend Focused)',
    period: 'Dec 2022 – Present',
    category: 'Leadership & AI',
    summary:
      'Frontend architecture lead across core B2B travel & partner platforms, Quick Builder 4-step safari workflow, embeddable Preact/Shadow DOM AI Agent Assistant, Moment.js → Day.js migration, PR standards, and technical hiring.',
    highlights: [
      'Lead frontend architecture across core B2B travel and partner ecosystems with a focus on reliability, maintainability, and scalable React/TypeScript conventions.',
      'Architected the embeddable AI Agent Assistant widget (Preact, @preact/signals, Shadow DOM, Vite) integrated with OpenAI Responses & Conversations APIs, OpenAI File Search RAG, hosted Rails MCP, Native Platform MCP (OAuth), Elasticsearch, Promptfoo evals, Arize Signal traces, and PostHog feedback.',
      'Designed and delivered the Quick Builder 4-step safari workflow (Accommodation → Transport → Activities → Review) backed by a Ruby on Rails API, including live availability matrices and payments-adjacent UI flows for pricing, margins, invoices, fees, and deposits.',
      'Executed the Moment.js → Day.js migration eliminating all 50 direct Moment/Moment Timezone ES imports (50 → 0) across 34 core files, retiring date-fns, and backing shared helpers with 72 date utility tests.',
      'Established PR review standards, mentored frontend engineers, and contributed to technical hiring decisions.',
    ],
    tags: ['React', 'Preact', 'Shadow DOM', 'TypeScript', 'Tailwind CSS', 'Ruby on Rails API', 'OpenAI Responses API'],
  },
  {
    id: 'ntt-data',
    company: 'NTT DATA',
    role: 'Senior Software Engineer',
    period: 'Jul 2020 – Dec 2022',
    category: 'Full-Stack',
    summary:
      'Architected and shipped React, Next.js, Node.js, and Express.js applications for enterprise clients.',
    highlights: [
      'Architected modular React and Next.js frontend applications tailored for complex enterprise workflows.',
      'Engineered and maintained backend REST services using Node.js and Express.js.',
      'Collaborated across distributed engineering teams to deliver predictable, high-quality production releases.',
    ],
    tags: ['React', 'Next.js', 'Node.js', 'Express.js', 'TypeScript'],
  },
  {
    id: 'onecart',
    company: 'OneCart',
    role: 'Software Engineer',
    period: 'Apr 2020 – Jun 2020',
    category: 'Full-Stack',
    summary: 'Delivered frontend e-commerce product enhancements in a rapid-scale retail platform.',
    highlights: [
      'Shipped customer-facing storefront and shopping workflow enhancements on a fast-growing retail platform.',
      'Improved UI responsiveness and component consistency across high-traffic product views.',
    ],
    tags: ['React', 'E-Commerce', 'Frontend Engineering'],
  },
  {
    id: 'dimension-data',
    company: 'Dimension Data',
    role: 'Senior Software Engineer',
    period: 'Oct 2018 – Mar 2020',
    category: 'Cloud & Early Career',
    summary:
      'Built web applications and backend services integrated with AWS microservices, AWS Lightsail, Telviva Cloud PBX, and call recording systems.',
    highlights: [
      'Developed full-stack web applications integrated with AWS microservices and AWS Lightsail deployments.',
      'Engineered integrations with Telviva Cloud PBX and enterprise call recording systems.',
      'Maintained reliable service boundaries across real-time telecom and reporting dashboards.',
    ],
    tags: ['AWS Microservices', 'AWS Lightsail', 'Telviva Cloud PBX', 'Node.js', 'React'],
  },
  {
    id: 'xpertek',
    company: 'Xpertek Group',
    role: 'Software Developer',
    period: 'Sep 2015 – Sep 2018',
    category: 'Cloud & Early Career',
    summary: 'Developed full-lifecycle enterprise web software and UI systems.',
    highlights: [
      'Built and maintained full-lifecycle enterprise web applications and reusable UI components.',
      'Partnered with product and QA teams to translate business requirements into resilient software.',
    ],
    tags: ['Enterprise Web', 'UI Systems', 'JavaScript'],
  },
  {
    id: 'intellilab',
    company: 'IntelliLab',
    role: 'Web & Mobile Developer',
    period: 'Apr 2013 – Aug 2015',
    category: 'Cloud & Early Career',
    summary: 'Engineered foundational web and mobile applications across client deliverables.',
    highlights: [
      'Delivered responsive web and mobile applications for diverse commercial clients.',
      'Built strong fundamentals in client-side performance, layout craft, and iterative delivery.',
    ],
    tags: ['Web Apps', 'Mobile Development', 'UI Craft'],
  },
];

export const TECH_STACK_TABS: Record<string, string[]> = {
  'Frontend Core': [
    'React',
    'TypeScript',
    'Next.js',
    'Preact',
    '@preact/signals',
    'Shadow DOM Widgets',
    'Tailwind CSS',
    'Zustand',
    'TanStack Query',
    'Three.js',
  ],
  'AI & Agentic': [
    'OpenAI Responses API',
    'Anthropic Claude',
    'Google Gemini',
    'LangChain',
    'LangGraph',
    'MCP',
    'RAG / File Search',
    'Promptfoo',
    'Pinecone',
  ],
  'Backend & Cloud Integration': [
    'Ruby on Rails API',
    'Node.js',
    'Express.js',
    'FastAPI Integration',
    'Redis',
    'Elasticsearch',
    'AWS Microservices',
    'AWS Lightsail',
    'Supabase',
    'Resend',
  ],
  'Workflow & Craft': [
    'Vite',
    'Vitest',
    'Docker',
    'GitHub Copilot',
    'Claude Code',
    'Windsurf IDE',
    'Codex',
    'n8n',
  ],
};

export const VENTURES_DATA: VentureItem[] = [
  {
    id: 'wicodeai',
    name: 'WiCodeAI',
    urlLabel: 'wicodeai.vercel.app',
    url: 'https://wicodeai.vercel.app',
    status: 'Active Consultancy',
    description:
      'Generative AI, RAG, LangChain, LangGraph, MCP servers, Next.js, and React Native software consultancy helping teams ship practical AI-powered products.',
    tags: ['Generative AI', 'RAG', 'LangGraph', 'MCP', 'Next.js', 'React Native'],
  },
  {
    id: 'concierge-ai-saas',
    name: 'SA Hotel & Lodge AI Concierge',
    urlLabel: 'github.com/NyokolodiK',
    url: 'https://github.com/NyokolodiK/concierge-ai-saas',
    linkLabel: 'View on GitHub',
    status: 'Open-Source AI SaaS',
    description:
      'Multi-tenant agentic AI concierge for direct ZAR bookings across Web Widget (Preact Shadow DOM) and WhatsApp—featuring hybrid pgvector + FTS RAG, 5 Pydantic v2 tools, POPIA/injection guardrails, PayFast deposits, and multi-tenant RLS.',
    tags: ['FastAPI', 'Hybrid RAG', 'pgvector', 'Guardrails', 'Preact Shadow DOM', 'Next.js'],
  },
  {
    id: 'ecommerce-mcp',
    name: 'E-Commerce MCP Server',
    urlLabel: 'github.com/NyokolodiK',
    url: 'https://github.com/NyokolodiK/ecommerce-mcp',
    linkLabel: 'View on GitHub',
    status: '57 Tests Passing',
    description:
      'Stateless Model Context Protocol server built with FastMCP, Pydantic v2, httpx, and uv featuring 8 async tools and 57 passing automated tests.',
    tags: ['FastMCP', 'Pydantic v2', 'httpx', 'uv', '8 Async Tools'],
  },
  {
    id: 'nyokolodi-transit-venture',
    name: 'Nyokolodi Transit',
    urlLabel: 'nyokolodi-transit.co.za',
    url: 'https://nyokolodi-transit.co.za',
    repoUrl: 'https://github.com/NyokolodiK/nyokolodi-transit',
    status: 'Production SaaS',
    description:
      'Registered Centurion shuttle & airport transfer business powered by a custom Next.js hybrid pricing engine and automated Resend booking emails.',
    tags: ['Next.js', 'TypeScript', 'Hybrid Pricing', 'Resend', 'Vercel'],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (BTech) in IT — Web & Multimedia',
    institution: 'Tshwane University of Technology (TUT)',
  },
  {
    id: 'ndip',
    degree: 'National Diploma in IT — Web & Multimedia',
    institution: 'Tshwane University of Technology (TUT)',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  { id: 'dc-1', title: 'Introduction to Model Context Protocol (MCP)', provider: 'DataCamp', date: 'Nov 2026' },
  { id: 'dc-2', title: 'Introduction to Embeddings with the OpenAI API', provider: 'DataCamp', date: 'Nov 2026' },
  { id: 'dc-3', title: 'Building AI Applications with Pinecone', provider: 'DataCamp', date: 'Nov 2026' },
  { id: 'dc-4', title: 'LLMOps Concepts', provider: 'DataCamp', date: 'Nov 2026' },
  { id: 'dc-5', title: 'Working with the OpenAI API', provider: 'DataCamp', date: 'Nov 2026' },
  { id: 'dc-6', title: 'Working with the OpenAI Responses API', provider: 'DataCamp', date: 'Nov 2026' },
  { id: 'dc-7', title: 'Working with Hugging Face', provider: 'DataCamp', date: 'Nov 2026' },
  { id: 'li-1', title: 'Build REST APIs with FastAPI', provider: 'LinkedIn Learning', date: 'May 2026' },
  { id: 'li-2', title: 'Model Context Protocol (MCP): Hands-On with Agentic AI', provider: 'LinkedIn Learning', date: 'Jan 2026' },
  { id: 'li-3', title: "Build with AI: Creating AI Agents with OpenAI's Responses API", provider: 'LinkedIn Learning', date: 'Nov 2025' },
  { id: 'li-4', title: 'Build AI Agents and Automate Workflows with n8n', provider: 'LinkedIn Learning', date: 'Nov 2025' },
  { id: 'li-5', title: 'Docker for Developers', provider: 'LinkedIn Learning', date: 'Mar 2025' },
  { id: 'li-6', title: 'AI for React Developers', provider: 'LinkedIn Learning', date: 'Verified' },
  { id: 'li-7', title: 'Hands-On Introduction: Ruby on Rails', provider: 'LinkedIn Learning', date: 'Verified' },
  { id: 'li-8', title: 'React: Using TypeScript', provider: 'LinkedIn Learning', date: 'Verified' },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'ventures', label: 'Ventures' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];
