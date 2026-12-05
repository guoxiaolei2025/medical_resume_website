import { defineConfig } from 'vite';

// GitHub Pages 项目站点位于 /<repository>/ 子路径，资源必须用该前缀。
// Actions 通过 actions/configure-pages 的 base_path 注入 PAGES_BASE；
// 本地开发 / 本地构建不设置该变量，base 保持 '/'。
const rawBase = process.env.PAGES_BASE || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  base,
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    port: 8080,
    strictPort: true,
    host: '127.0.0.1',
    open: false
  }
});