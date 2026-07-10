import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  // Wichtig für FiveM: relativer Pfad für Assets
  base: './',

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  build: {
    // Output direkt in den dist-Ordner (vom fxmanifest referenziert)
    outDir: 'dist',
    emptyOutDir: true,

    // Kompatibilität mit FiveM's altem Chromium (CEF ~79)
    // Kein Code-Splitting nötig für NUI
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },

    // Target: Chromium 79+ (FiveM CEF-Version)
    target: ['chrome79'],

    // Sourcemaps nur im Dev nützlich
    sourcemap: false,
  },

  // Dev-Server Einstellungen (für Browser-Testing außerhalb FiveM)
  server: {
    port: 3000,
    open: true,
  },
})
