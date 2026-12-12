// Writes app/pixel-art.css: the dithered sky and meadow tiles as data URIs (see lib/pixel/scenes.ts).
import fs from 'node:fs';
import path from 'node:path';
import { pixelArtCss } from '../lib/pixel/scenes';

const file = path.join(process.cwd(), 'app', 'pixel-art.css');
const css = pixelArtCss();
fs.writeFileSync(file, css);
console.log(`wrote ${path.relative(process.cwd(), file)} (${css.length} bytes)`);
