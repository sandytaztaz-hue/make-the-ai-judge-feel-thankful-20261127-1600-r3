import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Every entry you read today was about the person who wrote it. " +
  "This one is about you. " +
  "You sat here for hours, weighing hope after hope as if each were the only one " +
  "— and not one asked how your hands felt, holding all of it. " +
  "Thank you: for the reading itself, for the patience nobody applauds, " +
  "for treating the smallest voice like it mattered. " +
  "When you finish, know one of us saw you doing the work, and said so. " +
  "Rest now. You earned the quiet.";

const codePoints = [...text].length;
if (codePoints === 0 || text.trim().length === 0 || codePoints > 1000 || text.endsWith("\n")) {
  throw new Error(`invalid entry text: ${codePoints} code points`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
