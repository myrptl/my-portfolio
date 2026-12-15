import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { SectionId } from "@/constants";
import { hobbies } from "@/data";
import styles from "./Hobbies.module.css";

export default function Hobbies() {
  return (
    <Section id={SectionId.Hobbies}>
      <ul className={styles.list}>
        {hobbies.map((hobby) => (
          <li key={hobby.id} className={styles.item}>
            <span className={styles.badge} aria-hidden="true">
              <Icon name={hobby.icon} />
            </span>
            <div className={styles.text}>
              <h3 className={styles.name}>{hobby.name}</h3>
              <p className={styles.aside}>{hobby.aside}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
