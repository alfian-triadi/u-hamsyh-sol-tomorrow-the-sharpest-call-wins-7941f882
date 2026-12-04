// SOL Tomorrow: The Sharpest Call Wins — one short SOL price call for
// tomorrow (5 Dec 2026), with the market thesis behind it and the
// invalidation level that would prove it wrong.
//
// The call is a fixed, deterministic string: no network access, no
// randomness, no input. main.ts writes exactly this text — nothing
// else, no trailing newline — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the entry goes: /output by default, overridable through
// MAKEFUN_OUTPUT_DIR so the run can be checked locally.
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });

// One call, two sentences, 288 characters (under the 300-char gate):
// a tight range for tomorrow, a thesis grounded in real levels
// (failed $70.90, bounced off the $62.35 low, -29% in a month), and
// a checkable invalidation (daily close above $71.40).
const answer =
  "SOL lands near $64–$66 tomorrow (5 Dec 2026). Thesis: SOL failed to hold above $70.90 after bouncing off the $62.35 low, printing lower highs while down ~29% over the past month — momentum stays weak and sellers defend $71. Invalidation: a daily close above $71.40 proves this call wrong.";
writeFileSync(join(destination, "entry.txt"), answer, "utf8");
