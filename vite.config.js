import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base '/santinia/' para que funcione subida en cualquier carpeta del hosting
export default defineConfig({
  plugins: [react()],
  base: '/santinia/',
});
