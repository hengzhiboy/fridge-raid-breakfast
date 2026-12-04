// Fridge Raid Breakfast: The $5 Student Recipe Contest — make.fun entry.
// Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+, standard library only, no network, deterministic:
// both grading runs write the same bytes.
//
// Entry constraints (from the bounty rules):
// - A complete breakfast recipe made from common fridge leftovers.
// - Readable as plain text: title, ingredients, numbered steps.
// - Must stay under 1000 characters; this entry is 719 characters,
//   and the runtime guard below enforces the 1000-character cap.

const MAX_LENGTH = 1000;
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `The 10-Minute Fridge-Raid Power Scramble (serves 1, about 10 minutes, about $2)

Ingredients:
- 2 eggs
- 100 g Greek yogurt
- 1 slice of bread
- 30 g grated cheese
- 1 handful (about 80 g) frozen mixed veg
- 1 tsp butter or oil, salt, pepper, pinch of chilli flakes

Steps:
1. Melt the butter in a pan over medium heat, tip in the frozen veg and fry for 2 minutes.
2. Beat the eggs with the yogurt, salt and pepper.
3. Pour into the pan and stir gently until just starting to set, then sprinkle over the cheese.
4. Lay the bread flat in the pan edge to toast while the eggs finish, about 1 minute.
5. Slide the scramble onto the plate, scatter chilli flakes on top, eat with the toast.

Protein: about 29 g per serving.`;

// Guard: the bounty caps the recipe at 1000 characters. Fail loudly
// instead of writing an entry that would be rejected.
if (ENTRY.length > MAX_LENGTH) {
  throw new Error(`recipe is ${ENTRY.length} characters, over the ${MAX_LENGTH} limit`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, ENTRY, 'utf8');
chmodSync(file, 0o644);
console.log(`wrote ${file} (${ENTRY.length} characters)`);
