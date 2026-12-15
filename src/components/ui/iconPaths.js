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
  [IconName.Helmet]: [
    path("M3.5 15a8.5 8 0 0 1 17-1.5V17a2 2 0 0 1-2 2H9a5.5 5.5 0 0 1-5.5-4z"),
    path("M11 10.5h9.3v3.5H12a1 1 0 0 1-1-1z"),
    path("M6 16.5h4"),
  ],
  [IconName.SteeringWheel]: [
    circle(12, 12, 9),
    circle(12, 12, 2.5),
    path("M3.5 10.5h6M14.5 10.5h6M12 14.5V21"),
  ],
  [IconName.Stopwatch]: [
    circle(12, 13.5, 7.5),
    path("M10 2.5h4M12 2.5V6M12 13.5l3-3M18.5 6.5L20 5"),
  ],
  [IconName.Trophy]: [
    path("M7 4h10v5a5 5 0 0 1-10 0z"),
    path("M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"),
    path("M12 14v3.5"),
    rect(8.5, 17.5, 7, 3.5, 0.5),
  ],
  [IconName.Wrench]: [
    path(
      "M14.5 4a4.5 4.5 0 0 0 5.5 5.5L10 19.5a2.1 2.1 0 0 1-3-3l10-10A4.5 4.5 0 0 1 14.5 4z",
    ),
  ],
  [IconName.Gauge]: [
    path("M3.5 17a8.5 8.5 0 1 1 17 0"),
    path("M12 17l4.5-5"),
    circle(12, 17, 1.3),
    path("M6.2 11.5l1.1.7M12 7.8v1.3M17.8 11.5l-1.1.7"),
  ],
  [IconName.Headset]: [
    path("M4 14.5V12a8 8 0 0 1 16 0v2.5"),
    rect(3, 14, 4, 6, 1.5),
    rect(17, 14, 4, 6, 1.5),
    path("M19 20a4 4 0 0 1-4 2.5h-2"),
  ],
  [IconName.StartLights]: [
    rect(2.5, 8, 19, 8, 2),
    circle(7, 12, 1.6),
    circle(12, 12, 1.6),
    circle(17, 12, 1.6),
    path("M12 3.5V8M12 16v4.5"),
  ],
  [IconName.Tyre]: [
    circle(12, 12, 9),
    circle(12, 12, 4),
    path("M12 3v5M12 16v5M3 12h5M16 12h5"),
  ],
  [IconName.Bolt]: [path("M13.5 2L5.5 13h6l-1 9 8-12h-6z")],
  [IconName.Shield]: [
    path("M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"),
    path("M9 12l2 2 4-4"),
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
  [IconName.Mail]: [rect(3, 5, 18, 14, 2), path("M3.5 6.5l8.5 6.5 8.5-6.5")],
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
  [IconName.File]: [
    path("M6 3h8l4 4v14H6z"),
    path("M14 3v4h4"),
    path("M9 12h6M9 16h4"),
  ],
  [IconName.ArrowUpRight]: [path("M7 17L17 7"), path("M8.5 7H17v8.5")],
  [IconName.ArrowUp]: [path("M12 20V5"), path("M6 11l6-6 6 6")],
  [IconName.Sun]: [
    circle(12, 12, 4),
    path(
      "M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
    ),
  ],
  [IconName.Moon]: [
    path("M20 14.5A8.5 8.5 0 1 1 9.5 4a6.75 6.75 0 0 0 10.5 10.5z"),
  ],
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
  [IconName.Book]: [
    path("M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"),
    path("M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"),
    path("M9 7.5h7"),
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
