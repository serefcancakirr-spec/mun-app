import type { Committee } from './committees'
import type { Country } from './countries'

export interface SearchLink { label: string; query: string; note?: string; href: string }
export interface Question { short: string; title: string; goal: string; /** Adım adım nasıl bulunur? */ how: string[]; stuck: string; /** Örnek not */ sample: string; links: (c: Country, k: string, m: Committee) => SearchLink[] }

// udm=14, Google'ın yalnızca web sonuçlarını gösteren görünümüdür.
const g = (label: string, query: string, note?: string): SearchLink =>
  ({ label, query, note, href: 'https://www.google.com/search?udm=14&q=' + encodeURIComponent(query) })
const lib = (label: string, query: string, note: string, votes = false): SearchLink =>
  ({ label, query, note, href: 'https://digitallibrary.un.org/search?ln=en&p=' + encodeURIComponent(query) + (votes ? '&cc=Voting+Data&c=Voting+Data' : '') })

export const questions: Question[] = [
  { short: 'Sorunu tanı', title: 'Sorun tam olarak ne?', goal: 'Tanımı, nedenlerini ve kimleri etkilediğini iki cümleyle yazabil.',
    how: ['BM’nin genel anlatım sayfasını aç, yalnızca ilk üç paragrafı oku.', 'Bilmediğin üç kelimeyi yaz ve anlamlarına bak.', 'Sayfayı kapat, sorunu bir arkadaşına anlatır gibi yaz.'],
    stuck: 'Konunun adını değiştir. BM çoğu konuya gazetelerden farklı bir ad verir.', sample: 'UNEP, Plastic Pollution sayfası, 2025: Her yıl 19-23 milyon ton plastik atık göllere, nehirlere ve denizlere karışıyor. En çok kıyı toplulukları etkileniyor.',
    links: (_c, k) => [
      g('BM’nin genel anlatımı', `site:un.org ${k} overview`),
      g('Britannica ile temel bilgi', `site:britannica.com ${k}`),
      g('Vikipedi, yalnızca başlangıç için', `site:en.wikipedia.org ${k}`, 'Alttaki kaynakçaya geç. Vikipedi’yi kaynak gösterme.')] },
  { short: 'BM adımları', title: 'BM bugüne kadar ne yaptı?', goal: 'En az iki kararın numarasını ve yılını bul.',
    how: ['Aramada A/RES ya da S/RES ile başlayan bir kod ara.', 'Kararı aç, karar maddelerinin ilk fiillerini oku.', 'Giriş bölümündeki “Recalling” maddelerinden eski kararları al.', 'Daha yenisi var mı diye kararın adını ara.'],
    stuck: 'Konu rehberindeki zaman çizelgesine bak, belge numaraları orada hazır.', sample: 'A/RES/78/241, 22 Aralık 2023: Genel Kurul’un otonom silahlar hakkındaki ilk kararı. Genel Sekreter’den ülkelerin görüşlerini toplamasını istiyor.',
    links: (_c, k, m) => [
      lib('UN Digital Library’de belgeler', k, 'BM’nin resmî belge arşivi.'),
      g('Karar metinleri', `"resolution" ${k} site:un.org`),
      g(`${m.short} ile ilgili sayfalar`, `site:${m.site} ${k}`)] },
  { short: 'Ülkenin sözü', title: 'Ülken bu konuda ne diyor?', goal: 'Bir yetkilinin adını, tarihini ve cümlesini bul.',
    how: ['Önce dışişleri sitesini, sonra BM konuşmalarını aç.', 'Sayfada ülkenin adını ara, yalnızca o paragrafı oku.', 'Kim, ne zaman, nerede söylemiş, yaz.', 'Tutumu tek cümleye indir.'],
    stuck: 'Ülkenin üyesi olduğu grubun adıyla ara: “African Group”, “European Union”, “G77”.', sample: 'Avusturya Dışişleri Bakanlığı, otonom silahlar sayfası, 26 Aralık 2026’da açıldı: Avusturya yasal olarak bağlayıcı bir belge ve insan kontrolü istiyor.',
    links: (c, k) => [
      c.site ? g('Dışişleri ve hükümet sitesi', `site:${c.site} ${k}`) : g('Dışişleri Bakanlığı açıklamaları', `"${c.en}" ministry of foreign affairs statement ${k}`),
      g('BM’deki konuşmaları', `site:press.un.org "${c.en}" ${k}`, 'Toplantı özetleri. Sayfada ülkenin adını ara.'),
      g('Genel Kurul yıllık konuşması', `site:gadebate.un.org "${c.en}"`)] },
  { short: 'Oylamalar', title: 'Ülken nasıl oy verdi?', goal: 'Sözle oy çelişebilir. Y evet, N hayır, A çekimser demektir.',
    how: ['Önceki soruda bulduğun karar numarasını ara.', 'Oy listesinde ülkenin İngilizce adını bul.', 'Hayır ya da çekimserse oy açıklamasını ara.', 'Aynı konunun önceki yılına da bak.'],
    stuck: 'Karar “without a vote” kabul edildiyse ülke listesi yoktur. Taslağın sponsorlarına ve konuşmalara bak.', sample: 'A/RES/79/62, 2 Aralık 2024: 166 evet, 3 hayır, 15 çekimser. Avusturya taslağı sunan ülkelerden biri.',
    links: (c, k) => [
      lib('UN Digital Library oylama kayıtları', k, `Kararı aç, listede ${c.tr} satırını bul.`, true),
      g('Oy açıklamaları', `"${c.en}" "explanation of vote" ${k}`),
      g('İmzalanan antlaşmalar', `site:treaties.un.org ${k}`, 'Signature imza, ratification onay demektir.')] },
  { short: 'Veriler', title: 'Hangi sayılar bunu kanıtlıyor?', goal: 'İki güçlü sayı seç. Yılını ve kimin ölçtüğünü yaz.',
    how: ['Biri dünyadan, biri ülkenden iki sayı ara.', 'Sayının altındaki asıl kaynağa geç.', 'Ne sayılmış, hangi yıl, kim saymış, yaz.', 'Daha yeni sürümü var mı, bak.'],
    stuck: 'Ülken için veri yoksa bölgesinin sayısını kullan ve bunu açıkça söyle.', sample: 'UNHCR, 2026: 2025 sonunda 117,8 milyon kişi zorla yerinden edilmişti.',
    links: (c, k) => [
      g('Dünya Bankası', `site:worldbank.org "${c.en}" ${k} data`),
      g('Our World in Data', `site:ourworldindata.org ${k}`, 'Grafiğin altındaki asıl kaynağı da not et.'),
      g('BM raporlarındaki sayılar', `site:un.org ${k} report statistics`)] },
  { short: 'Karşı görüş ve çözüm', title: 'Kim karşı çıkıyor, çözüm ne?', goal: 'Rakip bir ülkenin argümanını ve uygulanmış bir çözümü bul.',
    how: ['Hayır oyu veren bir ülke seç ve gerekçesini ara.', 'O gerekçeye bir cümlelik cevap yaz.', 'Aynı sorunu azaltmış bir ülke ya da program bul.', 'Neden işe yaradığını tek cümleyle yaz.'],
    stuck: 'Raporlarda “challenges” ve “recommendations” kelimelerini ara. İtiraz da çözüm de orada yazar.', sample: 'Kenya, plastik poşet yasağı, 2017: Üretim, satış ve kullanım yasaklandı. Önerim için uygulanmış bir örnek.',
    links: (c, k) => [
      g('Düşünce kuruluşu analizleri', `${k} policy options (site:chathamhouse.org OR site:crisisgroup.org OR site:brookings.edu)`),
      g('Ülkene yöneltilen eleştiriler', `"${c.en}" ${k} criticism (site:hrw.org OR site:amnesty.org)`, 'Ülkenin resmî cevabını da ara.'),
      g('İşe yarayan örnekler', `${k} successful programme case study`)] },
]
