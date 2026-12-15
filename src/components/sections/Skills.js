import Icon from "@/components/ui/Icon";
import Panel from "@/components/ui/Panel";
import Section from "@/components/ui/Section";
import { SectionId, Utility } from "@/constants";
import { skills } from "@/data";
import { cx, padNumber } from "@/utils";
import styles from "./Skills.module.css";

/** Skills as a setup sheet: one panel per car part, items listed like timing-tower rows. */
export default function Skills() {
  return (
    <Section id={SectionId.Skills}>
      <div className={styles.sheet}>
        {skills.map((group) => (
          <Panel key={group.id} title={group.part}>
            <h3 className={styles.title}>
              <Icon name={group.icon} className={styles.icon} />
              {group.title}
            </h3>
            <ol className={styles.items}>
              {group.items.map((item, index) => (
                <li key={item} className={styles.item}>
                  <span
                    className={cx(Utility.meta, styles.position)}
                    aria-hidden="true"
                  >
                    {padNumber(index + 1)}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </Panel>
        ))}
      </div>
    </Section>
  );
}
