/* First working month: July 2023 (months count from 0). */
const START = { year: 2023, month: 6 };

/**
 * Years worked so far to one decimal, rounded down (3.4). The single source for
 * every "N+ years" on the site. Call it on the server (app/page.tsx,
 * app/layout.tsx) and pass the result down, so the HTML and the browser always
 * agree. Both refresh daily through `revalidate` in the layout.
 */
export function yearsOfExperience(now = new Date()) {
  const months = (now.getUTCFullYear() - START.year) * 12 + now.getUTCMonth() - START.month;
  return Math.floor((months * 10) / 12) / 10;
}
