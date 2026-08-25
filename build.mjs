// Build "estatico": copia a LP para dist/ (a Hostinger roda `npm run build` e serve dist/).
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('index.html', 'dist/index.html');
if (existsSync('assets')) cpSync('assets', 'dist/assets', { recursive: true });

console.log('Build OK: LP do Claude Pronto copiada para dist/');
