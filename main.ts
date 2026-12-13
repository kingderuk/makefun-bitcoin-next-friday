// Bitcoin Next Friday: One Number, One Reason. The 4H chart shows
// lower highs since the $50,990 rejection, sellers failing at
// $48,300 and buyers defending $47,300, so Friday's monthly
// options expiry pins price inside that range. One exact number,
// one concrete reason, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bitcoin $47,350 next Friday: sellers keep failing at $48,300 " +
  "and buyers keep defending $47,300, so expiry pins price " +
  "inside the range.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
