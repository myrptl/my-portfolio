import { EXTERNAL_LINK_REL, EXTERNAL_LINK_TARGET, Utility } from "@/constants";
import { copy } from "@/data";
import { cx } from "@/utils";
import styles from "./TextLink.module.css";

const ARROW = "↗";

/**
 * The one link component.
 * variant: "inline" (always underlined) | "reveal" (underline on hover)
 * size:    "body" | "mono" | "display"
 */
export default function TextLink({
  href,
  external = false,
  download,
  variant = "inline",
  size = "body",
  arrow = false,
  className,
  children,
  ...rest
}) {
  const externalProps = external
    ? { target: EXTERNAL_LINK_TARGET, rel: EXTERNAL_LINK_REL }
    : {};

  return (
    <a
      href={href}
      download={download}
      className={cx(
        styles.link,
        variant === "reveal" && styles.reveal,
        size !== "body" && styles[size],
        className,
      )}
      {...externalProps}
      {...rest}
    >
      {children}
      {external && (
        <span className={Utility.visuallyHidden}> {copy.opensInNewTab}</span>
      )}
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          {ARROW}
        </span>
      )}
    </a>
  );
}
