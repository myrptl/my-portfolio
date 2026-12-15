import { cx } from "@/utils";
import MetaLabel from "./MetaLabel";
import styles from "./SectionHeading.module.css";

const SECTION_MARK = "§";

export default function SectionHeading({
  id,
  number,
  label,
  title,
  className,
}) {
  return (
    <header className={cx(styles.heading, className)}>
      <MetaLabel>
        <span className={styles.number}>
          {SECTION_MARK} {number}
        </span>{" "}
        {label}
      </MetaLabel>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
    </header>
  );
}
