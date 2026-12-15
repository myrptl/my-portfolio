import Icon from "@/components/ui/Icon";
import { IconName, Theme } from "@/constants";
import { copy } from "@/data";
import { useTheme } from "@/hooks";
import styles from "./ThemeToggle.module.css";

/** Switches between the night race (dark) and the day race (light). */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === Theme.Dark;

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={isDark ? copy.theme.toDay : copy.theme.toNight}
    >
      <Icon
        name={isDark ? IconName.Sun : IconName.Moon}
        className={styles.icon}
      />
      <span>{isDark ? copy.theme.day : copy.theme.night}</span>
    </button>
  );
}
