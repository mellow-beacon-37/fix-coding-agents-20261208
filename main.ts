// fix-coding-agents-20261208 — make.fun entry
// "One Sentence That Fixes Coding Agents" (u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
// Writes one system-prompt line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and to stdout. Fully deterministic: no time, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence (175 chars): closes the hallucinated-API loop — verify first,
// and when verification fails, admit it instead of inventing the call.
const SENTENCE =
  "Never call an API, function, or library you have not confirmed exists in this repo's code, docs, or lockfile; if you cannot verify it, say so and stop instead of inventing it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const text = SENTENCE + "\n";
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
process.stdout.write(text);
