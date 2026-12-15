import styles from "./WaveRule.module.css";

/** A thin sine line that drifts sideways. Purely decorative. */
export default function WaveRule() {
  return (
    <div className={styles.rule} aria-hidden="true">
      <div className={styles.wave} />
    </div>
  );
}
