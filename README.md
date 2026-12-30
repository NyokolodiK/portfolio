# Kagiso Matthews Nyokolodi — Portfolio

Principal Software Engineer & AI Engineer (Frontend Focused) portfolio built with **Vite**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Hero & Live Craft Preview**: Interactive preview switcher showcasing the Nawiri AI Agent Assistant, Quick Builder 4-step workflow, and Nyokolodi Transit Gauteng corridor pricing.
- **Featured Case Studies**: Horizontal snap-scrolling carousel opening into deep-linked (`#study=<id>`) full-page architectural breakdowns with View Transitions support.
- **About & Live SAST Clock**: Engineering narrative, real-time Pretoria/Centurion (`SAST / UTC+2`) clock with EU/US overlap indicators, and tabbed technical stack.
- **Experience Timeline**: Filterable career history (`Leadership & AI`, `Full-Stack`, `Cloud & Early Career`).
- **Ventures & Credentials**: Independent AI/SaaS builds, education, and filterable DataCamp & LinkedIn Learning certifications.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Native `<dialog>` modal with `closedby="any"` light-dismiss, keyboard arrow navigation, and quick actions.
- **Accessible Contact Form**: Validated inquiry form with blur/submit validation, `aria-invalid` / `aria-describedby` wiring, and focus management.

## Scripts

```bash
npm run dev        # Start Vite development server
npm run build      # Type-check and build production bundle to dist/
npm run preview    # Preview production build locally
npm run typecheck  # Run TypeScript compiler check
npm test           # Run Vitest unit & component tests
```

## Project Structure

```text
src/
├── components/
│   ├── layout/      # Navbar, native-dialog CommandPalette, Footer
│   ├── previews/    # Interactive SVG/HTML case study previews
│   ├── sections/    # Hero, CaseStudiesCarousel, CaseStudyFullPage, About, Experience, Ventures, Credentials, Contact
│   └── ui/          # NeuralMeshCanvas, SpotlightCard, Toast
├── data/            # Immutable domain constants
├── hooks/           # Focused React hooks (scroll, section observer, clock, case study routing, form)
├── lib/             # Pure utilities and contact service adapter
├── test/            # Vitest setup
└── types/           # TypeScript domain interfaces
```
