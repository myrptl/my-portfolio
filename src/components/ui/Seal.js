import { cx } from "@/utils";
import styles from "./Seal.module.css";

/** A wax seal stamped with a short monogram. size: "sm" | "lg". Decorative text stays readable. */
export default function Seal({ size = "sm", className, children }) {
  return (
    <span
      className={cx(styles.seal, styles[size], className)}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
