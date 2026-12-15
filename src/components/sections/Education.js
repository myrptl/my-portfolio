import Entry from "@/components/ui/Entry";
import MetaLabel from "@/components/ui/MetaLabel";
import Section from "@/components/ui/Section";
import { SectionId } from "@/constants";
import { certifications, copy, education } from "@/data";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <Section id={SectionId.Education}>
      <ol>
        {education.map((item) => (
          <Entry
            key={item.id}
            when={item.year}
            dateTime={item.year}
            title={item.degree}
            subtitle={`${item.institution}, ${item.location}`}
          />
        ))}
      </ol>

      {certifications.length > 0 && (
        <>
          <MetaLabel as="h3" className={styles.subheading}>
            {copy.education.certifications}
          </MetaLabel>
          <ol>
            {certifications.map((item) => (
              <Entry
                key={item.id}
                when={item.year}
                dateTime={item.year}
                title={item.name}
                subtitle={item.issuer}
              />
            ))}
          </ol>
        </>
      )}
    </Section>
  );
}
