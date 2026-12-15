import {
  FAVICON_PATH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  OG_TYPE,
  ROBOTS_FILE,
  SITEMAP_FILE,
  SITE_LANG,
  SITE_LOCALE,
  THEME_COLOR_DARK,
  THEME_COLOR_LIGHT,
  TWITTER_CARD,
} from "../constants/seo.js";
import { profile } from "../data/profile.js";
import { activeSocials } from "../data/socials.js";

/** Site metadata. Pure so vite.config.js can build the same object at build time. */
export function createSiteConfig({ siteUrl }) {
  const title = `${profile.name}, ${profile.role}`;
  return Object.freeze({
    url: siteUrl,
    lang: SITE_LANG,
    locale: SITE_LOCALE,
    title,
    description: profile.metaDescription,
    author: profile.name,
    jobTitle: profile.role,
    og: {
      type: OG_TYPE,
      image: `${siteUrl}${OG_IMAGE_PATH}`,
      imageWidth: OG_IMAGE_WIDTH,
      imageHeight: OG_IMAGE_HEIGHT,
      imageAlt: title,
    },
    twitterCard: TWITTER_CARD,
    themeColor: { light: THEME_COLOR_LIGHT, dark: THEME_COLOR_DARK },
    faviconPath: FAVICON_PATH,
    robotsFile: ROBOTS_FILE,
    sitemapFile: SITEMAP_FILE,
    sameAs: activeSocials
      .filter((social) => social.external)
      .map((social) => social.href),
  });
}
