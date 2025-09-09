import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 9000,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization'
    }
  },
  build: {
    rollupOptions: {
      external: ['single-spa'],
      output: {
        globals: {
          'single-spa': 'singleSpa'
        }
      }
    }
  }
})
