// Usage: node benchmark.cjs /path/to/extracted/extension
const { performance } = require('node:perf_hooks');
const { resolve } = require('node:path');
const assert = require('node:assert/strict');
const { runTask } = require(resolve(process.argv[2], 'task-sandbox.cjs'));

async function measure(count) {
  const numbers = Array.from({ length: count }, (_, i) => i);
  const times = [];
  for (let iteration = 0; iteration < 22; iteration++) {
    const start = performance.now();
    const result = await runTask('numeric-stats', numbers);
    const elapsed = performance.now() - start;
    assert.equal(result.count, count);
    assert.equal(result.mean, (count - 1) / 2);
    assert.equal(result.median, (count - 1) / 2);
    assert.equal(result.p95, Math.ceil(0.95 * count) - 1);
    if (iteration >= 2) times.push(Number(elapsed.toFixed(4)));
  }
  const ordered = [...times].sort((a, b) => a - b);
  return { count, samples_ms: times, median_ms: (ordered[9] + ordered[10]) / 2,
    p95_ms: ordered[Math.ceil(0.95 * times.length) - 1] };
}

(async () => {
  const results = [];
  for (const count of [8, 512, 8192]) results.push(await measure(count));
  console.log(JSON.stringify(results, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
