import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';
import {latestActivityUrl, recentActivities} from '../generated/activity-log';

const destinations = [
  {
    title: 'Philosophy',
    description: '活動で大切にしている考え方。',
    to: '/docs/philosophy',
    icon: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z"/></>,
  },
  {
    title: 'Methodology',
    description: '個人の開発・運用で試している方法。',
    to: '/docs/methodology',
    icon: <><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M12 7.5v4m0 0H6v4m6-4h6v4"/></>,
  },
  {
    title: 'Research',
    description: '技術調査・検証・実践の記録。',
    to: '/docs/research',
    icon: <><path d="M9 3h6m-5 0v6L5.5 20h13L14 9V3M8 15h8m-9.2 2h10.4"/></>,
  },
  {
    title: 'Activity Log',
    description: '公開できる活動を月ごとに記録。',
    to: '/docs/activity-log',
    icon: <><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4m9-4v4M4 9h16m-12 4h2m3 0h2m-7 4h2m3 0h2"/></>,
  },
  {
    title: 'About',
    description: 'プロフィールや活動背景。',
    to: '/docs/about',
    icon: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
  },
];

function CategoryIcon({children}: {children: ReactNode}): ReactNode {
  return (
    <span className={styles.iconWrap} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </span>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="Home" description="人間とAIの協働を探求する個人工房、Atelier Yuuの活動を紹介します。">
      <header className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.brandCard} aria-label="Atelier Yuu、atelier-yuu.dev">
            <p className={styles.brandName}>Atelier Yuu</p>
            <span>atelier-yuu.dev</span>
          </div>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>FOR A BETTER FUTURE.</p>
            <Heading as="h1">Atelier Yuu</Heading>
            <p className={styles.lead}>人間とAIの協働を探求する個人工房</p>
            <p className={styles.supporting}>AI技術の研究、方法論、実践から得られた知見を公開します。</p>
            <div className={styles.heroActions}>
              <Link className="button button--primary" to="/docs/overview">Overview</Link>
              <Link className="button button--outline" to="/docs/site-guide">Site Guide</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        <section className={styles.section} aria-labelledby="contents-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>EXPLORE</p>
              <Heading as="h2" id="contents-heading">コンテンツ</Heading>
            </div>
            <Link to="/docs/site-guide">目的から探す →</Link>
          </div>
          <div className={styles.cardGrid}>
            {destinations.map((item) => (
              <Link className={styles.card} to={item.to} key={item.title}>
                <CategoryIcon>{item.icon}</CategoryIcon>
                <Heading as="h3">{item.title}</Heading>
                <p>{item.description}</p>
              </Link>
            ))}
            <Link className={`${styles.card} ${styles.guideCard}`} to="/docs/site-guide">
              <CategoryIcon><><path d="M3 6.5c3.2-1.4 6.1-1.2 9 .5 2.9-1.7 5.8-1.9 9-.5v12c-3.2-1.4-6.1-1.2-9 .5-2.9-1.7-5.8-1.9-9-.5z"/><path d="M12 7v12"/></></CategoryIcon>
              <Heading as="h3">Site Guide</Heading>
              <p>目的に合わせたページ案内。</p>
            </Link>
          </div>
        </section>

        <section className={styles.activity} aria-labelledby="activity-heading">
          <div>
            <p className={styles.eyebrow}>RECENT ACTIVITY</p>
            <Heading as="h2" id="activity-heading">最近の活動</Heading>
            {recentActivities.length > 0 ? (
              <ul>
                {recentActivities.map((item) => (
                  <li key={item.date}>
                    <time dateTime={item.date}>
                      {new Intl.DateTimeFormat('ja-JP', {
                        timeZone: 'Asia/Tokyo',
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                      }).format(new Date(item.date))}
                    </time>{' '}
                    <Link to={item.href}>{item.summary}</Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p>現在、掲載中の活動記録はありません。記録は任意で、何もない日には投稿しません。</p>
            )}
          </div>
          <Link className="button button--outline" to={latestActivityUrl}>Activity Log を見る</Link>
        </section>
      </main>
    </Layout>
  );
}
