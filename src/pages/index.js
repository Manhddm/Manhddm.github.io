import React, {useMemo} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PROJECTS} from '@site/src/data/projects';
import styles from './index.module.css';

const HOME_COPY = {
  vi: {
    seoTitle: 'Đồng Đức Mạnh — Unity & C# Game Developer',
    seoDesc:
      'Blog chia sẻ kiến thức Unity, C#, Game Architecture và Portfolio của Đồng Đức Mạnh.',
    greetingPrefix: 'Xin chào, mình là ',
    name: 'Đồng Đức Mạnh',
    headline:
      'Unity & C# Game Developer — Thiết kế kiến trúc dễ mở rộng, tối ưu từng khung hình',
    introBefore: 'Mình phát triển game bằng ',
    introMiddle: ' và ',
    introAfter:
      ', đồng thời ghi chép lại những kiến thức thực tế về kiến trúc game (Clean Architecture, DI), thuật toán và tối ưu hiệu năng.',
    ctaProjects: 'Dự án game ↗',
    ctaBlog: 'Đọc blog',
    ctaAbout: 'Giới thiệu & CV',
    featuredTitle: 'Dự án nổi bật',
    featuredSubtitle:
      'Một vài sản phẩm Unity tiêu biểu tập trung vào gameplay mượt và kiến trúc rõ ràng',
    playOrMore: 'Chơi thử / Xem thêm',
    viewDetails: 'Xem chi tiết',
    recentTitle: 'Bài viết mới nhất',
    recentSubtitle:
      'Ghi chép kỹ thuật, Design Patterns và kinh nghiệm làm việc với Unity',
    newestBadge: 'Mới nhất',
    readMore: 'Đọc chi tiết ↗',
    viewAllPosts: 'Xem tất cả bài viết ↗',
    readUnit: 'phút đọc',
  },
  en: {
    seoTitle: 'Dong Duc Manh — Unity & C# Game Developer',
    seoDesc:
      'Unity & C# game engineering notes, Clean Architecture articles, and portfolio of Dong Duc Manh.',
    greetingPrefix: "Hi, I'm ",
    name: 'Dong Duc Manh',
    headline:
      'Unity & C# Game Developer — Scalable game architecture & frame-by-frame optimization',
    introBefore: 'I build games with ',
    introMiddle: ' and ',
    introAfter:
      ', and write practical notes on game architecture (Clean Architecture, DI), algorithms, and performance optimization.',
    ctaProjects: 'Game Projects ↗',
    ctaBlog: 'Read Blog',
    ctaAbout: 'About & Resume',
    featuredTitle: 'Featured Projects',
    featuredSubtitle:
      'Selected Unity games focused on responsive gameplay and clean architecture',
    playOrMore: 'Play / View Details',
    viewDetails: 'View Details',
    recentTitle: 'Latest Articles',
    recentSubtitle:
      'Engineering notes, Design Patterns, and practical Unity lessons (in Vietnamese)',
    newestBadge: 'Latest',
    readMore: 'Read Article ↗',
    viewAllPosts: 'Browse All Posts ↗',
    readUnit: 'min read',
  },
};

function formatReadingTime(minutes, readUnit) {
  if (!minutes || minutes <= 0) return null;
  return `${Math.max(1, Math.round(minutes))} ${readUnit}`;
}

function useRecentBlogPosts(limit = 6, locale = 'vi', readUnit = 'phút đọc') {
  const pluginData = usePluginData('blog-metadata-global-plugin');
  const rawPosts = pluginData?.posts || [];

  return useMemo(
    () =>
      rawPosts.slice(0, limit).map((post) => ({
        ...post,
        formattedDate: new Date(post.date).toLocaleDateString(
          locale === 'en' ? 'en-US' : 'vi-VN',
          {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            timeZone: 'UTC',
          },
        ),
        readingLabel: formatReadingTime(post.readingTime, readUnit),
      })),
    [rawPosts, limit, locale, readUnit],
  );
}

