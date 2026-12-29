import { ArrowUpRight, Check } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Projects({ dict }: { dict: Dictionary['projects'] }) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 md:px-8">
        <SectionHeading id="projects-title" eyebrow={dict.eyebrow} title={dict.title} />

        <ul className="grid gap-5 lg:grid-cols-3">
          {dict.items.map((project, i) => (
            <Reveal
              as="li"
              key={project.title}
              delay={i * 90}
              className="glass group relative flex flex-col gap-5 overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-xs text-accent">{project.sector}</p>
                <ArrowUpRight
                  className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-balance">{project.title}</h3>
              <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>

              <div className="flex flex-col gap-3">
                <h4 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{dict.outcomes}</h4>
                <ul className="flex flex-col gap-2">
                  {project.outcomes.map((o) => (
                    <li key={o} className="flex gap-2 text-sm leading-relaxed">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-auto flex flex-wrap gap-2 border-t border-border pt-5">
                {project.stack.map((s) => (
                  <li key={s} className="font-mono text-xs text-primary">
                    #{s.replace(/\s+/g, '')}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
