import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    historyApiFallback: true,
    
    proxy: {
      "/api/test": "http://localhost:4000",
      "/api/user": "http://localhost:4000",
      "/api/resources": "http://localhost:4000",
      "/api/tweet": "http://localhost:4000",
      "/api/discussion": "http://localhost:4000",
      "/api/comments": "http://localhost:4000"
    },
  },
})
