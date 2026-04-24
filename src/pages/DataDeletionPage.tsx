import { useMemo, useState } from 'react'
import { SITE_NAME, SUPPORT_EMAIL } from '../config/site'
import { DocPage } from '../components/DocPage'
import { PolicySection } from '../components/PolicySection'

function buildMailto(subject: string, body: string) {
  const params = new URLSearchParams({ subject, body })
  return `mailto:${SUPPORT_EMAIL}?${params.toString()}`
}

export function DataDeletionPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState('')

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `${SITE_NAME} account / data deletion request`,
    )
    const body = encodeURIComponent(
      [
        'Request type: Account deletion / data deletion',
        '',
        `Name (optional): ${name}`,
        `Account email: ${email}`,
        '',
        'Details:',
        details || '(please describe your request)',
        '',
        'Note: Send this message from the email address associated with your account when possible.',
      ].join('\n'),
    )
    return `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`
  }, [name, email, details])

  return (
    <DocPage
      metaTitle="Account & data deletion"
      metaDescription={`How to disconnect a partner, delete your ${SITE_NAME} account, and what data may be removed or retained.`}
      path="/data-deletion"
      h1="Account & data deletion"
      intro={`This page explains how to end your partner connection, delete your ${SITE_NAME} account, and what to expect afterward. Exact in-app labels may evolve; follow the latest screens in the app where they differ from this summary.`}
    >
      <PolicySection id="overview" title="Overview">
        <p>
          {SITE_NAME} distinguishes between{' '}
          <strong>disconnecting your partner relationship</strong> and{' '}
          <strong>deleting your account</strong>. Disconnecting ends the active
          couple link but may leave your account in place. Deleting your account
          is a broader action that signs you out and starts removal of personal
          data tied to the account, subject to technical and legal constraints.
        </p>
      </PolicySection>

      <PolicySection id="disconnect" title="Disconnect partner">
        <p>
          If you disconnect from your partner, server-side relationship state
          should end according to product rules (for example, unpairing and
          preventing continued access as a couple). Your partner may lose access
          to future moments depending on how the product handles history at the
          time of your request.
        </p>
        <p>
          Disconnecting may not, by itself, delete all historical messages or
          media from backups or archives; retention can vary by record type.
        </p>
      </PolicySection>

      <PolicySection id="delete-account" title="Delete your account">
        <p>
          Account deletion is intended to remove or anonymize personal data
          associated with your account over time, including profile details and
          identifiers that can be linked to you, subject to legitimate retention
          needs (for example security logs or legal holds).
        </p>
        <p>
          Some information may remain in encrypted backups for a limited period
          before automatic rotation, or may be retained where required by law.
        </p>
      </PolicySection>

      <PolicySection id="in-app" title="In-app steps (summary)">
        <ol className="list-decimal space-y-3 pl-5">
          <li>Open {SITE_NAME} and sign in.</li>
          <li>
            Go to <strong>Settings</strong> (or the closest equivalent screen in
            your app version).
          </li>
          <li>
            For partner disconnection, choose the option that ends your active
            relationship (for example “Disconnect partner” or similar).
          </li>
          <li>
            For account deletion, choose <strong>Delete account</strong> (or
            similar) and confirm any safety prompts. If you do not see deletion
            yet, use the email request path below.
          </li>
        </ol>
      </PolicySection>

      <PolicySection id="email" title="Email request path">
        <p>
          If you cannot complete deletion in the app, email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from your
          account email where possible. Include the subject line:{' '}
          <strong>{SITE_NAME} account / data deletion request</strong>.
        </p>
        <p>
          We may need to verify ownership before processing certain requests.
        </p>
      </PolicySection>

      <PolicySection id="form" title="Compose request in your mail app">
        <p>
          The form below does not send data to our servers; it opens your email
          client with a pre-filled message.
        </p>
        <form
          className="mt-4 space-y-4 rounded-2xl border border-rose-100/90 bg-white/90 p-5 shadow-sm"
          onSubmit={(e) => {
            e.preventDefault()
            window.location.href = mailtoHref
          }}
        >
          <div>
            <label
              className="block text-sm font-medium text-[var(--color-ink)]"
              htmlFor="req-name"
            >
              Your name (optional)
            </label>
            <input
              id="req-name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="mt-2 w-full rounded-lg border border-rose-100 bg-white px-3 py-2 text-[var(--color-ink)] shadow-inner outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-[var(--color-ink)]"
              htmlFor="req-email"
            >
              Account email
            </label>
            <input
              id="req-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className="mt-2 w-full rounded-lg border border-rose-100 bg-white px-3 py-2 text-[var(--color-ink)] shadow-inner outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-[var(--color-ink)]"
              htmlFor="req-details"
            >
              Details
            </label>
            <textarea
              id="req-details"
              name="details"
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="mt-2 w-full rounded-lg border border-rose-100 bg-white px-3 py-2 text-[var(--color-ink)] shadow-inner outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-violet-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-800 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
            >
              Open mailto request
            </button>
            <a
              className="inline-flex items-center rounded-lg border border-violet-200 px-4 py-2 text-sm font-semibold text-violet-900 no-underline hover:bg-violet-50"
              href={buildMailto(
                `${SITE_NAME} account / data deletion request`,
                [
                  'Please send this email from the address tied to your Lamaane account when possible.',
                  '',
                  'Registered account email:',
                  '',
                  'Request: delete my account and associated personal data.',
                ].join('\n'),
              )}
            >
              Simple mailto template
            </a>
          </div>
        </form>
      </PolicySection>

      <PolicySection id="timelines" title="Timelines">
        <p>
          We aim to acknowledge deletion requests within{' '}
          <strong>several business days</strong> and to complete verified requests
          within a reasonable period consistent with our systems and legal
          obligations. Complex requests may take longer.
        </p>
        <p>
          TODO: Replace the timing sentence above with a specific SLA if your team
          adopts one.
        </p>
      </PolicySection>
    </DocPage>
  )
}
