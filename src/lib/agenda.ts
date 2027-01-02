export interface Limit { /** Başlıktaki kelime */ word: string; kind: string; ask: string }

/** Gündem başlığını daraltan kelime türleri. İngilizce başlıklar içindir. */
const kinds: [string, RegExp, string][] = [
  ['İş', /\b(address|combat|combatt|prevent|eliminat|reduc|regulat|strengthen|promot|ensur|protect|mitigat|review|reform|reevaluat|re-evaluat|evaluat|assess|improv|establish|enforc|counter|manag|safeguard|tackl|limit|ban|prohibit|resolv|rebuild)(t?ing|e|es|ion)?\b/gi, 'Komiteden istenen iş bu. Çözümün bu fiile cevap veriyor mu? “Prevent” önlemek, “regulate” kurala bağlamak, “combat” karşı koymaktır.'],
  ['Yer', /\b(africa|sahel|sub-saharan africa|middle east|asia|south-east asia|southeast asia|central asia|europe|balkans|latin america|caribbean|arctic|antarctica|mediterranean|black sea|red sea|south china sea|pacific|gaza|ukraine|yemen|syria|sudan|myanmar|afghanistan|libya|haiti|iraq|iran|kashmir|taiwan|cyprus|venezuela|congo|somalia|ethiopia)\b/gi, 'Gündem bütün dünyayı değil bu yeri soruyor. Ülkenin burayla bağı ne: komşu, müttefik, ticaret, göç?'],
  ['Kim', /\b(women|girls|children|youth|refugees?|migrants?|indigenous peoples?|minorit(y|ies)|civilians?|journalists?|workers|persons with disabilities|(least )?developed countries|ldcs|developing (countries|nations|states)|small island developing states|sids|non-state actors|private (sector|companies|military companies)|post-conflict (states|countries|regions|areas))\b/gi, 'Konu bu grup üzerinden tartışılacak. Her önerinde bu gruba ne olacağını söyle.'],
  ['Açı', /\b(legal framework|legality|financing|funding|economic|humanitarian|environmental|ethical|ethics|security|human rights|gender|technolog(y|ies|ical)|artificial intelligence|access to|impacts? of|effects? of|implications? of|role of|use of|misuse of)\b/gi, 'Konunun yalnızca bu yanı soruluyor. Genel bilgiyi kısa tut, araştırmanı buraya ayır.'],
  ['Zaman', /\b((19|20)\d\d|by 2\d{3}|aftermath|post-(war|pandemic|conflict)|future|21st century|twenty-first century)\b/gi, 'Zaman sınırı var. Bu dönemden önceki olaylar yalnızca arka plandır.'],
  ['Özel vurgu', /\b(with (a |an )?(special |particular |specific )?(emphasis|focus|regard|attention|reference) (on|to)|particularly|especially|in the context of|in light of|through|within)\b/gi, 'Bundan sonra gelen kelimeler genellikle asıl tartışma konusudur. Study guide’da o bölümü önce oku.'],
]
/** Başlığı daraltan kelimeleri, başlıktaki sırasıyla verir. */
export function limits(title: string): Limit[] {
  const found: (Limit & { at: number })[] = []
  for (const [kind, re, ask] of kinds) for (const m of title.matchAll(re)) found.push({ word: m[0], kind, ask, at: m.index })
  return found.sort((a, b) => a.at - b.at)
}
