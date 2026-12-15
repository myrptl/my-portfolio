import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import Panel from "@/components/ui/Panel";
import TagList from "@/components/ui/TagList";
import TextLink from "@/components/ui/TextLink";
import { IconName, Utility } from "@/constants";
import { copy } from "@/data";
import { cx, formatDateRange } from "@/utils";
import styles from "./ProjectRow.module.css";

/** A labelled block inside a race report. */
function Block({ label, icon, wide = false, children }) {
  return (
    <div className={cx(styles.block, wide && styles.wide)}>
      <h4 className={cx(Utility.meta, styles.label)}>
        <Icon name={icon} className={styles.labelIcon} />
        {label}
      </h4>
      {children}
    </div>
  );
}

export default function ProjectRow({ project, number, role }) {
  const headingId = `project-${project.id}`;

  return (
    <li>
      <Panel
        as="article"
        aria-labelledby={headingId}
        title={copy.project.round(number)}
        icon={IconName.RaceFlag}
        meta={
          role
            ? formatDateRange(role.start, role.end)
            : copy.project.independent
        }
      >
        <header className={styles.head}>
          <h3 id={headingId} className={styles.name}>
            {project.name}
          </h3>
          <ul className={styles.byline}>
            <li className={styles.fact}>
              <Icon name={IconName.Gauge} />
              {project.kind}
            </li>
            <li className={styles.fact}>
              <Icon name={IconName.Briefcase} />
              {project.client}
            </li>
          </ul>
          {project.url && (
            <TextLink href={project.url} external className={styles.visit}>
              {copy.project.visit}
            </TextLink>
          )}
        </header>

        <div className={styles.details}>
          <Block label={copy.project.problem} icon={IconName.Bolt}>
            <p className={styles.text}>{project.problem}</p>
          </Block>
          <Block label={copy.project.built} icon={IconName.Wrench}>
            <BulletList items={project.built} />
          </Block>
          <Block label={copy.project.stack} icon={IconName.Tyre} wide>
            <TagList items={project.stack} label={copy.project.stack} />
          </Block>
          {project.outcome && (
            <Block label={copy.project.outcome} icon={IconName.Trophy} wide>
              <p className={styles.outcome}>{project.outcome}</p>
            </Block>
          )}
        </div>
      </Panel>
    </li>
  );
}
