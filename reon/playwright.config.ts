import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4174/onoff-portfolio/reon/'

export default defineConfig({
  testDir: './tests',
  use: { baseURL, channel: 'chrome' },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4174 --strictPort --bypass-lock',
    url: baseURL,
  },
})
