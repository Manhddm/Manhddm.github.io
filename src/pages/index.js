import React, {useMemo} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {usePluginData} from '@docusaurus/useGlobalData';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PROJECTS} from '@site/src/data/projects';
import styles from './index.module.css';

function formatReadingTime(minutes) {
  if (!minutes || minutes <= 0) return null;
  return `${Math.max(1, Math.round(minutes))} phút đọc`;
}

function useRecentBlogPosts(limit = 6) {
  const pluginData = usePluginData('blog-metadata-global-plugin');
  const rawPosts = pluginData?.posts || [];

  return useMemo(
    () =>
      rawPosts.slice(0, limit).map((post) => ({
        ...post,
        formattedDate: new Date(post.date).toLocaleDateString('vi-VN', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        }),
        readingLabel: formatReadingTime(post.readingTime),
      })),
    [rawPosts, limit],
  );
}

function HeroSection() {
  const pixelAvatarSrc = useBaseUrl('/img/avatar.webp');
  const realAvatarSrc = useBaseUrl('/img/avatar-real.webp');

  return (
    <header className={styles.heroHeader}>
      <div className={styles.heroBackdrop} />
      <div className={styles.headerContent}>
        <div className={styles.heroTextCol}>
          <Heading as="h1" className={styles.greetingTitle}>
            Xin chào, mình là{' '}
            <span className={styles.highlightName}>Đồng Đức Mạnh</span>!
          </Heading>
          <p className={styles.headline}>
            Unity &amp; C# Game Developer — Thiết kế kiến trúc dễ mở rộng, tối ưu từng khung hình
          </p>
          <p className={styles.intro}>
            Mình phát triển game bằng <strong>Unity</strong> và <strong>C#</strong>, đồng thời
            ghi chép lại những kiến thức thực tế về kiến trúc game (Clean Architecture, DI),
            thuật toán và tối ưu hiệu năng.
          </p>
          <div className={styles.buttons}>
            <Link className="althruist-btn" to="/projects">
              Dự án game →
            </Link>
            <Link
              className={clsx('althruist-btn', 'althruist-btn--outline')}
              to="/blog">
              Đọc blog
            </Link>
            <Link
              className={clsx('althruist-btn', 'althruist-btn--outline')}
              to="/about">
              Giới thiệu &amp; CV
            </Link>
          </div>
        </div>

        <div className={styles.heroAvatarWrap}>
          <div className={styles.heroAvatarCard}>
            <div className={styles.heroAvatarInner}>
              <img
                src={pixelAvatarSrc}
                alt="Đồng Đức Mạnh (Pixel Avatar)"
                width={216}
                height={216}
                decoding="async"
                className={clsx(styles.heroAvatar, styles.heroAvatarPixel)}
              />
              <img
                src={realAvatarSrc}
                alt="Đồng Đức Mạnh"
                width={216}
                height={216}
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

function FeaturedProjectsSection({projects}) {
  if (!projects.length) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <Heading as="h2" className={styles.sectionTitle}>
          Dự án nổi bật
        </Heading>
        <p className={styles.sectionSubtitle}>
          Một vài sản phẩm Unity tiêu biểu tập trung vào gameplay mượt và kiến trúc rõ ràng
        </p>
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
                  {project.links?.play ? 'Chơi thử / Xem thêm' : 'Xem chi tiết'}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function RecentPostsSection({posts}) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <Heading as="h2" className={styles.sectionTitle}>
          Bài viết mới nhất
        </Heading>
        <p className={styles.sectionSubtitle}>
          Ghi chép kỹ thuật, Design Patterns và kinh nghiệm làm việc với Unity
        </p>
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
                {index === 0 && <span className={styles.featuredBadge}>Mới nhất</span>}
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
                  Đọc chi tiết
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.viewAllWrap}>
        <Link to="/blog" className="althruist-btn althruist-btn--outline">
          Xem tất cả bài viết →
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const recentPosts = useRecentBlogPosts(6);
  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured).slice(0, 2),
    [],
  );

  return (
    <Layout
      title="Đồng Đức Mạnh — Unity & C# Game Developer"
      description="Blog chia sẻ kiến thức Unity, C#, Game Architecture và Portfolio của Đồng Đức Mạnh.">
      <HeroSection />
      <main>
        <FeaturedProjectsSection projects={featuredProjects} />
        <RecentPostsSection posts={recentPosts} />
      </main>
    </Layout>
  );
}
