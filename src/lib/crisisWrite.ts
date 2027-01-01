import type { Effect } from '../data/crisis'
import type { Form } from '../data/crisisFile'
import { type Play } from './crisis'

const norm = (s: string) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/i̇/g, 'i').replace(/[’‘`´]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '')
/** Kökler sözcük başında aranır. Metin önce küçük harfe ve aksansız hâle getirilir. */
const has = (roots: string) => { const r = new RegExp(`(?:^|[^a-z0-9])(?:${roots})`); return (s: string) => r.test(s) }
const numbers = has("\\d|one |two |three |four |five |six |seven |eight |nine |ten |twelve|twenty|thirty|fifty|hundred|thousand|million|iki |uc |dort|bes |alti |yedi |sekiz|dokuz|yirmi|otuz|kirk |elli|yuz |bin |milyon|all |every |butun |tum |her ")
const who = has("ministr|police|army|navy|soldier|coast guard|team|expert|engineer|doctor|nurse|hospital|council|mayor|fire service|firefighter|volunteer|laborator|authorit|compan|teacher|captain|fisher|airport|school|office|bakanli|polis|ordu|donanma|asker|sahil guvenli|ekip|ekib|uzman|muhendis|doktor|hemsire|hastane|belediye|itfaiye|gonullu|laboratuvar|sirket|ogretmen|kaptan|balikci|havaalani|okul|muhtar|valili|kurum|idare")
const when = has("\\d{1,2}([:.]\\d\\d)? ?(a\\.?m|p\\.?m)|\\d{1,2}[:.]\\d\\d|tonight|today|tomorrow|within|midnight|noon|until|hour|minute|(next|this|one|two|three) (day|week|month)|days|weeks|months|monday|tuesday|wednesday|thursday|friday|saturday|sunday|bu gece|bugun|yarin|saat|dakika|icinde|hafta|gun icinde|gune kadar|aksam|sabah|pazartesi|sali|carsamba|persembe|cuma|pazar|from tomorrow")
const how = has("using|with \\d|with the help|by (send|us|open|giv|mov|bus|ship|plane|train|boat)|ships?|buses|bus |trucks?|boats?|tugboat|planes?|tankers?|barrier|masks?|ambulanc|tests?|funds?|budget|pay |million|install|paid|equipment|kullanarak|araciligiyla|yardimiyla|gemi|otobus|kamyon|ucak|tanker|bariyer|maske|ambulans|test|butce|arac|ekipman|ucret|jenerator")
const want = has("we (ask|request|propose|offer|want|need|accept|invite|urge|suggest)|please|we would like|i (ask|propose|offer|accept|suggest)|istiyor|rica|oner|teklif|kabul|davet|lutfen|talep|bekliyoruz")
const give = has("in return|we (will|can|could) (give|share|send|offer|help|support|provide|open|train)|if you|exchange|joint|together|karsilig|veririz|verecegiz|paylas|gonder|ortak|birlikte|eger|sartiyla|yardim ed")
const why = has("because|so that|since |in order to|therefore|as a result|the reason|cunku|boylece|nedeni|sayesinde|bu yuzden|bu nedenle|amaciyla|diye ")
const polite = has("to (the|our|all) |dear|thank|we understand|sorry|apologi|respect|excellenc|sayin|degerli|sevgili|tesekkur|anliyoruz|ozur|saygi|halkina|hukumetine|delegesine")
const fact = has("we know|know that|percent|yuzde|two |three |four |five |ten |thousand|million|is (safe|correct|real|open|closed|true|over)|\\d|confirmed|according to|results?|evidence|report|tests?|biliyoruz|gore|sonuc|kanit|rapor|dogrulan")
const unknown = has("(do not|don't|cannot|can't|not) (yet )?(know|confirm|sure|say)|not yet|unknown|still (checking|investigating|looking)|investigat|we were not|was not|wrong|mistake|failed|should have|will take|continues|bilmiyoruz|henuz|belli degil|arastir|incele|hata|emin degil|kesin degil")
const next = has("next update|next step|will |publish|report|from today|aciklama yap|yayimla|paylasaca|bilgi verece|siradaki|bundan sonra|duyura")

export type Check = { name: string; ask: string; ok: (s: string) => boolean }
/** Backroom'un aradığı dört ayrıntı ve eksikse sorduğu soru */
export const checks: Record<Form, Check[]> = {
  directive: [{ name: 'Kim', ask: 'Bu işi hangi kurum ya da ekip yapacak?', ok: who }, { name: 'Ne kadar', ask: 'Kaç kişi, kaç yer, kaç araç? Bir sayı ver.', ok: numbers }, { name: 'Ne zaman', ask: 'Ne zaman başlayacak ya da bitecek?', ok: when }, { name: 'Nasıl', ask: 'Hangi araçla, hangi parayla ya da hangi yolla?', ok: how }],
  not: [{ name: 'Hitap', ask: 'Kime yazıyorsun? Kısa bir hitap ya da teşekkür ekle.', ok: polite }, { name: 'İstek', ask: 'Tam olarak ne istiyorsun ya da neyi kabul ediyorsun?', ok: want }, { name: 'Karşılık', ask: 'Karşı tarafa ne veriyorsun, şartın ne?', ok: give }, { name: 'Neden', ask: 'Bunu neden istiyorsun?', ok: why }],
  mesaj: [{ name: 'Hitap', ask: 'Kime yazıyorsun? Saygılı bir hitap ekle.', ok: polite }, { name: 'İstek', ask: 'Onlardan ne istiyorsun ya da ne öneriyorsun?', ok: want }, { name: 'Neden', ask: 'Bunu neden istiyorsun?', ok: why }, { name: 'Ne zaman', ask: 'Ne zamana kadar?', ok: when }],
  basin: [{ name: 'Hitap', ask: 'Kime sesleniyorsun?', ok: polite }, { name: 'Bilgi', ask: 'Kesin olarak ne biliyorsun? Bir sayı ya da sonuç ver.', ok: fact }, { name: 'Açıklık', ask: 'Henüz bilmediğin ya da yanlış yaptığın bir şey var mı? Söyle.', ok: unknown }, { name: 'Sırada ne var?', ask: 'Bundan sonra ne yapacaksınız?', ok: next }],
}
const vague = has("as soon as possible|everything possible|do our best|somehow|en kisa surede|elimizden gelen|bir sekilde|mumkun oldugunca")
export const wordCount = (s: string) => s.trim().split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length
export const MIN_WORDS = 12
export function review(form: Form, text: string) {
  const s = norm(text), list = checks[form].map(c => ({ name: c.name, ask: c.ask, ok: c.ok(s) }))
  const words = wordCount(text), short = words < MIN_WORDS
  return { list, words, short, vague: vague(s), score: short ? Math.min(1, list.filter(c => c.ok).length) : list.filter(c => c.ok).length }
}

/** Ayrıntı arttıkça kararın etkisi güçlenir */
export const bonus = (score: number): Effect => (score >= 4 ? [3, 2, 1] : score === 3 ? [1, 1, 0] : score === 2 ? [0, 0, 0] : [-3, -2, -2])
export const orderEffect = (score: number): Effect => (score >= 4 ? [11, 8, 1] : score === 3 ? [8, 6, 0] : score === 2 ? [4, 2, -4] : [-7, -5, -5])
/** Hiçbir seçeneğe benzemeyen plan: kurul dener, sonucu orta karardır */
export const ownPlan = { eff: [3, 2, -3] as Effect, after: 'Beklenmedik bir plandı. Backroom onu denemeye karar verdi ve bir bölümü işe yaradı.' }

/** Yarım kalan yazılı kriz. Bozuk kayıt yok sayılır. */
const KEY = 'mun-app-kriz'
export interface Saved { id: string; minutes: number; p: Play; text: string }
export function loadRun(known: (id: string) => number | undefined): Saved | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null, steps = s ? known(s.id) : undefined
    if (!s || !steps || typeof s.text !== 'string' || ![0, 5, 10].includes(s.minutes)) return null
    const { at, levels, flags, log } = s.p, num = (x: unknown) => typeof x === 'number' && Number.isFinite(x)
    return Number.isInteger(at) && at >= 0 && at < steps && [levels.halk, levels.dost, levels.kasa].every(x => num(x) && x > 0) && Array.isArray(flags) && flags.every(f => typeof f === 'string') && Array.isArray(log) && log.length === at
      && log.every(l => [l.from, l.choice, l.after].every(x => typeof x === 'string') && (l.text === undefined || typeof l.text === 'string') && num(l.seconds) && Array.isArray(l.eff) && l.eff.length === 3 && l.eff.every(num)) ? s : null
  } catch { return null }
}
export const saveRun = (s: Saved | null) => { try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY) } catch { /* kayıt kapalıysa oyun bellekte sürer */ } }
