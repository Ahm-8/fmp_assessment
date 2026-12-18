const { DEFAULT_ALGORITHM, getPrimeGenerator } = require('./primes');
const { buildMultiplicationTable } = require('./table/buildMultiplicationTable');
const { formatTable } = require('./table/formatTable');

// Primes -> table data -> text. No input or output here, so it can be reused.
function createPrimeTable(n, { algorithm = DEFAULT_ALGORITHM } = {}) {
  const generatePrimes = getPrimeGenerator(algorithm);
  const primes = generatePrimes(n);
  const table = buildMultiplicationTable(primes);
  return formatTable(table);
}

module.exports = { createPrimeTable };