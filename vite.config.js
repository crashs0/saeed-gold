import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { getPage, sitePaths, siteUrl } from "./src/site.js";

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function localizePage(template, path) {
  const page = getPage(path);
  let html = template
    .replace(
      '<html lang="ar" dir="rtl">',
      `<html lang="${page.language}" dir="${page.arabic ? "rtl" : "ltr"}">`,
    )
    .replace(
      /<title>[^<]*<\/title>/,
      () => `<title>${escapeHtml(page.title)}</title>`,
    )
    .replace(
      /<noscript>[\s\S]*?<\/noscript>/,
      () =>
        `<noscript><p>${escapeHtml(page.description)}</p><a href="${page.galleryUrl}">${page.arabic ? "معرض الصور" : "Gallery"}</a></noscript>`,
    );
  const metadata = {
    'name="description"': page.description,
    'property="og:title"': page.title,
    'property="og:description"': page.description,
    'property="og:url"': siteUrl + page.path,
    'property="og:image"': siteUrl + page.socialImage,
    'rel="canonical"': siteUrl + page.path,
    'hreflang="ar"': siteUrl + page.arabicPath,
    'hreflang="en"': siteUrl + page.englishPath,
    'hreflang="x-default"': siteUrl + page.arabicPath,
  };
  for (const [attribute, value] of Object.entries(metadata)) {
    html = html.replace(
      new RegExp(`(${attribute}\\s+(?:href|content)=")[^"]*"`),
      (_, start) => `${start}${escapeHtml(value)}"`,
    );
  }
  return html;
}

function staticRoutes() {
  return {
    name: "saeed-gold-static-routes",
    // Each deep link resolves directly on a static host.
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const root = bundle["index.html"];
        if (!root || root.type !== "asset" || typeof root.source !== "string") {
          this.error(
            "Expected Vite to emit index.html before generating localized pages.",
          );
        }
        for (const path of sitePaths) {
          if (path === "/") continue;
          this.emitFile({
            type: "asset",
            fileName: `${path.slice(1)}index.html`,
            source: localizePage(root.source, path),
          });
        }
        const urls = sitePaths
          .map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`)
          .join("\n");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRoutes()],
});
