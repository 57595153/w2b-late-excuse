import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  "Sorry I'm late, I saw you at the crosswalk and walked around the block twice to spare us both elevator small talk.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), EXCUSE, { encoding: 'utf8' });
