import { useCallback, useSyncExternalStore } from "react";
import { writeStorage } from "@/utils";

/*
 * Reads and writes one attribute on <html>, which is the single source of truth.
 * An inline script in index.html sets it before first paint (scripts/vite-plugin-site.js),
 * and every caller stays in sync by watching the attribute.
 */
const root = () => document.documentElement;

export function useRootAttribute(attribute, storageKey, fallback) {
  const subscribe = useCallback(
    (onChange) => {
      const observer = new MutationObserver(onChange);
      observer.observe(root(), {
        attributes: true,
        attributeFilter: [attribute],
      });
      return () => observer.disconnect();
    },
    [attribute],
  );

  const read = useCallback(
    () => root().getAttribute(attribute) ?? fallback,
    [attribute, fallback],
  );
  const value = useSyncExternalStore(subscribe, read);

  const setValue = useCallback(
    (next) => {
      writeStorage(storageKey, next);
      root().setAttribute(attribute, next);
    },
    [attribute, storageKey],
  );

  return [value, setValue, read];
}
