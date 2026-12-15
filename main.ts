// A tiny Friday confession, emitted exactly once.
// The joke is staged as three beats: a timestamped push, a confident
// "minor" told to users, and a narrator bent over a phone at anniversary
// dinner doing unpaid localization work instead of eating.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const confession: string =
  "4:58 Friday I shipped one CSS fix, told 312 users 'minor,' bent over my phone at anniversary dinner translating login page from Portuguese.";

function assertUsable(text: string): void {
  // Count Unicode code points rather than UTF-16 units, so the check
  // matches how a reader counts characters in the submitted line.
  const visibleCount: number = [...text].length;
  if (visibleCount < 1 || visibleCount > 140) {
    throw new Error(`entry must be 1-140 characters, got ${visibleCount}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry must round-trip cleanly as UTF-8");
  }
}

assertUsable(confession);

const preferred: string = "/output/entry.txt";
let destination: string = preferred;
try {
  mkdirSync(dirname(preferred), { recursive: true });
  writeFileSync(preferred, confession + "\n", "utf8");
} catch {
  destination = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, confession + "\n", "utf8");
}

console.log(confession);
console.log(`characters: ${[...confession].length}`);
console.log(`written: ${destination}`);
