// One Line, No Deadline Met — make.fun entry
// A single-line joke that gives an excuse for a missed deadline.
// Judge: a comedy editor weighing (1) it really is a missed-deadline
// excuse, (2) a real joke with a turn, (3) one clean sentence with the
// punch at the end, (4) sounds like a cornered person, (5) a fresh angle.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't miss the deadline — I just gave it the same extension my boss gives my raise every year: we'll circle back next quarter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
