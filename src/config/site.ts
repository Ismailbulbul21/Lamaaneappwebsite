/**
 * Central placeholders for founder-controlled values.
 * Search the codebase for `TODO:` for any remaining legal placeholders.
 */

export const SITE_NAME = 'Lamaane'

/** Public base URL (no trailing slash). Used for Open Graph, canonical, and sitemap hints. */
export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ??
  'https://TODO-legal-site-url.example'

/** Stable path for published CSAE / child safety standards (e.g. Play Console “Safety standards URL”). */
export const CHILD_SAFETY_PATH = '/child-safety'

export function childSafetyStandardsUrl(): string {
  return `${SITE_URL}${CHILD_SAFETY_PATH}`
}

/** Shown in footers and document headers. */
export const LAST_UPDATED_ISO = '2026-04-24'
export const LAST_UPDATED_DISPLAY = '24 April 2026'

/** Primary support, privacy, deletion, and CSAE/safety reports. */
export const SUPPORT_EMAIL = 'ismailbulbul381@gmail.com'

/** TODO: Legal name of the publisher (company or individual). */
export const LEGAL_ENTITY = 'TODO: Legal name of the publisher / company'

/** TODO: Preferred governing law / courts (for Terms). */
export const GOVERNING_LAW_JURISDICTION = 'TODO: e.g., England and Wales'

/** TODO: Add public store URLs when listings exist. */
export const APP_STORE_LISTING_URL = 'https://TODO-app-store-listing'
export const PLAY_STORE_LISTING_URL = 'https://TODO-play-store-listing'

export const DEFAULT_META_DESCRIPTION =
  'Legal hub for Lamaane: Privacy Policy, Terms of Service, child safety standards (CSAE), account and data deletion instructions, and contact information for the couples-only presence app.'
