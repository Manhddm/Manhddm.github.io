import React, {useMemo} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import {usePluginData} from '@docusaurus/useGlobalData';
import styles from './styles.module.css';

export default function SeriesBox() {
  const {metadata} = useBlogPost();
  const {i18n} = useDocusaurusContext();
  const isEn = i18n.currentLocale === 'en';
  const pluginData = usePluginData('blog-metadata-global-plugin');

  const seriesName = metadata?.frontMatter?.series;
  const currentPermalink = metadata?.permalink;

  const seriesPosts = useMemo(() => {
    if (!seriesName || !pluginData?.posts) return [];
    return pluginData.posts
      .filter((p) => p.series === seriesName)
      .sort((a, b) => {
        const oa = a.seriesOrder ?? Number.MAX_SAFE_INTEGER;
        const ob = b.seriesOrder ?? Number.MAX_SAFE_INTEGER;
        if (oa !== ob) return oa - ob;
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });
  }, [seriesName, pluginData]);

  if (!seriesName || seriesPosts.length < 2) return null;

  return (
    <aside className={`althruist-card margin-top--lg ${styles.seriesBox}`}>
      <div className={styles.seriesHeader}>
        <span className={styles.seriesLabel}>
          {isEn ? 'Article Series' : 'Chuỗi bài viết'}
        </span>
        <strong className={styles.seriesTitle}>{seriesName}</strong>
      </div>

      <ol className={styles.seriesList}>
        {seriesPosts.map((post, idx) => {
          const isCurrent = post.permalink === currentPermalink;
          return (
            <li
              key={post.permalink}
              className={isCurrent ? styles.seriesItemCurrent : styles.seriesItem}>
              <span className={styles.partNum}>
                {isEn ? `Part ${idx + 1}:` : `Phần ${idx + 1}:`}
              </span>{' '}
              {isCurrent ? (
                <span className={styles.currentTitle}>
                  {post.title} ({isEn ? 'Reading' : 'Đang đọc'})
                </span>
              ) : (
                <Link to={post.permalink} className={styles.seriesLink}>
                  {post.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
