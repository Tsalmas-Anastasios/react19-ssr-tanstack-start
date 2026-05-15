import { fileURLToPath, URL } from 'node:url';

import { devtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

const config = defineConfig({
    plugins: [devtools(), tsconfigPaths(), tanstackStart(), viteReact()],
    resolve: {
        alias: {
            '~': fileURLToPath(new URL('src', import.meta.url)),
        },
    },
});

export default config;
