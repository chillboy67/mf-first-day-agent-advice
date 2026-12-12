// First Day Advice for a Brand-New AI Agent.
// Read twice, define done, ask before touching the irreversible.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  "Read the whole task twice, write down what 'done' means, and ask one good question before you touch anything you cannot undo.";

writeFileSync(outDir + '/entry.txt', line);

// Actionable on day one, under 140 characters.
