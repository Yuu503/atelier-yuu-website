import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';
import activitySidebar from '~blog/default/blog-post-list-prop-default.json';

const recentActivities = activitySidebar.items
  .filter((item) => !item.unlisted)
  .slice(0, 3);

const destinations = [
  {title: 'About', description: '自己紹介と、いま公開できるプロフィール。', to: '/docs/about'},
  {title: 'Philosophy', description: '記録や学びを続けるうえで大切にしたいこと。', to: '/docs/philosophy'},
  {title: 'Methodology', description: '個人の開発や運用で試している進め方。', to: '/docs/methodology'},
  {title: 'Environment', description: 'このサイトと活動を支える技術・環境。', to: '/docs/environment'},
];

export default function Home(): ReactNode {
  return (
    <Layout title="Home" description="Yuu503の考え、方法、公開できる活動を記録する個人サイトです。">
      <header className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>PERSONAL NOTES & ACTIVITIES</p>
          <Heading as="h1">Atelier Yuu</Heading>
          <p className={styles.lead}>
            個人として考えていること、試していること、公開できる活動を記録する場所です。
          </p>
          <p className={styles.supporting}>
            面談やコミュニティでの自己紹介に。自分自身の学びを振り返る手がかりに。
          </p>
          <Link className="button button--primary button--lg" to="/docs/about">About を読む</Link>
        </div>
      </header>

      <main className="container">
        <section className={styles.section} aria-labelledby="contents-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>EXPLORE</p>
              <Heading as="h2" id="contents-heading">このサイトについて</Heading>
            </div>
            <Link to="/docs/site-policy">運営方針</Link>
          </div>
          <div className={styles.cardGrid}>
            {destinations.map((item) => (
              <Link className={styles.card} to={item.to} key={item.title}>
                <Heading as="h3">{item.title}</Heading>
                <p>{item.description}</p>
                <span aria-hidden="true">読む →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.activity} aria-labelledby="activity-heading">
          <div>
            <p className={styles.eyebrow}>RECENT ACTIVITY</p>
            <Heading as="h2" id="activity-heading">最近の活動</Heading>
            {recentActivities.length > 0 ? (
              <ul>
                {recentActivities.map((item) => (
                  <li key={item.permalink}>
                    <time dateTime={new Date(item.date).toISOString()}>
                      {new Intl.DateTimeFormat('ja-JP', {
                        timeZone: 'Asia/Tokyo',
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                      }).format(new Date(item.date))}
                    </time>{' '}
                    <Link to={item.permalink}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p>現在、掲載中の活動記録はありません。記録は任意で、何もない日には投稿しません。</p>
            )}
          </div>
          <Link className="button button--outline" to="/blog">Activity Log を見る</Link>
        </section>
      </main>
    </Layout>
  );
}
