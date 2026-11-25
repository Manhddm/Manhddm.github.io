import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import BlogSidebar from '@theme/BlogSidebar';

export default function BlogLayout(props) {
  const {sidebar, toc, children, ...layoutProps} = props;
  const {i18n} = useDocusaurusContext();
  const hasSidebar = sidebar && sidebar.items.length > 0;
  const isEn = i18n.currentLocale === 'en';

  return (
    <Layout {...layoutProps}>
      <div className="container margin-vert--lg">
        <div className="row">
          <BlogSidebar sidebar={sidebar} />
          <main
            className={clsx('col', {
              'col--7': hasSidebar,
              'col--9 col--offset-1': !hasSidebar,
            })}>
            {isEn && (
              <div
                className="althruist-card margin-bottom--lg"
                style={{padding: '1rem 1.35rem'}}>
                <strong>Language note:</strong> The technical deep-dive posts
                below are currently written in Vietnamese. English translations
                will be added progressively, while my{' '}
                <Link to="/about">About &amp; Resume</Link> page is available in
                English.
              </div>
            )}
            {children}
          </main>
          {toc && <div className="col col--2">{toc}</div>}
        </div>
      </div>
    </Layout>
  );
}
