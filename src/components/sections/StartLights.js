import { START_LIGHT_COUNT, Utility } from "@/constants";
import { copy } from "@/data";
import { cx } from "@/utils";
import styles from "./StartLights.module.css";

const LIGHTS = Array.from({ length: START_LIGHT_COUNT }, (_, index) => index);

/**
 * Five red lights come on one by one, then all go out and the message appears.
 * Pure CSS timing (tokens --light-step and --light-hold), so it runs once per page load.
 * Under reduced motion the lights stay dark and the message shows straight away.
 */
export default function StartLights() {
  return (
    <div className={styles.gantry}>
      <div className={styles.lights} aria-hidden="true">
        {LIGHTS.map((index) => (
          <span key={index} className={styles.light} />
        ))}
      </div>
      <p className={cx(Utility.meta, styles.message)}>{copy.intro.lightsOut}</p>
    </div>
  );
}
