const escapeHtml = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/img");

  // Text from the CMS: **bold** and line breaks are allowed, everything else is escaped.
  eleventyConfig.addFilter("fmt", (s) =>
    escapeHtml(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\r?\n/g, "<br>")
  );

  // Split a multi-line text field into paragraphs (blank line = new paragraph).
  eleventyConfig.addFilter("paras", (s) =>
    String(s ?? "")
      .split(/\r?\n\s*\r?\n/)
      .map((p) => p.trim())
      .filter(Boolean)
  );

  // The site is served from a sub-folder on GitHub Pages, so all links are relative.
  eleventyConfig.addFilter("rel", (s) => String(s ?? "").replace(/^\/+/, ""));

  // 052-8338125 -> 972528338125
  eleventyConfig.addFilter("intl", (s) => {
    const digits = String(s ?? "").replace(/\D/g, "");
    return digits.startsWith("972") ? digits : "972" + digits.replace(/^0/, "");
  });

  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", output: "_site" },
  };
}
