import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `vite build`                 -> dist/    (normal production build)
// `vite build --mode review`   -> review/  (relative paths, JS/CSS/fonts inlined: open index.html directly from disk)
export default defineConfig(({ mode }) => {
  const review = mode === 'review';
  return {
    base: review ? './' : '/',
    plugins: [react(), ...(review ? [viteSingleFile()] : [])],
    build: {
      target: 'es2020',
      cssCodeSplit: false,
      outDir: review ? 'review' : 'dist',
      assetsInlineLimit: review ? 100_000_000 : 4096,
    },
  };
});
