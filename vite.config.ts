import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Permite importar com caminho absoluto a partir de /src (ex: 'components/ui/Button')
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    // Vite converte a pasta public/ para a raiz automaticamente
    outDir: 'dist',
  },
});