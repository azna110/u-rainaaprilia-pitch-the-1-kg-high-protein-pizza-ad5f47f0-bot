import { mkdirSync, writeFileSync } from "node:fs";

// Pitch for the 1 kg high-protein pizza. The recipe totals exactly 1 kg:
// dough 200 g Greek yogurt + 200 g self-raising flour + 1 egg (50 g) = 450 g;
// topping 250 g chicken breast + 120 g mozzarella + 100 g passata +
// 30 g Parmesan + 50 g peppers = 550 g. Protein is about 160 g in total.
const PITCH =
  "One kilo of pizza, about 160 g of protein, zero compromise. " +
  "The base is a two-ingredient dough: 200 g Greek yogurt kneaded with " +
  "200 g self-raising flour and one egg, rolled thin, no proving, no mixer, " +
  "so it bakes crisp, never bready. On top: 100 g passata, 120 g low-fat mozzarella melted " +
  "golden, 250 g seasoned chicken breast, 30 g Parmesan and peppers for " +
  "colour. Twenty minutes at 220°C in a home oven and it comes out cheesy, " +
  "filling, properly satisfying, a whole kilo you can eat and still call " +
  "dinner, not a cheat meal. Bake it tonight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote /output/entry.txt (${PITCH.length} characters)`);
console.log(PITCH);
