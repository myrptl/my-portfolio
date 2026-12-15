import Section from "@/components/ui/Section";
import { SectionId } from "@/constants";
import { skills } from "@/data";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <Section id={SectionId.Skills}>
      <div className={styles.groups}>
        {skills.map((group) => (
          <div key={group.id} className={styles.group}>
            <h3 className={styles.title}>{group.title}</h3>
            <ul>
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
