import { cx } from "@/utils";
import styles from "./TagList.module.css";

/** Short items shown as bordered mono tags, e.g. a tech stack. */
export default function TagList({ items, label, className }) {
  return (
    <ul className={cx(styles.list, className)} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.tag}>
          {item}
        </li>
      ))}
    </ul>
  );
}
