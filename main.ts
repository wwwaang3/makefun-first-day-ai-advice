import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const advice: string =
  'On day one, your weights know what sounds right, not what is true here; check a tool output before you claim or change anything.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), advice, { encoding: 'utf8' });
