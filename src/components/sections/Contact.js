import MetaLabel from "@/components/ui/MetaLabel";
import Section from "@/components/ui/Section";
import TextLink from "@/components/ui/TextLink";
import { SectionId } from "@/constants";
import { activeSocials, copy, profile } from "@/data";
import resumeUrl from "@/assets/resume.pdf";
import styles from "./Contact.module.css";

const otherLinks = activeSocials.filter((social) => social.external);
const emailLink = activeSocials.find((social) => !social.external);

export default function Contact() {
  return (
    <Section id={SectionId.Contact}>
      <p className={styles.lead}>{copy.contact.lead}</p>

      {emailLink && (
        <TextLink
          href={emailLink.href}
          variant="reveal"
          size="display"
          className={styles.email}
        >
          {profile.email}
        </TextLink>
      )}

      <ul className={styles.list} aria-label={copy.contact.elsewhere}>
        {otherLinks.map((social) => (
          <li key={social.id} className={styles.item}>
            <TextLink href={social.href} external variant="reveal" arrow>
              {social.label}
            </TextLink>
          </li>
        ))}
        <li className={styles.item}>
          <TextLink
            href={resumeUrl}
            download={profile.resumeFileName}
            variant="reveal"
            arrow
          >
            {copy.contact.resume}
          </TextLink>
          <MetaLabel>{copy.contact.resumeMeta}</MetaLabel>
        </li>
      </ul>
    </Section>
  );
}
