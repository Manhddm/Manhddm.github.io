import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {CV_CONTENT, CV_SHARED} from '@site/src/data/cv';
import styles from './about.module.css';

export default function AboutPage() {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'en' ? 'en' : 'vi';
  const cv = CV_CONTENT[locale];

  const [copied, setCopied] = useState(false);
  const avatarSrc = useBaseUrl('/img/avatar-real.webp');
  const cvPdfUrl = useBaseUrl(CV_SHARED.pdfPath);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CV_SHARED.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CV_SHARED.email}`;
    }
  };

  return (
    <Layout title={cv.seoTitle} description={cv.seoDescription}>
      <main className="container margin-vert--xl" style={{maxWidth: '980px'}}>
        <Heading as="h1" className={styles.pageTitle}>
          {cv.pageTitle}
        </Heading>

        <div className={styles.stack}>
          {/* Khối Hồ sơ & Liên hệ trực tiếp */}
          <section className={`althruist-card ${styles.profileCard}`}>
            <div className="row" style={{alignItems: 'center'}}>
              <div
                className="col col--4"
                style={{textAlign: 'center', marginBottom: '1.25rem'}}>
                <div className={styles.avatarFrame}>
                  <img
                    src={avatarSrc}
                    alt={CV_SHARED.name}
                    width={155}
                    height={155}
                    decoding="async"
                    className={styles.avatarImg}
                  />
                </div>
              </div>

              <div className="col col--8">
                <div className={styles.metaBadges}>
                  <span className={styles.rolePill}>{cv.roleTitle}</span>
                  <span className={styles.locationPill}>{cv.location}</span>
                </div>

                <p className={styles.leadText}>
                  <strong>{cv.introPrimary}</strong>
                </p>
                <p className={styles.subText}>{cv.introSecondary}</p>

                <div className={styles.contactBox}>
                  <a href={`mailto:${CV_SHARED.email}`} className={styles.emailLink}>
                    {CV_SHARED.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={styles.copyBtn}>
                    {copied ? `✓ ${cv.buttons.copiedEmail}` : cv.buttons.copyEmail}
                  </button>
                </div>

                <div className={styles.actionRow}>
                  <a
                    href={cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={CV_SHARED.pdfDownloadName}
                    className="althruist-btn">
                    {cv.buttons.downloadCv}
                  </a>
                  <a
                    href={CV_SHARED.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="althruist-btn althruist-btn--outline">
                    GitHub ↗
                  </a>
                  <a
                    href={CV_SHARED.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="althruist-btn althruist-btn--outline">
                    LinkedIn ↗
                  </a>
                  <Link to="/blog" className="althruist-btn althruist-btn--outline">
                    {cv.buttons.readBlog}
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Khối Kinh nghiệm làm việc */}
          <section className={`althruist-card ${styles.sectionCard}`}>
            <Heading as="h2" className={styles.sectionHeading}>
              {cv.sections.experience}
            </Heading>

            {cv.experience.map((exp) => (
              <div key={`${exp.company}-${exp.period}`}>
                <div className={styles.expHeader}>
                  <div className={styles.companyName}>
                    {exp.company} — <span>{exp.role}</span>
                  </div>
                  <div className={styles.periodBadge}>{exp.period}</div>
                </div>

                <div className={styles.productGrid}>
                  {exp.products.map((product) => (
                    <div key={product.name} className={styles.productBox}>
                      <div>
                        <Heading as="h3" className={styles.productTitle}>
                          {product.name}
                        </Heading>
                        <ul className={styles.bulletList}>
                          {product.responsibilities.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <a
                        href={product.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.storeLink}>
                        {cv.sections.viewOnPlayStore}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Khối Học vấn & Giải thưởng */}
          <div className={styles.twoColGrid}>
            <section className={`althruist-card ${styles.sectionCard}`}>
              <Heading as="h2" className={styles.sectionHeading}>
                {cv.sections.education}
              </Heading>
              <div className={styles.eduSchool}>{cv.education.school}</div>
              <div className={styles.periodBadge} style={{marginBottom: '0.65rem'}}>
                {cv.education.period}
              </div>
              <p className={styles.eduMeta}>{cv.education.degree}</p>
              <p className={styles.eduGpa}>{cv.education.gpa}</p>
            </section>

            <section className={`althruist-card ${styles.sectionCard}`}>
              <Heading as="h2" className={styles.sectionHeading}>
                {cv.sections.awards}
              </Heading>
              <ul className={styles.awardList}>
                {cv.awards.map((award) => (
                  <li key={`${award.title}-${award.year}`} className={styles.awardItem}>
                    <span>{award.title}</span>
                    <span className={styles.awardYear}>{award.year}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Khối Kỹ năng chuyên môn */}
          <section className={`althruist-card ${styles.sectionCard}`}>
            <Heading as="h2" className={styles.sectionHeading}>
              {cv.sections.skills}
            </Heading>
            <div className={styles.skillsGrid}>
              {cv.skillGroups.map((group) => (
                <div key={group.title} className={styles.skillGroupBox}>
                  <Heading as="h3" className={styles.skillGroupTitle}>
                    {group.title}
                  </Heading>
                  <div className={styles.skillBadges}>
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
