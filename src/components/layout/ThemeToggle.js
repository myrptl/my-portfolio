import Icon from "@/components/ui/Icon";
import { IconName, Theme } from "@/constants";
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
      <Icon
        name={isDark ? IconName.Sun : IconName.Moon}
        className={styles.icon}
      />
      <span>{isDark ? copy.theme.light : copy.theme.dark}</span>
    </button>
  );
}
