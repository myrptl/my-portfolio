const PAD_LENGTH = 2;
const PAD_CHAR = "0";

/** 1 -> "01", like a timing-screen position. */
export function padNumber(value) {
  return String(value).padStart(PAD_LENGTH, PAD_CHAR);
}
