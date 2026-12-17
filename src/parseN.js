/**
 * Capping N since printing an N x N table gets slow and unreadable for very large N
 */
const MAX_N = 1000;

/**
 * Turns the user's raw input into N, or throws an error with a helpful message.
 *
 * Accepts only plain whole numbers ("10", " 10 "). Rejects things that
 * Number() would quietly accept, such as "1e3", "0x10", "2.0" or "".
 *
 * @param {string|number} input what the user typed
 * @returns {number} N, a whole number from 1 to MAX_N
 */
function parseN(input) {
  const text = String(input ?? '').trim();

  if (!/^\d+$/.test(text)) {
    throw new Error(`"${text}" is not a whole number. Please enter a whole number from 1 to ${MAX_N}.`);
  }

  const n = Number(text);
  if (n < 1 || n > MAX_N) {
    throw new Error(`N must be from 1 to ${MAX_N}, got ${text}.`);
  }

  return n;
}

module.exports = { parseN, MAX_N };