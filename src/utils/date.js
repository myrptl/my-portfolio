import { copy } from "../data/copy.js";

const monthYear = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
});

/** "2022-06" -> "Jun 2022". */
export function formatYearMonth(isoYearMonth) {
  const [year, month] = isoYearMonth.split("-").map(Number);
  return monthYear.format(new Date(year, month - 1));
}

/** "2022-06", undefined -> "Jun 2022 – Present". */
export function formatDateRange(start, end) {
  const finish = end ? formatYearMonth(end) : copy.present;
  return `${formatYearMonth(start)}${copy.rangeSeparator}${finish}`;
}
