import { readFileSync, readdirSync, writeFileSync } from 'fs';

const x_ = process.env.MAKEFUN_INPUT_DIR ?? '/input', [z_] = readdirSync(x_);
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR ?? '/output') + '/' + z_.slice(0, -2) + 'out', readFileSync(x_ + '/' + z_, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
