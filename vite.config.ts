import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const i18n = (f: string) => fileURLToPath(new URL(`./src/i18n/${f}.ts`, import.meta.url))

// base './' sayesinde derleme herhangi bir alt klasörden de çalışır.
// JSX, metinleri seçili dile çeviren kendi katmanımızdan geçer (src/i18n).
export default defineConfig({
  base: './',
  plugins: [react({ jsxImportSource: '@i18n' })],
  resolve: { alias: { '@i18n/jsx-runtime': i18n('jsx-runtime'), '@i18n/jsx-dev-runtime': i18n('jsx-dev-runtime') } },
})
