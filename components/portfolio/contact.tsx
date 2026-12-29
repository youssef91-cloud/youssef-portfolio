'use client'

import { useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Mail, MapPin, Send, TriangleAlert } from 'lucide-react'
import { SiGithub as Github } from 'react-icons/si'
import { FaLinkedin as Linkedin } from 'react-icons/fa6'
import type { Dictionary, Locale } from '@/lib/i18n/dictionaries'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const inputClass =
  'w-full rounded-lg border border-input bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60'

type ErrorCode = keyof Dictionary['contact']['form']['errors']
type Status = { state: 'idle' | 'sending' | 'success' } | { state: 'error'; code: ErrorCode }

export function Contact({ dict, location, lang }: { dict: Dictionary['contact']; location: string; lang: Locale }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const startedAt = useRef(Date.now())
  const sending = status.state === 'sending'

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus({ state: 'sending' })

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang, startedAt: startedAt.current }),
      })
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: ErrorCode } | null
      if (res.ok && json?.ok) {
        form.reset()
        startedAt.current = Date.now()
        setStatus({ state: 'success' })
      } else {
        const code = json?.error && json.error in dict.form.errors ? json.error : 'generic'
        setStatus({ state: 'error', code })
      }
    } catch {
      setStatus({ state: 'error', code: 'generic' })
    }
  }

  const links = [
    { label: dict.email, value: site.email, href: `mailto:${site.email}`, icon: Mail },
    { label: dict.linkedin, value: site.linkedin.replace('https://', ''), href: site.linkedin, icon: Linkedin },
    { label: dict.github, value: site.github.replace('https://', ''), href: site.github, icon: Github },
    { label: dict.location, value: location, icon: MapPin },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading id="contact-title" eyebrow={dict.eyebrow} title={dict.title} />
          <Reveal as="p" className="max-w-lg leading-relaxed text-pretty text-muted-foreground">
            {dict.text}
          </Reveal>
          <Reveal as="ul" delay={100} className="flex flex-col gap-3">
            {links.map(({ label, value, href, icon: Icon }) => {
              const content = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-primary transition-colors group-hover:border-primary/50">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-mono text-xs text-muted-foreground">{label}</span>
                    <span className="truncate text-sm">{value}</span>
                  </span>
                </>
              )
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-4"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{content}</div>
                  )}
                </li>
              )
            })}
          </Reveal>
        </div>

        <Reveal delay={150}>
          <form
            onSubmit={handleSubmit}
            aria-busy={sending}
            className="glass relative flex flex-col gap-4 rounded-2xl p-6 md:p-8"
          >
            <fieldset disabled={sending} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm">
                  {dict.form.name}
                  <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={inputClass} />
                </label>
                <label className="flex flex-col gap-2 text-sm">
                  {dict.form.email}
                  <input name="email" type="email" required maxLength={120} autoComplete="email" className={inputClass} />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm">
                  {dict.form.subject}
                  <input name="subject" required minLength={2} maxLength={150} className={inputClass} />
                </label>
                <label className="flex flex-col gap-2 text-sm">
                  {dict.form.company}
                  <input name="company" maxLength={80} autoComplete="organization" className={inputClass} />
                </label>
              </div>
              <label className="flex flex-col gap-2 text-sm">
                {dict.form.message}
                <textarea
                  name="message"
                  required
                  minLength={10}
                  rows={5}
                  maxLength={2000}
                  placeholder={dict.form.placeholderMessage}
                  className={`${inputClass} resize-none`}
                />
              </label>
              <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <button
                type="submit"
                className="group mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:shadow-none"
              >
                {sending ? (
                  <>
                    {dict.form.sending}
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    {dict.form.submit}
                    <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </fieldset>

            <div role="status" aria-live="polite">
              {status.state === 'success' || status.state === 'error' ? (
                <p
                  className={cn(
                    'flex items-start gap-2 rounded-lg border px-4 py-3 text-sm leading-relaxed',
                    status.state === 'success'
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-destructive/40 bg-destructive/10 text-destructive',
                  )}
                >
                  {status.state === 'success' ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  )}
                  {status.state === 'error' ? dict.form.errors[status.code] : dict.form.success}
                </p>
              ) : (
                <p className="text-center text-xs text-muted-foreground">{dict.form.note}</p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
