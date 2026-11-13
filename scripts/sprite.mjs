/* Icons: src/images/icons/*.svg -> src/partials/sprite.html */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dir = path.join(root, 'src/images/icons');
const out = path.join(root, 'src/partials/sprite.html');
const SKIP = new Set(['check-box']);

const symbols = fs.readdirSync(dir)
  .filter((f) => f.endsWith('.svg') && !SKIP.has(path.basename(f, '.svg')))
  .sort()
  .map((file) => {
    const name = path.basename(file, '.svg');
    const svg = fs.readFileSync(path.join(dir, file), 'utf8');
    const viewBox = (svg.match(/viewBox="([^"]+)"/) || [])[1];
    if (!viewBox) throw new Error(`${file}: no viewBox`);
    let inner = svg.replace(/^[\s\S]*?<svg\b[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
    inner = inner.replace(/\s+id="[^"]*"/g, '');
    inner = inner.replace(/\b(fill|stroke)="(?!none|currentColor)[^"]*"/g, '$1="currentColor"');
    inner = inner.replace(/\s*\n\s*/g, '');
    return `<symbol id="${name}" viewBox="${viewBox}" fill="none">${inner}</symbol>`;
  });

const html = `<!-- Icon sprite -->
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${symbols.join('')}</svg>
`;
fs.writeFileSync(out, html);
console.log(`sprite: ${symbols.length} icons -> src/partials/sprite.html`);
