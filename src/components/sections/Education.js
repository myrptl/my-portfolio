import Entry from "@/components/ui/Entry";
import MetaLabel from "@/components/ui/MetaLabel";
import Section from "@/components/ui/Section";
import { IconName, SectionId } from "@/constants";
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
            facts={[
              { icon: IconName.Graduation, text: item.institution },
              { icon: IconName.MapPin, text: item.location },
            ]}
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
                facts={[{ icon: IconName.Shield, text: item.issuer }]}
              />
            ))}
          </ol>
        </>
      )}
    </Section>
  );
}
