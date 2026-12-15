/**
 * Central site identity — edit this file first when configuring a new niche.
 * Keep SITE_URL in sync with Astro `site` (imported by astro.config.mjs).
 */
export const SITE_NAME = "Mom's Next Dollar";
export const SITE_TAGLINE = 'Real ways for moms to earn extra income.';
export const SITE_URL = 'https://www.momsnextdollar.com';
export const SITE_DESCRIPTION =
  'Researched, practical guidance for moms seeking legitimate, flexible ways to earn extra income through side hustles, online work, selling from home, and small home businesses.';

/** Default byline for articles and About page. */
export const SITE_AUTHOR = "Mom's Next Dollar Editorial Team";

/**
 * Contact email — replace with a monitored inbox before launch.
 * Keep the placeholder token until a real address is ready so public pages
 * can hide it (see `isContactEmailConfigured`).
 */
export const CONTACT_EMAIL = '[CONTACT_EMAIL_REQUIRES_REVIEW]';

/** True only when CONTACT_EMAIL is a real address (not the pre-launch token). */
export const isContactEmailConfigured =
  Boolean(CONTACT_EMAIL) &&
  !CONTACT_EMAIL.includes('REQUIRES_REVIEW') &&
  !CONTACT_EMAIL.startsWith('[') &&
  CONTACT_EMAIL.includes('@');

/** Fallback social / Open Graph image (absolute URL). */
export const DEFAULT_OG_IMAGE_PATH = '/og-default.svg';
export const DEFAULT_OG_IMAGE = `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`;

/** Organization metadata for JSON-LD (keep factual; no invented credentials). */
export const ORGANIZATION = {
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
} as const;

/** Footer blurb shown sitewide — no unresolved contact token. */
export const FOOTER_BLURB = `${SITE_NAME} helps moms find legitimate, flexible ways to earn extra income.`;

/**
 * Suggested search chips on /search.
 * Replace with phrases that match published content as the corpus grows.
 */
export const SEARCH_SUGGESTIONS = [
  'side hustles for moms',
  'make money online',
  'sell from home',
  'home business ideas',
] as const;
