import assert from 'node:assert/strict';
import { calculateSideHustleIncome } from '../src/utils/side-hustle-income.ts';

const base = {
  weeklyAvailableHours: 10,
  hourlyRate: 20,
  billableTimePercentage: 70,
  monthlyExpenses: 40,
};

const sample = calculateSideHustleIncome(base);
assert.equal(sample.ok, true);
if (sample.ok) {
  assert.equal(sample.result.billableHoursPerWeek, 7);
  assert.equal(sample.result.weeklyGrossIncome, 140);
  assert.equal(sample.result.monthlyGrossIncome, 606.67);
  assert.equal(sample.result.annualGrossIncome, 7280);
  assert.equal(sample.result.monthlyProfit, 566.67);
  assert.equal(sample.result.weeklyProfit, 130.77);
  assert.equal(sample.result.annualProfit, 6800);
  assert.equal(sample.result.monthlyLoss, false);
}

const zeros = calculateSideHustleIncome({
  weeklyAvailableHours: 0,
  hourlyRate: 0,
  billableTimePercentage: 0,
  monthlyExpenses: 0,
});
assert.equal(zeros.ok, true);
if (zeros.ok) {
  assert.equal(zeros.result.weeklyGrossIncome, 0);
  assert.equal(zeros.result.monthlyProfit, 0);
  assert.equal(zeros.result.annualProfit, 0);
}

const loss = calculateSideHustleIncome({
  weeklyAvailableHours: 2,
  hourlyRate: 10,
  billableTimePercentage: 50,
  monthlyExpenses: 200,
});
assert.equal(loss.ok, true);
if (loss.ok) {
  assert.equal(loss.result.weeklyGrossIncome, 10);
  assert.ok(loss.result.monthlyProfit < 0);
  assert.equal(loss.result.monthlyLoss, true);
}

const strings = calculateSideHustleIncome({
  weeklyAvailableHours: '10',
  hourlyRate: '20',
  billableTimePercentage: '70',
  monthlyExpenses: '40',
});
assert.equal(strings.ok, true);

for (const input of [
  { ...base, weeklyAvailableHours: '' },
  { ...base, hourlyRate: 'abc' },
  { ...base, weeklyAvailableHours: -1 },
  { ...base, hourlyRate: -5 },
  { ...base, monthlyExpenses: -1 },
  { ...base, billableTimePercentage: -1 },
  { ...base, billableTimePercentage: 101 },
  { ...base, weeklyAvailableHours: 169 },
  { ...base, hourlyRate: Number.NaN },
]) {
  const outcome = calculateSideHustleIncome(input);
  assert.equal(outcome.ok, false);
  if (!outcome.ok) assert.ok(outcome.errors.length > 0);
}

console.log('side-hustle-income tests passed');
