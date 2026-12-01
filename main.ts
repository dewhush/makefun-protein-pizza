// Pitch the 1 kg High-Protein Pizza: writes the pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One kilo, 180g protein, zero regrets: Greek-yogurt dough, chicken, egg white and low-fat mozzarella in one glorious wheel. It's not a cheat meal — it's a macro with a crust.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
