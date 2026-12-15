import { useCallback } from "react";
import {
  DEFAULT_THEME,
  THEME_ATTRIBUTE,
  THEME_STORAGE_KEY,
  Theme,
} from "@/constants";
import { useRootAttribute } from "./useRootAttribute";

/** Parchment (light) or night (dark). */
export function useTheme() {
  const [theme, setTheme, readTheme] = useRootAttribute(
    THEME_ATTRIBUTE,
    THEME_STORAGE_KEY,
    DEFAULT_THEME,
  );

  const toggleTheme = useCallback(
    () => setTheme(readTheme() === Theme.Dark ? Theme.Light : Theme.Dark),
    [setTheme, readTheme],
  );

  return { theme, setTheme, toggleTheme };
}
