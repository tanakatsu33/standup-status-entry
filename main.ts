import * as fs from "node:fs";
import * as path from "node:path";

// Join the status parts with single spaces to preserve the exact entry text.
const shippedPart = "Done: migrated 8,000 rows without losing one.";
const doingPart = "Doing: explaining where row 8,001 went.";
const blockerPart = "Blocker: it was in the demo I deleted at 03:12 to 'keep things clean.'";
const entry = [shippedPart, doingPart, blockerPart].join(" ");

if (entry.length === 0 || entry.length > 160) {
  throw new Error("Entry must contain between 1 and 160 characters.");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must not contain a newline.");
}

const outputPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, entry, "utf8");

// Verify the persisted bytes, including the absence of a trailing newline.
if (!fs.readFileSync(outputPath).equals(Buffer.from(entry, "utf8"))) {
  throw new Error("Output file does not exactly match the entry.");
}
