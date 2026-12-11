/**
 * Build-time helpers for sitemap filtering.
 * Empty category hubs and an empty calculators hub stay out of the sitemap
 * until they have indexable content / available tools.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLE_CATEGORIES, CATEGORIES } from '../config/categories';
import { hasAvailableTools } from '../data/tools';
import { NOINDEX_PATHS } from '../config/indexing';

const PLACEHOLDER_PATTERN =
  /\[?\s*placeholder\s*\]?|research needed|to be researched|todo:|tbd\b/i;

function projectRoot(): string {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
}

function parseFrontmatter(raw: string): Record<string, string | boolean> {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data: Record<string, string | boolean> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const value = kv[2].trim().replace(/^["']|["']$/g, '');
    if (value === 'true' || value === 'false') data[kv[1]] = value === 'true';
    else data[kv[1]] = value;
  }
  return data;
}

/** Categories that currently have at least one indexable article. */
export function getPopulatedCategoryHrefs(): Set<string> {
  const articlesDir = path.join(projectRoot(), 'src', 'content', 'articles');
  const populated = new Set<string>();
  if (!fs.existsSync(articlesDir)) return populated;

  for (const name of fs.readdirSync(articlesDir)) {
    if (!name.endsWith('.md') && !name.endsWith('.mdx')) continue;
    const raw = fs.readFileSync(path.join(articlesDir, name), 'utf8');
    const data = parseFrontmatter(raw);
    const draft = data.draft === false ? false : true;
    const noindex = data.noindex === true;
    if (draft || noindex || PLACEHOLDER_PATTERN.test(raw)) continue;
    const category = String(data.category ?? '');
    if ((ARTICLE_CATEGORIES as readonly string[]).includes(category)) {
      populated.add(CATEGORIES[category as (typeof ARTICLE_CATEGORIES)[number]].href);
    }
  }
  return populated;
}

/** Paths that should be omitted from the sitemap right now. */
export function getSitemapExcludedPaths(): Set<string> {
  const excluded = new Set<string>(NOINDEX_PATHS);
  excluded.add('/search-index.json');
  excluded.add('/robots.txt');

  const populated = getPopulatedCategoryHrefs();
  for (const slug of ARTICLE_CATEGORIES) {
    const href = CATEGORIES[slug].href;
    if (!populated.has(href)) excluded.add(href);
  }

  if (!hasAvailableTools()) {
    excluded.add('/calculators');
  }

  return excluded;
}

export function shouldIncludeInSitemap(pageUrl: string): boolean {
  const pathname = new URL(pageUrl).pathname.replace(/\/$/, '') || '/';
  return !getSitemapExcludedPaths().has(pathname);
}
