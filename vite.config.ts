import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
// FIX: Import `process` to provide type information for `process.cwd()` and resolve the TypeScript error.
import process from 'process';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Ini memungkinkan process.env.API_KEY terbaca di aplikasi client-side
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  };
});
