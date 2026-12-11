import {
  requireNumber,
  roundMoney,
  roundTo,
  type CalculationResult,
  type FieldError,
} from './calculator-math.ts';

export interface ResellingProfitInput {
  sellingPrice: unknown;
  acquisitionCost: unknown;
  shippingCosts: unknown;
  buyerPaidShipping: unknown;
  packagingCosts: unknown;
  percentagePlatformFees: unknown;
  fixedTransactionFees: unknown;
}

export interface ResellingProfitResult {
  revenue: number;
  percentageFeeAmount: number;
  totalExpenses: number;
  profit: number;
  profitMargin: number | null;
  loss: boolean;
}

export function calculateResellingProfit(
  input: ResellingProfitInput,
): CalculationResult<ResellingProfitResult> {
  const errors: FieldError[] = [];
  const sellingPrice = requireNumber(input.sellingPrice, 'sellingPrice', 'selling price', errors, {
    min: 0,
    max: 1000000,
  });
  const acquisitionCost = requireNumber(
    input.acquisitionCost,
    'acquisitionCost',
    'acquisition cost',
    errors,
    { min: 0, max: 1000000 },
  );
  const shippingCosts = requireNumber(input.shippingCosts, 'shippingCosts', 'shipping costs', errors, {
    min: 0,
    max: 1000000,
  });
  const buyerPaidShipping = requireNumber(
    input.buyerPaidShipping,
    'buyerPaidShipping',
    'buyer-paid shipping',
    errors,
    { min: 0, max: 1000000 },
  );
  const packagingCosts = requireNumber(
    input.packagingCosts,
    'packagingCosts',
    'packaging costs',
    errors,
    { min: 0, max: 1000000 },
  );
  const percentagePlatformFees = requireNumber(
    input.percentagePlatformFees,
    'percentagePlatformFees',
    'percentage platform fees',
    errors,
    { min: 0, max: 100 },
  );
  const fixedTransactionFees = requireNumber(
    input.fixedTransactionFees,
    'fixedTransactionFees',
    'fixed transaction fees',
    errors,
    { min: 0, max: 1000000 },
  );

  if (
    errors.length > 0 ||
    sellingPrice === null ||
    acquisitionCost === null ||
    shippingCosts === null ||
    buyerPaidShipping === null ||
    packagingCosts === null ||
    percentagePlatformFees === null ||
    fixedTransactionFees === null
  ) {
    return { ok: false, errors };
  }

  const revenue = sellingPrice + buyerPaidShipping;
  const percentageFeeAmount = revenue * (percentagePlatformFees / 100);
  const totalExpenses =
    acquisitionCost + shippingCosts + packagingCosts + percentageFeeAmount + fixedTransactionFees;
  const profit = revenue - totalExpenses;
  const profitMargin = revenue === 0 ? null : (profit / revenue) * 100;

  return {
    ok: true,
    result: {
      revenue: roundMoney(revenue),
      percentageFeeAmount: roundMoney(percentageFeeAmount),
      totalExpenses: roundMoney(totalExpenses),
      profit: roundMoney(profit),
      profitMargin: profitMargin === null ? null : roundTo(profitMargin, 2),
      loss: profit < 0,
    },
  };
}
