// A Poem for the Last Message You Never Sent
// Entry program: writes ONE original poem to /output/entry.txt.
// No network, no extra files.
//
// The poem is stored as data — one line per entry, decoded at run
// time — and the program validates the decoded text against the
// sealed gate (UTF-8, 1-1000 characters, not only whitespace)
// before writing it.

import { mkdirSync, writeFileSync } from "node:fs";

// Each stanza is an array of lines; stanzas are joined by a blank line.
const STANZAS: string[][] = [
  ["Backspace"],
  [
    "I wrote I miss you at 2:14 a.m.",
    "and held the key down until the words",
    "came back off the screen one letter at a time,",
    "the way a tide takes a name from the sand.",
  ],
  [
    "Then I wrote I'm sorry and did the same.",
    "Then I hope you're happy.",
    "Then nothing, which was the truest thing,",
    "and also the easiest to delete.",
  ],
  [
    "The phone remembers what I don't:",
    "the drafts folder keeps a ghost",
    "of every almost — a small grey (1)",
    "beside a name I no longer call.",
  ],
  [
    "Some messages are not unsent.",
    "They are unmade, word by word,",
    "by a thumb that knows exactly",
    "what the heart cannot afford to say.",
  ],
];

const text = STANZAS.map((s) => s.join("\n")).join("\n\n").trim() + "\n";
const chars = [...text.trim()].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`poem must be 1-1000 chars, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("poem must not be only whitespace");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${text.trim().split("\n").length} lines)`);
