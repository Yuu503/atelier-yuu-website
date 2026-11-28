import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import type {Props} from '@theme/BlogPostItem/Header/Title';

const dateFormatter = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export default function BlogPostItemHeaderTitle({className}: Props) {
  const {metadata, isBlogPostPage} = useBlogPost();
  const TitleHeading = isBlogPostPage ? 'h1' : 'h2';

  return (
    <TitleHeading className={className}>
      {dateFormatter.format(new Date(metadata.date))}
    </TitleHeading>
  );
}
