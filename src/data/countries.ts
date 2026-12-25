import { codes, ministrySites } from './countryCodes'

export interface Country { code: string; tr: string; en: string; site?: string }

const trNames = new Intl.DisplayNames('tr', { type: 'region' })
const enNames = new Intl.DisplayNames('en', { type: 'region' })
const enFix: Record<string, string> = {
  CD: 'Democratic Republic of the Congo', CG: 'Republic of the Congo', MM: 'Myanmar', PS: 'Palestine',
  KP: 'North Korea', KR: 'South Korea', CI: "Côte d'Ivoire", BA: 'Bosnia and Herzegovina',
}
const alias: Record<string, string> = {
  abd: 'US', amerika: 'US', usa: 'US', ingiltere: 'GB', uk: 'GB', turkey: 'TR', turkiye: 'TR', bae: 'AE',
  çekya: 'CZ', 'güney kore': 'KR', 'kuzey kore': 'KP',
}

export const countries: Country[] = codes.map(code => ({
  code, tr: trNames.of(code) ?? code, en: enFix[code] ?? enNames.of(code) ?? code, site: ministrySites[code],
}))

export const lower = (s: string) => s.toLocaleLowerCase('tr').trim()

/** Türkçe ya da İngilizce adla ülke bulur. Bulamazsa yazılanı olduğu gibi kullanır. */
export function findCountry(name: string): Country {
  const v = lower(name)
  const hit = countries.find(c => c.code === alias[v] || lower(c.tr) === v || c.en.toLowerCase() === name.toLowerCase().trim())
  return hit ?? { code: '', tr: name.trim(), en: name.trim() }
}
