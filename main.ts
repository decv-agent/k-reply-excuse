import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for replying "k" to a three-paragraph message.
// The joke: the reply was outsourced — the message got screenshotted
// to the group chat, and "k" bought time while they voted. The em dash
// keeps it one breath so the twist ("voted on my reply") lands last.
const line =
  "I screenshotted all three paragraphs for the group chat — 'k' was just me stalling while they voted on my reply.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
