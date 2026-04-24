import { Link } from 'react-router-dom'
import {
  LAST_UPDATED_DISPLAY,
  LEGAL_ENTITY,
  SITE_NAME,
} from '../config/site'

const footerLink =
  'text-sm font-medium text-violet-900 no-underline hover:underline'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-rose-100/90 bg-white/60">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6 lg:max-w-4xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--color-ink)]">
              {SITE_NAME}
            </p>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
              This site hosts legal and support information for the Lamaane
              mobile app. It is not part of the in-app experience.
            </p>
            <p className="mt-3 text-xs text-[var(--color-muted)]">
              Publisher (placeholder):{' '}
              <span className="font-medium text-[var(--color-ink)]">
                {LEGAL_ENTITY}
              </span>
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-2">
            <Link className={footerLink} to="/">
              Legal hub
            </Link>
            <Link className={footerLink} to="/policy">
              Privacy Policy
            </Link>
            <Link className={footerLink} to="/terms">
              Terms of Service
            </Link>
            <Link className={footerLink} to="/child-safety">
              Child safety standards (CSAE)
            </Link>
            <Link className={footerLink} to="/data-deletion">
              Account & data deletion
            </Link>
            <Link className={footerLink} to="/contact">
              Contact
            </Link>
          </nav>
        </div>
        <p className="text-xs text-[var(--color-muted)]">
          Last updated (site documents): {LAST_UPDATED_DISPLAY}. Review dates
          shown on each page may differ when policies are amended.
        </p>
      </div>
    </footer>
  )
}
