import { CheckCircle2, Copy, ExternalLink, Github, Mail, MapPin, MessageCircle } from 'lucide-react';
import { PROFILE, PROJECT_TYPES } from '../../data/portfolio';
import { useContactForm } from '../../hooks/useContactForm';
import type { ContactService } from '../../types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';

interface ContactSectionProps {
  contactService: ContactService;
  onCopyEmail: () => void;
  onNotify: (msg: string) => void;
}

export function ContactSection({
  contactService,
  onCopyEmail,
  onNotify,
}: ContactSectionProps) {
  const {
    values,
    errors,
    status,
    confirmation,
    fieldRefs,
    updateField,
    handleBlur,
    handleSubmit,
    resetForm,
  } = useContactForm(contactService, onNotify);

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
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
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
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-zinc-400" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Base Location
                  </p>
                  <p className="text-sm font-medium text-zinc-200">
                    Centurion / Pretoria, South Africa
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
            {status === 'success' && confirmation ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#00FF9D]/30 bg-[#00FF9D]/10 text-[#00FF9D]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-zinc-100">
                  Ready for WhatsApp
                </h3>
                <p className="mt-2 max-w-md text-sm text-zinc-400">{confirmation.message}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {confirmation.whatsappUrl && (
                    <a
                      href={confirmation.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#00FF9D] px-4 py-2 font-mono text-xs font-semibold text-[#03040A] transition-opacity hover:opacity-90"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Open WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 hover:border-[#00F0FF]/40"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Contact inquiry" className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={fieldRefs.nameRef}
                      id="c-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'c-name-error' : undefined}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/[0.09] bg-[#04060E] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-[#00F0FF]/60 focus:outline-none"
                    />
                    {errors.name && (
                      <p id="c-name-error" className="mt-1 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={fieldRefs.emailRef}
                      id="c-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'c-email-error' : undefined}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/[0.09] bg-[#04060E] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-[#00F0FF]/60 focus:outline-none"
                    />
                    {errors.email && (
                      <p id="c-email-error" className="mt-1 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-2 block text-xs font-medium text-zinc-300">
                    Role / Project Type
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const id = `ptype-${type.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                      const checked = values.projectType === type;
                      return (
                        <div key={type} className="relative">
                          <input
                            id={id}
                            type="radio"
                            name="projectType"
                            value={type}
                            checked={checked}
                            onChange={() => updateField('projectType', type)}
                            className="visually-hidden peer"
                          />
                          <label
                            htmlFor={id}
                            className={`inline-block cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#00F0FF] ${
                              checked
                                ? 'border-[#00F0FF]/55 bg-[#00F0FF]/10 text-[#00F0FF]'
                                : 'border-white/[0.08] bg-[#04060E] text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            {type}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    ref={fieldRefs.messageRef}
                    id="c-msg"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'c-msg-error' : undefined}
                    placeholder="Share a quick overview of the role, platform, or timeline..."
                    className="w-full rounded-xl border border-white/[0.09] bg-[#04060E] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-[#00F0FF]/60 focus:outline-none"
                  />
                  {errors.message && (
                    <p id="c-msg-error" className="mt-1 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#00FF9D] px-6 py-3 text-sm font-semibold text-[#03040A] transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {status === 'submitting' ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
                </button>
              </form>
            )}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
