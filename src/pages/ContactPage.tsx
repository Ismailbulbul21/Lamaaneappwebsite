import { Link } from 'react-router-dom'
import {
  APP_STORE_LISTING_URL,
  PLAY_STORE_LISTING_URL,
  SITE_NAME,
  SUPPORT_EMAIL,
  childSafetyStandardsUrl,
} from '../config/site'
import { DocPage } from '../components/DocPage'
import { PolicySection } from '../components/PolicySection'

export function ContactPage() {
  return (
    <DocPage
      metaTitle="Contact"
      metaDescription={`Contact ${SITE_NAME} for privacy questions, account help, or support. Response times and store listing placeholders.`}
      path="/contact"
      h1="Contact & support"
      intro={`We read messages sent to the address below. For privacy or deletion requests, please include enough detail for us to identify your account without sharing sensitive content you do not want to send by email.`}
    >
      <PolicySection id="email" title="Email">
        <p>
          Primary contact:{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
        <p>
          TODO: Replace the placeholder address with your production support
          inbox before publishing.
        </p>
      </PolicySection>

      <PolicySection id="child-safety" title="Child safety and CSAE reports">
        <p>
          Some app stores require a published <strong>safety standards URL</strong>{' '}
          for child safety (including standards against child sexual abuse and
          exploitation). Ours is hosted here:
        </p>
        <p>
          <Link to="/child-safety">Child safety standards (CSAE)</Link>
          <span className="block break-all pt-1 text-xs font-mono text-violet-950/90">
            {childSafetyStandardsUrl()}
          </span>
        </p>
        <p>
          For urgent safety matters, use the reporting contact shown on that page
          (and include only lawful, non-sensitive identifiers in email).
        </p>
      </PolicySection>

      <PolicySection id="response" title="Response times">
        <p>
          We aim to respond to most inquiries within{' '}
          <strong>three to five business days</strong>. Privacy and deletion
          requests may require additional verification.
        </p>
        <p>
          TODO: Adjust response-time expectations to match your operational
          capacity.
        </p>
      </PolicySection>

      <PolicySection id="stores" title="App store listings">
        <p>
          When public listings are available, they will appear here for
          convenience:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <a href={APP_STORE_LISTING_URL}>Apple App Store listing (TODO)</a>
          </li>
          <li>
            <a href={PLAY_STORE_LISTING_URL}>
              Google Play Store listing (TODO)
            </a>
          </li>
        </ul>
        <p className="text-sm">
          Replace the TODO links in <code className="rounded bg-violet-50 px-1.5 py-0.5 text-[var(--color-ink)]">src/config/site.ts</code>{' '}
          when your pages go live.
        </p>
      </PolicySection>

      <PolicySection id="postal" title="Postal or registered agent (optional)">
        <p>
          TODO: If your jurisdiction or policies require a postal address or
          registered agent, add it here after legal review.
        </p>
      </PolicySection>
    </DocPage>
  )
}
