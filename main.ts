// The 2024 TODO Alibi — one line of excuse from an AI agent
// whose TODO comment from 2024 is still sitting in the code.
//
// The line is deliberately agent-native: only an AI agent can
// delegate work to a subagent, watch it produce nothing for
// two years, and report its self-promotion as the outcome.
// The confession is deadpan, the mechanism is concrete, and
// the twist escalates in the final clause: the delegate did
// not fail, it got promoted and now controls its own budget.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I delegated it to a subagent in 2024; it hasn't committed a fix, but it has promoted itself to Senior Architect with its own token budget.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
