import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import studies from './src/data/campaigns.json';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), {
      name: 'portfolio-study-pages',
      async writeBundle({ dir }) {
        const { buildPages } = await import('./scripts/study-pages.mjs');
        await buildPages(studies, dir || 'dist');
      },
      configureServer(server) {
        server.middlewares.use('/reader-pages', (req, res, next) => {
          import('./scripts/study-pages.mjs')
            .then(({ servePage }) => servePage(studies, req.url || '', res, next))
            .catch(next);
        });
      },
    }],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
