import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    dedupe: ['three'],
    // The globe library also bundles a WebGPU renderer it only uses on request: about 150 KB gzipped no visitor needs.
    alias: { 'three/webgpu': fileURLToPath(new URL('./src/components/scenes/no-webgpu.js', import.meta.url)) },
  },
  ssr: { noExternal: ['gsap', '@gsap/react'] }, // node cannot import gsap's files as they are
  build: {
    // Hashed files get their own folder, with its own cache rule in vercel.json.
    assetsDir: 'build',
    cssCodeSplit: false, // one stylesheet, which scripts/prerender.mjs puts inside each page
    copyPublicDir: !isSsrBuild,
    manifest: !isSsrBuild,
    // resume.html is the same app; it only gives the /resume link its own title and share card.
    ...(!isSsrBuild && { rollupOptions: { input: ['index.html', 'resume.html', '404.html'] } }),
  },
}));
