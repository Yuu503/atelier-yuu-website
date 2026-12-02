import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';

const monthFilePattern = /^(\d{4})-(\d{2})\.md$/u;
const activityHeadingPattern = /^## \d{1,2}月\d{1,2}日 \{\/\* #(\d{4}-\d{2}-\d{2}) \*\/\}$/u;

/**
 * Derive the homepage's expected recent links directly from the source month files.
 * This intentionally does not use the generated data module or Activity Log loader.
 */
export async function expectedRecentActivityLinks(directory, limit = 3) {
  const records = [];
  const years = await readdir(directory, {withFileTypes: true});

  for (const yearEntry of years) {
    if (!yearEntry.isDirectory() || !/^\d{4}$/u.test(yearEntry.name)) continue;
    const year = yearEntry.name;
    const entries = await readdir(path.join(directory, year), {withFileTypes: true});
    for (const entry of entries) {
      const monthMatch = entry.name.match(monthFilePattern);
      if (!entry.isFile() || !monthMatch || monthMatch[1] !== year) continue;
      const month = monthMatch[2];
      const content = await readFile(path.join(directory, year, entry.name), 'utf8');
      for (const line of content.split(/\r?\n/u)) {
        const heading = line.match(activityHeadingPattern);
        if (!heading || !heading[1].startsWith(`${year}-${month}-`)) continue;
        records.push({
          date: heading[1],
          href: `/docs/activity-log/${year}/${year}-${month}#${heading[1]}`,
        });
      }
    }
  }

  return records.sort((left, right) => right.date.localeCompare(left.date)).slice(0, limit);
}

/** Return only date/link pairs inside the homepage's Recent Activity section. */
export function recentActivityLinksFromHtml(html) {
  const sections = [...html.matchAll(/<section\b(?=[^>]*\baria-labelledby="activity-heading")[^>]*>([\s\S]*?)<\/section>/gu)];
  if (sections.length !== 1) return [];
  const section = sections[0][1];
  return [...section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gu)].map(([, item]) => ({
    date: item.match(/<time\b[^>]*\bdateTime="([^"]+)"/iu)?.[1],
    href: item.match(/<a\b[^>]*\bhref="([^"]+)"/u)?.[1],
  }));
}
