const { sieveOfEratosthenes } = require('./sieveOfEratosthenes');

/**
 * Every prime algorithm has the same shape: (count) => number[].
 * To add a new one, write a function with that shape and register it here.
 */
const PRIME_ALGORITHMS = {
  sieve: sieveOfEratosthenes,
};

const DEFAULT_ALGORITHM = 'sieve';

function getPrimeGenerator(name = DEFAULT_ALGORITHM) {
  if (!Object.hasOwn(PRIME_ALGORITHMS, name)) {
    const available = Object.keys(PRIME_ALGORITHMS).join(', ');
    throw new Error(`Unknown algorithm "${name}". Available algorithms: ${available}`);
  }
  return PRIME_ALGORITHMS[name];
}

module.exports = { PRIME_ALGORITHMS, DEFAULT_ALGORITHM, getPrimeGenerator };