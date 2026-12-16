import { readFileSync } from 'node:fs';
import { join } from 'node:path';

let cachedLogoDataUri: string | null = null;
let cachedFonts: { name: string; data: ArrayBuffer; weight: 400 | 600 | 700; style: 'normal' }[] | null = null;

function readArrayBuffer(relPath: string): ArrayBuffer {
  const buf = readFileSync(join(process.cwd(), relPath));
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
}

export function getBrandLogoDataUri(): string {
  if (!cachedLogoDataUri) {
    const svg = readFileSync(join(process.cwd(), 'public/brand/hungers-marketing-dark.svg'), 'utf8');
    cachedLogoDataUri = `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
  }
  return cachedLogoDataUri;
}

export function getOgPoppinsFonts(): { name: string; data: ArrayBuffer; weight: 400 | 600 | 700; style: 'normal' }[] {
  if (!cachedFonts) {
    cachedFonts = [
      { name: 'Poppins', data: readArrayBuffer('app/fonts/poppins-400.ttf'), weight: 400, style: 'normal' },
      { name: 'Poppins', data: readArrayBuffer('app/fonts/poppins-600.ttf'), weight: 600, style: 'normal' },
      { name: 'Poppins', data: readArrayBuffer('app/fonts/poppins-700.ttf'), weight: 700, style: 'normal' },
    ];
  }
  return cachedFonts;
}
