import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { SectionId, Utility } from "@/constants";
import { copy, hobbies } from "@/data";
import { cx } from "@/utils";
import styles from "./Hobbies.module.css";

export default function Hobbies() {
  return (
    <Section id={SectionId.Hobbies}>
      <ul className={styles.list}>
        {hobbies.map((hobby) => (
          <li
            key={hobby.id}
            className={cx(styles.item, hobby.featured && styles.featured)}
          >
            <span className={styles.badge} aria-hidden="true">
              <Icon name={hobby.icon} />
            </span>
            <div className={styles.text}>
              <h3 className={styles.name}>
                {hobby.name}
                {hobby.featured && (
                  <span className={cx(Utility.meta, styles.tag)}>
                    {copy.hobbies.featured}
                  </span>
                )}
              </h3>
              <p className={styles.aside}>{hobby.aside}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
