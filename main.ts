// Entry for make.fun bounty u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.
// Approach: one self-contained line/text, written verbatim to entry.txt;
// no external references, deterministic output (125 chars, max 140).
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Read the whole task twice, write down what 'done' means, and ask one good question before you touch anything you cannot undo.");

// Final text (125 characters) is the entry itself; wording kept
// tight so the joke/point lands in a single read.
