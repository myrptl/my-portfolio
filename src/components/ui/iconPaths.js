import { IconName } from "@/constants";

/*
 * Hand-drawn 24×24 line icons. Each entry is a list of [svgTag, attributes].
 * They inherit colour (currentColor) and are sized by the --icon-size token.
 */
const path = (d) => ["path", { d }];
const circle = (cx, cy, r) => ["circle", { cx, cy, r }];
const rect = (x, y, width, height, rx = 1) => [
  "rect",
  { x, y, width, height, rx },
];

export const iconPaths = Object.freeze({
  [IconName.Wand]: [
    path("M3.5 20.5L15 9"),
    path("M13.5 10.5l1.5-1.5 1.5 1.5-1.5 1.5z"),
    path("M18.5 2.5v3M18.5 8.5v1.5M15.5 5.5h1.5M20 5.5h1.5"),
  ],
  [IconName.Scroll]: [
    path("M7 4h11a2 2 0 0 1 2 2v1h-3"),
    path("M17 6v11a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-1h10v1a2 2 0 0 0 2 2"),
    path("M7 4a2 2 0 0 0-2 2v11"),
    path("M9 9h5M9 13h5"),
  ],
  [IconName.Book]: [
    path("M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"),
    path("M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"),
    path("M9 7.5h7"),
  ],
  [IconName.Quill]: [
    path("M20.5 3.5C12 4 7 9 6 17"),
    path("M20.5 3.5C20 12 14 16.5 6 17"),
    path("M6 17l-2.5 3.5"),
    path("M10 13.5l3-1"),
  ],
  [IconName.Castle]: [
    path("M3 21V9h2v2h2V9h2v12"),
    path("M15 21V9h2v2h2V9h2v12"),
    path("M9 21v-9l3-3 3 3v9"),
    path("M11 21v-3a1 1 0 0 1 2 0v3"),
    path("M2 21h20"),
  ],
  [IconName.Owl]: [
    path(
      "M5 5l2.5 2.5C9 6.5 10.5 6 12 6s3 .5 4.5 1.5L19 5c.5 6-.5 12-7 16C5.5 17 4.5 11 5 5z",
    ),
    circle(9.3, 11, 1.8),
    circle(14.7, 11, 1.8),
    path("M11.3 14l.7 1.2.7-1.2"),
  ],
  [IconName.Candle]: [
    rect(9, 11, 6, 10, 1),
    path(
      "M12 2.5c1.6 2 2.2 3.2 2.2 4.3a2.2 2.2 0 0 1-4.4 0c0-1.1.6-2.3 2.2-4.3z",
    ),
    path("M12 9v2"),
  ],
  [IconName.Moon]: [
    path("M20 14.5A8.5 8.5 0 1 1 9.5 4a6.75 6.75 0 0 0 10.5 10.5z"),
    path("M17 3.5v2M16 4.5h2"),
  ],
  [IconName.Hourglass]: [
    path("M6.5 3h11M6.5 21h11"),
    path("M8 3c0 5 8 5 8 9s-8 4-8 9"),
    path("M16 3c0 5-8 5-8 9s8 4 8 9"),
    path("M10 18.5h4"),
  ],
  [IconName.Star]: [
    path("M12 3l1.9 7.1L21 12l-7.1 1.9L12 21l-1.9-7.1L3 12l7.1-1.9z"),
  ],
  [IconName.Bolt]: [path("M13.5 2L5.5 13h6l-1 9 8-12h-6z")],
  [IconName.Cauldron]: [
    path("M3.5 9h17"),
    path("M5 9c0 6 3 10.5 7 10.5S19 15 19 9"),
    path("M8 19l-1 2.5M16 19l1 2.5"),
    circle(10, 5.5, 1.2),
    circle(14, 4, 1),
  ],
  [IconName.CrystalBall]: [
    circle(12, 10.5, 7),
    path("M7.5 21h9"),
    path("M8.5 16.5l-1.5 4.5M15.5 16.5l1.5 4.5"),
    path("M9 8.5a3.2 3.2 0 0 1 3-2.5"),
  ],
  [IconName.Key]: [
    circle(7.5, 16.5, 4),
    path("M10.5 13.5L20.5 3.5"),
    path("M17 7l2.5 2.5"),
    path("M14.5 9.5l2 2"),
  ],
  [IconName.Map]: [
    path("M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"),
    path("M9 4v13.5M15 6.5V20"),
  ],
  [IconName.Shield]: [
    path("M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"),
    path("M12 7.5v9M8.5 11h7"),
  ],
  [IconName.Cloud]: [
    path(
      "M7 19a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.75 4.75 0 0 1-.5 9.5z",
    ),
  ],
  [IconName.Briefcase]: [
    rect(3, 7, 18, 13, 2),
    path("M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"),
    path("M3 12.5h18"),
  ],
  [IconName.Graduation]: [
    path("M2 9.5L12 5l10 4.5L12 14z"),
    path("M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"),
    path("M22 9.5V15"),
  ],
  [IconName.MapPin]: [
    path("M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z"),
    circle(12, 9.5, 2.5),
  ],
  [IconName.Mail]: [
    rect(3, 5, 18, 14, 2),
    path("M3.5 6.5l8.5 6.5 8.5-6.5"),
    circle(12, 15.5, 1.6),
  ],
  [IconName.GitHub]: [
    circle(6, 5.5, 2.25),
    circle(6, 18.5, 2.25),
    circle(18, 8, 2.25),
    path("M6 7.75v8.5"),
    path("M18 10.25c0 4-4 4.5-9.9 6.6"),
  ],
  [IconName.LinkedIn]: [
    rect(3, 3, 18, 18, 2.5),
    path("M7.5 10.5V17"),
    path("M7.5 7v.01"),
    path("M11.5 17v-6.5"),
    path("M11.5 13.5a3 3 0 0 1 6 0V17"),
  ],
  [IconName.Download]: [
    path("M12 3.5v11"),
    path("M7 10l5 5 5-5"),
    path("M4.5 20h15"),
  ],
  [IconName.ArrowUpRight]: [path("M7 17L17 7"), path("M8.5 7H17v8.5")],
  [IconName.ArrowUp]: [path("M12 20V5"), path("M6 11l6-6 6 6")],
  [IconName.Runner]: [
    circle(14.5, 4.5, 2),
    path("M8 21l3-6 3 2.5V21"),
    path("M11 15l1-5 3.5 2.5 3 .5"),
    path("M12 10l-3.5 1-2 3"),
  ],
  [IconName.Football]: [
    circle(12, 12, 9),
    path("M12 8l3.3 2.4-1.3 3.9h-4l-1.3-3.9z"),
    path(
      "M12 3v5M15.3 10.4L20 9M14 14.3l2.8 4.2M10 14.3l-2.8 4.2M8.7 10.4L4 9",
    ),
  ],
  [IconName.Mountain]: [
    path("M2 20L9 7.5l4 6.5 2.5-3.5L22 20z"),
    path("M7 11l2 1.5 1.8-1.4"),
  ],
  [IconName.ChessPawn]: [
    circle(12, 6, 2.6),
    path("M9.5 10.5h5"),
    path("M10.3 10.5L9 17.5h6l-1.3-7"),
    path("M6.5 21h11v-2.2a1.3 1.3 0 0 0-1.3-1.3H7.8a1.3 1.3 0 0 0-1.3 1.3z"),
  ],
  [IconName.RaceFlag]: [
    path("M5 21V3.5"),
    path("M5 4h14v9H5"),
    path("M9.7 4v9M14.3 4v9M5 8.5h14"),
  ],
});
