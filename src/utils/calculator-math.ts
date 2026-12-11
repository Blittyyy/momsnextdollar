export interface FieldError {
  field: string;
  message: string;
}

export type CalculationResult<T> = { ok: true; result: T } | { ok: false; errors: FieldError[] };

export const WEEKS_PER_MONTH = 52 / 12;

export function readNumber(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (trimmed === '') return null;
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function roundTo(value: number, digits: number): number {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function requireNumber(
  value: unknown,
  field: string,
  label: string,
  errors: FieldError[],
  options: { min?: number; max?: number } = {},
): number | null {
  const parsed = readNumber(value);
  if (parsed === null) {
    errors.push({ field, message: `Enter a number for ${label}.` });
    return null;
  }
  if (options.min !== undefined && parsed < options.min) {
    errors.push({ field, message: `${label} cannot be less than ${options.min}.` });
    return null;
  }
  if (options.max !== undefined && parsed > options.max) {
    errors.push({ field, message: `${label} cannot be more than ${options.max}.` });
    return null;
  }
  return parsed;
}
