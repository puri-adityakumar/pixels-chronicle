import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/scenes', { recursive: true });
for (const folder of ['.', 'scenes']) {
  for (const file of readdirSync(folder).filter(name => name.endsWith('.html'))) {
    cpSync(`${folder}/${file}`, `dist/${folder}/${file}`);
  }
}
for (const name of ['assets', 'CONTRIBUTING.md', 'LICENSE']) {
  cpSync(name, `dist/${name}`, { recursive: true });
}
