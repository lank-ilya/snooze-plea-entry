// snooze-plea-entry — a tiny plea, delivered at maximum grogginess.
// The alarm gets diplomacy; the pillow gets custody for five more minutes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const destination: string = "/output/entry.txt";

// Build the sentence from sleepy fragments so the bargaining feels assembled
// at 6:59 a.m., not polished the night before.
const fragments: readonly string[] = [
  "Please, alarm, five more minutes",
  "I was mid-dream negotiating world peace",
  "and the treaty only needs my signature,",
  "which is currently face-down and drooling on the pillow.",
];

function assemblePlea(parts: readonly string[]): string {
  const [opening, ...rest] = parts;
  return `${opening} — ${rest.join(" ")}`;
}

const plea: string = assemblePlea(fragments);

if (plea.length > 280) {
  throw new Error(`Plea too long for a sleepy person: ${plea.length} chars`);
}

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, plea + "\n", "utf8");

console.log(plea);
console.log(`(${plea.length} characters)`);
