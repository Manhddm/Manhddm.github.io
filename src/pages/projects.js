import React from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import {PROJECTS} from '@site/src/data/projects';
import styles from './projects.module.css';

function ProjectCard({project}) {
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
            <div className={styles.detailLabel}>Ý tưởng &amp; Bài toán</div>
            <p className={styles.detailText}>{project.problem}</p>
          </div>
        )}
        {project.role && (
          <div>
            <div className={styles.detailLabel}>Vai trò của mình</div>
            <p className={styles.detailText}>{project.role}</p>
          </div>
        )}
      </div>

      {project.metrics?.length > 0 && (
        <div className={styles.metricsBox}>
          <div className={styles.detailLabel}>Kết quả &amp; Số liệu</div>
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
              Chơi thử ↗
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="althruist-btn althruist-btn--outline">
              GitHub ↗
            </a>
          )}
          {project.links.video && (
            <a
              href={project.links.video}
              target="_blank"
              rel="noopener noreferrer"
              className="althruist-btn althruist-btn--outline">
              Video Demo ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <Layout
      title="Dự án Game — Đồng Đức Mạnh"
      description="Tổng hợp các dự án game Unity và công cụ C# của Đồng Đức Mạnh.">
      <main className="container margin-vert--xl" style={{maxWidth: '960px'}}>
        <Heading as="h1" className={styles.pageTitle}>
          Dự án nổi bật
        </Heading>

        {PROJECTS.length > 0 ? (
          <div className={styles.projectsGrid}>
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="althruist-card" style={{padding: '3rem 2rem', textAlign: 'center'}}>
            <p className={styles.emptyTitle}>
              Các dự án cá nhân đang được chọn lọc để công khai
            </p>
            <p className={styles.emptyDesc}>
              Một số dự án hiện chưa tiện chia sẻ công khai mã nguồn hoặc bản dựng. Trong
              lúc mình hoàn thiện phần tổng hợp chi tiết, bạn có thể xem thông tin{' '}
              <strong>2 tựa game đã phát hành trên Google Play</strong> trong phần Kinh nghiệm
              tại trang Giới thiệu (CV), hoặc ghé đọc Blog kỹ thuật nhé.
            </p>
            <div className={styles.emptyActions}>
              <Link to="/about" className="althruist-btn">
                Xem CV &amp; Sản phẩm đã phát hành →
              </Link>
              <Link to="/blog" className="althruist-btn althruist-btn--outline">
                Đọc blog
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
