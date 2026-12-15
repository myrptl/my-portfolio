import { Utility } from "@/constants";
import { copy } from "@/data";
import { cx } from "@/utils";
import Icon from "./Icon";
import styles from "./SectionHeading.module.css";

/** A big sector number, the racing kicker, then the plain title. */
export default function SectionHeading({ id, meta, className }) {
  return (
    <header className={cx(styles.heading, className)}>
      <p className={styles.number} aria-hidden="true">
        {meta.number}
      </p>
      <p className={cx(Utility.meta, styles.kicker)}>
        <Icon name={meta.icon} />
        <span>
          {copy.sector(meta.number)} · {meta.kicker}
        </span>
      </p>
      <h2 id={id} className={styles.title}>
        {meta.title}
      </h2>
    </header>
  );
}
