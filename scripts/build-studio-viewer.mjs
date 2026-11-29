import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const requestedCheckout = process.argv[2];
assert(requestedCheckout, 'Pass the Studio release checkout as the first argument.');
const studio = path.resolve(requestedCheckout);
const pin = '5609c90a90b9e2ae4253c42a04ccd05a6ac5a3e5';
assert.equal(execFileSync('git', ['rev-parse', 'HEAD'], { cwd: studio, encoding: 'utf8' }).trim(), pin);
assert.equal(execFileSync('git', ['status', '--porcelain', '--untracked-files=no'], {
  cwd: studio, encoding: 'utf8'
}).trim(), '', 'Build from an unchanged Studio source checkout.');
const { build } = await import(pathToFileURL(path.join(studio, 'node_modules/vite/dist/node/index.js')));
const output = path.resolve(import.meta.dirname, '../src/studio-viewer');
await build({
  configFile: false,
  root: path.join(import.meta.dirname, 'studio-viewer'),
  base: './',
  esbuild: { jsx: 'automatic' },
  resolve: {
    alias: {
      '@studio': path.join(studio, 'src'),
      react: path.join(studio, 'node_modules/react'),
      'react-dom': path.join(studio, 'node_modules/react-dom'),
      vexflow: path.join(studio, 'node_modules/vexflow/build/esm/entry/vexflow-bravura.js')
    }
  },
  build: {
    outDir: output,
    emptyOutDir: true,
    sourcemap: false
  }
});
const licenses = ['react', 'react-dom', 'scheduler', 'vexflow', 'lucide-react']
  .map(name => name + '\n' + readFileSync(path.join(studio, 'node_modules', name, 'LICENSE'), 'utf8'));
licenses.push(readFileSync(new URL('./studio-viewer/notation-font-licenses.txt', import.meta.url), 'utf8'));
writeFileSync(path.join(output, 'LICENSES.txt'), licenses.join('\n\n'));
