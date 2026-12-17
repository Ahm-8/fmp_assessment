const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { parseN, MAX_N } = require('../src/parseN');

describe('parseN', () => {
  it('accepts a whole number', () => {
    assert.equal(parseN('10'), 10);
  });

  it('accepts surrounding spaces and a trailing newline', () => {
    assert.equal(parseN('  7 \n'), 7);
  });

  it('accepts a number that is already a number', () => {
    assert.equal(parseN(3), 3);
  });

  it('accepts 1 and MAX_N, the smallest and largest allowed values', () => {
    assert.equal(parseN('1'), 1);
    assert.equal(parseN(String(MAX_N)), MAX_N);
  });

  it('rejects 0 and numbers above MAX_N', () => {
    assert.throws(() => parseN('0'), /must be from 1 to/);
    assert.throws(() => parseN(String(MAX_N + 1)), /must be from 1 to/);
  });

  it('rejects anything that is not a plain whole number', () => {
    for (const bad of ['', '   ', 'abc', '-1', '2.5', '1e3', '0x10', '10abc', undefined, null]) {
      assert.throws(() => parseN(bad), /is not a whole number/, `input ${JSON.stringify(bad)}`);
    }
  });
});