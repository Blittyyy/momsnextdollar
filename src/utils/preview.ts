import { getCollection } from 'astro:content';
import type { ArticleEntry } from './articles';

/** Stable review order for the first draft cluster. */
const PREVIEW_ORDER = [
  'flexible-side-hustles-for-moms',
  'side-hustles-you-can-do-during-nap-time',
  'side-hustles-for-moms-with-no-money',
  'how-to-make-an-extra-500-a-month-as-a-mom',
  'side-hustle-scams',
];

/**
 * Draft previews are available only while the local dev server is running.
 * Production builds, preview of a production build, search, and sitemaps stay closed.
 */
export function isDraftPreviewEnabled(): boolean {
  return import.meta.env.DEV === true;
}

export async function getDraftPreviewArticles(): Promise<ArticleEntry[]> {
  if (!isDraftPreviewEnabled()) return [];

  const articles = await getCollection('articles');
  const drafts = articles.filter((article) => article.data.draft || article.data.noindex);

  return drafts.sort((a, b) => {
    const aIndex = PREVIEW_ORDER.indexOf(a.data.slug);
    const bIndex = PREVIEW_ORDER.indexOf(b.data.slug);
    const aRank = aIndex === -1 ? PREVIEW_ORDER.length : aIndex;
    const bRank = bIndex === -1 ? PREVIEW_ORDER.length : bIndex;
    if (aRank !== bRank) return aRank - bRank;
    return a.data.title.localeCompare(b.data.title);
  });
}

/** Local URL for a draft. Uses the eventual article path so layout review matches production. */
export function draftPreviewPath(article: ArticleEntry): string {
  return `/${article.data.category}/${article.data.slug}`;
}
