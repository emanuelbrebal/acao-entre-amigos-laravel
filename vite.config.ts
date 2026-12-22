import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import path from 'node:path';
import { defineConfig } from 'vitest/config';

// O plugin do Laravel recusa subir o servidor do Vite em CI; o Vitest não precisa dele.
const emTeste = Boolean(process.env.VITEST);

export default defineConfig({
    plugins: [
        ...(emTeste
            ? []
            : [
                  laravel({
                      input: ['resources/css/app.css', 'resources/js/app.tsx'],
                      refresh: true,
                  }),
              ]),
        react(),
        tailwindcss(),
    ],
    test: {
        environment: 'jsdom',
        setupFiles: ['resources/js/test/setup.ts'],
        include: ['resources/js/**/*.test.{ts,tsx}'],
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/js'),
        },
    },
});
