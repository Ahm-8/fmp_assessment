const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { buildMultiplicationTable } = require('../src/table/buildMultiplicationTable');

describe('buildMultiplicationTable', () => {
  it('builds the N=3 example from the brief', () => {
    assert.deepEqual(buildMultiplicationTable([2, 3, 5]), [
      [null, 2, 3, 5],
      [2, 4, 6, 10],
      [3, 6, 9, 15],
      [5, 10, 15, 25],
    ]);
  });

  it('builds an (N+1) x (N+1) grid', () => {
    const table = buildMultiplicationTable([2, 3, 5, 7, 11]);
    assert.equal(table.length, 6);
    table.forEach((row) => assert.equal(row.length, 6));
  });

  it('builds a 2 x 2 grid for a single number', () => {
    assert.deepEqual(buildMultiplicationTable([2]), [
      [null, 2],
      [2, 4],
    ]);
  });
});