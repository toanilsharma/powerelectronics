import { runGoldenRegressionSuite } from '../src/engine/GoldenRegressionSuite';

const summary = runGoldenRegressionSuite();

console.log('\n=== POWER ELECTRONICS LAB — GOLDEN REGRESSION SUITE ===');
console.table(
  summary.results.map((r) => ({
    ID: r.id,
    Benchmark: r.name,
    Expected: r.expected,
    Actual: r.actual,
    'Err %': r.errorPct.toFixed(3),
    Status: r.passed ? 'PASS' : 'FAIL',
  }))
);
console.log(`Result: ${summary.passedCount}/${summary.totalCount} passed (All Passed: ${summary.allPassed})\n`);

if (!summary.allPassed) {
  process.exit(1);
}
