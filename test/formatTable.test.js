const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { formatTable } = require('../src/table/formatTable');

describe('formatTable', () => {
  it('formats the N=3 example with right-aligned columns', () => {
    const output = formatTable([
      [null, 2, 3, 5],
      [2, 4, 6, 10],
      [3, 6, 9, 15],
      [5, 10, 15, 25],
    ]);

    assert.equal(
      output,
      [
        '|   |  2 |  3 |  5 |',
        '| 2 |  4 |  6 | 10 |',
        '| 3 |  6 |  9 | 15 |',
        '| 5 | 10 | 15 | 25 |',
      ].join('\n'),
    );
  });

  it('makes every line the same length, even with numbers of different widths', () => {
    const lines = formatTable([
      [null, 7, 97],
      [7, 49, 679],
      [97, 679, 9409],
    ]).split('\n');

    const lengths = new Set(lines.map((line) => line.length));
    assert.equal(lengths.size, 1);
  });

  it('returns an empty string for an empty table', () => {
    assert.equal(formatTable([]), '');
  });
});