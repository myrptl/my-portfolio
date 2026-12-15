import { DEFAULT_SITE_URL } from "../constants/seo.js";

/**
 * The one place environment variables are read and normalised.
 * Pass import.meta.env in the browser, or loadEnv() output in vite.config.js.
 */
export function readEnv(source = {}) {
  return Object.freeze({
    siteUrl: (source.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, ""),
  });
}
