import Section from "@/components/ui/Section";
import { SectionId } from "@/constants";
import { experience, projects } from "@/data";
import { padNumber } from "@/utils";
import ProjectRow from "./ProjectRow";
import styles from "./Work.module.css";

const rolesById = Object.fromEntries(experience.map((role) => [role.id, role]));

export default function Work() {
  return (
    <Section id={SectionId.Work}>
      <ol className={styles.list}>
        {projects.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            number={padNumber(index + 1)}
            role={rolesById[project.experienceId]}
          />
        ))}
      </ol>
    </Section>
  );
}
