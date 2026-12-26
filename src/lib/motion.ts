/** Harvard usulünde motion cümlesi kuran araç */
export type MotionKind = 'mod' | 'unmod' | 'extend' | 'time' | 'intro' | 'amend' | 'vote' | 'reorder' | 'divide' | 'suspend'
export const motionKinds: [MotionKind, string][] = [['mod', 'Dar bir konuyu sırayla tartışalım'], ['unmod', 'Serbestçe konuşalım'], ['extend', 'Caucus’u uzatalım'], ['time', 'Konuşma süresini değiştirelim'], ['intro', 'Kararları tanıtalım'], ['amend', 'Kararı değiştirelim'], ['vote', 'Oylamaya geçelim'], ['reorder', 'Oylama sırasını değiştirelim'], ['divide', 'Maddeleri ayrı oylayalım'], ['suspend', 'Oturuma ara verelim']]
export interface MotionInput { country: string; topic: string; /** dakika */ total: number; /** saniye */ each: number }
const vote = 'Salt çoğunluk gerekir.'
const span = (s: number) => (s % 60 ? `${s}-second` : `${s / 60}-minute`)

export function motion(kind: MotionKind, x: MotionInput): { say: string; tips: string[] } {
  const c = x.country.trim() || 'Kenya', t = x.topic.trim() || '[konu]'
  switch (kind) {
    case 'mod': {
      const n = Math.floor((x.total * 60) / x.each)
      return { say: `${c} motions for a ${x.total}-minute moderated caucus with a ${span(x.each)} speaking time on ${t}.`, tips: [`Bu süreyle ${n} ülke konuşabilir.`, ...((x.total * 60) % x.each ? ['Toplam süre konuşma süresine tam bölünmüyor. Süreleri uyumlu seç.'] : []), ...(n < 5 ? ['Az ülke konuşacak. Konuşma süresini kısalt ya da toplamı uzat.'] : []), 'Konu, konuşma süresi ve toplam süre söylenmek zorunda.', vote] }
    }
    case 'unmod': return { say: `${c} motions for a ${x.total}-minute unmoderated caucus.`, tips: ['Yalnızca süreyi söyle, amaç belirtmen gerekmez.', vote] }
    case 'extend': return { say: `${c} motions to extend the caucus by ${x.total % 2 ? `${Math.floor(x.total / 2) ? `${Math.floor(x.total / 2)} ${x.total < 4 ? 'minute' : 'minutes'} and ` : ''}30 seconds` : `${x.total / 2} ${x.total === 2 ? 'minute' : 'minutes'}`}.`, tips: ['Ek süre ilk sürenin yarısını geçemez. Burada izin verilen en uzun süre yazıyor.', vote] }
    case 'time': return { say: `${c} motions to set the speaking time to ${x.each % 60 ? `${x.each} seconds` : x.each === 60 ? 'one minute' : `${x.each / 60} minutes`}.`, tips: ['Konuşmacı listesindeki süreyi değiştirir. Liste bir dakikayla açılır.', vote] }
    case 'intro': return { say: `${c} motions to introduce the resolutions.`, tips: ['Önce Director onayı, yeterli sponsor ve signatory gerekir.', 'İstersen tanıtma sırasını da söyleyebilirsin.', vote] }
    case 'amend': return { say: `${c} motions to introduce an amendment.`, tips: ['Tanıtmak için salt çoğunluk gerekir.', 'Bütün sponsorlar kabul ederse hemen eklenir. Etmezse üçte iki ister.'] }
    case 'vote': return { say: `${c} motions to enter voting procedure.`, tips: ['Kabul edilirse tartışma kapanır, bir daha konuşma olmaz.', 'Gereken oran Harvard rehberinde ayrıca yazmıyor, başkana sor.'] }
    case 'reorder': return { say: `${c} motions to reorder the resolutions.`, tips: ['Tartışma kapandıktan sonra verilir. İstediğin sırayı da söyle.', vote] }
    case 'divide': return { say: `${c} motions to divide the question.`, tips: ['Tartışma kapandıktan sonra verilir. Nasıl bölüneceği ikinci adımda sorulur.', 'Yalnızca karar maddeleri ayrılabilir.', vote] }
    case 'suspend': return { say: `${c} motions to suspend the meeting.`, tips: ['Bir sonraki oturuma kadar ara verir. Konferansı bitiren öneri “adjourn the meeting”dir.', vote] }
  }
}
