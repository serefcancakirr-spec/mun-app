import { describe, expect, it } from 'vitest'
import { fileURLToPath } from 'node:url'
import { collect } from './strings.mjs'
import same from './same.json'
import en from '../src/i18n/en.json'
import { makeTranslator } from '../src/i18n/translate'

const { plain, jsx } = collect(fileURLToPath(new URL('..', import.meta.url)))
const keys = new Set([...plain.keys(), ...jsx.keys()]), known = new Set([...Object.keys(en), ...same])
const slots = s => (s.match(/\{\d+\}/g) ?? []).sort().join()

describe('İngilizce sözlük', () => {
  // Yeni bir metin ekleyince İngilizcesini src/i18n/en.json dosyasına yaz.
  // İngilizcede aynı kalacaksa ya da ekrana çıkmıyorsa scripts/same.json listesine ekle.
  it('her metni içerir', () => expect([...keys].filter(k => !known.has(k))).toEqual([]))
  it('artık kullanılmayan metin taşımaz', () => expect([...known].filter(k => !keys.has(k))).toEqual([]))
  it('boşlukları korur', () => expect(Object.entries(en).filter(([k, v]) => !v.trim() || slots(k) !== slots(v)).map(([k]) => k)).toEqual([]))
  it('Türkçe harfli metni çevirisiz bırakmaz', () => expect(same.filter(k => /[çğışÇĞİŞ]/.test(k))).toEqual([]))
})

describe('çevirici', () => {
  const t = makeTranslator({ Evet: 'Yes', 'İklim göçü': 'Climate migration', 'Kısa tut.': 'Keep it short.', 'Tek neden seç.': 'Choose one reason.', '{0} kelime yazdın': 'You wrote {0} words', '~{0} için {1} soru': '{1} questions for {0}', Kenya: 'Kenya', Almanya: 'Germany' })
  it('düz metni ve çevresindeki boşluğu korur', () => expect(t.text(' Evet ')).toBe(' Yes '))
  it('şablonun içindeki parçayı da çevirir', () => expect(t.text('Almanya için 3 soru')).toBe('3 questions for Germany'))
  it('art arda eklenen cümleleri ve listeleri çevirir', () => {
    expect(t.text('Kısa tut. Tek neden seç.')).toBe('Keep it short. Choose one reason.')
    expect(t.text('Almanya, Kenya ve İklim göçü')).toBe('Germany, Kenya and Climate migration')
  })
  it('kullanıcının yazdığına dokunmaz', () => {
    expect(t.text('Kısa tut. Öğretmen böyle dedi.')).toBe('Kısa tut. Öğretmen böyle dedi.')
    expect(t.text('Ayşe')).toBe('Ayşe')
  })
  it('JSX çocuklarını İngilizce sıraya koyar', () => {
    expect(t.children([12, ' kelime yazdın'])).toEqual(['You wrote ', 12, ' words'])
    expect(t.children([12, ' elma'])).toEqual([12, ' elma'])
  })
})
