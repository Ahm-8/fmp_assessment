const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { PRIME_ALGORITHMS, DEFAULT_ALGORITHM, getPrimeGenerator } = require('../src/primes');
const { isPrimeSlow } = require('./helpers');

const FIRST_TEN_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

// Every registered algorithm must pass the same tests. A new algorithm is
// covered automatically as soon as it is added to PRIME_ALGORITHMS.
for (const [name, generatePrimes] of Object.entries(PRIME_ALGORITHMS)) {
  describe(`prime algorithm: ${name}`, () => {
    it('returns an empty list when asked for 0 primes', () => {
      assert.deepEqual(generatePrimes(0), []);
    });

    it('returns [2] when asked for 1 prime', () => {
      assert.deepEqual(generatePrimes(1), [2]);
    });

    it('returns the first 10 primes', () => {
      assert.deepEqual(generatePrimes(10), FIRST_TEN_PRIMES);
    });

    it('returns exactly the number of primes asked for, for every count from 1 to 200', () => {
      for (let count = 1; count <= 200; count++) {
        assert.equal(generatePrimes(count).length, count, `count ${count}`);
      }
    });

    it('returns only primes, in ascending order, with none skipped', () => {
      const primes = generatePrimes(1000);
      const expected = [];
      for (let n = 2; expected.length < 1000; n++) {
        if (isPrimeSlow(n)) expected.push(n);
      }
      assert.deepEqual(primes, expected);
    });

    it('finds the 10,000th prime (104,729)', () => {
      const primes = generatePrimes(10_000);
      assert.equal(primes.at(-1), 104_729);
    });
  });
}

describe('getPrimeGenerator', () => {
  it('returns the sieve by default', () => {
    assert.equal(DEFAULT_ALGORITHM, 'sieve');
    assert.equal(getPrimeGenerator(), PRIME_ALGORITHMS.sieve);
  });

  it('returns each registered algorithm by name', () => {
    for (const [name, generatePrimes] of Object.entries(PRIME_ALGORITHMS)) {
      assert.equal(getPrimeGenerator(name), generatePrimes);
    }
  });

  it('throws a helpful error for an unknown name, listing the available ones', () => {
    assert.throws(() => getPrimeGenerator('magic'), /^Error: Unknown algorithm "magic"\. Available algorithms: sieve/);
  });

  it('does not treat built-in object properties as algorithms', () => {
    assert.throws(() => getPrimeGenerator('toString'), /Unknown algorithm/);
  });
});