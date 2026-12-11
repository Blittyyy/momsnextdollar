/**
 * Content categories — closed set used by schema, hubs, and navigation.
 *
 * Boundaries (avoid cannibalization):
 * - Side Hustles: opportunity roundups and idea lists for moms.
 * - Make Money Online: online income methods and tutorials (not platform reviews).
 * - Sell From Home: selling physical or handmade goods from home.
 * - Home Businesses: starting and running a small home-based business.
 * - Apps & Platforms: platform-specific reviews, comparisons, and how-tos for tools.
 */
export const ARTICLE_CATEGORIES = [
  'side-hustles',
  'make-money-online',
  'sell-from-home',
  'home-businesses',
  'platforms',
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export interface CategoryDefinition {
  slug: ArticleCategory;
  label: string;
  description: string;
  /** Short tile/card blurb for homepage Browse by topic. */
  shortDescription: string;
  href: string;
  /** Optional subcategory labels used for hub grouping copy. */
  subcategories?: Record<string, string>;
}

export const CATEGORIES: Record<ArticleCategory, CategoryDefinition> = {
  'side-hustles': {
    slug: 'side-hustles',
    label: 'Side Hustles',
    description:
      'Flexible side hustle ideas for moms who want extra income without quitting a job or upending family life. Roundups and opportunity guides live here — not deep platform reviews.',
    shortDescription: 'Flexible income ideas that fit around family life.',
    href: '/side-hustles',
    subcategories: {
      'flexible-ideas': 'Flexible ideas',
      'part-time': 'Part-time options',
      'seasonal': 'Seasonal hustles',
    },
  },
  'make-money-online': {
    slug: 'make-money-online',
    label: 'Make Money Online',
    description:
      'Practical ways moms can earn online through freelancing, remote tasks, digital skills, and internet-based income. Tutorials and method guides belong here; app comparisons belong under Apps & Platforms.',
    shortDescription: 'Online earning methods, freelancing, and remote work.',
    href: '/make-money-online',
    subcategories: {
      freelancing: 'Freelancing',
      'remote-work': 'Remote work',
      'digital-products': 'Digital products',
      surveys: 'Surveys and microtasks',
    },
  },
  'sell-from-home': {
    slug: 'sell-from-home',
    label: 'Sell From Home',
    description:
      'Guidance for moms who sell products from home — handmade goods, resale, and home-based product businesses. Focuses on selling workflows, not broad side-hustle lists.',
    shortDescription: 'Handmade, resale, and product selling from home.',
    href: '/sell-from-home',
    subcategories: {
      handmade: 'Handmade and craft',
      resale: 'Resale',
      'product-prep': 'Product prep and shipping',
    },
  },
  'home-businesses': {
    slug: 'home-businesses',
    label: 'Home Businesses',
    description:
      'How to start and run a small home-based business as a mom — planning, setup, customers, and operations. Use this hub for business-building tutorials, not one-off hustle idea lists.',
    shortDescription: 'Start and run a small home-based business.',
    href: '/home-businesses',
    subcategories: {
      startup: 'Getting started',
      operations: 'Operations',
      customers: 'Finding customers',
    },
  },
  platforms: {
    slug: 'platforms',
    label: 'Apps & Platforms',
    description:
      'Clear reviews and comparisons of apps and platforms moms use to earn — what they pay, fees, requirements, and fit. Platform-specific pages live here so opportunity roundups stay in Side Hustles.',
    shortDescription: 'Reviews of earning apps and platforms.',
    href: '/platforms',
    subcategories: {
      reviews: 'Platform reviews',
      comparisons: 'Comparisons',
      'getting-started': 'Getting started on a platform',
    },
  },
};

export const categoryMeta = CATEGORIES;
