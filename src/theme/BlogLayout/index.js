import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import BlogLayout from '@theme-original/BlogLayout';

export default function BlogLayoutWrapper({children, ...props}) {
  const {i18n} = useDocusaurusContext();
  const isEn = i18n.currentLocale === 'en';

  return (
    <BlogLayout {...props}>
      {isEn && (
        <div
          className="althruist-card margin-bottom--lg"
          style={{padding: '1rem 1.35rem'}}>
          <strong>Language note:</strong> The technical deep-dive posts below
          are currently written in Vietnamese. English translations will be
          added progressively, while my{' '}
          <Link to="/about">About &amp; Resume</Link> page is available in
          English.
        </div>
      )}
      {children}
    </BlogLayout>
  );
}
