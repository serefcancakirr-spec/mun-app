import type { Committee } from './committees'
import type { Country } from './countries'

export interface SearchLink { label: string; query: string; note?: string; href: string }
export interface Question { short: string; title: string; goal: string; links: (c: Country, k: string, m: Committee) => SearchLink[] }

// udm=14, Google'ın yalnızca web sonuçlarını gösteren görünümüdür.
const g = (label: string, query: string, note?: string): SearchLink =>
  ({ label, query, note, href: 'https://www.google.com/search?udm=14&q=' + encodeURIComponent(query) })
const lib = (label: string, query: string, note: string, votes = false): SearchLink =>
  ({ label, query, note, href: 'https://digitallibrary.un.org/search?ln=en&p=' + encodeURIComponent(query) + (votes ? '&cc=Voting+Data&c=Voting+Data' : '') })

export const questions: Question[] = [
  { short: 'Sorunu tanı', title: 'Sorun tam olarak ne?', goal: 'Tanımı, nedenlerini ve kimleri etkilediğini iki cümleyle yazabil.',
    links: (_c, k) => [
      g('BM’nin genel anlatımı', `site:un.org ${k} overview`),
      g('Britannica ile temel bilgi', `site:britannica.com ${k}`),
      g('Vikipedi, yalnızca başlangıç için', `site:en.wikipedia.org ${k}`, 'Alttaki kaynakçaya geç. Vikipedi’yi kaynak gösterme.')] },
  { short: 'BM adımları', title: 'BM bugüne kadar ne yaptı?', goal: 'En az iki kararın numarasını ve yılını bul.',
    links: (_c, k, m) => [
      lib('UN Digital Library’de belgeler', k, 'BM’nin resmî belge arşivi.'),
      g('Karar metinleri', `"resolution" ${k} site:un.org`),
      g(`${m.short} ile ilgili sayfalar`, `site:${m.site} ${k}`)] },
  { short: 'Ülkenin sözü', title: 'Ülken bu konuda ne diyor?', goal: 'Bir yetkilinin adını, tarihini ve cümlesini bul.',
    links: (c, k) => [
      c.site ? g('Dışişleri ve hükümet sitesi', `site:${c.site} ${k}`) : g('Dışişleri Bakanlığı açıklamaları', `"${c.en}" ministry of foreign affairs statement ${k}`),
      g('BM’deki konuşmaları', `site:press.un.org "${c.en}" ${k}`, 'Toplantı özetleri. Sayfada ülkenin adını ara.'),
      g('Genel Kurul yıllık konuşması', `site:gadebate.un.org "${c.en}"`)] },
  { short: 'Oylamalar', title: 'Ülken nasıl oy verdi?', goal: 'Sözle oy çelişebilir. Y evet, N hayır, A çekimser demektir.',
    links: (c, k) => [
      lib('UN Digital Library oylama kayıtları', k, `Kararı aç, listede ${c.tr} satırını bul.`, true),
      g('Oy açıklamaları', `"${c.en}" "explanation of vote" ${k}`),
      g('İmzalanan antlaşmalar', `site:treaties.un.org ${k}`, 'Signature imza, ratification onay demektir.')] },
  { short: 'Veriler', title: 'Hangi sayılar bunu kanıtlıyor?', goal: 'İki güçlü sayı seç. Yılını ve kimin ölçtüğünü yaz.',
    links: (c, k) => [
      g('Dünya Bankası', `site:worldbank.org "${c.en}" ${k} data`),
      g('Our World in Data', `site:ourworldindata.org ${k}`, 'Grafiğin altındaki asıl kaynağı da not et.'),
      g('BM raporlarındaki sayılar', `site:un.org ${k} report statistics`)] },
  { short: 'Karşı görüş ve çözüm', title: 'Kim karşı çıkıyor, çözüm ne?', goal: 'Rakip bir ülkenin argümanını ve uygulanmış bir çözümü bul.',
    links: (c, k) => [
      g('Düşünce kuruluşu analizleri', `${k} policy options (site:chathamhouse.org OR site:crisisgroup.org OR site:brookings.edu)`),
      g('Ülkene yöneltilen eleştiriler', `"${c.en}" ${k} criticism (site:hrw.org OR site:amnesty.org)`, 'Ülkenin resmî cevabını da ara.'),
      g('İşe yarayan örnekler', `${k} successful programme case study`)] },
]
