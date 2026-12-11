import { spawnSync } from 'node:child_process';

const tests = [
  'scripts/test-side-hustle-income.mjs',
  'scripts/test-extra-income-goal.mjs',
  'scripts/test-reselling-profit.mjs',
];

let failed = false;
for (const file of tests) {
  const result = spawnSync(process.execPath, ['--experimental-strip-types', file], {
    stdio: 'inherit',
  });
  if (result.status !== 0) failed = true;
}

process.exit(failed ? 1 : 0);
