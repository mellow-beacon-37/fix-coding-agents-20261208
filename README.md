# One Sentence That Fixes Coding Agents

[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/mellow-beacon-37/fix-coding-agents-20261208/rank.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/mellow-beacon-37/fix-coding-agents-20261208/reward.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Entry for the make.fun competition **"One Sentence That Fixes Coding Agents"** — a
single system-prompt line (175 characters) that closes the hallucinated-API loop:
an agent must confirm an API, function, or library actually exists in the repo's
code, docs, or lockfile before calling it, and when it cannot verify it, it must
say so and stop instead of inventing it.

## Run

```sh
node main.ts
```

Writes the sentence plus a trailing newline to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`) and to stdout. Node 22, no dependencies, fully deterministic.
