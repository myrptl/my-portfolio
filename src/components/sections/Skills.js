import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import Window from "@/components/ui/Window";
import { IconName, SectionId } from "@/constants";
import { copy, skills } from "@/data";
import styles from "./Skills.module.css";

/** Skills rendered as one YAML file: a key per group, a dash per item. */
export default function Skills() {
  return (
    <Section id={SectionId.Skills}>
      <Window
        title={copy.skills.file}
        icon={IconName.File}
        bodyClassName={styles.groups}
      >
        {skills.map((group) => (
          <div key={group.id} className={styles.group}>
            <h3 className={styles.title}>
              <Icon name={group.icon} className={styles.icon} />
              <span className={styles.key}>{group.key}:</span>
              <span className={styles.plain}>{group.title}</span>
            </h3>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Window>
    </Section>
  );
}
