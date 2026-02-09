import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    cors: true, // Enable CORS for embedding
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    target: 'es2015',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'animation-vendor': ['framer-motion', 'zustand'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  // Base path for deployment (update this based on your hosting)
  // For root domain: base: '/'
  // For subdirectory: base: '/stix-preview/'
  base: '/',
})
