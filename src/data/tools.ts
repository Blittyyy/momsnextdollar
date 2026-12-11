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

export const tools: ToolDefinition[] = [
  {
    slug: 'side-hustle-income',
    name: 'Side Hustle Income Calculator',
    description:
      'Estimate weekly, monthly, and annual gross income and profit before taxes from hours, rate, billable time, and expenses.',
    href: '/calculators/side-hustle-income',
    status: 'available',
  },
  {
    slug: 'extra-income-goal',
    name: 'Extra Income Goal Calculator',
    description:
      'Estimate the monthly revenue, paid hours, and weekly working hours needed for a profit target before taxes.',
    href: '/calculators/extra-income-goal',
    status: 'available',
  },
  {
    slug: 'reselling-profit',
    name: 'Reselling Profit Calculator',
    description:
      'Estimate revenue, expenses, profit, and margin for one resale before taxes, using the fees you enter.',
    href: '/calculators/reselling-profit',
    status: 'available',
  },
];

export function getAvailableTools(): ToolDefinition[] {
  return tools.filter((tool) => tool.status === 'available');
}

export function hasAvailableTools(): boolean {
  return getAvailableTools().length > 0;
}
