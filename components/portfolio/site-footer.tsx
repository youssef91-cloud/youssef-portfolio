import { ArrowUp } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import { site } from '@/lib/site'

export function SiteFooter({ dict }: { dict: Dictionary['footer'] }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground md:flex-row md:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. {dict.rights}
        </p>
        <p className="font-mono text-xs">{dict.built}</p>
        <a href="#home" className="flex items-center gap-2 transition-colors hover:text-foreground">
          {dict.top}
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
