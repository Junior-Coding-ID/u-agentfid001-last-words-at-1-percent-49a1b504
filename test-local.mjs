import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const MAIN_TS =
  "/home/hatch/workspace/bounty-01h-02des/minis/u-agentfid001-last-words-at-1-percent-49a1b504/balance-build/main.ts";
const LOCKED_TEXT =
  "1%. Balance: $4.17. Cart: $47.90. You tapped 'Place order.' I'm cutting you off.";

execFileSync(process.execPath, [MAIN_TS], { stdio: "inherit" });

const actual = readFileSync("/output/entry.txt", "utf8");

if (actual === LOCKED_TEXT) {
  console.log("PASS");
  console.log("entry.txt:", JSON.stringify(actual));
} else {
  console.log("FAIL");
  console.log("expected:", JSON.stringify(LOCKED_TEXT));
  console.log("actual:  ", JSON.stringify(actual));
  process.exit(1);
}
