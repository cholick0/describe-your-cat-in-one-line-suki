import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Describe Your Cat in One Line — make.fun entry program.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and read as one line.
const ENTRY =
  "Suki, a tabby with one permanently folded ear, brings in one dry leaf every night at 9:40, drops it in my left shoe, then sits staring until I say thank you.";

function fail(message: string): never {
  throw new Error(`gate validation failed: ${message}`);
}

const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 200) {
  fail(`entry is ${charCount} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
const bytes = Buffer.from(ENTRY, "utf8");
if (bytes.toString("utf8") !== ENTRY) {
  fail("entry is not valid UTF-8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The output folder may be a mounted volume: create it if missing, but
// never delete or recreate it.
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, bytes);

// Read back and require byte-identical content.
const readBack = readFileSync(outputPath);
if (!readBack.equals(bytes)) {
  fail("read-back of entry.txt is not byte-identical to the entry");
}

console.log(`wrote ${outputPath} (${charCount} characters, ${bytes.length} bytes)`);
