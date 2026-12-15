import { FONT_PRELOADS } from "../src/constants/fonts.js";
import {
  PREFERS_DARK_QUERY,
  THEME_ATTRIBUTE,
  THEME_STORAGE_KEY,
} from "../src/constants/theme.js";
import { features } from "../src/config/features.js";

const meta = (attrs) => ({ tag: "meta", attrs, injectTo: "head" });
const link = (attrs) => ({ tag: "link", attrs, injectTo: "head" });

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t!=="light"&&t!=="dark"){t=matchMedia(${JSON.stringify(
  PREFERS_DARK_QUERY,
)}).matches?"dark":"light"}document.documentElement.setAttribute(${JSON.stringify(
  THEME_ATTRIBUTE,
)},t)}catch(e){}})();`;

function personSchema(site) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.author,
    jobTitle: site.jobTitle,
    url: site.url,
    sameAs: site.sameAs,
  });
}

/** Injects every head tag from the site config and emits robots.txt and sitemap.xml. */
export function sitePlugin(site) {
  return {
    name: "site-meta",
    transformIndexHtml(html) {
      const tags = [
        { tag: "title", children: site.title, injectTo: "head" },
        meta({ name: "description", content: site.description }),
        meta({ name: "author", content: site.author }),
        link({ rel: "canonical", href: `${site.url}/` }),
        link({ rel: "icon", href: site.faviconPath, type: "image/svg+xml" }),
        meta({
          name: "theme-color",
          content: site.themeColor.light,
          media: "(prefers-color-scheme: light)",
        }),
        meta({
          name: "theme-color",
          content: site.themeColor.dark,
          media: "(prefers-color-scheme: dark)",
        }),
        meta({ property: "og:type", content: site.og.type }),
        meta({ property: "og:title", content: site.title }),
        meta({ property: "og:description", content: site.description }),
        meta({ property: "og:url", content: `${site.url}/` }),
        meta({ property: "og:locale", content: site.locale }),
        meta({ property: "og:image", content: site.og.image }),
        meta({
          property: "og:image:width",
          content: String(site.og.imageWidth),
        }),
        meta({
          property: "og:image:height",
          content: String(site.og.imageHeight),
        }),
        meta({ property: "og:image:alt", content: site.og.imageAlt }),
        meta({ name: "twitter:card", content: site.twitterCard }),
        meta({ name: "twitter:title", content: site.title }),
        meta({ name: "twitter:description", content: site.description }),
        meta({ name: "twitter:image", content: site.og.image }),
        ...FONT_PRELOADS.map((href) =>
          link({
            rel: "preload",
            href,
            as: "font",
            type: "font/woff2",
            crossorigin: "",
          }),
        ),
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: personSchema(site),
          injectTo: "head",
        },
      ];

      if (features.darkMode) {
        tags.push({
          tag: "script",
          children: themeScript,
          injectTo: "head-prepend",
        });
      }

      return {
        html: html.replace("<html>", `<html lang="${site.lang}">`),
        tags,
      };
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: site.robotsFile,
        source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/${site.sitemapFile}\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: site.sitemapFile,
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.url}/</loc></url>\n</urlset>\n`,
      });
    },
  };
}
