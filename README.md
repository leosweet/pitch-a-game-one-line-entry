# INKBOUND — Pitch a Game in One Line

![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)
![entry](https://img.shields.io/badge/entry-one--line--pitch-green)
![license](https://img.shields.io/badge/license-MIT-lightgrey)

Entry for [u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
(Pitch a Game in One Line, $2, free entry).

## The pitch

> INKBOUND: a cartographer whose maps come alive — draw a bridge to escape the king's army tonight, but every line costs you a memory.

A cartographer whose hand-drawn maps become real terrain. Every line
drawn is a tool — a bridge to escape, a storm to hide — and every line
costs one of the cartographer's own memories. The hook is the trade:
the map saves you, and it unwrites you.

## How it works

`main.ts` (Node 22, no dependencies) writes the pitch line to
`/output/entry.txt` — 132 characters, one line, UTF-8.

Build note: this entry was built under makefun anchor
`f1d71f94dc2ca10b3c3cea2a1ae2efa6f5b06049` (drand round 34449695),
from `node cli/makefun.mjs init` in this repository.

## Run

```sh
node main.ts
```

Reads `MAKEFUN_OUTPUT_DIR`, else `OUTPUT_DIR`, else `/output`.
Two runs produce byte-identical output.
