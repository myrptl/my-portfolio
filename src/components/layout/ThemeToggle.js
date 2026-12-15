import MetaLabel from "@/components/ui/MetaLabel";
import { Theme } from "@/constants";
import { copy } from "@/data";
import { useTheme } from "@/hooks";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === Theme.Dark;

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={isDark ? copy.theme.toLight : copy.theme.toDark}
    >
      <span className={styles.disc} aria-hidden="true" />
      <MetaLabel>{isDark ? copy.theme.light : copy.theme.dark}</MetaLabel>
    </button>
  );
}
