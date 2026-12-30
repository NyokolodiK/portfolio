import { Copy, ExternalLink, FileText, Github, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';

interface ContactSectionProps {
  onCopyEmail: () => void;
}

export function ContactSection({ onCopyEmail }: ContactSectionProps) {
  return (
    <section id="contact" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00F0FF]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
            Let&apos;s build something{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#00F0FF] to-[#00FF9D] bg-clip-text text-transparent">
              exceptional.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Open to remote Principal Frontend, Senior Full-Stack &amp; AI Engineering roles and selective advisory work. Reach out directly through any channel below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <SpotlightCard className="p-5">
            <button
              type="button"
              onClick={onCopyEmail}
              className="flex w-full items-center justify-between text-left"
            >
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#00F0FF]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Email (Click to Copy)
                  </p>
                  <p className="text-sm font-medium text-zinc-100">{PROFILE.email}</p>
                </div>
              </div>
              <Copy className="h-4 w-4 text-zinc-500" aria-hidden="true" />
            </button>
          </SpotlightCard>

          <SpotlightCard className="p-5">
            <a
              href={`https://wa.me/${PROFILE.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-[#00FF9D]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    WhatsApp
                  </p>
                  <p className="text-sm font-medium text-zinc-100">{PROFILE.phoneDisplay}</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-zinc-500" aria-hidden="true" />
            </a>
          </SpotlightCard>

          <SpotlightCard className="p-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="h-5 w-5 text-[#00F0FF]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-zinc-100">{PROFILE.linkedinHandle}</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-zinc-500" aria-hidden="true" />
            </a>
          </SpotlightCard>

          <SpotlightCard className="p-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Github className="h-5 w-5 text-[#00F0FF]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-zinc-100">{PROFILE.githubHandle}</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-zinc-500" aria-hidden="true" />
            </a>
          </SpotlightCard>

          <SpotlightCard className="p-5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-[#00FF9D]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Resume / CV
                  </p>
                  <p className="text-sm font-medium text-zinc-100">View PDF on Google Drive</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-zinc-500" aria-hidden="true" />
            </a>
          </SpotlightCard>

          <SpotlightCard className="p-5">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-zinc-400" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Location ({PROFILE.timezoneLabel})
                </p>
                <p className="text-sm font-medium text-zinc-200">Centurion / Pretoria, ZA</p>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
