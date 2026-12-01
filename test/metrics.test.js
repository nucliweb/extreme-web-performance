// How the deck reads and writes Core Web Vitals values.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { percentile, zoneOf, metricFormatter } from '../src/metrics.js';

test('percentile takes the nearest rank of the sorted values, whatever their order', () => {
  const visits = [40, 10, 30, 20];
  assert.equal(percentile(visits, 50), 20);
  assert.equal(percentile(visits, 75), 30);
  assert.equal(percentile(visits, 100), 40);
  assert.equal(percentile([7], 75), 7);
  assert.deepEqual(visits, [40, 10, 30, 20], 'the input is left as it was');
});

test('a value is good up to the threshold, poor above the poor threshold and mid in between', () => {
  assert.equal(zoneOf('lcp', 2500), 'good');
  assert.equal(zoneOf('lcp', 2600), 'mid');
  assert.equal(zoneOf('lcp', 4000), 'mid');
  assert.equal(zoneOf('lcp', 4100), 'poor');
  assert.equal(zoneOf('inp', 200), 'good');
  assert.equal(zoneOf('cls', 0.26), 'poor');
});

test('values are written in the unit and number format of each language', () => {
  const ca = metricFormatter('ca');
  assert.equal(ca('lcp', 2600), '2,6 s');
  assert.equal(ca('lcp', 4000), '4 s');
  assert.equal(ca('inp', 200), '200 ms');
  assert.equal(ca('cls', 0.25), '0,25');
  assert.match(metricFormatter('en')('lcp', 2600), /^2\.6 /);
});
