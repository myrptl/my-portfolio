import { createElement } from "react";
import { cx } from "@/utils";
import { iconPaths } from "./iconPaths";
import styles from "./Icon.module.css";

const VIEW_BOX = "0 0 24 24";

/** Decorative line icon. Always paired with visible text, so it is hidden from screen readers. */
export default function Icon({ name, className }) {
  return (
    <svg
      className={cx(styles.icon, className)}
      viewBox={VIEW_BOX}
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name].map(([tag, attrs], index) =>
        createElement(tag, { key: index, ...attrs }),
      )}
    </svg>
  );
}
