/**
 * Review / risk taxonomy for article callouts.
 * Tuned for income, side-hustle, and small-business guidance for moms.
 */
export const REVIEW_LEVELS = ['none', 'general', 'caution', 'professional'] as const;

export type ReviewLevel = (typeof REVIEW_LEVELS)[number];

export const REVIEW_COPY: Record<
  ReviewLevel,
  { title: string; body: string } | null
> = {
  none: null,
  general: {
    title: 'General note',
    body: 'This page is informational. Earnings, fees, and requirements can change. Confirm details with the platform or primary source for your situation before you commit time or money.',
  },
  caution: {
    title: 'Use caution',
    body: 'This topic can involve real costs, platform risks, or income variability. Prefer conservative assumptions, read fee schedules carefully, and avoid treating any example earnings as a promise.',
  },
  professional: {
    title: 'Professional help recommended',
    body: 'Tax, licensing, employment classification, and legal setup questions often need a qualified professional. This page is not personalized tax, legal, or financial advice.',
  },
};

export function reviewCopy(level: ReviewLevel): { title: string; body: string } | null {
  return REVIEW_COPY[level];
}
