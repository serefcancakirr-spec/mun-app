import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import { contact, mail, privacy, updated } from './src/data/privacy.ts'
import react from '@vitejs/plugin-react'

const i18n = (f: string) => fileURLToPath(new URL(`./src/i18n/${f}.ts`, import.meta.url))

/** Mağazanın istediği, JavaScript olmadan da okunan gizlilik sayfası */
const privacyPage = (): Plugin => ({
  name: 'gizlilik', apply: 'build',
  generateBundle() {
    const en = JSON.parse(readFileSync(new URL('./src/i18n/en.json', import.meta.url), 'utf8')) as Record<string, string>
    const safe = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    const part = (lang: 'tr' | 'en', title: string, link: string, date: string) => {
      const t = (s: string) => { const x = lang === 'tr' ? s : en[s]; if (!x) throw new Error('Gizlilik metninin İngilizcesi eksik: ' + s); return safe(x) }
      return `<section lang="${lang}" id="${lang}"><h1>${title}</h1>${privacy.map(s => `<h2>${t(s.h)}</h2>${s.p.map(x => `<p>${t(x)}</p>`).join('')}`).join('')}<p><a href="mailto:${mail}">${mail}</a></p><p><a href="${contact}">${link}</a></p><p>${date}: ${updated}</p></section>`
    }
    this.emitFile({ type: 'asset', fileName: 'gizlilik.html', source: `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MUN çantası / MUN Kit: Gizlilik, Privacy</title><link rel="icon" href="./icon.svg"><style>body{font:18px/1.6 system-ui,sans-serif;color:#2a0f17;max-width:42rem;margin:0 auto;padding:24px 20px 60px}h1{font-size:30px;line-height:1.2;color:#641327;margin-top:40px}h2{font-size:21px;margin:28px 0 4px}p{margin:8px 0}a{color:#1746d1}</style></head><body><nav><a href="#tr">Türkçe</a> &nbsp; <a href="#en" lang="en">English</a></nav>${part('tr', 'MUN çantası gizlilik metni', 'Proje sayfası', 'Son güncelleme')}${part('en', 'MUN Kit privacy policy', 'Project page', 'Last updated')}</body></html>` })
  },
})

/** Telefon uygulamasının indirdiği güncel konferans listesi */
const munList = (): Plugin => ({
  name: 'konferanslar', apply: 'build',
  generateBundle() { this.emitFile({ type: 'asset', fileName: 'konferanslar.json', source: readFileSync(new URL('./src/data/conferences.json', import.meta.url), 'utf8') }) },
})

// base './' sayesinde derleme herhangi bir alt klasörden de çalışır.
// JSX, metinleri seçili dile çeviren kendi katmanımızdan geçer (src/i18n).
export default defineConfig({
  base: './',
  plugins: [react({ jsxImportSource: '@i18n' }), privacyPage(), munList()],
  resolve: { alias: { '@i18n/jsx-runtime': i18n('jsx-runtime'), '@i18n/jsx-dev-runtime': i18n('jsx-dev-runtime') } },
})
