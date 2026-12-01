import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const webRoot = join(root, 'capacitor-web');
const publicRoot = join(webRoot, 'public');
await mkdir(publicRoot, { recursive: true });

let html = await readFile(join(root, 'index.html'), 'utf8');
html = html
  .replaceAll('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js', 'firebase/app')
  .replaceAll('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js', 'firebase/auth')
  .replaceAll('https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js', 'firebase/firestore');
await writeFile(join(webRoot, 'index.html'), html, 'utf8');

for (const file of ['manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png']) {
  await copyFile(join(root, file), join(publicRoot, file));
}
console.log('Prepared the original Saimoon website without changing its UI.');
