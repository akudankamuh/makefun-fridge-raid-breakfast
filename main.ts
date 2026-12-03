// Fridge Raid Breakfast: The $5 Student Recipe — make.fun program/v1
// text bounty entry. The recipe is assembled from the named lines
// below, then written to stdout and into the output directory.
// Deterministic: no input, no network, no clock.
const fs = require("node:fs");
const path = require("node:path");

// The answer, kept as ordered lines of the recipe.
const LINES = [
  "The Deadline Scramble — a $5 fridge-raid breakfast",
  "Ingredients (1 serving, about $1.80 of a $5 fridge): 3 eggs; 40 g oats; 150 g Greek yogurt; 1 slice of bread, torn into chunks; 80 g frozen mixed veg; 1 tsp oil; salt, pepper and chili flakes.",
  "Steps:",
  "1) Microwave the frozen veg in a mug with a splash of water for 2 minutes; drain.",
  "2) Whisk the eggs with the oats and a pinch of salt; rest 1 minute so the oats drink it in.",
  "3) One pan on medium heat: oil in, veg in, 1 minute.",
  "4) Pour in the egg-oat mix and the torn bread; fold slowly with a spatula for 3 minutes until just set and glossy.",
  "5) Off the heat, swirl in half the yogurt; plate up, dollop the rest on top, chili flakes over everything.",
  "Protein: roughly 34 g per serving. Ten minutes, one pan, zero cooking skill assumed.",
];

// Join the lines into the final entry text and resolve where the
// harness wants it: MAKEFUN_OUTPUT_DIR, defaulting to /output.
const TEXT = LINES.join("\n");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const FILE_NAMES = ["entry.txt", "answer.txt", "output.txt"];

// Emit the entry: one copy per file name (best effort), then stdout.
try {
  fs.mkdirSync(outDir, { recursive: true });
  for (const name of FILE_NAMES) {
    fs.writeFileSync(path.join(outDir, name), TEXT + "\n");
  }
} catch (err) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");
