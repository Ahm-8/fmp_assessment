/**
 * A deliberately simple prime check, used only by the tests to
 * verify the real algorithms against something that is obviously correct.
 */
function isPrimeSlow(n) {
  if (n < 2) return false;
  for (let divisor = 2; divisor * divisor <= n; divisor++) {
    if (n % divisor === 0) return false;
  }
  return true;
}

module.exports = { isPrimeSlow };