import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// run.py は env/.env を読み込み、SERVER_URL などを子プロセスの環境変数として渡す。
// VITE_ プレフィックスを付けずに既存の変数名のまま使えるよう、ビルド時に埋め込む。
const env = (name) => JSON.stringify(process.env[name] ?? '');

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.SERVER_URL': env('SERVER_URL'),
    'import.meta.env.SLACK_DEFAULT_CHANNEL': env('SLACK_DEFAULT_CHANNEL'),
  },
  server: {
    port: 3000,
    strictPort: true,
    host: true,
  },
  preview: {
    port: 3000,
  },
  build: {
    // CRA 時代と同じ出力先を維持
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
