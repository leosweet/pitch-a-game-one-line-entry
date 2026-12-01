// INKBOUND — one-line game pitch (final).
// Built under makefun anchor f1d71f94dc2ca10b3c3cea2a1ae2efa6f5b06049
// (drand round 34449695): the kit init anchor for this entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "INKBOUND: a cartographer whose maps come alive — draw a bridge to escape the king's army tonight, but every line costs you a memory.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
