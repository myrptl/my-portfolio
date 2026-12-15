import styles from "./Footprints.module.css";

/** A faint trail of footprints with one pair walking along it, like an enchanted map. Decorative. */
export default function Footprints() {
  return (
    <div className={styles.trail} aria-hidden="true">
      <div className={styles.walker}>
        <span className={styles.left} />
        <span className={styles.right} />
      </div>
    </div>
  );
}
