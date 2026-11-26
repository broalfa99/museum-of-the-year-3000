// Museum of the Year 3000 — make.fun entry
// Writes the museum label to /output/entry.txt (gate: UTF-8, 1-200 chars).
// Candidates weighed against the judge brief (deadpan curator, year-3000
// misreading, joke lands on first read, fresh object/angle):
//  1. Plastic fork, c. 2025. A four-pronged crown, worn at feasts by peasants who had given up on the soup.
//  2. Group chat, c. 2024. A sacred scroll where 47 humans gathered daily to ignore each other in perfect silence.
//  3. Parking meter, c. 2020. A small metal priest. Citizens fed it coins and prayed their car would still be there.
//  4. House key, c. 2025. A tiny metal wand. Waved at doors, it decided who belonged and who slept outside.
//  5. Selfie stick, c. 2019. A sceptre for the lonely king, extending his arm so his face could rule the frame alone.
//  6. "I agree to the terms and conditions", c. 2024. The most-read lie in human history, sworn billions of times a day by people who read none of it.
//  7. Bubble wrap, c. 2023. Sacred armour for fragile goods. Humans popped it for luck, then shipped the box anyway.
//  8. Wi-Fi password, c. 2025. The secret word of every household, whispered to guests like a blessing and changed after every argument.
//  9. Traffic cone, c. 2022. A small orange god. Wherever it stood, humans obeyed, even when no one was digging.
// 10. Remote control, c. 2020. The throne of the living room. Whoever held it ruled the evening; whoever lost it ruled nothing.
// 11. Sticky note, c. 2024. A yellow prayer, stuck to glowing rectangles to remind humans of things they had already forgotten.
// 12. QR code, c. 2023. A maze printed on paper. Humans pointed their phones at it and waited, as if it might answer.
// Picked #9: fresh object (not in the kit's examples), true-and-absurd
// misreading ("small orange god" + obeyed even with no digging), deadpan,
// no explanation of its own joke, lands on first read.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "Traffic cone, c. 2022. A small orange god. Wherever it stood, humans obeyed, even when no one was digging.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = LABEL.trim();
// Gate guard: the sealed scorer rejects anything but 1-200 chars of
// non-whitespace text, and the judge reads one line — enforce both here
// so a bad label fails loudly at build time instead of at grading.
if (text.length < 1 || text.length > 200) {
  throw new Error(`label must be 1-200 chars, got ${text.length}`);
}
if (/\n/.test(text) || /\s{2,}/.test(text)) {
  throw new Error("label must be a single line with single spaces");
}
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
console.log(`wrote ${text.length} chars to ${outDir}/entry.txt`);
