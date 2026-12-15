import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import TagList from "@/components/ui/TagList";
import Window from "@/components/ui/Window";
import { IconName } from "@/constants";
import { copy } from "@/data";
import { cx, formatDateRange } from "@/utils";
import styles from "./ProjectRow.module.css";

/** A labelled block inside a project, headed like a code comment: "# problem". */
function Block({ label, icon, wide = false, children }) {
  return (
    <div className={cx(styles.block, wide && styles.wide)}>
      <h4 className={styles.label}>
        <Icon name={icon} />
        <span className={styles.hash}>#</span> {label}
      </h4>
      {children}
    </div>
  );
}

export default function ProjectRow({ project, number, role }) {
  const headingId = `project-${project.id}`;

  return (
    <li>
      <Window
        as="article"
        aria-labelledby={headingId}
        title={copy.project.file(project.id)}
        icon={IconName.Folder}
        meta={formatDateRange(role.start, role.end)}
      >
        <header className={styles.head}>
          <span className={styles.number}>{number}</span>
          <h3 id={headingId} className={styles.name}>
            {project.name}
          </h3>
          <ul className={styles.byline}>
            <li className={styles.fact}>
              <Icon name={IconName.Box} />
              {project.kind}
            </li>
            <li className={styles.fact}>
              <Icon name={IconName.Briefcase} />
              {project.client}
            </li>
          </ul>
        </header>

        <div className={styles.details}>
          <Block label={copy.project.problem} icon={IconName.Alert}>
            <p className={styles.text}>{project.problem}</p>
          </Block>
          <Block label={copy.project.built} icon={IconName.Code}>
            <BulletList items={project.built} />
          </Block>
          <Block label={copy.project.stack} icon={IconName.Layers} wide>
            <TagList items={project.stack} label={copy.project.stack} />
          </Block>
          {project.outcome && (
            <Block label={copy.project.outcome} icon={IconName.TrendUp} wide>
              <p className={styles.outcome}>{project.outcome}</p>
            </Block>
          )}
        </div>
      </Window>
    </li>
  );
}
