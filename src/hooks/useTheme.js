import { useEffect, useState } from "react";
import {
  PREFERS_DARK_QUERY,
  THEME_ATTRIBUTE,
  THEME_STORAGE_KEY,
  Theme,
} from "@/constants";
import { readStorage, writeStorage } from "@/utils";
import { useMediaQuery } from "./useMediaQuery";

const isTheme = (value) => Object.values(Theme).includes(value);

/** Follows the system theme until the visitor picks one, then remembers it. */
export function useTheme() {
  const prefersDark = useMediaQuery(PREFERS_DARK_QUERY);
  const [chosen, setChosen] = useState(() => {
    const stored = readStorage(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  });

  const theme = chosen ?? (prefersDark ? Theme.Dark : Theme.Light);

  useEffect(() => {
    document.documentElement.setAttribute(THEME_ATTRIBUTE, theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === Theme.Dark ? Theme.Light : Theme.Dark;
    writeStorage(THEME_STORAGE_KEY, next);
    setChosen(next);
  };

  return { theme, toggleTheme };
}
