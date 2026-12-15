import styles from "./Kerb.module.css";

/** A red-and-white kerb strip that rolls sideways. Decorative. */
export default function Kerb() {
  return (
    <div className={styles.kerb} aria-hidden="true">
      <div className={styles.stripes} />
    </div>
  );
}
