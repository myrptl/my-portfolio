import { cx } from "@/utils";
import styles from "./BulletList.module.css";

export default function BulletList({ items, className }) {
  return (
    <ul className={cx(styles.list, className)}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
