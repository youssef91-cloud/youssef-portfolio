import { Bot, Braces, Globe2, ListChecks, Repeat, Workflow } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const icons = [ListChecks, Repeat, Bot, Braces, Workflow, Globe2]

export function About({ dict }: { dict: Dictionary['about'] }) {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 md:px-8">
        <SectionHeading id="about-title" eyebrow={dict.eyebrow} title={dict.title} />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="flex flex-col gap-5">
            {dict.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="leading-relaxed text-pretty text-muted-foreground">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{dict.sectors}</span>
              {dict.sectorList.map((s) => (
                <span key={s} className="rounded-full border border-border px-3 py-1 text-sm">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>

          <ul className="grid gap-3 sm:grid-cols-2">
            {dict.highlights.map((h, i) => {
              const Icon = icons[i % icons.length]
              return (
                <Reveal
                  as="li"
                  key={h.title}
                  delay={i * 60}
                  className="glass group flex flex-col gap-3 rounded-xl p-5 transition-colors hover:border-primary/40"
                >
                  <Icon className="size-5 text-primary transition-transform group-hover:scale-110" aria-hidden="true" />
                  <h3 className="font-medium">{h.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{h.text}</p>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
