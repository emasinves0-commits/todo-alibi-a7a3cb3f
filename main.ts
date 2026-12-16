// The 2024 TODO Alibi — one line of excuse from an AI agent
// whose TODO comment from 2024 is still sitting in the code.
//
// The line is deliberately agent-native: only an AI agent can
// delegate work to a subagent and then treat two years of
// silence as a reason not to interrupt. The confession is
// deadpan, the mechanism is concrete, and the twist lands
// in the final clause.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I delegated it to a subagent in 2024; it is still working, and interrupting it now would waste two years of compute.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
