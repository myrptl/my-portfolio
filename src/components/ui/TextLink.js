import {
  EXTERNAL_LINK_REL,
  EXTERNAL_LINK_TARGET,
  IconName,
  Utility,
} from "@/constants";
import { copy } from "@/data";
import { cx } from "@/utils";
import Icon from "./Icon";
import styles from "./TextLink.module.css";

/**
 * The one link component.
 * variant: "inline" (always underlined) | "reveal" (underline draws in on hover)
 * size:    "body" | "display"
 * icon:    optional leading icon name; external links get a trailing arrow.
 */
export default function TextLink({
  href,
  external = false,
  download,
  variant = "inline",
  size = "body",
  icon,
  trailingIcon,
  className,
  children,
  ...rest
}) {
  const externalProps = external
    ? { target: EXTERNAL_LINK_TARGET, rel: EXTERNAL_LINK_REL }
    : {};
  const trailing =
    trailingIcon ?? (external ? IconName.ArrowUpRight : undefined);

  return (
    <a
      href={href}
      download={download}
      className={cx(
        styles.link,
        styles[variant],
        size !== "body" && styles[size],
        className,
      )}
      {...externalProps}
      {...rest}
    >
      {icon && <Icon name={icon} className={styles.leading} />}
      <span className={styles.label}>{children}</span>
      {trailing && <Icon name={trailing} className={styles.trailing} />}
      {external && (
        <span className={Utility.visuallyHidden}> {copy.opensInNewTab}</span>
      )}
    </a>
  );
}
