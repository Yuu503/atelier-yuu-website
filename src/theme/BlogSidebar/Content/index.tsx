import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import type {BlogSidebarItem} from '@docusaurus/plugin-content-blog';
import type {Props} from '@theme/BlogSidebar/Content';
import styles from './styles.module.css';

function yearMonth(item: BlogSidebarItem): {key: string; label: string} {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
  }).formatToParts(new Date(item.date));
  const year = parts.find((part) => part.type === 'year')?.value ?? '';
  const month = parts.find((part) => part.type === 'month')?.value ?? '';

  return {key: `${year}-${month}`, label: `${year}年${Number(month)}月`};
}

export default function BlogSidebarContent({
  items,
  ListComponent,
}: Props): ReactNode {
  const grouped = new Map<string, {label: string; items: BlogSidebarItem[]}>();

  for (const item of items) {
    const {key, label} = yearMonth(item);
    const group = grouped.get(key) ?? {label, items: []};
    group.items.push(item);
    grouped.set(key, group);
  }

  return (
    <>
      {[...grouped.entries()]
        .sort(([left], [right]) => right.localeCompare(left))
        .map(([key, group]) => (
          <section className={styles.monthGroup} key={key}>
            <Heading as="h3" className={styles.monthHeading}>
              {group.label}
            </Heading>
            <ListComponent items={group.items} />
          </section>
        ))}
    </>
  );
}
