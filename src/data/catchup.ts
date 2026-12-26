import type { Track } from './lessons'

export interface Catch { t: string; d: string; /** 'konu' ise öğrencinin konu rehberi açılır */ href: string; track?: Track }
/** Konferans sürerken açanlar için, yapılacakları sırayla. Komiteler aynı hızda ilerlemediği için iki liste birbirine yakındır. */
export const catchUp: Record<'orta' | 'son', Catch[]> = {
  orta: [
    { t: 'Konunu beş dakikada hatırla', d: 'Sorun ne, kim ne istiyor, hangi öneriler var?', href: 'konu' },
    { t: 'Kim nerede duruyor, yaz', d: 'Konuşanları dinle. Oturum modundaki Not bölümüne destekleyenleri ve karşı çıkanları ekle.', href: '#salon' },
    { t: 'Bir taslağa madde ekle', d: 'Örnek maddelere bak, soruları cevaplayarak kendi maddeni kur.', href: '#rehber/karar' },
    { t: 'Taslağın yolunu öğren', d: 'İmza toplamaktan oylamaya kadar sırada ne var?', href: '#ogren/h-karar', track: 'hmun' },
    { t: 'Tartışma nasıl ilerler?', d: 'Söz almak, soru sormak ve cevap vermek', href: '#ogren/t-tartisma', track: 'thimun' },
  ],
  son: [
    { t: 'Oylamaya hazırlan', d: 'Taslak nasıl karara dönüşür, hangi sırayla oylanır?', href: '#ogren/h-karar', track: 'hmun' },
    { t: 'Oylamaya hazırlan', d: 'Değişiklikler ve karar hangi sırayla oylanır?', href: '#ogren/t-oylama', track: 'thimun' },
    { t: 'Çekimser kalabilir misin?', d: 'Oturum modundaki Oy bölümü, yoklamadaki cevabına göre söyler.', href: '#salon' },
    { t: 'Taslağını savun', d: 'Gelebilecek sorular ve değişiklik önerileri için hazır ol.', href: '#rehber/karar' },
    { t: 'Konunu beş dakikada hatırla', d: 'Sorun ne, kim ne istiyor, hangi öneriler var?', href: 'konu' },
  ],
}
/** Sonradan katılanın ilk üç cümlesi. Kenya, öğrencinin ülkesiyle değişir. */
export const lateLines: [string, string][] = [
  ['Which draft resolutions are on the table?', 'Yanındaki delegeye sor, hangi taslaklar var öğren.'],
  ['I represent Kenya. May I join your group and help with a clause?', 'Bir gruba katıl.'],
  ['Point of parliamentary inquiry. Which topic are we discussing now?', 'Nerede olduğunuzu başkana sor.'],
]
