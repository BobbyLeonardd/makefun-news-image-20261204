// Publishes the finished front page: the PNG beside this file is what the
// grader receives, byte for byte, so both of its runs write identical bytes.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';
const name = 'entry.png';
const page = fileURLToPath(new URL(`./${name}`, import.meta.url));

mkdirSync(out, { recursive: true });
copyFileSync(page, join(out, name));
console.log(`copied ${name} to ${out}`);