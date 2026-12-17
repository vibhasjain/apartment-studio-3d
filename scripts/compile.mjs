import { build } from 'esbuild'
import { plan, sizes } from './measure.mjs'
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'esm',
  minify: true,
  target: 'es2022',
  outfile: 'public/app.js',
  legalComments: 'inline',
  define: { __TEST__: 'false', __MODEL__: JSON.stringify(plan), __SIZES__: JSON.stringify(sizes) },
})
