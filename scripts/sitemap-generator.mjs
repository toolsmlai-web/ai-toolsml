const BASE_URL = "https://toolsml.com";

const STATIC_PATHS = [
  "/",
  "/browse",
  "/categories",
  "/about",
  "/blog",
  "/tutorials",
  "/submit",
  "/contact",
  "/api-docs",
  "/changelog",
  "/advertise",
  "/other-ai-tools",
  "/site-map",
  "/privacy",
  "/terms",
];

const escapeXml = (value) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  })[character]);

const toUrlSet = (paths, baseUrl) => {
  const uniquePaths = new Set(paths);
  if (uniquePaths.size !== paths.length) {
    throw new Error("Sitemap contains duplicate page paths");
  }

  const urls = paths.map((path) => `  <url><loc>${escapeXml(`${baseUrl}${path}`)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
};

export function generateSitemaps(tools, baseUrl = BASE_URL) {
  if (!Array.isArray(tools)) {
    throw new TypeError("Expected tools to be an array");
  }

  for (const tool of tools) {
    if (!tool || typeof tool.id !== "string" || !tool.id || typeof tool.category !== "string" || !tool.category) {
      throw new TypeError("Every sitemap tool must have a non-empty id and category");
    }
  }

  const toolIds = tools.map((tool) => tool.id);
  if (new Set(toolIds).size !== toolIds.length) {
    throw new Error("Sitemap contains duplicate tool ids");
  }

  const categories = [...new Set(tools.map((tool) => tool.category))].sort();
  const files = new Map();
  files.set("sitemap.xml", toUrlSet(STATIC_PATHS, baseUrl));

  for (const category of categories) {
    const categoryPath = `/category/${encodeURIComponent(category)}`;
    const toolPaths = tools
      .filter((tool) => tool.category === category)
      .map((tool) => `/tool/${encodeURIComponent(tool.id)}`);
    files.set(
      `sitemap-${encodeURIComponent(category)}.xml`,
      toUrlSet([categoryPath, ...toolPaths], baseUrl),
    );
  }

  const sitemapEntries = [...files.keys()]
    .map((file) => `  <sitemap><loc>${escapeXml(`${baseUrl}/${file}`)}</loc></sitemap>`)
    .join("\n");
  files.set(
    "sitemap-index.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</sitemapindex>\n`,
  );

  return files;
}
