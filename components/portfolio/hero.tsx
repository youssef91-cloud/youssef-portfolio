import { ArrowRight, Download, Mail, MapPin, ShieldCheck } from 'lucide-react'
import type { Dictionary, Locale } from '@/lib/i18n/dictionaries'
import { site } from '@/lib/site'
import { TestRunner } from './test-runner'

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary['hero'] }) {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(60%_60%_at_70%_10%,color-mix(in_oklch,var(--accent)_22%,transparent),transparent),radial-gradient(50%_50%_at_20%_0%,color-mix(in_oklch,var(--primary)_20%,transparent),transparent)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-7">
          <p className="flex w-fit items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-xs text-success animate-in fade-in slide-in-from-bottom-2 duration-700">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            {dict.status}
          </p>

          <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-3 fill-mode-both delay-100 duration-700">
            <h1 id="hero-title" className="flex flex-col gap-3">
              <span className="text-4xl font-semibold tracking-tight md:text-6xl">Youssef EL KHATTAB</span>
              <span className="font-mono text-sm text-primary md:text-base">{dict.title}</span>
            </h1>
            <p className="text-gradient text-2xl font-medium tracking-tight text-balance md:text-4xl">{dict.headline}</p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg animate-in fade-in slide-in-from-bottom-3 fill-mode-both delay-200 duration-700">
            {dict.intro}
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground animate-in fade-in fill-mode-both delay-300 duration-700">
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              {dict.years}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              {dict.location}
            </li>
          </ul>

          <div className="flex flex-wrap gap-3 animate-in fade-in slide-in-from-bottom-3 fill-mode-both delay-300 duration-700">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/30"
            >
              {dict.ctaWork}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href={site.cv[lang]}
              download
              className="glass flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-colors hover:border-primary/50"
            >
              <Download className="size-4" aria-hidden="true" />
              {dict.ctaCv}
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="size-4" aria-hidden="true" />
              {dict.ctaContact}
            </a>
          </div>
        </div>

        <div className="animate-in fade-in zoom-in-95 fill-mode-both delay-200 duration-1000">
          <TestRunner dict={dict.runner} />
        </div>
      </div>
    </section>
  )
}
