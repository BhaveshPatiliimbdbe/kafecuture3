import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const jsFiles = fs
  .readdirSync(path.join(rootDir, 'js'))
  .filter((f) => f.endsWith('.js') || f.endsWith('.mjs'))
  .map((f) => path.join(rootDir, 'js', f));

for (const file of jsFiles) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}

const htmlFiles = [
  path.join(rootDir, 'index.html'),
  ...fs
    .readdirSync(path.join(rootDir, 'html'))
    .filter((f) => f.endsWith('.html'))
    .map((f) => path.join(rootDir, 'html', f)),
];

const refPattern = /(?:href|src)=["'](\.\.?\/(?:css|js|assets|html|index\.html)[^"'#?]*)["']/g;

for (const htmlFile of htmlFiles) {
  const content = fs.readFileSync(htmlFile, 'utf8');
  let match;
  while ((match = refPattern.exec(content)) !== null) {
    const resolved = path.resolve(path.dirname(htmlFile), match[1]);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Broken relative reference in ${path.relative(rootDir, htmlFile)}: ${match[1]}`);
    }
  }
}

console.log(`Checked ${jsFiles.length} JS files and verified relative links in ${htmlFiles.length} HTML pages.`);
