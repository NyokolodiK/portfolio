import type {
  CaseStudy,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavItem,
  Profile,
  ProjectType,
  VentureItem,
} from '../types/portfolio';

export const PROFILE: Profile = {
  name: 'Kagiso Matthews Nyokolodi',
  shortName: 'K. Nyokolodi',
  initials: 'KN',
  role: 'Principal Software Engineer & AI Engineer',
  focus: 'Frontend Focused',
  location: 'Pretoria / Centurion, South Africa',
  timezoneLabel: 'SAST / UTC+2',
  status:
    'Open to Remote Principal / Senior Frontend & AI Roles · Gauteng, South Africa (SAST / UTC+2)',
  email: 'knyokolodi@gmail.com',
  phoneDisplay: '+27 72 382 8823',
  whatsappNumber: '27723828823',
  website: 'kagiso-nyokolodi.dev',
  websiteUrl: 'https://kagiso-nyokolodi.dev',
  githubHandle: '@KagisoNyokolodi',
  githubUrl: 'https://github.com/KagisoNyokolodi',
  resumeUrl: 'https://drive.google.com/file/d/15AO2Kp8wzoYP3Vex8s3O9P3mdzRuumhv/view?usp=sharing',
  metrics: [
    { value: '13+', label: 'Years Engineering' },
    { value: '50+', label: 'Projects Delivered' },
    { value: '10+', label: 'Core Technologies' },
    { value: '10,000+', label: 'Commits' },
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'nawiri-ai-agent',
    index: '01',
    client: 'Nawiri Group',
    title: 'AI Agent Assistant',
    subtitle:
      'Embeddable Shadow DOM conversational assistant powering travel discovery across Bazaruto & Wakala.',
    tag: 'Flagship AI & Frontend · Bazaruto & Wakala',
    year: '2025 – Present',
    previewType: 'agent',
    metrics: [
      { label: 'Isolation', value: 'Shadow DOM' },
      { label: 'Tool Calls', value: 'MCP + RAG' },
      { label: 'Eval Suite', value: 'Promptfoo' },
      { label: 'Runtime', value: 'Preact Signals' },
    ],
    stack: [
      'Preact',
      'TypeScript',
      'Vite',
      '@preact/signals',
      'Shadow DOM',
      'FastAPI',
      'Redis',
      'OpenAI Responses API',
      'File Search RAG',
      'Rails MCP',
      'Elasticsearch',
      'Promptfoo',
    ],
    architectureNodes: [
      { id: 'host', title: 'Host Platforms', sub: 'Bazaruto & Wakala', color: 'zinc' },
      { id: 'widget', title: 'Shadow DOM Widget', sub: 'Preact · Signals · Vite', color: 'cyan' },
      { id: 'api', title: 'Orchestration API', sub: 'FastAPI · Redis State', color: 'mint' },
      { id: 'tools', title: 'Grounded Tooling', sub: 'OpenAI · Rails MCP · ES · RAG', color: 'cyan' },
    ],
    context:
      'Travel consultants and guests navigating complex safari ecosystems needed instant, grounded answers without leaving the booking flow. The assistant had to embed cleanly inside heterogeneous host applications with zero CSS collisions, zero global JS pollution, and verifiable factual accuracy.',
    architecture: [
      'Built an embeddable widget using Preact, TypeScript, Vite, and @preact/signals mounted inside a Shadow DOM boundary so host stylesheets and scripts never interfere with widget rendering or interaction.',
      'Designed streaming conversational state with fine-grained signals, supporting structured itinerary cards, inline tool-call indicators, and smooth recovery from transient network errors.',
      'Integrated with a FastAPI orchestration layer backed by Redis session state, OpenAI Responses API, File Search RAG, Rails MCP tool servers, and Elasticsearch for real-time inventory retrieval.',
      'Established automated evaluation harnesses with Promptfoo to validate response grounding, tone, and regression safety before shipping prompt or model updates.',
    ],
    reliabilityNotes:
      'All tool outputs are grounded against verified Elasticsearch and Rails MCP responses rather than open-ended generation. Session state and streaming fallbacks ensure consultants never lose context mid-query.',
    impact: [
      'Zero style or runtime leakage across multiple host platforms via strict Shadow DOM encapsulation.',
      'Automated Promptfoo quality gates catching prompt regressions prior to production rollout.',
      'Sub-second reactive UI updates driven by lightweight Preact + @preact/signals bundle footprint.',
    ],
  },
  {
    id: 'nawiri-quick-builder',
    index: '02',
    client: 'Nawiri Group',
    title: 'Quick Builder',
    subtitle:
      'Four-step safari itinerary builder streamlining multi-leg route assembly, pricing, invoices, and deposits.',
    tag: 'Travel Platform Architecture',
    year: '2023 – 2025',
    previewType: 'builder',
    metrics: [
      { label: 'Workflow', value: '4 Guided Steps' },
      { label: 'State Layer', value: 'Zustand + Query' },
      { label: 'Domain', value: 'Bazaruto & Wakala' },
      { label: 'Focus', value: 'Pricing & Fees' },
    ],
    stack: ['React', 'TypeScript', 'Next.js', 'TanStack Query', 'Zustand', 'Tailwind CSS'],
    architectureNodes: [
      { id: 'route', title: '01 Route Setup', sub: 'Legs & Travelers', color: 'zinc' },
      { id: 'stays', title: '02 Stays & Inventory', sub: 'TanStack Query Sync', color: 'cyan' },
      { id: 'pricing', title: '03 Pricing & Fees', sub: 'Invoices & Deposits', color: 'mint' },
      { id: 'quote', title: '04 Quote Ready', sub: 'Client-Ready Itinerary', color: 'cyan' },
    ],
    context:
      'Assembling multi-leg safari itineraries manually across disconnected views slowed down travel consultants and introduced friction when calculating fees, deposits, and line-item totals.',
    architecture: [
      'Architected a structured four-step safari workflow (Route → Stays → Pricing & Fees → Quote Ready) that breaks complex itinerary construction into predictable, validated stages.',
      'Decoupled server state synchronization via TanStack Query from step-local builder state in Zustand, preventing stale availability flashes during rapid editing.',
      'Implemented resilient UI error recovery and clear loading states across inventory lookups and quote generation.',
      'Delivered modern, responsive interfaces with Tailwind CSS, keeping dense pricing breakdowns immediately scannable on desktop and tablet screens.',
    ],
    reliabilityNotes:
      'Owned frontend architecture for payments-adjacent workflows—including pricing breakdowns, invoices, fees, and deposit schedules—ensuring deterministic UI totals and clear validation states. (Card acquiring, PSP infrastructure, and chargeback systems remain outside frontend scope.)',
    impact: [
      'Transformed multi-leg itinerary creation into a unified, predictable 4-step workflow.',
      'Eliminated cross-step state drift with strict Zustand and TanStack Query boundaries.',
      'Improved consultant clarity on live availability, fees, and deposit calculations.',
    ],
  },
  {
    id: 'nawiri-dayjs-migration',
    index: '03',
    client: 'Nawiri Group',
    title: 'Moment.js to Day.js Migration',
    subtitle:
      'Disciplined legacy date-library elimination safeguarding timezone and locale correctness across 34 files.',
    tag: 'Performance & Refactoring',
    year: '2024',
    previewType: 'migration',
    metrics: [
      { label: 'Moment Files', value: '50 → 1' },
      { label: 'Files Changed', value: '34 Files' },
      { label: 'Automated Tests', value: '72 Passing' },
      { label: 'Regressions', value: '0 Reported' },
    ],
    stack: ['TypeScript', 'Day.js', 'Vitest / Unit Tests', 'Bundle Optimization'],
    architectureNodes: [
      { id: 'audit', title: 'Dependency Audit', sub: '50 Tracked Files', color: 'zinc' },
      { id: 'adapter', title: 'Date Utilities', sub: 'Day.js + TZ Plugins', color: 'cyan' },
      { id: 'tests', title: 'Safety Net', sub: '72 Automated Tests', color: 'mint' },
      { id: 'ship', title: 'Clean Bundle', sub: '1 Remaining File', color: 'cyan' },
    ],
    context:
      'Legacy Moment.js usage had sprawled across 50 tracked files in a high-traffic travel platform where accurate check-in dates, booking windows, and timezone conversions are mission-critical.',
    architecture: [
      'Audited every Moment.js import and formatting pattern across the codebase to isolate locale, UTC offset, and relative-time dependencies.',
      'Executed an incremental, low-risk migration to Day.js across 34 carefully scoped files, preserving exact date semantics across safari itinerary legs and invoicing schedules.',
      'Built a comprehensive automated verification suite of 72 passing tests covering edge-case timezones, leap years, and locale formatting.',
      'Reduced tracked Moment.js references from 50 files down to just 1, significantly improving bundle efficiency and maintainability.',
    ],
    reliabilityNotes:
      'Date-handling refactors in travel platforms carry silent billing and scheduling risks. Every modified formatting path was paired with explicit boundary assertions to guarantee zero timezone drift.',
    impact: [
      '50 → 1 tracked Moment.js files across the platform codebase.',
      '34 files refactored cleanly with 0 production regressions.',
      '72 automated tests safeguarding ongoing date and timezone safety.',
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
      'Frontend architecture lead across Bazaruto & Wakala travel platforms, Quick Builder 4-step safari workflow, embeddable Preact/Shadow DOM AI Agent Assistant, Moment.js → Day.js migration, PR standards, and technical hiring.',
    highlights: [
      'Lead frontend architecture across Bazaruto and Wakala travel ecosystems with a focus on reliability, maintainability, and scalable React/TypeScript conventions.',
      'Architected the embeddable AI Agent Assistant widget (Preact, @preact/signals, Shadow DOM, Vite) integrated with FastAPI, Redis, OpenAI Responses API, File Search RAG, Rails MCP, and Elasticsearch.',
      'Designed and delivered the Quick Builder 4-step safari workflow, including payments-adjacent UI flows for pricing, invoices, fees, and deposits.',
      'Executed the Moment.js → Day.js migration reducing tracked references from 50 to 1 across 34 changed files backed by 72 automated tests.',
      'Established PR review standards, mentored frontend engineers, and contributed to technical hiring decisions.',
    ],
    tags: ['React', 'Preact', 'Shadow DOM', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'OpenAI Responses API'],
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
    id: 'ecommerce-mcp',
    name: 'E-Commerce MCP Server',
    urlLabel: 'August 2026',
    url: null,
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

export const PROJECT_TYPES: ProjectType[] = [
  'Principal Frontend Role',
  'AI Engineering Role',
  'Advisory / Consulting',
  'Product Collaboration',
];
