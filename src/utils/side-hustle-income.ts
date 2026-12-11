import {
  WEEKS_PER_MONTH,
  requireNumber,
  roundMoney,
  roundTo,
  type CalculationResult,
  type FieldError,
} from './calculator-math.ts';

export interface SideHustleIncomeInput {
  weeklyAvailableHours: unknown;
  hourlyRate: unknown;
  billableTimePercentage: unknown;
  monthlyExpenses: unknown;
}

export interface SideHustleIncomeResult {
  billableHoursPerWeek: number;
  weeklyGrossIncome: number;
  monthlyGrossIncome: number;
  annualGrossIncome: number;
  weeklyProfit: number;
  monthlyProfit: number;
  annualProfit: number;
  weeklyExpenses: number;
  monthlyLoss: boolean;
}

export function calculateSideHustleIncome(
  input: SideHustleIncomeInput,
): CalculationResult<SideHustleIncomeResult> {
  const errors: FieldError[] = [];
  const weeklyAvailableHours = requireNumber(
    input.weeklyAvailableHours,
    'weeklyAvailableHours',
    'weekly available hours',
    errors,
    { min: 0, max: 168 },
  );
  const hourlyRate = requireNumber(input.hourlyRate, 'hourlyRate', 'hourly rate', errors, {
    min: 0,
    max: 100000,
  });
  const billableTimePercentage = requireNumber(
    input.billableTimePercentage,
    'billableTimePercentage',
    'billable time percentage',
    errors,
    { min: 0, max: 100 },
  );
  const monthlyExpenses = requireNumber(
    input.monthlyExpenses,
    'monthlyExpenses',
    'monthly expenses',
    errors,
    { min: 0, max: 1000000 },
  );

  if (
    errors.length > 0 ||
    weeklyAvailableHours === null ||
    hourlyRate === null ||
    billableTimePercentage === null ||
    monthlyExpenses === null
  ) {
    return { ok: false, errors };
  }

  const billableHoursPerWeek = weeklyAvailableHours * (billableTimePercentage / 100);
  const weeklyGrossIncome = billableHoursPerWeek * hourlyRate;
  const monthlyGrossIncome = weeklyGrossIncome * WEEKS_PER_MONTH;
  const annualGrossIncome = weeklyGrossIncome * 52;
  const weeklyExpenses = monthlyExpenses / WEEKS_PER_MONTH;
  const weeklyProfit = weeklyGrossIncome - weeklyExpenses;
  const monthlyProfit = monthlyGrossIncome - monthlyExpenses;
  const annualProfit = annualGrossIncome - monthlyExpenses * 12;

  return {
    ok: true,
    result: {
      billableHoursPerWeek: roundTo(billableHoursPerWeek, 2),
      weeklyGrossIncome: roundMoney(weeklyGrossIncome),
      monthlyGrossIncome: roundMoney(monthlyGrossIncome),
      annualGrossIncome: roundMoney(annualGrossIncome),
      weeklyExpenses: roundMoney(weeklyExpenses),
      weeklyProfit: roundMoney(weeklyProfit),
      monthlyProfit: roundMoney(monthlyProfit),
      annualProfit: roundMoney(annualProfit),
      monthlyLoss: monthlyProfit < 0,
    },
  };
}
