/**
 * Plugin nhẹ gom metadata các bài blog khi build để Trang chủ, SeriesBox và RelatedPosts
 * không cần dùng require.context() đóng gói toàn bộ nội dung MDX vào bundle JS.
 */
module.exports = function blogMetadataPlugin() {
  return {
    name: 'blog-metadata-global-plugin',
    async allContentLoaded({allContent, actions}) {
      const blogPluginContent =
        allContent?.['docusaurus-plugin-content-blog']?.default;
      const rawPosts = blogPluginContent?.blogPosts || [];

      const posts = rawPosts
        .filter((post) => !post.metadata?.unlisted)
        .map((post) => {
          const {metadata} = post;
          const frontMatter = metadata?.frontMatter || {};
          return {
            title: metadata.title,
            permalink: metadata.permalink,
            date: metadata.date,
            readingTime: metadata.readingTime || 0,
            description: metadata.description || '',
            tags: (metadata.tags || []).map((tag) => ({
              label: tag.label,
              permalink: tag.permalink,
            })),
            series: frontMatter.series || null,
            seriesOrder:
              typeof frontMatter.seriesOrder === 'number'
                ? frontMatter.seriesOrder
                : null,
          };
        })
        .sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );

      actions.setGlobalData({posts});
    },
  };
};
