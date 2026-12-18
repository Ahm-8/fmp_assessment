/**
 * Returns all primes up to `limit`: walk up from 2, keep any number not yet
 * crossed out, and cross out its multiples.
 */
function primesUpTo(limit) {
  const isCrossedOut = new Uint8Array(limit + 1);
  const primes = [];

  for (let candidate = 2; candidate <= limit; candidate++) {
    if (isCrossedOut[candidate]) {
      continue;
    }

    primes.push(candidate);

    // Smaller multiples were already crossed out by smaller primes, so start at candidate².
    for (let multiple = candidate * candidate; multiple <= limit; multiple += candidate) {
      isCrossedOut[multiple] = 1;
    }
  }

  return primes;
}

/**
 * Returns the first `count` primes. We don't know how far to search,
 * so start with a small limit and double it until we have enough.
 */
function sieveOfEratosthenes(count) {
  let limit = 16;
  let primes = [];

  while (primes.length < count) {
    primes = primesUpTo(limit);
    limit *= 2;
  }

  return primes.slice(0, count);
}

module.exports = { sieveOfEratosthenes, primesUpTo };