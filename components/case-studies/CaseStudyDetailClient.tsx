"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Zap, Target, Box, Calendar, GitBranch, Lightbulb, Lock, Scale, ShieldAlert, Sparkles } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface CaseStudyDetailClientProps {
    study: any;
}

const CaseStudyDetailClient = ({ study }: CaseStudyDetailClientProps) => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen py-12 xl:py-24"
        >
            <div className="container mx-auto max-w-4xl">
                {/* Back Link */}
                <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors mb-8 group"
                >
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Case Studies</span>
                </Link>

                {/* Hero Section */}
                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-4 py-1 rounded-full">
                            {study.category}
                        </span>
                        <span className="text-white/40 text-sm">•</span>
                        <div className="flex items-center gap-1 text-white/40 text-sm">
                            <Calendar className="h-3 w-3" />
                            <span>{study.date}</span>
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        {study.title}
                    </h1>
                    <p className="text-xl text-white/60 leading-relaxed font-light italic">
                        &quot;{study.description}&quot;
                    </p>
                </div>

                {/* Internal System Notice */}
                {study.internal && (
                    <div className="mb-16 flex flex-col gap-4 rounded-2xl border border-accent/20 bg-accent/5 p-8 sm:flex-row sm:items-start">
                        <div className="rounded-lg bg-accent/10 p-3 text-accent">
                            <Lock className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                            <p className="mb-2 font-semibold text-white">Internal system</p>
                            <p className="text-white/60 leading-relaxed">
                                This work is covered by confidentiality obligations. No public demo, source code or screenshots are available.
                            </p>
                            <Link
                                href="/contact"
                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                            >
                                Request a walkthrough
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                )}

                {/* Metrics Bar */}
                {study.metrics && (
                    <div>
                        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${study.metricsNote ? "mb-4" : "mb-16"}`}>
                            {study.metrics.map((metric: { value: string; label: string }, idx: number) => (
                                <div key={idx} className="bg-[#232329] p-6 rounded-xl border border-white/10 text-center relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-accent/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                    <p className="text-4xl font-bold text-accent mb-1 relative z-10">{metric.value}</p>
                                    <p className="text-xs text-white/40 uppercase tracking-widest relative z-10">{metric.label}</p>
                                </div>
                            ))}
                        </div>
                        {study.metricsNote && (
                            <p className="mb-16 text-xs leading-relaxed text-white/40">
                                How this was measured: {study.metricsNote}
                            </p>
                        )}
                    </div>
                )}

                {/* Main Content / Article Body */}
                <div className="mb-24 prose prose-invert max-w-none text-white/80 leading-relaxed text-lg prose-headings:text-accent prose-strong:text-accent prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {study.content}
                    </ReactMarkdown>
                </div>

                {/* Structured Outcome Grid */}
                <div className="space-y-24 border-t border-white/10 pt-24">
                    {/* Problem & Solution */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <div className="flex items-center gap-2 text-accent">
                                <Target className="h-6 w-6" />
                                <h2 className="text-xl font-bold uppercase tracking-wider">The Challenge</h2>
                            </div>
                            <div className="text-white/70 leading-relaxed bg-white/5 p-8 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-1 h-full bg-accent/30" />
                                {study.problem}
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-center gap-2 text-accent">
                                <Zap className="h-6 w-6" />
                                <h2 className="text-xl font-bold uppercase tracking-wider">Our Approach</h2>
                            </div>
                            <div className="text-white/70 leading-relaxed bg-accent/5 p-8 rounded-2xl border border-accent/10 shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                                {study.solution}
                            </div>
                        </div>
                    </div>

                    {study.constraints?.length > 0 && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-3 text-accent">
                                <ShieldAlert className="h-6 w-6" />
                                <h2 className="text-xl font-bold uppercase tracking-wider">Constraints</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {study.constraints.map((constraint: string, idx: number) => (
                                    <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-5 text-sm leading-relaxed text-white/70">
                                        {constraint}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {study.options?.length > 0 && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-3 text-accent">
                                <Scale className="h-6 w-6" />
                                <h2 className="text-xl font-bold uppercase tracking-wider">Options Considered</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {study.options.map((option: { title: string; summary?: string; tradeoffs?: string }, idx: number) => (
                                    <div key={idx} className="rounded-xl border border-white/10 bg-[#232329] p-6">
                                        <h3 className="mb-3 text-lg font-semibold text-white">{option.title}</h3>
                                        {option.summary && (
                                            <p className="mb-3 text-sm leading-relaxed text-white/60">{option.summary}</p>
                                        )}
                                        {option.tradeoffs && (
                                            <p className="text-sm leading-relaxed text-white/50">
                                                <span className="font-semibold text-accent">Trade-offs:</span> {option.tradeoffs}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {study.decisions?.length > 0 && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-3 text-accent">
                                <GitBranch className="h-6 w-6" />
                                <h2 className="text-xl font-bold uppercase tracking-wider">Key Decisions</h2>
                            </div>
                            <div className="space-y-4">
                                {study.decisions.map((item: { decision: string; rationale?: string }, idx: number) => (
                                    <div key={idx} className="flex gap-5 rounded-xl border border-white/10 bg-white/5 p-6">
                                        <span className="text-sm font-bold text-accent">{String(idx + 1).padStart(2, "0")}</span>
                                        <div>
                                            <h3 className="font-semibold text-white">{item.decision}</h3>
                                            {item.rationale && (
                                                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.rationale}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Outcomes */}
                    <div className="space-y-10">
                        <div className="flex items-center gap-3 text-accent justify-center">
                            <CheckCircle2 className="h-7 w-7" />
                            <h2 className="text-2xl font-bold uppercase tracking-wider text-white">Measurable Impact</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {study.outcomes?.map((outcome: string, idx: number) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start gap-4 p-6 bg-[#232329] rounded-xl border border-white/5 hover:border-accent/20 transition-all group"
                                >
                                    <div className="mt-1.5 h-3 w-3 rounded-full bg-accent shrink-0 shadow-[0_0_10px_#00ff99]" />
                                    <p className="text-white/80 text-base leading-relaxed group-hover:text-white transition-colors">{outcome}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {study.lessons && (
                        <div className="rounded-2xl border border-accent/20 bg-accent/5 p-8">
                            <div className="mb-4 flex items-center gap-3 text-accent">
                                <Lightbulb className="h-6 w-6" />
                                <h2 className="text-xl font-bold uppercase tracking-wider">What I&apos;d Do Differently</h2>
                            </div>
                            <p className="leading-relaxed text-white/70">{study.lessons}</p>
                        </div>
                    )}

                    {/* Tech Stack */}
                    <div className="space-y-8 text-center bg-white/5 p-12 rounded-3xl border border-white/10">
                        <div className="flex items-center gap-3 text-accent justify-center mb-4">
                            <Box className="h-6 w-6" />
                            <h2 className="text-xl font-bold uppercase tracking-wider text-white">Stack Architecture</h2>
                        </div>
                        <div className="flex flex-wrap gap-4 justify-center">
                            {study.techStack?.map((tech: string, idx: number) => (
                                <span key={idx} className="bg-white/10 text-white px-6 py-2 rounded-full border border-white/10 text-sm font-medium hover:bg-accent hover:text-primary transition-all cursor-default">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Final Quote/Impact Footer */}
                <div className="mt-24 p-16 bg-gradient-to-br from-accent/20 via-transparent to-transparent rounded-3xl border border-accent/20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Sparkles className="h-32 w-32 text-accent" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-6 relative z-10">&quot;{study.impact}&quot;</h2>
                    <p className="text-accent uppercase tracking-widest text-sm font-bold opacity-80">Principal Engineering Impact</p>
                </div>
            </div>
        </motion.section>
    );
};

export default CaseStudyDetailClient;
