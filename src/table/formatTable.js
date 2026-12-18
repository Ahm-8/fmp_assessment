/**
 * Turns table data into a text grid with right-aligned columns:
 *
 *   |   |  2 |  3 |  5 |
 *   | 2 |  4 |  6 | 10 |
 *   | 3 |  6 |  9 | 15 |
 *   | 5 | 10 | 15 | 25 |
 *
 * Each column is as wide as its widest value, so numbers line up and the
 * table stays as narrow as possible. Empty cells (null) are left blank.
 *
 * @param {(number|null)[][]} rows table data, e.g. from buildMultiplicationTable
 * @returns {string} the formatted table, one line per row
 */
function formatTable(rows) {
  if (rows.length === 0) {
    return '';
  }

  const textRows = rows.map((row) => row.map((cell) => (cell === null ? '' : String(cell))));
  const columnWidths = getColumnWidths(textRows);

  return textRows
    .map((row) => {
      const paddedCells = row.map((text, column) => text.padStart(columnWidths[column]));
      return `| ${paddedCells.join(' | ')} |`;
    })
    .join('\n');
}

function getColumnWidths(textRows) {
  const widths = new Array(textRows[0].length).fill(0);
  for (const row of textRows) {
    row.forEach((text, column) => {
      widths[column] = Math.max(widths[column], text.length);
    });
  }
  return widths;
}

module.exports = { formatTable };