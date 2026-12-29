import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mcpPlugin } from './server/viteMcp'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), mcpPlugin()],
  optimizeDeps: {
    // The chat loads lazily; found late, these would make the dev server rebundle React mid-visit.
    include: ['@tensorpass/aiconnect', '@tensorpass/aiconnect-react', '@tensorpass/aiconnect/callback'],
  },
  build: {
    rolldownOptions: {
      // The callback page closes the AI account sign-in popup.
      input: ['index.html', 'aiconnect-callback.html'],
    },
  },
})
