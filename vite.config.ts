import { defineConfig } from 'vite'
export default defineConfig({
  server: { allowedHosts: ['.chatgpt.com', '.chatgpt.site'] },
})
