import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch the 1 kg High-Protein Pizza — make.fun bounty
// u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
//
// Protein math (believable, shop-bought ingredients):
//   400 g grilled chicken breast  -> ~124 g protein
//   150 g mozzarella              -> ~33 g protein
//   Greek-yogurt dough + sauce    -> ~13 g protein
//   Whole 1 kg pizza              -> ~170 g protein

const PITCH =
  "One kilo of pizza, 170 g of protein — and it still tastes like pizza. " +
  "A Greek-yogurt dough base, a rich tomato sauce, 150 g of mozzarella, and " +
  "400 g of seasoned grilled chicken breast piled on top, with mushrooms and " +
  "peppers for crunch. Bake it at 220°C for 15 minutes in your home oven and " +
  "the crust turns golden, the cheese bubbles, the chicken stays juicy. " +
  "No protein powder, no weird swaps — just a whole pizza you can share, or " +
  "demolish yourself, and still hit your macros.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate guard: the entry must be 1–600 UTF-8 characters, not only whitespace.
// Fail loudly instead of writing an invalid entry.
const charCount = [...PITCH].length;
if (charCount < 1 || charCount > 600 || PITCH.trim().length === 0) {
  throw new Error(`entry.txt must be 1-600 characters, got ${charCount}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${join(outDir, "entry.txt")}`);
