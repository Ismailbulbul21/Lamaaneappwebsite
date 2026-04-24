import type { ReactNode } from 'react'

type PolicySectionProps = {
  id: string
  title: string
  children: ReactNode
}

export function PolicySection({ id, title, children }: PolicySectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-24">
      <h2
        id={headingId}
        className="text-xl font-semibold tracking-tight text-[var(--color-ink)]"
      >
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[var(--color-muted)] [&_strong]:text-[var(--color-ink)]">
        {children}
      </div>
    </section>
  )
}
