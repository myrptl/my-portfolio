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
  [IconName.Terminal]: [
    rect(2.5, 4, 19, 16, 2),
    path("M7 9.5l3 2.5-3 2.5"),
    path("M12.5 15H17"),
  ],
  [IconName.Folder]: [
    path(
      "M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z",
    ),
  ],
  [IconName.File]: [
    path("M6 3h8l4 4v14H6z"),
    path("M14 3v4h4"),
    path("M9 12h6M9 16h4"),
  ],
  [IconName.Briefcase]: [
    rect(3, 7, 18, 13, 2),
    path("M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"),
    path("M3 12.5h18"),
  ],
  [IconName.Code]: [
    path("M8 7l-5 5 5 5"),
    path("M16 7l5 5-5 5"),
    path("M13.5 4l-3 16"),
  ],
  [IconName.Cloud]: [
    path(
      "M7 19a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.75 4.75 0 0 1-.5 9.5z",
    ),
  ],
  [IconName.Cpu]: [
    rect(6, 6, 12, 12, 1.5),
    rect(9.5, 9.5, 5, 5, 0.5),
    path(
      "M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5",
    ),
  ],
  [IconName.Shield]: [
    path("M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"),
    path("M9 12l2 2 4-4"),
  ],
  [IconName.Graduation]: [
    path("M2 9.5L12 5l10 4.5L12 14z"),
    path("M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"),
    path("M22 9.5V15"),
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
  [IconName.MapPin]: [
    path("M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z"),
    circle(12, 9.5, 2.5),
  ],
  [IconName.Clock]: [circle(12, 12, 9), path("M12 7v5l3.5 2")],
  [IconName.Chevron]: [path("M9 6l6 6-6 6")],
  [IconName.User]: [circle(12, 8, 4), path("M4 21c0-4.1 3.6-7 8-7s8 2.9 8 7")],
  [IconName.Layers]: [
    path("M12 3l9 5-9 5-9-5z"),
    path("M3 12.5l9 5 9-5"),
    path("M3 17l9 5 9-5"),
  ],
  [IconName.Box]: [
    path("M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5z"),
    path("M3.5 7.25L12 12l8.5-4.75"),
    path("M12 12v9.5"),
  ],
  [IconName.Alert]: [
    circle(12, 12, 9),
    path("M12 7.5v5.5"),
    path("M12 16.5v.01"),
  ],
  [IconName.TrendUp]: [path("M3 17l6-6 4 4 8-8"), path("M15 7h6v6")],
});
