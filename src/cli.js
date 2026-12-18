#!/usr/bin/env node
const { createPrimeTable } = require('./primeTable');
const { parseN } = require('./parseN');
const { DEFAULT_ALGORITHM } = require('./primes');

const USAGE = 'Usage: node src/cli.js <N> [algorithm]   e.g. node src/cli.js 10';

// Arguments and output streams are parameters so tests can pass their own.
// Returns the exit code: 0 for success, 1 for an error.
function main({ args = process.argv.slice(2), output = process.stdout, errorOutput = process.stderr } = {}) {
  const [rawN, algorithm = DEFAULT_ALGORITHM] = args;

  if (rawN === undefined) {
    errorOutput.write(`${USAGE}\n`);
    return 1;
  }

  try {
    const n = parseN(rawN);
    output.write(`${createPrimeTable(n, { algorithm })}\n`);
    return 0;
  } catch (error) {
    errorOutput.write(`Error: ${error.message}\n`);
    return 1;
  }
}

// Only run when started directly, not when a test imports this file.
if (require.main === module) {
  process.exitCode = main();
}

module.exports = { main };