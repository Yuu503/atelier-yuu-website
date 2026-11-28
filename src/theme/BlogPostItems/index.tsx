import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {BlogPostProvider} from '@docusaurus/plugin-content-blog/client';
import Heading from '@theme/Heading';
import BlogPostItem from '@theme/BlogPostItem';
import type {Props} from '@theme/BlogPostItems';

export default function BlogPostItems({
  items,
  component: BlogPostItemComponent = BlogPostItem,
}: Props): ReactNode {
  if (items.length === 0) {
    return (
      <section className="container margin-vert--lg" aria-labelledby="activity-empty-heading">
        <Heading as="h1" id="activity-empty-heading">Activity Log</Heading>
        <p>現在、掲載中の活動記録はありません。記録は任意で、何もない日には投稿しません。</p>
        <Link to="/docs/activity-log">Activity Log の方針を読む</Link>
      </section>
    );
  }

  return (
    <>
      {items.map(({content: BlogPostContent}) => (
        <BlogPostProvider key={BlogPostContent.metadata.permalink} content={BlogPostContent}>
          <BlogPostItemComponent>
            <BlogPostContent />
          </BlogPostItemComponent>
        </BlogPostProvider>
      ))}
    </>
  );
}
