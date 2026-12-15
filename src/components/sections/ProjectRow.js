import BulletList from "@/components/ui/BulletList";
import Folio from "@/components/ui/Folio";
import Icon from "@/components/ui/Icon";
import TagList from "@/components/ui/TagList";
import TextLink from "@/components/ui/TextLink";
import { IconName, Utility } from "@/constants";
import { copy } from "@/data";
import { cx, formatDateRange } from "@/utils";
import styles from "./ProjectRow.module.css";

/** A labelled block inside a project, with a small icon and small-caps label. */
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
      <Folio
        as="article"
        aria-labelledby={headingId}
        title={copy.project.folio(number)}
        icon={IconName.Scroll}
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
              <Icon name={IconName.Key} />
              {project.kind}
            </li>
            <li className={styles.fact}>
              <Icon name={IconName.Castle} />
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
          <Block label={copy.project.built} icon={IconName.Wand}>
            <BulletList items={project.built} />
          </Block>
          <Block label={copy.project.stack} icon={IconName.Cauldron} wide>
            <TagList items={project.stack} label={copy.project.stack} />
          </Block>
          {project.outcome && (
            <Block label={copy.project.outcome} icon={IconName.Star} wide>
              <p className={styles.outcome}>{project.outcome}</p>
            </Block>
          )}
        </div>
      </Folio>
    </li>
  );
}
