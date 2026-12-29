'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import type { Dictionary, Locale } from '@/lib/i18n/dictionaries'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './theme-toggle'

const sections = ['about', 'experience', 'skills', 'projects', 'contact'] as const

export function SiteHeader({ lang, nav, cvLabel }: { lang: Locale; nav: Dictionary['nav']; cvLabel: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hash, setHash] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
            setHash(entry.target.id === 'home' ? '' : `#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['home', ...sections].forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        open
          ? 'border-b border-border bg-background/95 backdrop-blur-xl'
          : scrolled
            ? 'glass border-x-0 border-t-0'
            : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
        <Link href={`/${lang}`} className="flex items-center gap-2 font-mono text-sm font-medium" aria-label={site.name}>
          <span className="flex size-8 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-primary">
            YE
          </span>
          <span className="hidden sm:inline">
            youssef<span className="text-primary">.qa</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={cn(
                    'rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground',
                    active === id ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} hash={hash} label={nav.language} />
          <ThemeToggle label={nav.theme} />
          <a
            href={site.cv[lang]}
            download
            className="hidden items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 lg:flex"
          >
            <Download className="size-4" aria-hidden="true" />
            CV
          </a>
          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-md border border-border md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? nav.close : nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border px-5 pb-6 md:hidden">
          <ul className="flex flex-col pt-2">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-3 text-base text-muted-foreground hover:text-foreground"
                >
                  {nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.cv[lang]}
            download
            className="mt-4 flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
          >
            <Download className="size-4" aria-hidden="true" />
            {cvLabel}
          </a>
        </nav>
      )}
    </header>
  )
}

function LanguageSwitch({ lang, hash, label }: { lang: Locale; hash: string; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex items-center rounded-md border border-border p-0.5 font-mono text-xs">
      {(['fr', 'en'] as const).map((code) => (
        <Link
          key={code}
          href={`/${code}${hash}`}
          hrefLang={code}
          aria-current={code === lang ? 'true' : undefined}
          className={cn(
            'rounded px-2.5 py-1.5 uppercase transition-colors',
            code === lang ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {code}
        </Link>
      ))}
    </div>
  )
}
