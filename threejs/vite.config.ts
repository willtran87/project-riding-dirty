import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/**
 * Put the game's code ahead of its models in the built page. Browsers fetch in page order, so the small entry script used to wait
 * behind megabytes of models, and the chunks it asks for were not even known about until it had arrived.
 */
const codeFirst = (): Plugin => ({
  name: 'code-first',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle = {}, chunk }) {
      const tag = html.match(/[ \t]*<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>\r?\n?/);
      if (!tag || !chunk) throw new Error('code-first: the built page has no entry script');
      const files = new Set<string>(), follow = (f: string) => {
        const c = bundle[f];
        if (c?.type !== 'chunk' || files.has(f) || c === chunk) return;
        files.add(f);
        c.imports.forEach(follow);
      };
      [...chunk.imports, ...chunk.dynamicImports].forEach(follow);
      const links = [...files].map((f) => `    <link rel="modulepreload" crossorigin href="${tag[1].replace(chunk.fileName, f)}">\n`);
      const rest = html.replace(tag[0], '').replace(/[ \t]*<link rel="modulepreload"[^>]*>\r?\n?/g, '');
      return rest.replace(/<meta charset="utf-8" \/>\r?\n/, (m) => `${m}    ${tag[0].trim()}\n${links.join('')}`);
    },
  },
});

/** Smoothing edges takes a picture that only some graphics settings need, and it used to travel inside everyone's code. Make it a file, fetched when it is used. */
const looseSmaa = (): Plugin => {
  let done = false;
  return {
    name: 'loose-smaa',
    apply: 'build',
    transform: {
      filter: { id: /postprocessing[\\/]build[\\/]index\.js$/ },
      handler(code) {
        const [all, name, data] = code.match(/(var areaImageDataURL_default = )"data:image\/png;base64,([^"]+)"/) ?? [];
        if (!all) return;
        done = true;
        const file = this.emitFile({ type: 'asset', name: 'smaa.png', source: Buffer.from(data, 'base64') });
        return { code: code.replace(all, () => `${name}import.meta.ROLLUP_FILE_URL_${file}`), map: null };
      },
    },
    buildEnd(error) {
      if (!done && !error) throw new Error('loose-smaa: the picture is no longer where it was in postprocessing');
    },
  };
};

export default defineConfig({
  base: './',
  plugins: [codeFirst(), looseSmaa()],
  server: { port: 5178, strictPort: true },
  preview: { port: 5179 },
  build: { target: 'es2022', chunkSizeWarningLimit: 1400, assetsInlineLimit: 2048 },
  test: { testTimeout: 40000 },
});
