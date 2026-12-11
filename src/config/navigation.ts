import { ARTICLE_CATEGORIES, CATEGORIES } from './categories';
import { FOOTER_BLURB } from './site';

export type NavItem = { label: string; href: string };

/**
 * Primary and footer navigation for Mom's Next Dollar.
 * Category links power the illustrated primary nav.
 * Utility links live in the slim mulberry top bar.
 */
export const categoryNav: NavItem[] = ARTICLE_CATEGORIES.map((slug) => ({
  label: CATEGORIES[slug].label,
  href: CATEGORIES[slug].href,
}));

/** Slim top-bar links (desktop). Search is handled separately in the header. */
export const utilityNav: NavItem[] = [
  { label: 'Calculators', href: '/calculators' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/** @deprecated Prefer categoryNav + utilityNav. Kept for any legacy imports. */
export const primaryNav: NavItem[] = [...categoryNav, ...utilityNav];

export const footerNav = {
  explore: [
    ...categoryNav,
    { label: 'Calculators', href: '/calculators' },
    { label: 'Search', href: '/search' },
  ] satisfies NavItem[],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
  ] satisfies NavItem[],
};

/** Re-export so Footer can import from navigation. Edit copy in site.ts. */
export const footerBlurb = FOOTER_BLURB;
