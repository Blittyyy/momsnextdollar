/**
 * Calculator / tool registry for the calculators hub.
 * Add new tools here after implementing util → component → page → tests.
 */
export type ToolStatus = 'available' | 'coming-soon';

export interface ToolDefinition {
  slug: string;
  name: string;
  description: string;
  /** Only used when status is `available`. Coming-soon cards do not link. */
  href: string;
  status: ToolStatus;
}

export const CALCULATORS_HUB = {
  title: 'Calculators',
  description:
    'Simple calculators to help moms estimate income, costs, and planning tradeoffs — no account required.',
  lede: 'Practical calculators for income, costs, and goals. New tools appear here when formulas are accurate, sourced, and useful.',
} as const;

/** Empty until niche calculators ship. Hub self-marks noindex when nothing is available. */
export const tools: ToolDefinition[] = [];

export function getAvailableTools(): ToolDefinition[] {
  return tools.filter((tool) => tool.status === 'available');
}

export function hasAvailableTools(): boolean {
  return getAvailableTools().length > 0;
}
