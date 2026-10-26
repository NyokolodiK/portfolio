"use client";

import { motion } from "framer-motion";
import { ArrowDown, Bot, Boxes, LayoutDashboard, Users } from "lucide-react";

const surfaces = [
  {
    icon: LayoutDashboard,
    title: "Bazaruto",
    description:
      "Internal platform for planning, pricing, proposing and fulfilling bespoke vacations.",
    stack: ["Rails", "React", "TypeScript", "Shakapacker"],
  },
  {
    icon: Users,
    title: "Wakala",
    description:
      "Agent-facing platform for quote listing, lead management, availability checks and booking workflows.",
    stack: ["React 18", "TypeScript", "Tailwind CSS", "TanStack Query"],
  },
  {
    icon: Bot,
    title: "Safari Planning Assistant",
    description:
      "Embeddable AI widget with streaming chat, authentication, feature flags, product cards and trip-wizard flows.",
    stack: ["Preact", "Vite", "FastAPI", "OpenAI API"],
  },
];

export default function PlatformNarrative() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">Platform Architecture</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/40">
          A connected travel platform spanning internal operations, partner agents,
          traveller experiences and AI assistance.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#232329] to-[#1a1a1f] p-6 md:p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {surfaces.map((surface, index) => {
            const Icon = surface.icon;

            return (
              <motion.div
                key={surface.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-white">{surface.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {surface.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {surface.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="my-6 flex items-center justify-center text-accent/60">
          <ArrowDown className="h-5 w-5" />
        </div>

        <div className="rounded-xl border border-accent/20 bg-accent/5 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Boxes className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Shared UI & product tooling</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                A shared component library, product MCP, markdown retrieval and
                availability tooling that power reusable UI and product workflows
                across the platform.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-white/35">
          Internal systems. No public links or screenshots; architecture details are
          available on request.
        </p>
      </div>
    </motion.div>
  );
}
