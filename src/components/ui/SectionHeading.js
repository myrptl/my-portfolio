import { Utility } from "@/constants";
import { copy } from "@/data";
import { cx } from "@/utils";
import Icon from "./Icon";
import styles from "./SectionHeading.module.css";

/** "Chapter II", a themed kicker, then the plain title with a gold flourish beneath. */
export default function SectionHeading({ id, meta, className }) {
  return (
    <header className={cx(styles.heading, className)}>
      <p className={cx(Utility.meta, styles.chapter)}>
        <Icon name={meta.icon} className={styles.icon} />
        {copy.chapter(meta.chapter)}
      </p>
      <h2 id={id} className={styles.title}>
        {meta.title}
      </h2>
      <p className={styles.kicker}>{meta.kicker}</p>
    </header>
  );
}
