import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },
      manifest: {
        name: 'Pragnya - Offline AI Tutor',
        short_name: 'Pragnya',
        description: 'An offline-first AI tutor for students without reliable internet.',
        theme_color: '#1976d2',
        background_color: '#ffffff',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'image-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'image-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'image-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          }
        ]
      }
    })
  ],
});