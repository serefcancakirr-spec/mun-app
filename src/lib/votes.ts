import type { Track } from '../data/lessons'

export interface VoteQuestion { id: string; now: string; ask: string; options: string[]; answer: number; why: string; others: string }

/** Sınırsız oy hesabı. `rnd` testte sabitlenebilsin diye dışarıdan alınır. */
export function makeVotes(track: Track, count = 10, rnd: () => number = Math.random): VoteQuestion[] {
  const int = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1))
  const kinds = [
    () => { // salt çoğunluk
      const no = int(8, 40), yes = Math.max(1, no + int(-4, 4)), abs = int(3, 40), ok = yes > no
      return { now: `Karar oylaması: ${yes} evet, ${no} hayır, ${abs} çekimser. Salt çoğunluk aranıyor.`, ask: 'Karar geçer mi?', options: ['Geçer', 'Düşer'], answer: ok ? 0 : 1, why: `Çekimserler sayılmaz. ${yes} evet, ${no} hayır${ok ? 'dan fazladır.' : yes === no ? ' ile eşittir. Eşitlikte karar düşer.' : 'dan azdır.'}`, others: 'Evet, hayır ve çekimserin toplamına bakma. Yalnızca evet ile hayırı karşılaştır.' }
    },
    () => { // çoğunluğa kaç oy kaldı
      const no = int(10, 40), yes = no - int(1, 7), need = no + 1 - yes
      return { now: `Şu an ${yes} ülke evet, ${no} ülke hayır diyecek. Kararsız ülkeler var ve salt çoğunluk aranıyor.`, ask: 'Kararsızlardan en az kaç evet oyu almalısın?', options: [need, need - 1, need + 2].map(String), answer: 0, why: `Evet oylarının ${no + 1} olması gerekir. ${no + 1} - ${yes} = ${need}.`, others: 'Eşitlik yetmediği için hayır oylarından bir fazlasına ulaşmalısın.' }
    },
    () => { // toplantı yeter sayısı
      const part = track === 'thimun' ? 3 : 4, all = part * int(6, 24), need = all / part
      return { now: `Komitede ${all} üye var. Tartışmanın açılması için üyelerin ${part === 3 ? 'üçte' : 'dörtte'} biri gerekiyor.`, ask: 'En az kaç üye salonda olmalı?', options: [need, need + part, all / 2 + 1].map(String), answer: 0, why: `${all} / ${part} = ${need}.`, others: 'Yarıdan bir fazlası tartışmayı açmak için istenmez.' }
    },
  ]
  if (track === 'hmun') kinds.push(
    () => { // üçte iki
      const no = int(5, 25), yes = 2 * no + int(-3, 3), ok = yes >= 2 * no
      return { now: `Unfriendly amendment oylandı: ${yes} evet, ${no} hayır. Üçte iki aranıyor.`, ask: 'Değişiklik geçer mi?', options: ['Geçer', 'Düşer'], answer: ok ? 0 : 1, why: `Hayırın iki katı: ${no} x 2 = ${2 * no}. ${yes} evet ${ok ? 'buna ulaşıyor.' : 'buna ulaşmıyor.'}`, others: 'Evetin hayırdan fazla olması burada yetmez.' }
    },
    () => { // üçte iki için gereken
      const no = int(5, 30)
      return { now: `Bir unfriendly amendment’a ${no} ülke hayır diyecek. Üçte iki aranıyor.`, ask: 'En az kaç evet oyu gerekir?', options: [2 * no, no + 1, 3 * no].map(String), answer: 0, why: `Evet, hayırın en az iki katı olmalı: ${no} x 2 = ${2 * no}.`, others: `${no + 1} oy yalnızca salt çoğunluğa yeterdi. ${3 * no} ise gerekenden fazladır.` }
    })
  return Array.from({ length: count }, (_, n) => ({ id: `v${n}`, ...kinds[n % kinds.length]() }))
}
