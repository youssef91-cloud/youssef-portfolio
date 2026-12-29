import { notFound } from 'next/navigation'
import { getDictionary, isLocale } from '@/lib/i18n/dictionaries'
import { SiteHeader } from '@/components/portfolio/site-header'
import { Hero } from '@/components/portfolio/hero'
import { About } from '@/components/portfolio/about'
import { ExperienceTimeline } from '@/components/portfolio/experience-timeline'
import { Skills } from '@/components/portfolio/skills'
import { Projects } from '@/components/portfolio/projects'
import { Contact } from '@/components/portfolio/contact'
import { SiteFooter } from '@/components/portfolio/site-footer'

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {dict.nav.skip}
      </a>
      <SiteHeader lang={lang} nav={dict.nav} cvLabel={dict.hero.ctaCv} />
      <main id="main">
        <Hero lang={lang} dict={dict.hero} />
        <About dict={dict.about} />
        <ExperienceTimeline dict={dict.experience} />
        <Skills dict={dict.skills} />
        <Projects dict={dict.projects} />
        <Contact dict={dict.contact} location={dict.hero.location} lang={lang} />
      </main>
      <SiteFooter dict={dict.footer} />
    </>
  )
}
