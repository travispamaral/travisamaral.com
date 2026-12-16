import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Feeds the "Last updated" stamp with the date of the build.
  define: { __BUILD_DATE__: JSON.stringify(new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' })) },
});
