import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { SectionId } from "@/constants";
import { skills } from "@/data";
import styles from "./Skills.module.css";

/** Skills laid out as the open pages of a spellbook: one discipline per quarter. */
export default function Skills() {
  return (
    <Section id={SectionId.Skills}>
      <div className={styles.book}>
        {skills.map((group) => (
          <div key={group.id} className={styles.group}>
            <h3 className={styles.title}>
              <Icon name={group.icon} className={styles.icon} />
              {group.title}
            </h3>
            <p className={styles.discipline}>{group.discipline}</p>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
