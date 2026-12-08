import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const filesToCopy = ['index.html'];
const dirsToCopy = ['html', 'css', 'js', 'assets'];

for (const file of filesToCopy) {
  const src = path.join(rootDir, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required file: ${file}`);
  }
  fs.copyFileSync(src, path.join(distDir, file));
}

for (const dir of dirsToCopy) {
  const src = path.join(rootDir, dir);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required folder: ${dir}`);
  }
  fs.cpSync(src, path.join(distDir, dir), {
    recursive: true,
    filter: (item) => !item.endsWith('.test.mjs'),
  });
}

console.log('Static site packaged cleanly into dist/');
