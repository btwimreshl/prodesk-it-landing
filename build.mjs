import { cpSync, mkdirSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
cpSync('index.html', 'dist/index.html');
cpSync('script.js', 'dist/script.js');
cpSync('styles.css', 'dist/styles.css');
cpSync('assets', 'dist/assets', { recursive: true });
console.log('dist/ ready: index.html + styles.css + script.js + assets/');