function HeroSection({copy}) {
  const pixelAvatarSrc = useBaseUrl('/img/avatar.webp');
  const realAvatarSrc = useBaseUrl('/img/avatar-real.webp');

  return (
    <header className={styles.heroHeader}>
      <div className={styles.heroBackdrop} />
      <div className={styles.headerContent}>
        <div className={styles.heroTextCol}>
          <Heading as="h1" className={styles.greetingTitle}>
            {copy.greetingPrefix}
            <span className={styles.highlightName}>{copy.name}</span>.
          </Heading>
          <p className={styles.headline}>{copy.headline}</p>
          <p className={styles.intro}>
            {copy.introBefore}
            <strong>Unity</strong>
            {copy.introMiddle}
            <strong>C#</strong>
            {copy.introAfter}
          </p>
          <div className={styles.buttons}>
            <Link className="althruist-btn" to="/projects">
              {copy.ctaProjects}
            </Link>
            <Link
              className={clsx('althruist-btn', 'althruist-btn--outline')}
              to="/blog">
              {copy.ctaBlog}
            </Link>
            <Link
              className={clsx('althruist-btn', 'althruist-btn--outline')}
              to="/about">
              {copy.ctaAbout}
            </Link>
          </div>
        </div>

        <div className={styles.heroAvatarWrap}>
          <div className={styles.heroAvatarGlow} />
          <div className={styles.heroAvatarCard}>
            <div className={styles.heroAvatarInner}>
              <img
                src={pixelAvatarSrc}
                alt={`${copy.name} (Pixel Avatar)`}
                width={236}
                height={236}
                decoding="async"
                className={clsx(styles.heroAvatar, styles.heroAvatarPixel)}
              />
              <img
                src={realAvatarSrc}
                alt={copy.name}
                width={236}
                height={236}
                decoding="async"
                className={clsx(styles.heroAvatar, styles.heroAvatarReal)}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function FeaturedProjectsSection({projects, copy}) {
  if (!projects.length) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <Heading as="h2" className={styles.sectionTitle}>
          {copy.featuredTitle}
        </Heading>
        <p className={styles.sectionSubtitle}>{copy.featuredSubtitle}</p>
      </div>

      <div className={styles.featuredGrid}>
        {projects.map((project) => (
          <article key={project.id} className={styles.projectMiniCard}>
            {project.image && (
              <div className={styles.projectThumbWrap}>
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className={styles.projectThumb}
                />
              </div>
            )}
            <div className={styles.projectMiniBody}>
              <div className={styles.postTopRow}>
                <span className={styles.postDate}>{project.genre}</span>
                {project.period && (
                  <span className={styles.readingBadge}>{project.period}</span>
                )}
              </div>
              <Heading as="h3" className={styles.cardTitle}>
                <Link to="/projects">{project.title}</Link>
              </Heading>
              <p className={styles.cardDesc}>{project.problem}</p>
              <div className={styles.tagList}>
                {project.techStack?.slice(0, 4).map((tech) => (
                  <span key={tech} className="skill-badge">
                    {tech}
                  </span>
                ))}
              </div>
              <div className={styles.cardFooter}>
                <Link
                  to={project.links?.play || '/projects'}
                  className={styles.readMoreBtn}>
                  {project.links?.play ? copy.playOrMore : copy.viewDetails}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function RecentPostsSection({posts, copy}) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <Heading as="h2" className={styles.sectionTitle}>
          {copy.recentTitle}
        </Heading>
        <p className={styles.sectionSubtitle}>{copy.recentSubtitle}</p>
      </div>

      <div className={styles.flexCards}>
        {posts.map((post, index) => (
          <article key={post.permalink} className={styles.postCard}>
            <div>
              <div className={styles.postTopRow}>
                <div className={styles.postMetaGroup}>
                  <span className={styles.postDate}>{post.formattedDate}</span>
                  {post.readingLabel && (
                    <span className={styles.readingBadge}>· {post.readingLabel}</span>
                  )}
                </div>
                {index === 0 && (
                  <span className={styles.featuredBadge}>{copy.newestBadge}</span>
                )}
              </div>

              <Heading as="h3" className={styles.cardTitle}>
                <Link to={post.permalink}>{post.title}</Link>
              </Heading>

              <p className={styles.cardDesc}>{post.description}</p>
            </div>

            <div>
              <div className={styles.tagList}>
                {post.tags.map((tag) => (
                  <Link
                    key={tag.permalink || tag.label}
                    to={tag.permalink}
                    className="skill-badge skill-badge--link">
                    #{tag.label}
                  </Link>
                ))}
              </div>

              <div className={styles.cardFooter}>
                <Link to={post.permalink} className={styles.readMoreBtn}>
                  {copy.readMore}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.viewAllWrap}>
        <Link to="/blog" className="althruist-btn althruist-btn--outline">
          {copy.viewAllPosts}
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'en' ? 'en' : 'vi';
  const copy = HOME_COPY[locale];

  const recentPosts = useRecentBlogPosts(6, locale, copy.readUnit);
  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured).slice(0, 2),
    [],
  );

  return (
    <Layout title={copy.seoTitle} description={copy.seoDesc}>
      <HeroSection copy={copy} />
      <main>
        <FeaturedProjectsSection projects={featuredProjects} copy={copy} />
        <RecentPostsSection posts={recentPosts} copy={copy} />
      </main>
    </Layout>
  );
}
