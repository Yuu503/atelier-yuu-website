import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {BlogPostProvider} from '@docusaurus/plugin-content-blog/client';
import Heading from '@theme/Heading';
import TagsListInline from '@theme/TagsListInline';
import type {Props} from '@theme/BlogPostItems';
import styles from './styles.module.css';

const dateFormatter = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export default function BlogPostItems({
  items,
}: Props): ReactNode {
  if (items.length === 0) {
    return (
      <section className={styles.activityLog} aria-labelledby="activity-heading">
        <Heading as="h1" id="activity-heading">Activity Log</Heading>
        <p>現在、掲載中の活動記録はありません。記録は任意で、何もない日には投稿しません。</p>
        <Link to="/docs/activity-log">Activity Log の記録規約を読む</Link>
      </section>
    );
  }

  return (
    <section className={styles.activityLog} aria-labelledby="activity-heading">
      <Heading as="h1" id="activity-heading">Activity Log</Heading>
      {items.map(({content: BlogPostContent}) => (
        <BlogPostProvider key={BlogPostContent.metadata.permalink} content={BlogPostContent}>
          <article className={styles.entry}>
            <Heading as="h2" className={styles.entryDate}>
              <time dateTime={BlogPostContent.metadata.date}>
                {dateFormatter.format(new Date(BlogPostContent.metadata.date))}
              </time>
            </Heading>
            <div className={styles.notes}>
              <BlogPostContent />
            </div>
            {BlogPostContent.metadata.tags.length > 0 && (
              <div className={styles.tags}>
                <TagsListInline tags={BlogPostContent.metadata.tags} />
              </div>
            )}
          </article>
        </BlogPostProvider>
      ))}
    </section>
  );
}
