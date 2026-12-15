import { cx } from "@/utils";
import Icon from "./Icon";
import MetaLabel from "./MetaLabel";
import styles from "./Entry.module.css";

/**
 * One row of a timeline: date and status on top, title, then icon-led facts and details.
 * facts: [{ icon, text }]
 */
export default function Entry({
  when,
  dateTime,
  status,
  title,
  facts = [],
  current = false,
  children,
}) {
  return (
    <li className={cx(styles.entry, current && styles.current)}>
      <div className={styles.top}>
        <MetaLabel className={styles.when}>
          <time dateTime={dateTime}>{when}</time>
        </MetaLabel>
        {status && <MetaLabel className={styles.status}>{status}</MetaLabel>}
      </div>
      <h3 className={styles.title}>{title}</h3>
      {facts.length > 0 && (
        <ul className={styles.facts}>
          {facts.map((fact) => (
            <li key={fact.text} className={styles.fact}>
              <Icon name={fact.icon} />
              {fact.text}
            </li>
          ))}
        </ul>
      )}
      {children && <div className={styles.details}>{children}</div>}
    </li>
  );
}
