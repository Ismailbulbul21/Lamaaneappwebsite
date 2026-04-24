import { Link } from 'react-router-dom'
import {
  CHILD_SAFETY_PATH,
  LEGAL_ENTITY,
  SITE_NAME,
  SUPPORT_EMAIL,
  childSafetyStandardsUrl,
} from '../config/site'
import { DocPage } from '../components/DocPage'
import { PolicySection } from '../components/PolicySection'

const toc = [
  { href: '#purpose', label: 'Purpose of this page' },
  { href: '#zero-tolerance', label: 'Zero tolerance' },
  { href: '#scope', label: 'Scope of the product' },
  { href: '#prohibited', label: 'Prohibited conduct' },
  { href: '#prevention', label: 'Prevention and enforcement' },
  { href: '#reporting', label: 'Reporting concerns' },
  { href: '#law-enforcement', label: 'Law enforcement' },
  { href: '#updates', label: 'Updates' },
]

export function ChildSafetyPage() {
  const standardsUrl = childSafetyStandardsUrl()

  return (
    <DocPage
      metaTitle="Child safety standards"
      metaDescription={`${SITE_NAME} published child safety standards: zero tolerance for child sexual abuse and exploitation (CSAE), reporting contact, and how we respond.`}
      path={CHILD_SAFETY_PATH}
      h1="Child safety standards"
      intro={`This page is ${SITE_NAME}'s externally published standards against child sexual abuse and exploitation (CSAE). It exists to support app store child safety requirements (including policies that apply to apps in social or dating-related categories) and to make reporting paths clear to users and platforms.`}
    >
      <div className="rounded-2xl border border-amber-100/90 bg-amber-50/50 p-5 text-sm leading-relaxed text-[var(--color-muted)]">
        <p className="font-semibold text-[var(--color-ink)]">
          Safety standards URL (for store consoles)
        </p>
        <p className="mt-2">
          After you deploy, use your production domain. The canonical page URL is:
        </p>
        <p className="mt-2 break-all font-mono text-xs text-violet-950 sm:text-sm">
          {standardsUrl}
        </p>
        <p className="mt-2 text-xs">
          TODO: Set <code className="rounded bg-white/80 px-1 py-0.5">VITE_SITE_URL</code> in{' '}
          <code className="rounded bg-white/80 px-1 py-0.5">.env</code> so this matches your live
          site exactly.
        </p>
      </div>

      <nav
        aria-label="On this page"
        className="rounded-2xl border border-violet-100/90 bg-violet-50/40 p-5"
      >
        <p className="text-sm font-semibold text-[var(--color-ink)]">
          On this page
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--color-muted)]">
          {toc.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="font-medium text-violet-900">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <PolicySection id="purpose" title="Purpose of this page">
        <p>
          App distribution platforms may require apps in certain categories to
          publish <strong>child safety standards</strong> and{' '}
          <strong>contact information</strong> so users and reviewers can understand
          how CSAE is prohibited, how reports are handled, and how to reach the
          publisher. This document satisfies that expectation for {SITE_NAME}.
        </p>
        <p>
          Publisher (placeholder): <strong>{LEGAL_ENTITY}</strong>. TODO:
          Replace with the legal entity responsible for the app before linking
          this URL in production store listings.
        </p>
      </PolicySection>

      <PolicySection id="zero-tolerance" title="Zero tolerance for CSAE">
        <p>
          We have <strong>zero tolerance</strong> for child sexual abuse and
          exploitation. Content or conduct that sexualizes minors, depicts or
          solicits sexual abuse of children, facilitates grooming, or otherwise
          exploits children is strictly prohibited and will be treated as a
          serious safety matter.
        </p>
      </PolicySection>

      <PolicySection id="scope" title="Scope of the product">
        <p>
          {SITE_NAME} is a <strong>private, couples-only</strong> experience between
          two adults who have explicitly paired. It is not designed as a public
          social network or open dating marketplace. Even so, any product that
          allows user-generated content (such as short text, images, or drawings)
          must maintain clear CSAE standards and reporting pathways.
        </p>
        <p>
          The service is <strong>not directed at children under 13</strong> and is
          intended for adults. See also our <Link to="/policy">Privacy Policy</Link>{' '}
          (children section) and <Link to="/terms">Terms of Service</Link>{' '}
          (acceptable use).
        </p>
      </PolicySection>

      <PolicySection id="prohibited" title="Prohibited conduct (non-exhaustive)">
        <p>Without limitation, the following are prohibited:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Sharing, requesting, storing, or producing child sexual abuse material
            (CSAM), or any sexual depiction of a minor.
          </li>
          <li>
            Grooming, enticement, or sexual communication directed at minors, or
            coordination of harm against minors.
          </li>
          <li>
            Using the service to traffic, exploit, or endanger children in any
            way.
          </li>
        </ul>
        <p>
          Violations may result in immediate account action, preservation of
          relevant records where permitted by law, and referral to competent
          authorities.
        </p>
      </PolicySection>

      <PolicySection id="prevention" title="Prevention and enforcement (high level)">
        <p>
          We design access around a <strong>two-person relationship model</strong>{' '}
          and server-side controls to reduce tampering and unauthorized access.
          We do not describe internal tooling in detail here, but we investigate
          credible reports in good faith and may remove content, suspend or
          terminate accounts, and cooperate with law enforcement as required.
        </p>
        <p>
          TODO: If you implement an in-app “Report” flow, add a short sentence here
          describing where users can find it and what information to include.
        </p>
      </PolicySection>

      <PolicySection id="reporting" title="Reporting concerns (contact information)">
        <p>
          If you become aware of CSAE risk, CSAM, grooming, or related safety
          issues involving {SITE_NAME}, contact us immediately at:
        </p>
        <p>
          <strong>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </strong>
        </p>
        <p>
          TODO: If your team uses a dedicated safety or abuse inbox, replace the
          address above in <code className="rounded bg-violet-50 px-1 py-0.5 text-[var(--color-ink)]">src/config/site.ts</code> or add a separate constant and
          surface it here.
        </p>
        <p>
          Include (where safe and lawful to do so): the nature of the concern,
          relevant timestamps, and any account identifiers you can share (for
          example the email used for the account). Do not attach illegal imagery.
        </p>
        <p>
          General support and non-emergency questions:{' '}
          <Link to="/contact">Contact page</Link>.
        </p>
      </PolicySection>

      <PolicySection id="law-enforcement" title="Law enforcement and preservation">
        <p>
          We take appropriate steps to respond to valid legal process and
          imminent safety threats. Where we are legally required or permitted to
          preserve information, we may do so strictly as needed for safety and
          compliance.
        </p>
      </PolicySection>

      <PolicySection id="updates" title="Updates to these standards">
        <p>
          We may update this page to reflect product changes, legal requirements,
          or platform policies. Material changes will be reflected in the “Last
          updated” date shown in the page header area and site footer.
        </p>
      </PolicySection>
    </DocPage>
  )
}
