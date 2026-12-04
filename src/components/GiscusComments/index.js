import React from 'react';
import Giscus from '@giscus/react';
import {useLocation} from '@docusaurus/router';
import {useColorMode} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function GiscusComments() {
  const {colorMode} = useColorMode();
  const {siteConfig, i18n} = useDocusaurusContext();
  const {pathname} = useLocation();
  const giscusConfig = siteConfig.themeConfig?.giscus;

  // Bỏ tiền tố /en và dấu / đầu-cuối để bản vi & en dùng chung một GitHub Discussion
  // (khớp với định dạng term cũ của mapping="pathname", VD: "blog/unitask-coroutine")
  const discussionTerm =
    pathname.replace(/^\/en(?=\/|$)/, '').replace(/^\/|\/$/g, '') || 'index';

  return (
    <div className="althruist-card margin-top--xl" style={{padding: '1.75rem'}}>
      <Giscus
        id="comments"
        repo={giscusConfig?.repo || 'Manhddm/manhddm.github.io'}
        repoId={giscusConfig?.repoId || 'R_kgDOVsCsrA'}
        category={giscusConfig?.category || 'General'}
        categoryId={giscusConfig?.categoryId || 'DIC_kwDOVsCsrM4DK_Cj'}
        mapping="specific"
        term={discussionTerm}
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme={colorMode === 'dark' ? 'dark_dimmed' : 'light'}
        lang={i18n.currentLocale === 'en' ? 'en' : 'vi'}
        loading="lazy"
      />
    </div>
  );
}
