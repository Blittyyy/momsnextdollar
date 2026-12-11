import assert from 'node:assert/strict';
import { calculateExtraIncomeGoal } from '../src/utils/extra-income-goal.ts';

const sample = calculateExtraIncomeGoal({
  monthlyProfitTarget: 500,
  hourlyEarnings: 25,
  monthlyExpenses: 50,
  billableTimePercentage: 80,
});
assert.equal(sample.ok, true);
if (sample.ok) {
  assert.equal(sample.result.requiredMonthlyRevenue, 550);
  assert.equal(sample.result.paidHoursPerMonth, 22);
  assert.equal(sample.result.paidHoursPerWeek, 5.08);
  assert.equal(sample.result.totalWorkingHoursPerWeek, 6.35);
  assert.equal(sample.result.exceedsWeek, false);
}

const zeros = calculateExtraIncomeGoal({
  monthlyProfitTarget: 0,
  hourlyEarnings: 0,
  monthlyExpenses: 0,
  billableTimePercentage: 0,
});
assert.equal(zeros.ok, true);
if (zeros.ok) {
  assert.equal(zeros.result.requiredMonthlyRevenue, 0);
  assert.equal(zeros.result.paidHoursPerMonth, 0);
  assert.equal(zeros.result.totalWorkingHoursPerWeek, 0);
}

const zeroRate = calculateExtraIncomeGoal({
  monthlyProfitTarget: 500,
  hourlyEarnings: 0,
  monthlyExpenses: 0,
  billableTimePercentage: 80,
});
assert.equal(zeroRate.ok, false);

const zeroBillable = calculateExtraIncomeGoal({
  monthlyProfitTarget: 500,
  hourlyEarnings: 25,
  monthlyExpenses: 0,
  billableTimePercentage: 0,
});
assert.equal(zeroBillable.ok, false);
if (!zeroBillable.ok) {
  assert.equal(zeroBillable.errors[0]?.field, 'billableTimePercentage');
  assert.match(zeroBillable.errors[0]?.message ?? '', /greater than 0/);
}

const zeroBillableWithExpenses = calculateExtraIncomeGoal({
  monthlyProfitTarget: 0,
  hourlyEarnings: 25,
  monthlyExpenses: 40,
  billableTimePercentage: 0,
});
assert.equal(zeroBillableWithExpenses.ok, false);

const zeroBillableWithNoRevenue = calculateExtraIncomeGoal({
  monthlyProfitTarget: 0,
  hourlyEarnings: 25,
  monthlyExpenses: 0,
  billableTimePercentage: 0,
});
assert.equal(zeroBillableWithNoRevenue.ok, true);
if (zeroBillableWithNoRevenue.ok) {
  assert.equal(zeroBillableWithNoRevenue.result.requiredMonthlyRevenue, 0);
  assert.equal(zeroBillableWithNoRevenue.result.paidHoursPerMonth, 0);
  assert.equal(zeroBillableWithNoRevenue.result.paidHoursPerWeek, 0);
  assert.equal(zeroBillableWithNoRevenue.result.totalWorkingHoursPerWeek, 0);
  assert.equal(Number.isFinite(zeroBillableWithNoRevenue.result.totalWorkingHoursPerWeek), true);
}

const overload = calculateExtraIncomeGoal({
  monthlyProfitTarget: 100000,
  hourlyEarnings: 1,
  monthlyExpenses: 0,
  billableTimePercentage: 10,
});
assert.equal(overload.ok, true);
if (overload.ok) assert.equal(overload.result.exceedsWeek, true);

for (const input of [
  { monthlyProfitTarget: '', hourlyEarnings: 25, monthlyExpenses: 50, billableTimePercentage: 80 },
  { monthlyProfitTarget: 500, hourlyEarnings: 'nope', monthlyExpenses: 50, billableTimePercentage: 80 },
  { monthlyProfitTarget: -1, hourlyEarnings: 25, monthlyExpenses: 50, billableTimePercentage: 80 },
  { monthlyProfitTarget: 500, hourlyEarnings: -2, monthlyExpenses: 50, billableTimePercentage: 80 },
  { monthlyProfitTarget: 500, hourlyEarnings: 25, monthlyExpenses: -3, billableTimePercentage: 80 },
  { monthlyProfitTarget: 500, hourlyEarnings: 25, monthlyExpenses: 50, billableTimePercentage: 140 },
]) {
  const outcome = calculateExtraIncomeGoal(input);
  assert.equal(outcome.ok, false);
  if (!outcome.ok) assert.ok(outcome.errors.length > 0);
}

console.log('extra-income-goal tests passed');
