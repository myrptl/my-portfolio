import { HASH_PREFIX } from "../constants/sections.js";

export function sectionHref(id) {
  return `${HASH_PREFIX}${id}`;
}
