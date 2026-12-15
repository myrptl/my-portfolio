import { cx } from "@/utils";
import MetaLabel from "./MetaLabel";
import styles from "./Entry.module.css";

/** One row of a timeline: date on the left, title, subtitle and details on the right. */
export default function Entry({
  when,
  dateTime,
  title,
  subtitle,
  current = false,
  children,
}) {
  return (
    <li className={cx(styles.entry, current && styles.current)}>
      <MetaLabel className={styles.meta}>
        <time dateTime={dateTime}>{when}</time>
      </MetaLabel>
      <div className={styles.main}>
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={styles.details}>{children}</div>}
      </div>
    </li>
  );
}
