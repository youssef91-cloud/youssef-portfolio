'use client'

import { useState } from 'react'
import { BarChart3, ClipboardList, Code2, Database, FlaskConical, GitBranch, Plug } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const groupIcons: Record<string, typeof Code2> = {
  testing: FlaskConical,
  automation: Code2,
  api: Plug,
  cicd: GitBranch,
  management: ClipboardList,
  reporting: BarChart3,
  other: Database,
}

export function Skills({ dict }: { dict: Dictionary['skills'] }) {
  const [filter, setFilter] = useState<string>('all')
  const groups = filter === 'all' ? dict.groups : dict.groups.filter((g) => g.id === filter)

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:px-8">
        <SectionHeading id="skills-title" eyebrow={dict.eyebrow} title={dict.title} />

        <Reveal className="flex flex-wrap gap-2" as="div">
          {[{ id: 'all', title: dict.all }, ...dict.groups].map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={filter === g.id}
              onClick={() => setFilter(g.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm transition-all',
                filter === g.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground',
              )}
            >
              {g.title}
            </button>
          ))}
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, i) => {
            const Icon = groupIcons[group.id] ?? Code2
            return (
              <article
                key={`${filter}-${group.id}`}
                style={{ animationDelay: `${i * 50}ms` }}
                className={cn(
                  'glass group flex flex-col gap-5 rounded-2xl p-6 transition-colors hover:border-primary/40 animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500',
                  filter === 'all' && group.items.length > 6 && 'lg:row-span-2',
                )}
              >
                <header className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-medium">{group.title}</h3>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{String(group.items.length).padStart(2, '0')}</span>
                </header>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-background/40 px-3 py-1.5 text-sm transition-colors hover:border-accent/60 hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
