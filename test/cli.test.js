const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { Writable } = require('node:stream');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const { main } = require('../src/cli');

const EXPECTED_N3 = [
  '|   |  2 |  3 |  5 |',
  '| 2 |  4 |  6 | 10 |',
  '| 3 |  6 |  9 | 15 |',
  '| 5 | 10 | 15 | 25 |',
].join('\n');

// A writable stream that remembers everything written to it.
function captureStream() {
  const chunks = [];
  const stream = new Writable({
    write(chunk, _encoding, callback) {
      chunks.push(chunk.toString());
      callback();
    },
  });
  stream.text = () => chunks.join('');
  return stream;
}

function runCli(args) {
  const output = captureStream();
  const errorOutput = captureStream();
  const exitCode = main({ args, output, errorOutput });
  return { exitCode, stdout: output.text(), stderr: errorOutput.text() };
}

describe('command line app', () => {
  it('prints the table for N', () => {
    const result = runCli(['3']);
    assert.equal(result.exitCode, 0);
    assert.equal(result.stdout, `${EXPECTED_N3}\n`);
    assert.equal(result.stderr, '');
  });

  it('uses the algorithm given as the second argument', () => {
    const result = runCli(['3', 'trial-division']);
    assert.equal(result.exitCode, 0);
    assert.equal(result.stdout, `${EXPECTED_N3}\n`);
  });

  it('shows how to use it when N is missing, and exits with code 1', () => {
    const result = runCli([]);
    assert.equal(result.exitCode, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /^Usage: /);
  });

  it('reports invalid N and exits with code 1', () => {
    const result = runCli(['0']);
    assert.equal(result.exitCode, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /^Error: N must be from 1 to/);
  });

  it('reports an unknown algorithm and exits with code 1', () => {
    const result = runCli(['3', 'magic']);
    assert.equal(result.exitCode, 1);
    assert.match(result.stderr, /Unknown algorithm "magic"/);
  });

  it('works when run as a real program', () => {
    const cliPath = path.join(__dirname, '..', 'src', 'cli.js');
    const result = spawnSync(process.execPath, [cliPath, '3'], { encoding: 'utf8' });
    assert.equal(result.status, 0);
    assert.equal(result.stdout, `${EXPECTED_N3}\n`);
  });
});