// Bundles the untouched templates/bridge source + Remotion shims into ONE standalone zero-UI HTML file.
// usage: node build.mjs [<name>]   ->  out/<name>.html  (default: bridge)
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';                import esbuild from 'esbuild';
                                                  const HERE = path.dirname(fileURLToPath(import.meta.url));
const name = (process.argv.slice(2).find((a) => !a.startsWith('--'))) ?? 'bridge';
const alias = {                                     name: 'remotion-alias',
  setup(b) {
    b.onResolve({filter: /^remotion$/}, () => ({path: path.join(HERE, 'shim_remotion.tsx')}));
    b.onResolve({filter: /^@remotion\/three$/}, () => ({path: path.join(HERE, 'shim_remotion_three.tsx')}));
  },
};
const result = await esbuild.build({
  entryPoints: [path.join(HERE, 'entry.tsx')],
  bundle: true, minify: true, format: 'iife', target: ['es2020'], write: false, outdir: path.join(HERE, 'dist'),
  nodePaths: [path.join(HERE, 'node_modules')],
  define: {'process.env.NODE_ENV': '"production"'},
  loader: {'.woff2': 'dataurl', '.woff': 'dataurl', '.png': 'dataurl', '.jpg': 'dataurl', '.svg': 'dataurl'},
  plugins: [alias],
  logLevel: 'warning',
});
const js = result.outputFiles.find((f) => f.path.endsWith('.js')).text;
const css = result.outputFiles.find((f) => f.path.endsWith('.css'))?.text ?? '';
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${name}</title>
<style>html,body,#root{margin:0;padding:0;width:100%;height:100%;background:#000;overflow:hidden}${css}</style></head>
<body><div id="root"></div><script>${js.replace(/<\/script>/gi, '<\\/script>')}</script></body></html>`;
const out = path.join(HERE, 'out', `${name}.html`);
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, html);
console.log('Built', out, (html.length / 1024 / 1024).toFixed(2) + ' MB');
