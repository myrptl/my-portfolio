import { copy, houses, housesById } from "@/data";
import { useHouse } from "@/hooks";
import { cx } from "@/utils";
import styles from "./HouseSwitcher.module.css";

/** Four shield swatches. The pressed one is the active house; its name shows beside them on wider screens. */
export default function HouseSwitcher() {
  const { house, setHouse } = useHouse();

  return (
    <div
      className={styles.switcher}
      role="group"
      aria-label={copy.house.groupLabel}
    >
      <span className={styles.current} aria-hidden="true">
        {housesById[house]?.name}
      </span>
      {houses.map((option) => (
        <button
          key={option.id}
          type="button"
          className={styles.swatch}
          aria-label={copy.house.choose(option.name)}
          aria-pressed={option.id === house}
          onClick={() => setHouse(option.id)}
        >
          <span className={cx(styles.shield, styles[option.id])} />
        </button>
      ))}
    </div>
  );
}
