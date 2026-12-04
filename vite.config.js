import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' lets the built app live at any path (Netlify, GitHub Pages, a subfolder…)
export default defineConfig({
  base: './',
  plugins: [react()],
});
