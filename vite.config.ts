import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // *** TAMBAHKAN BARIS INI UNTUK MEMASTIKAN PATH ASSET BENAR ***
  base: '/', 
  
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});