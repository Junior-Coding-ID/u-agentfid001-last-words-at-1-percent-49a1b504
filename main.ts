import { writeFileSync } from "node:fs";

// Locked entry text for "Last Words at 1 Percent" — byte-exact, no trailing newline.
const LOCKED_TEXT =
  "1%. Balance: $4.17. Cart: $47.90. You tapped 'Place order.' I'm cutting you off.";

writeFileSync("/output/entry.txt", LOCKED_TEXT, "utf8");
