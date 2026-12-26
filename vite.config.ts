import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import type { IncomingMessage, ServerResponse } from 'http';
import path from 'path';
import {defineConfig} from 'vite';

const MIME_BY_EXT: Record<string, string> = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const UPSTREAM_SUPABASE_URL = (
  process.env.VITE_SUPABASE_URL || 'https://pnxoqswelandysjvpbpt.supabase.co'
).replace(/\/+$/, '');

function createSupabaseStorageMiddleware(rootDir: string) {
  const localRoots = [
    path.resolve(rootDir, 'src/assets'),
    path.resolve(rootDir, '.local-catalogue-cache'),
  ];

  return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const reqUrl = req.url?.split('?')[0] ?? '';
    const prefix = '/__supabase_storage/';
    if (!reqUrl.startsWith(prefix)) {
      next();
      return;
    }

    const rest = decodeURIComponent(reqUrl.slice(prefix.length));
    const slashIdx = rest.indexOf('/');
    if (slashIdx <= 0) {
      res.statusCode = 400;
      res.end('Invalid storage path');
      return;
    }

    const bucket = rest.slice(0, slashIdx);
    const objectPath = rest.slice(slashIdx + 1).replace(/^\/+/, '');
    if (objectPath.includes('..')) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }

    for (const baseRoot of localRoots) {
      const candidate = path.resolve(baseRoot, objectPath);
      if (
        (candidate === baseRoot || candidate.startsWith(baseRoot + path.sep)) &&
        fs.existsSync(candidate) &&
        fs.statSync(candidate).isFile()
      ) {
        const ext = path.extname(candidate).toLowerCase();
        res.setHeader('Content-Type', MIME_BY_EXT[ext] || 'application/octet-stream');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        fs.createReadStream(candidate).pipe(res);
        return;
      }
    }

    try {
      const upstream = `${UPSTREAM_SUPABASE_URL}/storage/v1/object/public/${bucket}/${objectPath}`;
      const upstreamResp = await fetch(upstream);
      res.statusCode = upstreamResp.status;
      const ct = upstreamResp.headers.get('content-type');
      if (ct) res.setHeader('Content-Type', ct);
      const buf = Buffer.from(await upstreamResp.arrayBuffer());
      res.end(buf);
    } catch {
      res.statusCode = 504;
      res.end('Upstream storage timeout');
    }
  };
}

export default defineConfig(() => {
  const storageMiddleware = createSupabaseStorageMiddleware(__dirname);

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Serves /__supabase_storage/* from local src/assets + .local-catalogue-cache
      // before hitting upstream Supabase Storage so local dev/preview stays immune to ISP timeouts.
      {
        name: 'supabase-local-storage-proxy',
        configureServer(server) {
          server.middlewares.use(storageMiddleware);
        },
        configurePreviewServer(server) {
          server.middlewares.use(storageMiddleware);
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          // Avoid shipping raw unoptimized source images copied from public/
          for (const rawFolder of ['products catalogue', 'Product images']) {
            const distRawDir = path.resolve(distDir, rawFolder);
            if (fs.existsSync(distRawDir)) {
              fs.rmSync(distRawDir, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-react',
                test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                priority: 20,
              },
              {
                name: 'vendor-icons',
                test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
                priority: 15,
              },
            ],
          },
        },
      },
    },
    server: {
      proxy: {
        '/__supabase_rest': {
          target: UPSTREAM_SUPABASE_URL,
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/__supabase_rest/, '/rest'),
        },
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
