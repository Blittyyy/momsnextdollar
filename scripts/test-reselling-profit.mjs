import assert from 'node:assert/strict';
import { calculateResellingProfit } from '../src/utils/reselling-profit.ts';

const sample = calculateResellingProfit({
  sellingPrice: 30,
  acquisitionCost: 8,
  shippingCosts: 4,
  buyerPaidShipping: 5,
  packagingCosts: 1.5,
  percentagePlatformFees: 10,
  fixedTransactionFees: 0.3,
});
assert.equal(sample.ok, true);
if (sample.ok) {
  assert.equal(sample.result.revenue, 35);
  assert.equal(sample.result.percentageFeeAmount, 3.5);
  assert.equal(sample.result.totalExpenses, 17.3);
  assert.equal(sample.result.profit, 17.7);
  assert.equal(sample.result.profitMargin, 50.57);
  assert.equal(sample.result.loss, false);
}

const zeros = calculateResellingProfit({
  sellingPrice: 0,
  acquisitionCost: 0,
  shippingCosts: 0,
  buyerPaidShipping: 0,
  packagingCosts: 0,
  percentagePlatformFees: 0,
  fixedTransactionFees: 0,
});
assert.equal(zeros.ok, true);
if (zeros.ok) {
  assert.equal(zeros.result.revenue, 0);
  assert.equal(zeros.result.profit, 0);
  assert.equal(zeros.result.profitMargin, null);
}

const loss = calculateResellingProfit({
  sellingPrice: 10,
  acquisitionCost: 12,
  shippingCosts: 3,
  buyerPaidShipping: 0,
  packagingCosts: 1,
  percentagePlatformFees: 10,
  fixedTransactionFees: 0.5,
});
assert.equal(loss.ok, true);
if (loss.ok) {
  assert.ok(loss.result.profit < 0);
  assert.equal(loss.result.loss, true);
  assert.ok(loss.result.profitMargin !== null && loss.result.profitMargin < 0);
}

const feeOnPriceOnly = calculateResellingProfit({
  sellingPrice: 30,
  acquisitionCost: 8,
  shippingCosts: 4,
  buyerPaidShipping: 0,
  packagingCosts: 1.5,
  percentagePlatformFees: 10,
  fixedTransactionFees: 0.3,
});
assert.equal(feeOnPriceOnly.ok, true);
if (feeOnPriceOnly.ok) {
  assert.equal(feeOnPriceOnly.result.revenue, 30);
  assert.equal(feeOnPriceOnly.result.percentageFeeAmount, 3);
}

const noFees = calculateResellingProfit({
  sellingPrice: 20,
  acquisitionCost: 5,
  shippingCosts: 0,
  buyerPaidShipping: 0,
  packagingCosts: 0,
  percentagePlatformFees: 0,
  fixedTransactionFees: 0,
});
assert.equal(noFees.ok, true);
if (noFees.ok) {
  assert.equal(noFees.result.profit, 15);
  assert.equal(noFees.result.profitMargin, 75);
}

for (const input of [
  {
    sellingPrice: '',
    acquisitionCost: 8,
    shippingCosts: 4,
    buyerPaidShipping: 5,
    packagingCosts: 1.5,
    percentagePlatformFees: 10,
    fixedTransactionFees: 0.3,
  },
  {
    sellingPrice: 30,
    acquisitionCost: -1,
    shippingCosts: 4,
    buyerPaidShipping: 5,
    packagingCosts: 1.5,
    percentagePlatformFees: 10,
    fixedTransactionFees: 0.3,
  },
  {
    sellingPrice: -30,
    acquisitionCost: 8,
    shippingCosts: 4,
    buyerPaidShipping: 5,
    packagingCosts: 1.5,
    percentagePlatformFees: 10,
    fixedTransactionFees: 0.3,
  },
  {
    sellingPrice: 30,
    acquisitionCost: 8,
    shippingCosts: 4,
    buyerPaidShipping: 5,
    packagingCosts: 1.5,
    percentagePlatformFees: 120,
    fixedTransactionFees: 0.3,
  },
  {
    sellingPrice: 'free',
    acquisitionCost: 8,
    shippingCosts: 4,
    buyerPaidShipping: 5,
    packagingCosts: 1.5,
    percentagePlatformFees: 10,
    fixedTransactionFees: 0.3,
  },
]) {
  const outcome = calculateResellingProfit(input);
  assert.equal(outcome.ok, false);
  if (!outcome.ok) assert.ok(outcome.errors.length > 0);
}

console.log('reselling-profit tests passed');
