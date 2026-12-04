import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon-1024.png'],
      manifest: {
        name: 'SkillBridge — student task marketplace',
        short_name: 'SkillBridge',
        description: 'Paid, short-term tasks from verified companies, with structured feedback.',
        theme_color: '#0d6b52',
        background_color: '#f3f6f2',
        display: 'standalone',
        start_url: '/#/feed',
        scope: '/',
        icons: [
          {
            src: '/icons/icon-1024.png',
            sizes: '1024x1024',
            type: 'image/png',
            purpose: 'any',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        navigateFallback: '/index.html',
      },
      devOptions: { enabled: true },
    }),
  ],
  server: { port: 5173 },
  preview: { port: 4180 },
})
