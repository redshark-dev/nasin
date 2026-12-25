import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => ({
  server: { proxy: { '/api/chat': 'http://127.0.0.1:4190' } },
  preview: { proxy: { '/api/chat': 'http://127.0.0.1:4190' } },
  plugins: [
    react(),
    VitePWA({
      // Installed apps carry their files. A service worker would keep an old version after an update.
      disable: mode === 'app',
      // The app itself decides when a new version takes over, see src/update.ts.
      registerType: 'prompt',
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,mp3}'],
        // Only people who learn a signed language download its videos, see src/film.tsx.
        runtimeCaching: [{ urlPattern: /\/assets\/.+\.(mp4|jpg)$/, handler: 'CacheFirst', options: { cacheName: 'signs' } }],
      },
      manifest: {
        name: 'Nasin',
        short_name: 'Nasin',
        description: 'Learn Toki Pona, one small step at a time.',
        start_url: '/',
        display: 'standalone',
        background_color: '#fcf9f2',
        theme_color: '#fcf9f2',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
}))
