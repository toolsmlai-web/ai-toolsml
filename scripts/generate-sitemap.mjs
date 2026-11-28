import { mkdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createServer } from "vite";
import { generateSitemaps } from "./sitemap-generator.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDirectory = path.join(projectRoot, "public");
const vite = await createServer({
  root: projectRoot,
  configFile: path.join(projectRoot, "vite.config.ts"),
  mode: "production",
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});

try {
  const { tools } = await vite.ssrLoadModule("/src/data/tools.ts");
  const sitemaps = generateSitemaps(tools);
  await mkdir(publicDirectory, { recursive: true });

  for (const [fileName, content] of sitemaps) {
    await writeFile(path.join(publicDirectory, fileName), content, "utf8");
  }

  for (const fileName of ["sitemap-images.xml", "sitemap-news.xml", "sitemap-video.xml"]) {
    if (!sitemaps.has(fileName)) {
      await rm(path.join(publicDirectory, fileName), { force: true });
    }
  }
} finally {
  await vite.close();
}
