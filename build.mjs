import { build } from 'esbuild';

// The HTML pages, form handler, chatbot and static assets are maintained directly.
await build({
  entryPoints: ['src/app.jsx'],
  bundle: true,
  external: ['*.webp', '*.svg', '*.woff2', '*.png'],
  minify: true,
  outfile: 'assets/app.js',
  define: { 'process.env.NODE_ENV': '"production"' },
});
