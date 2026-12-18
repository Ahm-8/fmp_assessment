const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { sieveOfEratosthenes, primesUpTo } = require('../src/primes/sieveOfEratosthenes');

describe('primesUpTo', () => {
  it('finds every prime up to 30', () => {
    assert.deepEqual(primesUpTo(30), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });

  it('includes the limit itself when it is prime', () => {
    assert.equal(primesUpTo(13).at(-1), 13);
  });

  it('returns an empty list below 2', () => {
    assert.deepEqual(primesUpTo(1), []);
  });
});

describe('sieveOfEratosthenes performance', () => {
  it('generates the first 1,000,000 primes in under 2 seconds', () => {
    const start = performance.now();
    const primes = sieveOfEratosthenes(1_000_000);
    const elapsedMs = performance.now() - start;

    assert.equal(primes.length, 1_000_000);
    assert.equal(primes.at(-1), 15_485_863); // the known 1,000,000th prime
    assert.ok(elapsedMs < 2000, `took ${elapsedMs.toFixed(0)}ms`);
  });
});