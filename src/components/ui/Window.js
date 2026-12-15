import { cx } from "@/utils";
import Icon from "./Icon";
import styles from "./Window.module.css";

/** A terminal window: title bar with a file path, optional right-hand meta, then content. */
export default function Window({
  as: Tag = "div",
  title,
  icon,
  meta,
  className,
  bodyClassName,
  children,
  ...rest
}) {
  return (
    <Tag className={cx(styles.window, className)} {...rest}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </span>
        <span className={styles.title}>
          {icon && <Icon name={icon} />}
          {title}
        </span>
        {meta && <span className={styles.meta}>{meta}</span>}
      </div>
      <div className={cx(styles.body, bodyClassName)}>{children}</div>
    </Tag>
  );
}
