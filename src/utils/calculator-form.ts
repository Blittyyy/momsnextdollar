import type { FieldError } from './calculator-math.ts';

export function formatMoney(value: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

export function formatNumber(value: number, digits = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function bindCalculatorForm(options: {
  root: HTMLElement;
  fields: string[];
  calculate: (values: Record<string, string>) => { ok: true; html: string } | { ok: false; errors: FieldError[] };
}) {
  const form = options.root.querySelector('form');
  const errorsBox = options.root.querySelector('[data-errors]');
  const results = options.root.querySelector('[data-results]');
  if (!(form instanceof HTMLFormElement) || !(errorsBox instanceof HTMLElement) || !(results instanceof HTMLElement)) {
    return;
  }

  if (!errorsBox.id) errorsBox.id = `${options.root.dataset.calculator ?? 'calculator'}-errors`;
  results.tabIndex = -1;

  const clearErrors = () => {
    errorsBox.hidden = true;
    errorsBox.replaceChildren();
    for (const field of options.fields) {
      const input = form.elements.namedItem(field);
      if (!(input instanceof HTMLElement)) continue;
      input.removeAttribute('aria-invalid');
      const describedBy = input.getAttribute('aria-describedby');
      if (describedBy === errorsBox.id) input.removeAttribute('aria-describedby');
      else if (describedBy?.split(/\s+/).includes(errorsBox.id)) {
        input.setAttribute(
          'aria-describedby',
          describedBy
            .split(/\s+/)
            .filter((id) => id !== errorsBox.id)
            .join(' '),
        );
      }
    }
  };

  const showErrors = (errors: FieldError[]) => {
    errorsBox.hidden = false;
    const list = document.createElement('ul');
    list.className = 'mt-2 list-disc space-y-1 pl-5';
    let firstInvalid: HTMLElement | null = null;
    for (const error of errors) {
      const item = document.createElement('li');
      item.textContent = error.message;
      list.append(item);
      const input = form.elements.namedItem(error.field);
      if (!(input instanceof HTMLElement)) continue;
      input.setAttribute('aria-invalid', 'true');
      const describedBy = input.getAttribute('aria-describedby');
      if (!describedBy) input.setAttribute('aria-describedby', errorsBox.id);
      else if (!describedBy.split(/\s+/).includes(errorsBox.id)) {
        input.setAttribute('aria-describedby', `${describedBy} ${errorsBox.id}`);
      }
      firstInvalid ??= input;
    }
    errorsBox.replaceChildren(list);
    results.hidden = true;
    results.replaceChildren();
    firstInvalid?.focus();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    const values: Record<string, string> = {};
    for (const field of options.fields) {
      const input = form.elements.namedItem(field);
      values[field] = input instanceof HTMLInputElement ? input.value : '';
    }
    const outcome = options.calculate(values);
    if (!outcome.ok) {
      showErrors(outcome.errors);
      return;
    }
    results.hidden = false;
    results.innerHTML = outcome.html;
    results.focus();
  });

  form.addEventListener('reset', () => {
    clearErrors();
    results.hidden = true;
    results.replaceChildren();
  });
}
