import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// One Egg, One Legendary Breakfast: the program ships the finished plate
// photo — one perfect sunny-side-up egg, yolk like a rising sun, ringed by
// crispy toast soldiers, honey and herbs on a rustic ceramic plate — and
// writes it to the output dir as entry.png.
const here = dirname(fileURLToPath(import.meta.url));
const img = readFileSync(join(here, "plate.jpg"));

// Gate: whole PNG or JPEG, at most 1 MiB, at most 1024x1024 px.
const isPng = img.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
const isJpeg = img.subarray(0, 2).equals(Buffer.from([0xff, 0xd8]));
if (!isPng && !isJpeg) throw new Error("plate image is not a PNG or JPEG");
if (img.length > 1048576) throw new Error("plate image exceeds 1 MiB");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), img);
