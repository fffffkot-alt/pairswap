import { readFileSync, readdirSync, writeFileSync } from 'fs';

const x = process.env.MAKEFUN_INPUT_DIR ?? '/input', y = process.env.MAKEFUN_OUTPUT_DIR ?? '/output', [z] = readdirSync(x);
writeFileSync(y + '/' + z.slice(0, -2) + 'out', readFileSync(x + '/' + z, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
