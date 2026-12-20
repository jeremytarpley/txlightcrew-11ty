module.exports = function(eleventyConfig) {
  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");
  // Homepage hero video (only the compressed file; the original stays out of the build)
  eleventyConfig.addPassthroughCopy("src/video/hero.mp4");
  // GitHub Pages: serve the build as-is (no Jekyll processing)
  eleventyConfig.addPassthroughCopy("src/.nojekyll");
  // Cloudflare Pages: response headers (other hosts ignore this file)
  eleventyConfig.addPassthroughCopy("src/_headers");
  // Cloudflare Pages: real 301 redirects (other hosts ignore this file)
  eleventyConfig.addPassthroughCopy("src/_redirects");

  // Every page's date (used for <lastmod> in sitemap.xml) comes from its
  // last git commit. Builds need full git history (not a shallow clone).
  eleventyConfig.addGlobalData("date", "git Last Modified");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts"
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
