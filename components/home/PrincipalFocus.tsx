"use client";

import { motion } from "framer-motion";
import { Blocks, Bot, Layers } from "lucide-react";

const focusAreas = [
  {
    icon: Layers,
    title: "Frontend architecture",
    description:
      "Shared UI, Rails-integrated frontends and standalone AI experiences across multiple repositories.",
  },
  {
    icon: Blocks,
    title: "Design systems",
    description:
      "Reusable components, testing patterns and frontend standards that raise delivery quality.",
  },
  {
    icon: Bot,
    title: "AI product delivery",
    description:
      "Streaming chat, OpenAI integrations and product workflows that ship to real users.",
  },
];

export default function PrincipalFocus() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="pb-16"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white md:text-3xl">Principal focus</h2>
        <p className="mt-2 text-sm text-white/40">Where I create the most leverage</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {focusAreas.map((area, index) => {
          const Icon = area.icon;

          return (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-white">{area.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {area.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
