import { MAILTO_PREFIX } from "../constants/links.js";
import { profile } from "./profile.js";

export const socials = Object.freeze([
  {
    id: "email",
    label: "Email",
    href: `${MAILTO_PREFIX}${profile.email}`,
    external: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    // TODO: add your LinkedIn URL. The link stays hidden while this is empty.
    href: "",
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    // TODO: add your GitHub URL. The link stays hidden while this is empty.
    href: "",
    external: true,
  },
]);

export const activeSocials = socials.filter((social) => social.href !== "");
