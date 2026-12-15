import { Utility } from "@/constants";
import { cx } from "@/utils";
import styles from "./InlineList.module.css";

/** A slash-separated run of short items, e.g. a tech stack. */
export default function InlineList({ items, label, className }) {
  return (
    <ul className={cx(styles.list, Utility.meta, className)} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
