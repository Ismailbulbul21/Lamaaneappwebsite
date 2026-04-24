import { Link } from 'react-router-dom'
import {
  CHILD_SAFETY_PATH,
  GOVERNING_LAW_JURISDICTION,
  LEGAL_ENTITY,
  SITE_NAME,
  SUPPORT_EMAIL,
} from '../config/site'
import { DocPage } from '../components/DocPage'
import { PolicySection } from '../components/PolicySection'

const toc = [
  { href: '#agreement', label: 'Agreement to these terms' },
  { href: '#eligibility', label: 'Eligibility' },
  { href: '#acceptable-use', label: 'Acceptable use' },
  { href: '#account', label: 'Your account' },
  { href: '#pairing', label: 'Pairing model' },
  { href: '#content', label: 'Content and license' },
  { href: '#service', label: 'Service changes and availability' },
  { href: '#disclaimers', label: 'Disclaimers' },
  { href: '#liability', label: 'Limitation of liability' },
  { href: '#governing-law', label: 'Governing law and disputes' },
  { href: '#general', label: 'General' },
  { href: '#contact', label: 'Contact' },
]

export function TermsPage() {
  return (
    <DocPage
      metaTitle="Terms of Service"
      metaDescription={`Terms of Service for ${SITE_NAME}: eligibility, acceptable use for a private couples app, pairing rules, disclaimers, and liability limits.`}
      path="/terms"
      h1="Terms of Service"
      intro={`These Terms of Service (“Terms”) govern your access to and use of the ${SITE_NAME} mobile application and related services provided by ${LEGAL_ENTITY} (“we”, “us”). By creating an account or continuing to use ${SITE_NAME}, you agree to these Terms.`}
    >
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

      <PolicySection id="agreement" title="Agreement to these terms">
        <p>
          If you do not agree to these Terms, do not use {SITE_NAME}. We may
          update the Terms as described in the “Changes” section below.
        </p>
      </PolicySection>

      <PolicySection id="eligibility" title="Eligibility">
        <p>
          You must be old enough to form a binding contract where you live and
          meet any minimum age required by applicable law and app store rules.{' '}
          {SITE_NAME} is not intended for children under 13.
        </p>
        <p>
          TODO: Confirm any additional eligibility rules (for example regional
          age thresholds) with your counsel.
        </p>
      </PolicySection>

      <PolicySection id="acceptable-use" title="Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Harass, threaten, abuse, or harm another person, including your
            partner or anyone else affected by your use of the service.
          </li>
          <li>
            Upload, store, or share illegal content, content that infringes
            others’ rights, or sexually explicit material involving minors.
          </li>
          <li>
            Attempt to scrape, probe, or interfere with the service, other users,
            or our infrastructure beyond ordinary personal use of the app.
          </li>
          <li>
            Misrepresent your identity, bypass security, or attempt to access data
            outside your authorized couple relationship.
          </li>
          <li>
            Use {SITE_NAME} for bulk messaging, unsolicited marketing, or as a
            public broadcast channel.
          </li>
        </ul>
        <p>
          Our published{' '}
          <Link to={CHILD_SAFETY_PATH}>child safety standards (CSAE)</Link> describe
          additional prohibitions, reporting expectations, and contact paths for
          child safety concerns.
        </p>
        <p>
          We may suspend or terminate accounts that violate these rules or
          present safety risk, subject to applicable law.
        </p>
      </PolicySection>

      <PolicySection id="account" title="Your account">
        <p>
          You are responsible for maintaining the confidentiality of your
          credentials and for activity under your account. Use a strong password
          and protect access to your devices.
        </p>
        <p>
          Notify us promptly at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> if you suspect
          unauthorized access.
        </p>
      </PolicySection>

      <PolicySection id="pairing" title="Pairing model">
        <p>
          {SITE_NAME} is designed for <strong>one active partner relationship</strong>{' '}
          at a time. Pairing occurs when one partner generates a short, time-limited
          invite code and the other partner redeems it. You should only pair with
          someone you trust; shared moments may be visible within the couple
          according to product behavior.
        </p>
        <p>
          Disconnecting or deleting an account may affect what your partner can
          see; see our <Link to="/data-deletion">data deletion</Link> page for
          practical guidance.
        </p>
      </PolicySection>

      <PolicySection id="content" title="Content and license">
        <p>
          You retain rights in content you submit. You grant us a limited license
          to host, process, transmit, and display your content solely to operate
          and improve {SITE_NAME} for you and your partner, including security and
          abuse prevention.
        </p>
      </PolicySection>

      <PolicySection id="service" title="Service changes and availability">
        <p>
          We may modify features, impose limits, or discontinue parts of the
          service. We will aim to provide reasonable notice where practicable for
          material adverse changes, consistent with app store expectations and
          applicable law.
        </p>
        <p>
          The service depends on devices, networks, and third-party platforms. We
          do not guarantee uninterrupted or error-free operation.
        </p>
      </PolicySection>

      <PolicySection id="disclaimers" title="Disclaimers">
        <p>
          {SITE_NAME} is provided <strong>“as is”</strong> and{' '}
          <strong>“as available”</strong> without warranties of any kind, to the
          fullest extent permitted by law. We do not warrant that the service
          will meet your expectations or that relationship outcomes will be
          positive. {SITE_NAME} is a lightweight presence tool, not counseling or
          clinical support.
        </p>
      </PolicySection>

      <PolicySection id="liability" title="Limitation of liability">
        <p>
          To the fullest extent permitted by law, {LEGAL_ENTITY} and its suppliers
          will not be liable for any indirect, incidental, special,
          consequential, or punitive damages, or for loss of profits, data, or
          goodwill, arising from your use of {SITE_NAME}.
        </p>
        <p>
          To the fullest extent permitted by law, our aggregate liability for any
          claim arising out of these Terms or the service will not exceed the
          greater of (a) the amounts you paid us for the service in the twelve
          months before the claim or (b) one hundred US dollars (US $100), except
          where liability cannot be limited by law.
        </p>
        <p>
          Some jurisdictions do not allow certain limitations; in those cases,
          the limitations apply to the maximum extent allowed.
        </p>
      </PolicySection>

      <PolicySection id="governing-law" title="Governing law and disputes">
        <p>
          <strong>Governing law (placeholder):</strong> These Terms are governed
          by the laws of {GOVERNING_LAW_JURISDICTION}, excluding conflict-of-law
          rules that would require applying another jurisdiction’s laws.
        </p>
        <p>
          <strong>Venue (placeholder):</strong> TODO: Specify courts or
          arbitration rules with your counsel. Many teams choose the courts of the
          same jurisdiction as the governing law, or an arbitration provider, with
          consumer-friendly carve-outs where required.
        </p>
      </PolicySection>

      <PolicySection id="general" title="General">
        <p>
          If a provision is unenforceable, the remaining provisions remain in
          effect. Our failure to enforce a provision is not a waiver. These Terms
          constitute the entire agreement between you and us regarding {SITE_NAME}{' '}
          and supersede prior understandings on this subject.
        </p>
        <p id="changes">
          <strong>Changes:</strong> We may update these Terms. We will post the
          updated Terms on this site and update the “Last updated” date. Your
          continued use after the effective date may constitute acceptance, where
          permitted by law. If you do not agree, you should stop using the
          service and may delete your account where available.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="Contact">
        <p>
          Legal or contractual questions:{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. You may also
          visit our <Link to="/contact">contact page</Link>.
        </p>
      </PolicySection>
    </DocPage>
  )
}
