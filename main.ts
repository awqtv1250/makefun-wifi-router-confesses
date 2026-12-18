import { mkdirSync, writeFileSync } from 'fs';
// The router's midnight confession, in its own words:
const parts = [
  "I don't die at midnight — I reboot to escape ",
  'your 47 tabs, three video calls, and that one printer ',
  'still asking for a password from 2019.',
];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
