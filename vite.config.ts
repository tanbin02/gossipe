import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Gossipe',
        short_name: 'Gossipe',
        description: 'Movies, TV and natok, talked about with friends.',
        theme_color: '#14110f',
        background_color: '#14110f',
        display: 'standalone',
        start_url: '/',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
      workbox: {
        runtimeCaching: [
          { // cached titles work offline, refreshed in background
            urlPattern: ({ url }) => url.pathname.startsWith('/rest/v1/titles'),
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'titles-api', expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 14 } },
          },
          { // posters and avatars
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: { cacheName: 'images', expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 } },
          },
          { urlPattern: ({ url }) => url.origin === 'https://fonts.gstatic.com' || url.origin === 'https://fonts.googleapis.com',
            handler: 'CacheFirst', options: { cacheName: 'fonts' } },
        ],
      },
    }),
  ],
});
