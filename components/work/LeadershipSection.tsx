"use client";

import { motion } from "framer-motion";
import { GitBranch, GraduationCap, Layers, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Layers,
    title: "Frontend ownership",
    description:
      "Lead frontend across Bazaruto's internal operations, partner and traveller-facing platforms.",
  },
  {
    icon: GitBranch,
    title: "Cross-team delivery",
    description:
      "Work with product, design and backend teams to turn complex travel workflows into usable interfaces.",
  },
  {
    icon: GraduationCap,
    title: "Mentoring and standards",
    description:
      "Mentor engineers and raise code quality through reusable UI, testing and architecture patterns.",
  },
  {
    icon: Sparkles,
    title: "AI product delivery",
    description:
      "Built an embeddable Safari Planning Assistant with streaming chat and OpenAI integrations.",
  },
];

export default function LeadershipSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">Leadership & Scope</h2>
        <p className="mt-2 text-sm text-white/40">
          How I create leverage beyond individual delivery
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {highlights.map((highlight, index) => {
          const Icon = highlight.icon;

          return (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-white/10 bg-gradient-to-br from-[#232329] to-[#1a1a1f] p-6"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-white">{highlight.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {highlight.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
