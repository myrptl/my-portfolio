import { cx } from "@/utils";
import Icon from "./Icon";
import Prompt from "./Prompt";
import styles from "./SectionHeading.module.css";

export default function SectionHeading({ id, meta, className }) {
  return (
    <header className={cx(styles.heading, className)}>
      <Prompt command={meta.command} />
      <h2 id={id} className={styles.title}>
        <span className={styles.number}>
          <Icon name={meta.icon} />
          {meta.number}
        </span>
        {meta.title}
      </h2>
    </header>
  );
}
