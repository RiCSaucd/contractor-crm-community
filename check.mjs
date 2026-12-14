import { readFileSync } from 'node:fs';
import { quoteStatus } from './quote.mjs';
const file = process.argv[2] || new URL('./example.json', import.meta.url);
const inquiry = JSON.parse(readFileSync(file, 'utf8'));
console.log(JSON.stringify(quoteStatus(inquiry.events), null, 2));
