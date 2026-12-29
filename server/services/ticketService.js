import { randomInt, createHash } from 'node:crypto';

export const COLUMN_RANGES = [[1, 9], [10, 19], [20, 29], [30, 39], [40, 49], [50, 59], [60, 69], [70, 79], [80, 90]];

// Pick k distinct items without replacement, using an unbiased random source.
function sample(items, k) {
  const pool = [...items];
  return Array.from({ length: k }, () => pool.splice(randomInt(pool.length), 1)[0]);
}

// 3x9 grid, blanks are null. Each row picks 5 columns, so no column can exceed 3.
export function generateTicket() {
  const layout = Array.from({ length: 3 }, () => new Set(sample([0, 1, 2, 3, 4, 5, 6, 7, 8], 5)));
  const grid = layout.map(() => Array(9).fill(null));
  COLUMN_RANGES.forEach(([min, max], col) => {
    const rows = [0, 1, 2].filter((r) => layout[r].has(col));
    const range = Array.from({ length: max - min + 1 }, (_, i) => min + i);
    const values = sample(range, rows.length).sort((a, b) => a - b);
    rows.forEach((r, i) => { grid[r][col] = values[i]; });
  });
  return grid;
}

export function validateTicket(grid) {
  if (!Array.isArray(grid) || grid.length !== 3) return false;
  if (!grid.every((row) => Array.isArray(row) && row.length === 9)) return false;
  if (!grid.every((row) => row.filter((n) => n !== null).length === 5)) return false;
  return COLUMN_RANGES.every(([min, max], col) => {
    const values = grid.map((row) => row[col]).filter((n) => n !== null);
    // Ranges don't overlap, so ascending columns also guarantee uniqueness.
    return values.every((n, i) => Number.isInteger(n) && n >= min && n <= max && (i === 0 || n > values[i - 1]));
  });
}

export const fingerprint = (grid) => createHash('sha256').update(JSON.stringify(grid)).digest('hex');

// Generate tickets that differ from each other and from existing fingerprints.
export function generateTickets(count, existing = []) {
  if (!Number.isInteger(count) || count < 1 || count > 600) throw new RangeError('count must be 1-600');
  const seen = new Set(existing);
  const tickets = [];
  while (tickets.length < count) {
    const grid = generateTicket();
    const id = fingerprint(grid);
    if (seen.has(id) || !validateTicket(grid)) continue;
    seen.add(id);
    tickets.push({ grid, fingerprint: id });
  }
  return tickets;
}
