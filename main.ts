import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete donut recipe for 1 kg of high-protein flour.
// Gate: /output/entry.txt must be 1-1000 UTF-8 characters.
const TEXT = `Cloud-Soft High-Protein Donuts (makes 24)

Dough: 1 kg high-protein flour, 14 g instant yeast, 90 g sugar, 3 large eggs, 420 ml warm milk (40°C), 90 g soft butter, 13 g fine salt.

Mix flour, yeast, sugar and salt. Beat in eggs and warm milk, knead 10 minutes until smooth and elastic. Work in butter a little at a time, knead 5 more minutes until silky. Cover, proof 60–90 minutes at 25–28°C until doubled. Roll 1.5 cm thick, cut 8 cm rings, proof again 30 minutes until puffy.

Fry at 175°C, 2 minutes per side, until deep golden. Drain on a rack.

Glaze 1 — Vanilla bean: whisk 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts.
Glaze 2 — Chocolate malt: melt 150 g dark chocolate with 40 g butter and 2 tbsp malt syrup; dip, scatter crushed malt balls.

Tips: 1) Hold oil at 175°C — cooler soaks in greasy, hotter browns raw middles. 2) Never skip the second proof; it makes them rise fully. 3) Glaze while just warm so it sets glossy; eat within a day, stored airtight.`;

// Char-count gate: the recipe must be 1-1000 characters, non-blank.
if (TEXT.length < 1 || TEXT.length > 1000) {
  throw new Error(`entry text is ${TEXT.length} chars, must be 1-1000`);
}
if (!TEXT.trim()) {
  throw new Error("entry text must not be only whitespace");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // uid-65534-safe: mkdir the dir, clear only its CONTENTS, never delete the dir itself.
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
