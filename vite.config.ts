import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Lets the Web3Forms key from the old Next.js site work as is.
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  // Feeds the build date with the date of the build.
  define: { __BUILD_DATE__: JSON.stringify(new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' })) },
});
