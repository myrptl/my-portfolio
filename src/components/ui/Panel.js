import { cx } from "@/utils";
import Icon from "./Icon";
import styles from "./Panel.module.css";

/** A timing-screen panel: a header strip with a title and right-hand meta, then content. */
export default function Panel({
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
    <Tag className={cx(styles.panel, className)} {...rest}>
      {(title || meta) && (
        <div className={styles.head}>
          {title && (
            <span className={styles.title}>
              {icon && <Icon name={icon} />}
              {title}
            </span>
          )}
          {meta && <span className={styles.meta}>{meta}</span>}
        </div>
      )}
      <div className={cx(styles.body, bodyClassName)}>{children}</div>
    </Tag>
  );
}
