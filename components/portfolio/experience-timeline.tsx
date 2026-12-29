'use client'

import { useState } from 'react'
import { Building2, CalendarDays, CheckCircle2, MapPin } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function ExperienceTimeline({ dict }: { dict: Dictionary['experience'] }) {
  const [selected, setSelected] = useState(0)
  const item = dict.items[selected]

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 md:px-8">
        <SectionHeading id="experience-title" eyebrow={dict.eyebrow} title={dict.title} />

        <Reveal className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <div role="tablist" aria-orientation="vertical" aria-label={dict.eyebrow} className="relative flex flex-col">
            <span aria-hidden="true" className="absolute top-3 bottom-3 left-[7px] w-px bg-border" />
            {dict.items.map((exp, i) => {
              const isActive = i === selected
              return (
                <button
                  key={`${exp.company}-${exp.period}`}
                  type="button"
                  role="tab"
                  id={`exp-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls="exp-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setSelected(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                      e.preventDefault()
                      const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + dict.items.length) % dict.items.length
                      setSelected(next)
                      document.getElementById(`exp-tab-${next}`)?.focus()
                    }
                  }}
                  className="group relative flex gap-4 py-3 pl-0 text-left"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'relative z-10 mt-1.5 size-[15px] shrink-0 rounded-full border-2 transition-all',
                      isActive
                        ? 'border-primary bg-primary shadow-[0_0_0_4px_color-mix(in_oklch,var(--primary)_25%,transparent)]'
                        : 'border-muted-foreground/40 bg-background group-hover:border-primary/70',
                    )}
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                    <span className={cn('font-medium transition-colors', isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground')}>
                      {exp.client ?? exp.company}
                    </span>
                    <span className="text-sm text-muted-foreground">{exp.role}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <article
            key={selected}
            id="exp-panel"
            role="tabpanel"
            aria-labelledby={`exp-tab-${selected}`}
            className="glass flex flex-col gap-6 rounded-2xl p-6 animate-in fade-in slide-in-from-right-2 duration-500 md:p-8"
          >
            <header className="flex flex-col gap-3">
              <h3 className="text-2xl font-semibold tracking-tight">{item.role}</h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Building2 className="size-4 text-primary" aria-hidden="true" />
                  {item.company}
                  {item.client && (
                    <span>
                      · {dict.client}: <span className="text-foreground">{item.client}</span>
                    </span>
                  )}
                </li>
                <li className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-primary" aria-hidden="true" />
                  {item.period}
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  {item.location}
                </li>
              </ul>
            </header>

            {item.context && (
              <div className="flex flex-col gap-2 rounded-xl border border-border bg-background/40 p-4">
                <h4 className="font-mono text-xs tracking-widest text-accent uppercase">{dict.context}</h4>
                <p className="leading-relaxed text-pretty text-muted-foreground">{item.context}</p>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-xs tracking-widest text-primary uppercase">{dict.responsibilities}</h4>
              <ul className="grid gap-2.5 md:grid-cols-2">
                {item.responsibilities.map((r) => (
                  <li key={r} className="flex gap-2.5 text-sm leading-relaxed">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 border-t border-border pt-5">
              <h4 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{dict.stack}</h4>
              <ul className="flex flex-wrap gap-2">
                {item.stack.map((s) => (
                  <li key={s} className="rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
