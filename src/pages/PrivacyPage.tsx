import { Link } from 'react-router-dom'
import {
  CHILD_SAFETY_PATH,
  LEGAL_ENTITY,
  SITE_NAME,
  SUPPORT_EMAIL,
} from '../config/site'
import { DocPage } from '../components/DocPage'
import { PolicySection } from '../components/PolicySection'

const toc = [
  { href: '#introduction', label: 'Introduction' },
  { href: '#who-we-are', label: 'Who we are' },
  { href: '#data-we-process', label: 'Data we process' },
  { href: '#purposes', label: 'Purposes and use' },
  { href: '#sharing', label: 'Sharing and processors' },
  { href: '#security', label: 'Security' },
  { href: '#retention', label: 'Retention' },
  { href: '#your-rights', label: 'Your rights and controls' },
  { href: '#children', label: 'Children' },
  { href: '#international', label: 'International users' },
  { href: '#changes', label: 'Changes' },
  { href: '#contact', label: 'Contact' },
]

export function PrivacyPage() {
  return (
    <DocPage
      metaTitle="Privacy Policy"
      metaDescription={`How ${SITE_NAME} handles personal data for the couples-only app: account details, pairing metadata, moments you share, optional notifications, and your choices.`}
      path="/policy"
      h1="Privacy Policy"
      intro={`This Privacy Policy describes how ${SITE_NAME} (“we”, “us”) processes personal information when you use our mobile application and related services. ${SITE_NAME} is designed for two people in a private relationship; it is not a public social network.`}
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

      <PolicySection id="introduction" title="Introduction">
        <p>
          We aim to be transparent and conservative in what we collect. This
          policy is written for users and for app store reviewers. It should be
          read together with our{' '}
          <Link to="/terms">Terms of Service</Link> and our{' '}
          <Link to="/data-deletion">account and data deletion</Link>{' '}
          instructions.
        </p>
        <p>
          <strong>Controller / publisher (placeholder):</strong> {LEGAL_ENTITY}.
          TODO: Confirm the correct legal entity name and registered address for
          your privacy disclosures.
        </p>
      </PolicySection>

      <PolicySection id="who-we-are" title="Who we are">
        <p>
          {SITE_NAME} is operated by the publisher named above. We use Supabase
          as a managed backend platform for authentication, database storage,
          file storage for media such as profile images and shared images,
          server-side functions for sensitive workflows, and realtime
          synchronization. Certain actions are performed server-side to protect
          the integrity of relationship state and to reduce tampering risk (for
          example, validating pairing codes and enforcing the single active
          partner model), without exposing internal implementation details here.
        </p>
      </PolicySection>

      <PolicySection id="data-we-process" title="Data we process">
        <p>Depending on how you use the app, we may process:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Account identifiers:</strong> email address and
            authentication metadata handled by our auth provider (Supabase Auth),
            such as sign-in timestamps and password reset events.
          </li>
          <li>
            <strong>Profile information:</strong> display name, optional avatar
            image (stored as a file or URL reference), and language or locale
            preference if you choose one in settings.
          </li>
          <li>
            <strong>Relationship metadata:</strong> partner linkage within the
            product, couple identifiers used to scope access, pairing timestamps,
            and the lifecycle of invite codes (pending, redeemed, or expired).
            The product is designed so that only one active partner relationship
            exists at a time for your account.
          </li>
          <li>
            <strong>Message and moment content:</strong> message type (for
            example tap or heart-style signal, short text, drawing export, or
            photo), content payloads such as text or references to stored
            images, timestamps, and sender identity within the couple. Photos
            come from your device library (and camera where you allow it).
          </li>
          <li>
            <strong>Operational and device data:</strong> if you enable push
            notifications, a push token or equivalent device endpoint may be
            processed by us and by platform notification infrastructure so we can
            deliver privacy-preserving alerts (notification text is designed not
            to assume sensitive content appears in the notification body).
          </li>
          <li>
            <strong>Diagnostics:</strong> crash or basic diagnostics information
            may be available through platform tooling if enabled for a given app
            build. We do not use such information for advertising. If a
            particular release does not enable crash reporting, then additional
            crash data beyond ordinary server logs may not be collected.
          </li>
          <li>
            <strong>Local caching and widgets:</strong> the app may cache recent
            data on your device for performance or to support optional home-screen
            style widgets, depending on platform capabilities and your setup.
            Locally cached data remains on your device unless the app removes it
            or you uninstall the app.
          </li>
        </ul>
        <p>
          This legal website is largely static. We prefer{' '}
          <strong>not to use non-essential cookies</strong> here. If we add
          analytics to this site in the future, we will update this policy and
          any cookie notice accordingly.
        </p>
      </PolicySection>

      <PolicySection id="purposes" title="Purposes and use">
        <p>We use information to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Provide, secure, and improve the {SITE_NAME} service.</li>
          <li>
            Create and maintain your account, including email-based sign-in and
            recovery flows.
          </li>
          <li>
            Operate pairing, including generating and validating time-limited
            invite codes and enforcing one-to-one relationship rules.
          </li>
          <li>
            Store and display shared moments to you and your partner, including
            realtime updates after server confirmation.
          </li>
          <li>
            Send optional push notifications when you have opted in on your
            device.
          </li>
          <li>
            Respond to support requests, legal requirements, and good-faith
            safety concerns as described in our Terms.
          </li>
        </ul>
        <p>
          We do not sell your personal information and we do not operate {SITE_NAME}{' '}
          as a public content network.
        </p>
      </PolicySection>

      <PolicySection id="sharing" title="Sharing and processors">
        <p>
          We share information with service providers who help us run the product
          under appropriate agreements, including:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Supabase</strong> for authentication, database, file storage,
            server-side functions, and realtime features as described above.
          </li>
          <li>
            <strong>Mobile platform services</strong> (for example Apple or
            Google) for app distribution, device-level permissions, and push
            notification delivery when you enable notifications.
          </li>
          <li>
            <strong>Infrastructure associated with Expo / React Native tooling</strong>{' '}
            where applicable for builds, updates, or runtime services tied to how
            the app is shipped.
          </li>
        </ul>
        <p>
          We may disclose information if required by law, if we reasonably believe
          disclosure is necessary to protect rights or safety, or as part of a
          business transfer subject to compatible protections.
        </p>
      </PolicySection>

      <PolicySection id="security" title="Security">
        <p>
          We design access around a <strong>two-person relationship model</strong>
          : you and your partner should not be able to access other couples’ data.
          Communications between the app and our backend use transport encryption
          (TLS). Web properties we operate for legal information use HTTPS.
        </p>
        <p>
          No method of transmission or storage is completely secure. Please use a
          strong password and protect access to your devices.
        </p>
      </PolicySection>

      <PolicySection id="retention" title="Retention">
        <p>
          We retain information for as long as needed to provide the service,
          comply with law, resolve disputes, and enforce our agreements. When you
          disconnect a partner or delete your account, deletion or archival
          behavior may vary by record type and technical constraints; see our{' '}
          <Link to="/data-deletion">data deletion page</Link> for practical
          guidance.
        </p>
      </PolicySection>

      <PolicySection id="your-rights" title="Your rights and controls">
        <p>
          Depending on where you live, you may have rights to access, correct,
          delete, or export personal information, or to object to or restrict
          certain processing. You can update some profile details in the app where
          that feature is available.
        </p>
        <p>
          You may disconnect your partner relationship or request account deletion
          as described in-app and on our{' '}
          <Link to="/data-deletion">data deletion</Link> page. To exercise privacy
          rights or ask questions, contact us at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </PolicySection>

      <PolicySection id="children" title="Children">
        <p>
          {SITE_NAME} is intended for adults. It is{' '}
          <strong>not directed at children under 13</strong>, and we do not
          knowingly collect personal information from children under 13. If you
          believe a child has provided us information, contact us and we will take
          appropriate steps.
        </p>
        <p>
          If you are between 13 and the age of majority where you live, you
          should use {SITE_NAME} only with a parent or guardian’s involvement where
          required by local law.
        </p>
        <p>
          For externally published standards against child sexual abuse and
          exploitation (CSAE), including reporting contact for app store child
          safety policies, see our{' '}
          <Link to={CHILD_SAFETY_PATH}>Child safety standards</Link> page.
        </p>
      </PolicySection>

      <PolicySection id="international" title="International users">
        <p>
          Your information may be processed in countries other than where you
          live, including where our service providers operate. We rely on
          appropriate safeguards where required (such as contractual clauses) and
          practical security measures.
        </p>
        <p>
          If you have questions about regional practices, contact{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </PolicySection>

      <PolicySection id="changes" title="Changes to this policy">
        <p>
          We may update this Privacy Policy from time to time. We will post the
          updated version on this page and adjust the “Last updated” date. Where
          changes are material and the law requires, we will provide additional
          notice.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="Contact">
        <p>
          Questions about this Privacy Policy or our data practices:{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. You may also
          visit our <Link to="/contact">contact page</Link>.
        </p>
      </PolicySection>
    </DocPage>
  )
}
