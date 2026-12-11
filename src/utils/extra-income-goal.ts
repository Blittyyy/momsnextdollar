import {
  WEEKS_PER_MONTH,
  requireNumber,
  roundMoney,
  roundTo,
  type CalculationResult,
  type FieldError,
} from './calculator-math.ts';

export interface ExtraIncomeGoalInput {
  monthlyProfitTarget: unknown;
  hourlyEarnings: unknown;
  monthlyExpenses: unknown;
  billableTimePercentage: unknown;
}

export interface ExtraIncomeGoalResult {
  requiredMonthlyRevenue: number;
  paidHoursPerMonth: number;
  paidHoursPerWeek: number;
  totalWorkingHoursPerWeek: number;
  exceedsWeek: boolean;
}

export function calculateExtraIncomeGoal(
  input: ExtraIncomeGoalInput,
): CalculationResult<ExtraIncomeGoalResult> {
  const errors: FieldError[] = [];
  const monthlyProfitTarget = requireNumber(
    input.monthlyProfitTarget,
    'monthlyProfitTarget',
    'monthly profit target',
    errors,
    { min: 0, max: 1000000 },
  );
  const hourlyEarnings = requireNumber(
    input.hourlyEarnings,
    'hourlyEarnings',
    'hourly earnings',
    errors,
    { min: 0, max: 100000 },
  );
  const monthlyExpenses = requireNumber(
    input.monthlyExpenses,
    'monthlyExpenses',
    'monthly expenses',
    errors,
    { min: 0, max: 1000000 },
  );
  const billableTimePercentage = requireNumber(
    input.billableTimePercentage,
    'billableTimePercentage',
    'billable time percentage',
    errors,
    { min: 0, max: 100 },
  );

  if (
    errors.length > 0 ||
    monthlyProfitTarget === null ||
    hourlyEarnings === null ||
    monthlyExpenses === null ||
    billableTimePercentage === null
  ) {
    return { ok: false, errors };
  }

  const requiredMonthlyRevenue = monthlyProfitTarget + monthlyExpenses;

  if (requiredMonthlyRevenue > 0 && hourlyEarnings === 0) {
    return {
      ok: false,
      errors: [
        {
          field: 'hourlyEarnings',
          message: 'Hourly earnings must be greater than 0 to reach a monthly revenue target.',
        },
      ],
    };
  }

  if (requiredMonthlyRevenue > 0 && billableTimePercentage === 0) {
    return {
      ok: false,
      errors: [
        {
          field: 'billableTimePercentage',
          message: 'Billable time percentage must be greater than 0 to turn paid hours into working hours.',
        },
      ],
    };
  }

  const paidHoursPerMonth = hourlyEarnings === 0 ? 0 : requiredMonthlyRevenue / hourlyEarnings;
  const paidHoursPerWeek = paidHoursPerMonth / WEEKS_PER_MONTH;
  const totalWorkingHoursPerWeek =
    billableTimePercentage === 0 ? 0 : paidHoursPerWeek / (billableTimePercentage / 100);

  return {
    ok: true,
    result: {
      requiredMonthlyRevenue: roundMoney(requiredMonthlyRevenue),
      paidHoursPerMonth: roundTo(paidHoursPerMonth, 2),
      paidHoursPerWeek: roundTo(paidHoursPerWeek, 2),
      totalWorkingHoursPerWeek: roundTo(totalWorkingHoursPerWeek, 2),
      exceedsWeek: totalWorkingHoursPerWeek > 168,
    },
  };
}
