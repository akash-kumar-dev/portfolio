/** @typedef {{ date: string, count: number, level: number }} Day */

const CELL = 11;
const STEP = 14;
const LABELS = 20;

/**
 * Reads the public contribution calendar from a GitHub profile.
 * @param {string} user
 * @returns {Promise<Day[]>}
 */
export async function fetchContributions(user) {
  const res = await fetch(`https://github.com/users/${user}/contributions`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  return parseContributions(await res.text());
}

/**
 * @param {string} html
 * @returns {Day[]}
 */
export function parseContributions(html) {
  /** @type {Map<string, number>} */
  const counts = new Map();
  for (const [, id, n] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g)) {
    counts.set(id, n === 'No' ? 0 : Number(n.replaceAll(',', '')));
  }

  const days = [];
  for (const [cell] of html.matchAll(/<td[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const read = (/** @type {string} */ name) => cell.match(new RegExp(`\\s${name}="([^"]+)"`))?.[1] ?? '';
    days.push({
      date: read('data-date'),
      count: counts.get(read('id')) ?? 0,
      level: Number(read('data-level')),
    });
  }
  // Fewer cells than this means GitHub changed the page, so don't trust it.
  if (days.length < 300 || counts.size < 300) throw new Error('Could not read the GitHub calendar');
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

/** @param {Day[]} days */
export function summary(days) {
  const total = days.reduce((sum, day) => sum + day.count, 0);
  return `${total.toLocaleString('en-US')} contributions in the last year`;
}

/** @param {Day} day */
export function describe({ date, count }) {
  const when = new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return `${count || 'No'} contribution${count === 1 ? '' : 's'} on ${when}`;
}

/**
 * Draws the calendar. Used at build time and again in the browser when newer days arrive.
 * @param {Day[]} days
 */
export function graph(days) {
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  let cells = '';
  let months = '';
  let lastLabel = -3;

  days.forEach((day, i) => {
    const week = Math.floor((i + offset) / 7);
    const date = new Date(day.date);
    cells += `<rect class="l${day.level}" x="${week * STEP}" y="${LABELS + ((i + offset) % 7) * STEP}" width="${CELL}" height="${CELL}" rx="2.5" data-i="${i}"/>`;
    if (date.getUTCDate() === 1 && week - lastLabel >= 3 && week < weeks - 1) {
      months += `<text x="${week * STEP}" y="10">${date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })}</text>`;
      lastLabel = week;
    }
  });

  const width = weeks * STEP - (STEP - CELL);
  const height = LABELS + 7 * STEP - (STEP - CELL);
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${summary(days)}"><g class="months" aria-hidden="true">${months}</g>${cells}</svg>`;
}
