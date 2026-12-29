import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Inline the tiny single stylesheet (~5.7 kB gzip) directly into index.html
// to eliminate render-blocking CSS requests on mobile Slow 4G.
function inlineCssPlugin() {
  return {
    name: 'inline-css',
    enforce: 'post',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset') return;
      let html = String(htmlAsset.source);
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (asset.type === 'asset' && fileName.endsWith('.css')) {
          const css = String(asset.source);
          const linkRe = new RegExp(`<link rel="stylesheet" crossorigin href="/${fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}">`);
          if (linkRe.test(html)) {
            html = html.replace(linkRe, `<style>${css}</style>`);
            delete bundle[fileName];
          }
        }
      }
      htmlAsset.source = html;
    },
  };
}

export default defineConfig({
  plugins: [vue(), inlineCssPlugin()],
  build: {
    target: 'es2020',
    cssMinify: true,
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
});
