import { readdirSync, readFileSync, writeFileSync } from 'fs';
const [file] = readdirSync('/input');
const text = readFileSync('/input/' + file, 'utf8');
const result = text.split('\n').map((line) => Array.from(line).reverse().join('')).join('\n');
writeFileSync('/output/' + file.slice(0, -3) + '.out', text && !text.endsWith('\n') ? result + '\n' : result);
