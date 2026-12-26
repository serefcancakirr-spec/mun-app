import { useSyncExternalStore } from 'react'
import { countries } from '../data/countries'
import { saveCopy } from '../lib/native'
import { makeTranslator, type Translator } from './translate'

export type Lang = 'tr' | 'en'
const KEY = 'mun-app-dil'
let lang: Lang = 'tr', en: Translator | null = null
const listeners = new Set<() => void>()

/** Seçili dilde çevirici. Türkçede yoktur, metinler olduğu gibi kalır. */
export const translator = () => (lang === 'en' ? en : null)
export const getLang = () => lang
/** Panoya giden ve JSX'ten geçmeyen metinler için. */
export const t = (s: string) => translator()?.text(s) ?? s
/** Çok satırlı metni satır satır çevirir. */
export const tLines = (s: string) => (translator() ? s.split('\n').map(t).join('\n') : s)
/** Arama için: İngilizce açıkken metnin iki dilini de verir. */
export const both = (s: string) => (translator() ? `${s} ${t(s)}` : s)
export const locale = () => (lang === 'en' ? 'en-GB' : 'tr')

/** Sözlük yüklendikten sonra dili değiştirir. Yüklenemezse false döner. */
export async function setLang(to: Lang): Promise<boolean> {
  if (to === 'en' && !en) {
    try { en = makeTranslator({ ...Object.fromEntries(countries.map(c => [c.tr, c.en])), ...(await import('./en.json')).default as Record<string, string> }) } catch { return false }
  }
  lang = to
  document.documentElement.lang = to
  document.title = t('MUN çantası')
  try { localStorage.setItem(KEY, to); saveCopy() } catch { /* kayıt kapalıysa seçim bu açılış için geçerlidir */ }
  listeners.forEach(f => f())
  return true
}
export function savedLang(): Lang { try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'tr' } catch { return 'tr' } }
export const useLang = () => useSyncExternalStore(f => { listeners.add(f); return () => listeners.delete(f) }, getLang)
