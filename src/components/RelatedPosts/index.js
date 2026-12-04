import React, {useMemo} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import {usePluginData} from '@docusaurus/useGlobalData';
import styles from './styles.module.css';

export default function RelatedPosts() {
  const {metadata} = useBlogPost();
  const {i18n} = useDocusaurusContext();
  const isEn = i18n.currentLocale === 'en';
  const pluginData = usePluginData('blog-metadata-global-plugin');

  const currentPermalink = metadata?.permalink;
  const currentTags = metadata?.tags || [];

  const related = useMemo(() => {
    const allPosts = pluginData?.posts || [];
    const currentTagSet = new Set(currentTags.map((t) => t.label));

    return allPosts
      .filter((p) => p.permalink !== currentPermalink)
      .map((p) => {
        const overlap = (p.tags || []).filter((t) =>
          currentTagSet.has(t.label),
        ).length;
        return {...p, overlap};
      })
      .filter((p) => p.overlap > 0)
      .sort((a, b) => {
        if (b.overlap !== a.overlap) return b.overlap - a.overlap;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      })
      .slice(0, 3);
  }, [pluginData, currentPermalink, currentTags]);

  if (!related.length) return null;

  return (
    <section className={`althruist-card margin-top--lg ${styles.relatedBox}`}>
      <h3 className={styles.heading}>
        {isEn ? 'Related Articles' : 'Bài viết liên quan'}
      </h3>

      <div className={styles.grid}>
        {related.map((post) => {
          const formattedDate = new Date(post.date).toLocaleDateString(
            isEn ? 'en-US' : 'vi-VN',
            {day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC'},
          );
          const minutes = post.readingTime
            ? Math.max(1, Math.round(post.readingTime))
            : null;
          return (
            <Link
              key={post.permalink}
              to={post.permalink}
              className={styles.itemCard}>
              <div className={styles.meta}>
                {formattedDate}
                {minutes
                  ? ` · ${minutes} ${isEn ? 'min read' : 'phút đọc'}`
                  : ''}
              </div>
              <div className={styles.title}>{post.title}</div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
