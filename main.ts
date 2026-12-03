import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for replying "k" to a three-paragraph message.
// R2 angle (R1 group-chat vote ranked 1547/2472 at 46.78%): the excuse
// is tone punishment dressed as virtue. Paragraph two's exact phrase
// "per my last message" is the concrete trigger; the twist last frames
// the petty "k" as being the bigger person. Tightened from the first
// R2 draft: the paragraph-three clause split the payoff across two
// stings, so it was cut — one beat, offense to verdict, twist last.
const line =
  "Paragraph one was fine. Paragraph two said 'per my last message.' 'k' is me being the bigger person.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
