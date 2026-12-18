const { sieveOfEratosthenes } = require('./sieveOfEratosthenes');
const { trialDivision } = require('./trialDivision');

// Each algorithm has the shape (count) => number[]. Register new ones here.
const PRIME_ALGORITHMS = {
  sieve: sieveOfEratosthenes,
  'trial-division': trialDivision,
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