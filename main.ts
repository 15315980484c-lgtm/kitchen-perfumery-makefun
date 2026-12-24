import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const TEXT = `Santal-Inspired Perfume (inspired-by only, not the real Santal 33 formula)
Dry, creamy sandalwood-leather. Amounts in grams; 10.00 g concentrate.

Top: bergamot FCF 0.60 g, cardamom oil 0.25 g, violet leaf absolute 0.08 g.
Heart: iris butter 0.45 g, alpha-ionone 0.70 g, ambrette seed CO2 0.35 g.
Base: sandalwood oil 2.70 g, Atlas cedarwood 1.20 g, Iso E Super 2.40 g, Ambroxan 0.55 g, leather accord 0.35 g, dry papyrus accord 0.37 g.

Dilution: 15% EDP = 1.50 g concentrate + 8.50 g perfumer's alcohol. Rest 48 hours, blotter-test, adjust in 0.05 g steps.
Mixing and maceration: weigh into amber glass base-to-top, stir, cap. Macerate 2-4 weeks cool/dark, shake daily in week 1, filter if cloudy, bottle.
Safety: patch test diluted perfume on inner elbow 24 hours; stop if irritation. Allergens may include limonene, linalool, ionones: keep levels IFRA-aware, avoid oxidized citrus, store sealed from heat/light. Keep from eyes/children; not for ingestion or broken skin.`;

const isMain =
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1];

if (isMain) {
  const outputPath = "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, TEXT, { encoding: "utf8", mode: 0o644 });
  console.log(TEXT);
}
