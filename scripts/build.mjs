import { execFileSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

rmSync(`${root}/dist`, { recursive: true, force: true });
execFileSync('node', ['node_modules/typescript/bin/tsc'], { cwd: root, stdio: 'inherit' });
cpSync(`${root}/src/styles`, `${root}/dist/styles`, { recursive: true });
