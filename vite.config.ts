import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base keeps built assets working from the /kericho-high-school/ Pages path.
  base: './',
  server: { host: '0.0.0.0', port: 5173 },
});
