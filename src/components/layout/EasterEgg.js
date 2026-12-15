import { EASTER_EGG_SEQUENCE, TOAST_VISIBLE_MS } from "@/constants";
import { copy } from "@/data";
import { useKeySequence, useTimedFlag } from "@/hooks";
import styles from "./EasterEgg.module.css";

/** Type the sequence anywhere on the page and a note appears. */
export default function EasterEgg() {
  const [isVisible, show] = useTimedFlag(TOAST_VISIBLE_MS);
  useKeySequence(EASTER_EGG_SEQUENCE, show);

  return (
    <div className={styles.region} role="status">
      {isVisible && <p className={styles.toast}>{copy.easterEgg}</p>}
    </div>
  );
}
