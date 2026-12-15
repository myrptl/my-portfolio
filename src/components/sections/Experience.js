import BulletList from "@/components/ui/BulletList";
import Entry from "@/components/ui/Entry";
import Section from "@/components/ui/Section";
import { IconName, SectionId } from "@/constants";
import { copy, experience } from "@/data";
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
            status={role.end ? undefined : copy.experience.current}
            title={role.title}
            facts={[
              { icon: IconName.Briefcase, text: role.company },
              { icon: IconName.MapPin, text: role.location },
            ]}
            current={!role.end}
          >
            <BulletList items={role.bullets} />
          </Entry>
        ))}
      </ol>
    </Section>
  );
}
