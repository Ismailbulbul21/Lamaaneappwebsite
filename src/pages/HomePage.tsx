import { Link } from 'react-router-dom'
import {
  CHILD_SAFETY_PATH,
  DEFAULT_META_DESCRIPTION,
  SITE_NAME,
} from '../config/site'
import { PageMeta } from '../components/PageMeta'

const cardClass =
  'group block rounded-2xl border border-rose-100/90 bg-white/80 p-6 shadow-sm shadow-rose-100/40 no-underline transition hover:border-violet-200 hover:shadow-md focus-visible:ring-2 focus-visible:ring-violet-500'

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Legal & policies"
        description={DEFAULT_META_DESCRIPTION}
        path="/"
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:max-w-4xl">
        <p className="text-sm font-medium uppercase tracking-wide text-violet-800/90">
          Legal & policies for {SITE_NAME}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          A calm, private space for two partners
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
          {SITE_NAME} is a couples-only mobile app for lightweight emotional
          presence between two people who have explicitly paired together. It
          is not a public social network, dating marketplace, or open messaging
          platform. Accounts use email and password; pairing is one-to-one
          through a short, time-limited invite code; and only one active partner
          relationship is supported at a time.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
          This website exists so you, reviewers, and app stores can read our{' '}
          <span className="text-[var(--color-ink)]">Privacy Policy</span>,{' '}
          <span className="text-[var(--color-ink)]">Terms of Service</span>,{' '}
          instructions for{' '}
          <span className="text-[var(--color-ink)]">
            account and data deletion
          </span>
          , and how to <span className="text-[var(--color-ink)]">contact</span>{' '}
          the team. We also publish{' '}
          <Link
            to={CHILD_SAFETY_PATH}
            className="font-medium text-violet-900 underline-offset-4"
          >
            child safety standards
          </Link>{' '}
          (including our position on child sexual abuse and exploitation) for app
          store child safety policies.
        </p>

        <section
          aria-labelledby="about-heading"
          className="mt-14 rounded-3xl border border-violet-100/80 bg-gradient-to-br from-white via-rose-50/40 to-violet-50/50 p-8 sm:p-10"
        >
          <h2
            id="about-heading"
            className="text-xl font-semibold text-[var(--color-ink)]"
          >
            About {SITE_NAME}
          </h2>
          <p className="mt-3 text-[var(--color-muted)]">
            Choose a topic below. Each page is written in clear, neutral English
            suitable for store disclosures and everyday reading.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            <li>
              <Link to="/policy" className={cardClass}>
                <span className="block text-sm font-semibold text-violet-900">
                  Privacy Policy
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-[var(--color-muted)]">
                  What we collect, why we use it, who helps us run the service, and
                  your choices.
                </span>
              </Link>
            </li>
            <li>
              <Link to="/terms" className={cardClass}>
                <span className="block text-sm font-semibold text-violet-900">
                  Terms of Service
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-[var(--color-muted)]">
                  Eligibility, acceptable use, the pairing model, disclaimers, and
                  legal boundaries.
                </span>
              </Link>
            </li>
            <li>
              <Link to="/data-deletion" className={cardClass}>
                <span className="block text-sm font-semibold text-violet-900">
                  Account &amp; data deletion
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-[var(--color-muted)]">
                  Disconnecting a partner, deleting your account, and what happens
                  to stored moments.
                </span>
              </Link>
            </li>
            <li>
              <Link to="/contact" className={cardClass}>
                <span className="block text-sm font-semibold text-violet-900">
                  Contact &amp; support
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-[var(--color-muted)]">
                  How to reach us with privacy questions, deletion help, or
                  general support.
                </span>
              </Link>
            </li>
            <li className="sm:col-span-2">
              <Link to={CHILD_SAFETY_PATH} className={cardClass}>
                <span className="block text-sm font-semibold text-violet-900">
                  Child safety standards (CSAE)
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-[var(--color-muted)]">
                  Published standards against child sexual abuse and exploitation,
                  reporting contact, and how we respond—use this URL where app
                  stores ask for a safety standards link.
                </span>
              </Link>
            </li>
          </ul>
        </section>

        <p className="mt-10 text-sm text-[var(--color-muted)]">
          The in-app experience may be offered in additional languages; these
          legal pages are published in English for consistency with common app
          store review expectations.
        </p>
      </div>
    </>
  )
}
