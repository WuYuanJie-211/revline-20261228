import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const text = Array.from(readFileSync('/input/' + readdirSync('/input')[0], 'utf8').split('\n').reverse().join('\n')).reverse().join('');
writeFileSync('/output/' + readdirSync('/input')[0].slice(0, -2) + 'out', text && !text.endsWith('\n') ? text + '\n' : text);
