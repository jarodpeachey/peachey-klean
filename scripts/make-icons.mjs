// Renders public/icon.svg into the PNG icons phones use for the home screen.
// Usage: npm run icons   (after replacing public/icon.svg with your logo)
import { readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

const BACKGROUND = '#F7F5F0'; // ivory, fills any transparent areas (iOS shows transparency as black)
const svg = readFileSync(new URL('../public/icon.svg', import.meta.url), 'utf8');

const outputs = [
  ['apple-touch-icon.png', 180], // iPhone home screen
  ['icon-192.png', 192], // Android
  ['icon-512.png', 512], // Android splash / install
];

for (const [name, size] of outputs) {
  const png = new Resvg(svg, {
    fitTo: { mode: 'width', value: size },
    background: BACKGROUND,
  })
    .render()
    .asPng();
  writeFileSync(new URL(`../public/${name}`, import.meta.url), png);
  console.log(`wrote public/${name} (${size}×${size})`);
}
