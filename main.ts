// SPDX-License-Identifier: MIT
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, spoken by a quantum computer that took tech support's advice
// a little too literally.
const line =
  "Tech support told me to turn myself off and on again, so I did both at once — now I'm on hold with myself, and neither of us is picking up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, {
  encoding: "utf8",
  mode: 0o644,
});
chmodSync(join(outDir, "entry.txt"), 0o644);
