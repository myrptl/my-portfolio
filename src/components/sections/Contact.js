import resumeUrl from "@/assets/resume.pdf";
import MetaLabel from "@/components/ui/MetaLabel";
import Section from "@/components/ui/Section";
import TextLink from "@/components/ui/TextLink";
import { features } from "@/config";
import { IconName, SectionId } from "@/constants";
import { activeSocials, copy, profile } from "@/data";
import SpellBook from "./SpellBook";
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
          icon={emailLink.icon}
          className={styles.email}
        >
          {profile.email}
        </TextLink>
      )}

      <ul className={styles.list} aria-label={copy.contact.elsewhere}>
        {otherLinks.map((social) => (
          <li key={social.id} className={styles.item}>
            <TextLink
              href={social.href}
              external
              variant="reveal"
              icon={social.icon}
            >
              {social.label}
            </TextLink>
          </li>
        ))}
        <li className={styles.item}>
          <TextLink
            href={resumeUrl}
            download={profile.resumeFileName}
            variant="reveal"
            icon={IconName.Scroll}
            trailingIcon={IconName.Download}
          >
            {copy.contact.resume}
          </TextLink>
          <MetaLabel>{copy.contact.resumeMeta}</MetaLabel>
        </li>
      </ul>

      {features.spellbook && <SpellBook />}
    </Section>
  );
}
