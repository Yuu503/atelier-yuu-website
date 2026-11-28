import type {ReactNode} from 'react';
import type {BlogSidebarItem} from '@docusaurus/plugin-content-blog';
import type {Props} from '@theme/BlogSidebar/Content';
import styles from './styles.module.css';

function dateParts(item: BlogSidebarItem): {key: string; label: string; day: string} {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: 'numeric',
  }).formatToParts(new Date(item.date));
  const year = parts.find((part) => part.type === 'year')?.value ?? '';
  const month = parts.find((part) => part.type === 'month')?.value ?? '';
  const day = parts.find((part) => part.type === 'day')?.value ?? '';

  return {
    key: `${year}-${month}`,
    label: `${year}年${Number(month)}月`,
    day: `${Number(day)}日`,
  };
}

export default function BlogSidebarContent({
  items,
  ListComponent,
}: Props): ReactNode {
  const grouped = new Map<string, {label: string; items: BlogSidebarItem[]}>();

  for (const item of items) {
    const {key, label} = dateParts(item);
    const group = grouped.get(key) ?? {label, items: []};
    group.items.push(item);
    grouped.set(key, group);
  }

  return (
    <>
      {[...grouped.entries()]
        .sort(([left], [right]) => right.localeCompare(left))
        .map(([key, group]) => (
          <details className={styles.monthGroup} key={key} open>
            <summary className={styles.monthHeading}>
              {group.label}
            </summary>
            <ListComponent
              items={group.items.map((item) => ({
                ...item,
                title: dateParts(item).day,
              }))}
            />
          </details>
        ))}
    </>
  );
}
