const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { createPrimeTable } = require('../src/primeTable');
const { PRIME_ALGORITHMS } = require('../src/primes');

const EXPECTED_N3 = [
  '|   |  2 |  3 |  5 |',
  '| 2 |  4 |  6 | 10 |',
  '| 3 |  6 |  9 | 15 |',
  '| 5 | 10 | 15 | 25 |',
].join('\n');

describe('createPrimeTable', () => {
  it('produces the N=3 table from the brief', () => {
    assert.equal(createPrimeTable(3), EXPECTED_N3);
  });

  it('produces N+1 lines', () => {
    assert.equal(createPrimeTable(10).split('\n').length, 11);
  });

  it('gives the same table whichever algorithm is used', () => {
    const tables = Object.keys(PRIME_ALGORITHMS).map((algorithm) => createPrimeTable(20, { algorithm }));
    tables.forEach((table) => assert.equal(table, tables[0]));
  });

  it('puts 29 * 29 = 841 in the bottom-right corner when N=10', () => {
    const lastLine = createPrimeTable(10).split('\n').at(-1);
    assert.match(lastLine, /^\| 29 \|.* 841 \|$/);
  });
});