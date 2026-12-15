import { cx } from "@/utils";
import Icon from "./Icon";
import styles from "./Folio.module.css";

/** A bordered parchment page with a small-caps header line: title on the left, meta on the right. */
export default function Folio({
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
    <Tag className={cx(styles.folio, className)} {...rest}>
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
