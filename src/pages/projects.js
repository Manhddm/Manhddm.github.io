import React from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PROJECTS} from '@site/src/data/projects';
import styles from './projects.module.css';

const PROJECTS_COPY = {
  vi: {
    seoTitle: 'Dự án Game — Đồng Đức Mạnh',
    seoDesc: 'Tổng hợp các dự án game Unity và công cụ C# của Đồng Đức Mạnh.',
    pageTitle: 'Dự án nổi bật',
    problemLabel: 'Ý tưởng & Bài toán',
    roleLabel: 'Vai trò của mình',
    metricsLabel: 'Kết quả & Số liệu',
    playBtn: 'Chơi thử ↗',
    githubBtn: 'GitHub ↗',
    videoBtn: 'Video Demo ↗',
    emptyTitle: 'Các dự án cá nhân đang được chọn lọc để công khai',
    emptyDescPrefix:
      'Một số dự án hiện chưa tiện chia sẻ công khai mã nguồn hoặc bản dựng. Trong lúc mình hoàn thiện phần tổng hợp chi tiết, bạn có thể xem thông tin ',
    emptyDescHighlight: '2 tựa game đã phát hành trên Google Play',
    emptyDescSuffix:
      ' trong phần Kinh nghiệm tại trang Giới thiệu (CV), hoặc ghé đọc Blog kỹ thuật nhé.',
    emptyCvBtn: 'Xem CV & Sản phẩm đã phát hành →',
    emptyBlogBtn: 'Đọc blog',
  },
  en: {
    seoTitle: 'Game Projects — Dong Duc Manh',
    seoDesc: 'Unity games and C# tooling case studies by Dong Duc Manh.',
    pageTitle: 'Game Projects',
    problemLabel: 'Concept & Problem',
    roleLabel: 'My Role',
    metricsLabel: 'Results & Metrics',
    playBtn: 'Play / Store ↗',
    githubBtn: 'GitHub ↗',
    videoBtn: 'Video Demo ↗',
    emptyTitle: 'Personal projects are being curated for public release',
    emptyDescPrefix:
      'Some projects are currently kept private or under active polishing. In the meantime, you can check out ',
    emptyDescHighlight: '2 shipped Google Play titles',
    emptyDescSuffix:
      ' under Work Experience on my About & Resume page, or explore my technical notes.',
    emptyCvBtn: 'View Resume & Shipped Games →',
    emptyBlogBtn: 'Read Blog',
  },
};

function ProjectCard({project, copy}) {
  return (
    <article className="althruist-card" style={{padding: '1.75rem'}}>
      {project.image && (
        <div className={styles.thumbWrap}>
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className={styles.thumbImg}
          />
        </div>
      )}

      <div className={styles.metaRow}>
        {project.genre && <span className={styles.genreBadge}>{project.genre}</span>}
        {project.period && <span className={styles.periodText}>{project.period}</span>}
        {project.status && <span className={styles.statusText}>· {project.status}</span>}
      </div>

      <Heading as="h2" className={styles.projectTitle}>
        {project.title}
      </Heading>

      <div className={styles.detailGrid}>
        {project.problem && (
          <div>
            <div className={styles.detailLabel}>{copy.problemLabel}</div>
            <p className={styles.detailText}>{project.problem}</p>
          </div>
        )}
        {project.role && (
          <div>
            <div className={styles.detailLabel}>{copy.roleLabel}</div>
            <p className={styles.detailText}>{project.role}</p>
          </div>
        )}
      </div>

      {project.metrics?.length > 0 && (
        <div className={styles.metricsBox}>
          <div className={styles.detailLabel}>{copy.metricsLabel}</div>
          <ul className={styles.metricsList}>
            {project.metrics.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {project.techStack?.length > 0 && (
        <div className={styles.techRow}>
          {project.techStack.map((tech) => (
            <span key={tech} className="skill-badge">
              {tech}
            </span>
          ))}
        </div>
      )}

      {project.links && (
        <div className={styles.linkRow}>
          {project.links.play && (
            <a
              href={project.links.play}
              target="_blank"
              rel="noopener noreferrer"
              className="althruist-btn">
              {copy.playBtn}
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="althruist-btn althruist-btn--outline">
              {copy.githubBtn}
            </a>
          )}
          {project.links.video && (
            <a
              href={project.links.video}
              target="_blank"
              rel="noopener noreferrer"
              className="althruist-btn althruist-btn--outline">
              {copy.videoBtn}
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function ProjectsPage() {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'en' ? 'en' : 'vi';
  const copy = PROJECTS_COPY[locale];

  return (
    <Layout title={copy.seoTitle} description={copy.seoDesc}>
      <main className="container margin-vert--xl" style={{maxWidth: '960px'}}>
        <Heading as="h1" className={styles.pageTitle}>
          {copy.pageTitle}
        </Heading>

        {PROJECTS.length > 0 ? (
          <div className={styles.projectsGrid}>
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} copy={copy} />
            ))}
          </div>
        ) : (
          <div className="althruist-card" style={{padding: '3rem 2rem', textAlign: 'center'}}>
            <p className={styles.emptyTitle}>{copy.emptyTitle}</p>
            <p className={styles.emptyDesc}>
              {copy.emptyDescPrefix}
              <strong>{copy.emptyDescHighlight}</strong>
              {copy.emptyDescSuffix}
            </p>
            <div className={styles.emptyActions}>
              <Link to="/about" className="althruist-btn">
                {copy.emptyCvBtn}
              </Link>
              <Link to="/blog" className="althruist-btn althruist-btn--outline">
                {copy.emptyBlogBtn}
              </Link>
              <a
                href="https://github.com/Manhddm"
                target="_blank"
                rel="noopener noreferrer"
                className="althruist-btn althruist-btn--outline">
                GitHub (@Manhddm) ↗
              </a>
            </div>
          </div>
        )}
      </main>
    </Layout>
  );
}
