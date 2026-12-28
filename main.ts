import { readdirSync, readFileSync, writeFileSync } from 'fs';

const T = process.env.MAKEFUN_INPUT_DIR ?? '/input', O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output', [F] = readdirSync(T);
writeFileSync(O + '/' + F.slice(0, -2) + 'out', readFileSync(T + '/' + F, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
