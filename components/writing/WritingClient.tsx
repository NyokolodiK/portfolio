"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const notes = [
  {
    id: "confidential-product-work",
    category: "Technical leadership",
    readTime: "4 min",
    title: "Presenting confidential product work without leaking it",
    intro:
      "The strongest evidence of principal-level work is often behind a login, an NDA or an internal repository. That does not mean it has to stay invisible.",
    sections: [
      {
        paragraphs: [
          "A case study does not need a public demo to be useful. Hiring teams are trying to understand how you frame a problem, what constraints you worked within, which options you rejected and why, and what changed as a result. Those are the parts that demonstrate judgement.",
          "For internal systems, I separate the narrative from the artefacts. The narrative can describe the problem, the architecture, the trade-offs and the outcome. The artefacts — links, screenshots, customer names and internal metrics — stay private.",
        ],
        bullets: [
          "State the scope and your role precisely.",
          "Describe the constraints that made the problem difficult.",
          "Show the options considered and the trade-offs you accepted.",
          "Explain the decisions that changed the outcome.",
          "Offer a walkthrough for detail that cannot be published.",
        ],
      },
      {
        heading: "What to leave out",
        paragraphs: [
          "Remove anything that identifies a customer, exposes a commercial number or reveals an internal URL. Replace precise figures with a defensible description when the exact data is confidential. A well-written constraint is more credible than an unexplained percentage.",
          "The result is a case study that respects the boundary while still giving a hiring team enough evidence to ask better questions.",
        ],
      },
    ],
  },
  {
    id: "sanity-backed-portfolio",
    category: "Frontend architecture",
    readTime: "3 min",
    title: "Keeping a Sanity-backed portfolio fast",
    intro:
      "A CMS-backed portfolio can stay quick if the boundary between content and rendering is deliberate.",
    sections: [
      {
        paragraphs: [
          "This site uses Next.js App Router with incremental static regeneration. Content pages revalidate hourly, so updates from Sanity appear without a deploy while most requests are served from a static cache.",
          "Sanity queries run on the server. Project image URLs are generated on the server so the browser never needs private environment variables. Queries select only the fields a page actually renders, which keeps payloads small and makes the data contract easier to reason about.",
        ],
        bullets: [
          "Use ISR for content that changes occasionally.",
          "Select explicit fields in GROQ rather than returning whole documents.",
          "Resolve image URLs on the server.",
          "Generate metadata and sitemap entries from the same content source.",
        ],
      },
      {
        heading: "The trade-off",
        paragraphs: [
          "Caching introduces a delay between publishing and seeing the change. For a portfolio that is the right trade: the content is not time-critical, and the performance and reliability gains are more valuable than instant freshness.",
        ],
      },
    ],
  },
  {
    id: "principal-frontend-work",
    category: "Engineering leadership",
    readTime: "4 min",
    title: "What principal frontend work actually looks like",
    intro:
      "Principal work is not more tickets. It is the work that changes what other engineers can deliver.",
    sections: [
      {
        paragraphs: [
          "At principal level, the unit of output is leverage. That can be a shared component library, a clearer contract between frontend and backend, a testing pattern that removes repeated effort, or a decision that prevents a costly migration later.",
          "The work is still technical, but it is judged by how it improves the system around it. A principal engineer spends more time making the problem legible: writing the decision down, naming the trade-off, and creating a path that other teams can follow.",
        ],
        bullets: [
          "Own architecture across teams and repositories, not just a feature area.",
          "Make boundaries and contracts explicit.",
          "Create reusable foundations instead of repeated one-off solutions.",
          "Mentor through reviews, design discussions and written decisions.",
          "Connect technical choices to product and delivery outcomes.",
        ],
      },
      {
        heading: "How to show it",
        paragraphs: [
          "Lead with scope and judgement. Explain what you changed, who it affected and what became possible afterwards. A small number of decision-led examples is more convincing than a long list of technologies.",
        ],
      },
    ],
  },
];

export default function WritingClient() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen py-12 xl:py-24"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="mb-16">
          <div className="mb-4 flex items-center gap-2">
            <FileText className="h-6 w-6 text-accent" />
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Writing
            </span>
          </div>
          <h1 className="text-4xl font-bold text-white md:text-6xl">
            Engineering notes
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/60">
            Notes on frontend architecture, technical leadership and shipping
            AI-assisted products.
          </p>
        </div>

        <div className="space-y-16">
          {notes.map((note, index) => (
            <motion.article
              key={note.id}
              id={note.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border-t border-white/10 pt-10"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider">
                <span className="rounded-full bg-accent/10 px-3 py-1 font-semibold text-accent">
                  {note.category}
                </span>
                <span className="text-white/40">{note.readTime} read</span>
              </div>
              <h2 className="text-3xl font-bold text-white">{note.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                {note.intro}
              </p>

              <div className="mt-8 space-y-8">
                {note.sections.map((section, sectionIndex) => (
                  <div key={sectionIndex}>
                    {section.heading && (
                      <h3 className="mb-3 text-xl font-semibold text-white">
                        {section.heading}
                      </h3>
                    )}
                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="leading-relaxed text-white/60">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-4 space-y-2">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-3 text-sm leading-relaxed text-white/60"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
