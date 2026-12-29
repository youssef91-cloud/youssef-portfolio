import { Reveal } from './reveal'

export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <Reveal className="flex max-w-2xl flex-col gap-4">
      <p className="flex items-center gap-2 font-mono text-xs tracking-widest text-primary uppercase">
        <span aria-hidden="true" className="h-px w-8 bg-primary" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
    </Reveal>
  )
}
