// A non-prime always has a prime factor no bigger than its square root,
// so we only need to try the primes up to that point.
function isPrimeUsing(knownPrimes, candidate) {
  for (const prime of knownPrimes) {
    if (prime * prime > candidate) {
      return true;
    }
    if (candidate % prime === 0) {
      return false;
    }
  }
  return true;
}

/**
 * Returns the first `count` primes by trial division. Simpler but slower than
 * the sieve; kept as a second algorithm to cross-check it.
 */
function trialDivision(count) {
  const primes = [];
  for (let candidate = 2; primes.length < count; candidate++) {
    if (isPrimeUsing(primes, candidate)) {
      primes.push(candidate);
    }
  }
  return primes;
}

module.exports = { trialDivision };