/** Anchor ids for every section of the single-page layout. */
export const SectionId = Object.freeze({
  Intro: "intro",
  Work: "work",
  Experience: "experience",
  Skills: "skills",
  Education: "education",
  Hobbies: "hobbies",
  Contact: "contact",
});

/** Sections listed in the navigation, in display order. */
export const NAV_SECTION_IDS = Object.freeze([
  SectionId.Work,
  SectionId.Experience,
  SectionId.Skills,
  SectionId.Education,
  SectionId.Hobbies,
  SectionId.Contact,
]);

export const MAIN_CONTENT_ID = "main";
export const HASH_PREFIX = "#";
