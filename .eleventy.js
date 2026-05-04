module.exports = function (eleventyConfig) {
  // Pass through static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/fonts");

  // Watch CSS for changes during dev
  eleventyConfig.addWatchTarget("src/css/");

  // Collections for CMS content (Stage 3)
  // eleventyConfig.addCollection("dailies", function (collectionApi) {
  //   return collectionApi.getFilteredByGlob("src/dailies/*.md").reverse();
  // });
  // eleventyConfig.addCollection("craft", function (collectionApi) {
  //   return collectionApi.getFilteredByGlob("src/craft/*.md").reverse();
  // });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
