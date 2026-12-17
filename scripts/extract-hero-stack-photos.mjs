// One-off: pulls the embedded photos out of the CaseStackScroll component file
// and writes them to public/images/hero-stack/<key>.webp for the hero card stack.
// Usage: node scripts/extract-hero-stack-photos.mjs reports/case-stack-scroll.tsx
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const src = process.argv[2] ?? 'reports/case-stack-scroll.tsx';
const text = readFileSync(src, 'utf8');
const re = /"([pu]-[\w-]+)":"data:image\/webp;base64,([A-Za-z0-9+/=]+)"/g;
mkdirSync('public/images/hero-stack', { recursive: true });
let count = 0;
for (const [, key, b64] of text.matchAll(re)) {
  writeFileSync(`public/images/hero-stack/${key}.webp`, Buffer.from(b64, 'base64'));
  count += 1;
  console.log(`wrote ${key}.webp`);
}
console.log(count === 10 ? 'All 10 photos written.' : `Expected 10 photos, found ${count}.`);
