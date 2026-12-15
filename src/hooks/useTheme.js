import { useCallback, useSyncExternalStore } from "react";
import {
  DEFAULT_THEME,
  THEME_ATTRIBUTE,
  THEME_STORAGE_KEY,
  Theme,
} from "@/constants";
import { writeStorage } from "@/utils";

/*
 * The <html data-theme> attribute is the single source of truth. An inline script in
 * index.html sets it before first paint, and every useTheme() caller stays in sync
 * by watching that attribute.
 */
const root = () => document.documentElement;

const subscribe = (onChange) => {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), {
    attributes: true,
    attributeFilter: [THEME_ATTRIBUTE],
  });
  return () => observer.disconnect();
};

const getTheme = () => root().getAttribute(THEME_ATTRIBUTE) ?? DEFAULT_THEME;

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme);

  const setTheme = useCallback((next) => {
    writeStorage(THEME_STORAGE_KEY, next);
    root().setAttribute(THEME_ATTRIBUTE, next);
  }, []);

  const toggleTheme = useCallback(
    () => setTheme(getTheme() === Theme.Dark ? Theme.Light : Theme.Dark),
    [setTheme],
  );

  return { theme, setTheme, toggleTheme };
}
