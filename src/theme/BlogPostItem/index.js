import React from 'react';
import BlogPostItem from '@theme-original/BlogPostItem';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import SeriesBox from '@site/src/components/SeriesBox';
import RelatedPosts from '@site/src/components/RelatedPosts';
import GiscusComments from '@site/src/components/GiscusComments';

export default function BlogPostItemWrapper(props) {
  const {isBlogPostPage} = useBlogPost();
  return (
    <>
      <BlogPostItem {...props} />
      {isBlogPostPage && (
        <>
          <SeriesBox />
          <RelatedPosts />
          <GiscusComments />
        </>
      )}
    </>
  );
}
