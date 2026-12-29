'use client'

import { useEffect, useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import { cn } from '@/lib/utils'

const tests = [
  { file: 'booking.spec.ts', name: 'books a service appointment', ms: 412 },
  { file: 'booking.spec.ts', name: 'syncs slot with dealer system', ms: 638 },
  { file: 'api/customers.bru', name: 'GET /customers → 200', ms: 96 },
  { file: 'chatbot.spec.ts', name: 'answers in user language', ms: 721 },
  { file: 'regression.robot', name: 'quote journey end-to-end', ms: 1204 },
  { file: 'api/contracts.bru', name: 'POST /contracts schema valid', ms: 142 },
]

export function TestRunner({ dict }: { dict: Dictionary['hero']['runner'] }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(tests.length)
      return
    }
    const id = window.setInterval(() => {
      setStep((s) => (s >= tests.length + 3 ? 0 : s + 1))
    }, 700)
    return () => window.clearInterval(id)
  }, [])

  const passed = Math.min(step, tests.length)
  const finished = step >= tests.length
  const progress = (passed / tests.length) * 100

  return (
    <div className="glass relative overflow-hidden rounded-2xl shadow-2xl shadow-primary/10" aria-hidden="true">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/10 to-transparent animate-scan" />

      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-muted-foreground/40" />
          <span className="size-2.5 rounded-full bg-muted-foreground/40" />
          <span className="size-2.5 rounded-full bg-muted-foreground/40" />
        </div>
        <p className="font-mono text-xs text-muted-foreground">{dict.label}</p>
      </div>

      <div className="flex flex-col gap-4 p-5 font-mono text-xs md:text-sm">
        <p className="text-muted-foreground">
          <span className="text-accent">$</span> npx playwright test <span className="text-primary">--project=regression</span>
        </p>

        <ul className="flex flex-col gap-2.5">
          {tests.map((test, i) => {
            const state = i < passed ? 'pass' : i === passed && !finished ? 'run' : 'idle'
            return (
              <li
                key={test.name}
                className={cn(
                  'flex items-center gap-3 transition-opacity duration-300',
                  state === 'idle' ? 'opacity-35' : 'opacity-100',
                )}
              >
                <span
                  className={cn(
                    'flex size-5 shrink-0 items-center justify-center rounded-full border',
                    state === 'pass' && 'border-success/50 bg-success/15 text-success',
                    state === 'run' && 'border-primary/50 text-primary',
                    state === 'idle' && 'border-border',
                  )}
                >
                  {state === 'pass' && <Check className="size-3" strokeWidth={3} />}
                  {state === 'run' && <Loader2 className="size-3 animate-spin" />}
                </span>
                <span className="min-w-0 flex-1 truncate">
                  <span className="text-muted-foreground">{test.file} › </span>
                  {test.name}
                </span>
                <span className="text-muted-foreground tabular-nums">{state === 'pass' ? `${test.ms}ms` : ''}</span>
              </li>
            )
          })}
        </ul>

        <div className="flex flex-col gap-2 border-t border-border pt-4">
          <div className="h-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="flex items-center justify-between">
            <span className={finished ? 'text-success' : 'text-muted-foreground'}>
              {finished ? dict.done : `${dict.suite} · ${dict.running}`}
            </span>
            <span className="tabular-nums text-muted-foreground">
              {passed}/{tests.length} {dict.passed}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
