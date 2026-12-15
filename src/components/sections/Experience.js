import BulletList from "@/components/ui/BulletList";
import Entry from "@/components/ui/Entry";
import Section from "@/components/ui/Section";
import { SectionId } from "@/constants";
import { experience } from "@/data";
import { formatDateRange } from "@/utils";

export default function Experience() {
  return (
    <Section id={SectionId.Experience}>
      <ol>
        {experience.map((role) => (
          <Entry
            key={role.id}
            when={formatDateRange(role.start, role.end)}
            dateTime={role.start}
            title={role.title}
            subtitle={`${role.company}, ${role.location}`}
            current={!role.end}
          >
            <BulletList items={role.bullets} />
          </Entry>
        ))}
      </ol>
    </Section>
  );
}
