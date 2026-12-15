import { cx } from "@/utils";
import styles from "./NumberPlate.module.css";

/** A forward-leaning race-number plate. size: "sm" | "lg". Decorative. */
export default function NumberPlate({ size = "sm", className, children }) {
  return (
    <span
      className={cx(styles.plate, styles[size], className)}
      aria-hidden="true"
    >
      <span className={styles.text}>{children}</span>
    </span>
  );
}
