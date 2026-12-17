/**
 * Builds a multiplication table as plain data (an array of rows).
 *
 * The first row is the header: an empty corner (null) followed by the numbers.
 * Every other row starts with one number, followed by that number multiplied
 * by each number in the header.
 *
 *   buildMultiplicationTable([2, 3]) =>
 *     [
 *       [null, 2, 3],
 *       [2,    4, 6],
 *       [3,    6, 9],
 *     ]
 *
 * Keeping the data separate from the formatting means the same table could be
 * printed as text, CSV, HTML, etc. without touching this code.
 *
 * @param {number[]} numbers the numbers along each edge of the table
 * @returns {(number|null)[][]} (numbers.length + 1) rows of (numbers.length + 1) cells
 */
function buildMultiplicationTable(numbers) {
  const headerRow = [null, ...numbers];
  const bodyRows = numbers.map((rowNumber) => [
    rowNumber,
    ...numbers.map((columnNumber) => rowNumber * columnNumber),
  ]);
  return [headerRow, ...bodyRows];
}

module.exports = { buildMultiplicationTable };