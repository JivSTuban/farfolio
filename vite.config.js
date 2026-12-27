import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['three']
  },
  build: {
    // resume.html is the same app; it only gives the /resume link its own title and share card.
    rollupOptions: { input: ['index.html', 'resume.html'] },
    commonjsOptions: {
      include: [/three/, /node_modules/]
    }
  }
});
