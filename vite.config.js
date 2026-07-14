import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

import fs from 'fs'

function apiFallback() {
  return {
    name: 'api-fallback',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url.startsWith('/api/')) {
          res.setHeader('Content-Type', 'application/json');
          const [urlPath, query] = req.url.split('?');
          let targetPath = urlPath;
          if (!urlPath.endsWith('.html')) {
            targetPath = urlPath + '.html';
            req.url = targetPath + (query ? '?' + query : '');
          }
          
          const fullPath = path.join(__dirname, 'public', targetPath);
          if (!fs.existsSync(fullPath)) {
            res.statusCode = 404;
            return res.end(JSON.stringify([]));
          }
        }
        next();
      });
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), apiFallback()],
  define: {
    'process.env': {}
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
