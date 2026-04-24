import type { ReactNode } from 'react'
import { LAST_UPDATED_DISPLAY } from '../config/site'
import { PageMeta } from './PageMeta'

type DocPageProps = {
  metaTitle: string
  metaDescription: string
  path: string
  h1: string
  intro?: ReactNode
  children: ReactNode
}

export function DocPage({
  metaTitle,
  metaDescription,
  path,
  h1,
  intro,
  children,
}: DocPageProps) {
  return (
    <>
      <PageMeta title={metaTitle} description={metaDescription} path={path} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:max-w-4xl">
        <header className="border-b border-rose-100/90 pb-8">
          <p className="text-sm font-medium text-[var(--color-muted)]">
            Last updated: {LAST_UPDATED_DISPLAY}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            {h1}
          </h1>
          {intro ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              {intro}
            </p>
          ) : null}
        </header>
        <div className="doc-body mt-10 space-y-10 text-base leading-relaxed text-[var(--color-ink)]">
          {children}
        </div>
      </article>
    </>
  )
}
