/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: '심쓰 영어 — 영어 필사·토익 학습',
        short_name: '심쓰 영어',
        description: '매일 한 지문, 듣고 읽고 필사하는 개인용 영어 학습 앱',
        lang: 'ko',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#f7f4ec',
        theme_color: '#2f6b4f',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        globIgnores: ['lessons/**', 'levelup/**'],
        navigateFallback: 'index.html',
        // /levelup/ 은 따로 돌아가는 습관 RPG 앱(자체 서비스 워커) → 영어 앱 index.html 로 바꾸지 않는다
        navigateFallbackDenylist: [/\/levelup\//],
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.endsWith('/lessons/index.json'),
            handler: 'NetworkFirst',
            options: { cacheName: 'lesson-index', networkTimeoutSeconds: 4 },
          },
          {
            urlPattern: ({ url }) => /\/lessons\/(general|toeic)\/[^/]+\.json$/.test(url.pathname),
            // 온라인이면 항상 새 파일(형식이 바뀌어도 옛 사본 때문에 사라지지 않게), 오프라인이면 저장본
            handler: 'NetworkFirst',
            options: { cacheName: 'lessons', networkTimeoutSeconds: 5, expiration: { maxEntries: 2000 } },
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    setupFiles: ['tests/setup.ts'],
  },
});
