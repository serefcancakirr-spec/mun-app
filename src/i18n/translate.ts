/**
 * Kaynak dil Türkçedir. İngilizcesi en.json içinde, anahtarı Türkçe metnin kendisi olan bir sözlüktür.
 * Anahtarlar: düz metin, `{0}` boşluklu JSX metni ("{0} kelime") ve `~` ile başlayan şablon metni.
 */
export type Dict = Record<string, string>
interface Pattern { re: RegExp; to: string; order: number[]; size: number }
interface Group { from: (string | number)[]; to: (string | number)[] }

const slot = /\{(\d+)\}/g
const split = (s: string): (string | number)[] => s.split(/(\{\d+\})/).filter(Boolean).map(p => (/^\{\d+\}$/.test(p) ? +p.slice(1, -1) : p))
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** Virgülle birleştirilmiş listeler ve art arda eklenmiş cümleler için ayraçlar */
const joints = [/( · |: |, | ve )/, /((?<=[.!?”)]) (?=\S))/]

export function makeTranslator(dict: Dict) {
  const plain = new Map<string, string>(), patterns: Pattern[] = [], groups = new Map<string, Group[]>(), cache = new Map<string, string | null>()
  for (const [k, v] of Object.entries(dict)) {
    if (k[0] === '~') {
      const parts = split(k.slice(1))
      patterns.push({ re: new RegExp('^' + parts.map(p => (typeof p === 'number' ? '([^\\n]*?)' : escape(p))).join('') + '$'), to: v.trim(), order: parts.filter(p => typeof p === 'number'), size: k.replace(slot, '').length })
    } else if (/\{\d+\}/.test(k)) {
      const g = { from: split(k), to: split(v) }
      for (const p of g.from) if (typeof p === 'string') groups.set(p, [...(groups.get(p) ?? []), g])
    } else plain.set(k, v)
  }
  // En çok sabit metni olan kalıp önce denenir.
  patterns.sort((a, b) => b.size - a.size)

  /** Karşılığı yoksa null döner. */
  function find(s: string, depth = 0): string | null {
    const hit = plain.get(s)
    if (hit !== undefined) return hit
    if (!/\p{L}{2}/u.test(s) || s.length > 1500 || depth > 3) return null
    const old = cache.get(s)
    if (old !== undefined) return old
    let out: string | null = null
    // Kodda sonuna nokta eklenen cümleler
    const bare = s.endsWith('.') ? plain.get(s.slice(0, -1)) : undefined
    if (bare !== undefined) out = /[.!?…]”?$/.test(bare) ? bare : bare + '.'
    // Kriz göstergeleri: "Kaynaklar -3"
    const sign = / [+-]\d+$/.exec(s), named = sign && plain.get(s.slice(0, sign.index))
    if (named) out = named + sign[0]
    if (out === null) for (const j of [...joints].reverse()) { out = joined(s, j, depth); if (out !== null) break }
    if (out === null) for (const p of patterns) {
      const m = p.re.exec(s)
      if (!m) continue
      const got: string[] = []
      p.order.forEach((n, i) => { got[n] = text(m[i + 1], depth + 1) })
      out = p.to.replace(slot, (_, n) => got[+n]); break
    }
    if (cache.size > 5000) cache.clear()
    cache.set(s, out); return out
  }
  /** Parçaların her biri sözlükte varsa birleştirir. Biri bile yoksa metne dokunmaz: kullanıcının yazısı olabilir. */
  function joined(s: string, by: RegExp, depth: number): string | null {
    const parts = s.split(by)
    if (parts.length < 3) return null
    let out = '', known = 0
    for (let i = 0; i < parts.length;) {
      let end = parts.length, hit: string | null = null
      for (; end > i; end -= 2) { const chunk = parts.slice(i, end).join(''); hit = chunk === s ? null : plain.get(chunk) ?? (end === i + 1 ? find(chunk, depth + 1) : null); if (hit !== null) break }
      if (hit === null) { if (!(i === 0 && parts[1] === ': ' && parts[0].length < 40) && /\p{L}{2}/u.test(parts[i]) && !/^[A-Z\d\s().-]+$/.test(parts[i])) return null; hit = parts[i]; end = i + 1 } else known++
      out += hit + (parts[end] === ' ve ' ? ' and ' : parts[end] ?? ''); i = end + 1
    }
    return known ? out : null
  }
  function text(s: string, depth = 0): string {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s)!
    return m[2] ? m[1] + (find(m[2], depth) ?? m[2]) + m[3] : s
  }
  /** Sabit metinle değişkenin karıştığı JSX çocukları: "{0} kelime yazdın" gibi. Sıra İngilizcede değişebilir. */
  function children(kids: unknown[]): unknown[] {
    for (let i = 0; i < kids.length; i++) {
      if (typeof kids[i] !== 'string') continue
      let run = ''
      for (let j = i; j < kids.length && typeof kids[j] === 'string'; j++) {
        run += kids[j]
        for (const g of groups.get(run) ?? []) {
          const got = match(g.from, kids)
          if (got) return g.to.map(p => (typeof p === 'string' ? p : typeof got[p] === 'string' ? text(got[p] as string) : got[p]))
        }
      }
    }
    return kids.map(k => (typeof k === 'string' ? text(k) : k))
  }
  function match(from: (string | number)[], kids: unknown[]): unknown[] | null {
    const got: unknown[] = []; let at = 0
    for (const p of from) {
      if (typeof p === 'number') { if (at >= kids.length) return null; got[p] = kids[at++]; continue }
      let run = ''
      while (at < kids.length && typeof kids[at] === 'string' && run.length < p.length) run += kids[at++]
      if (run !== p) return null
    }
    return at === kids.length ? got : null
  }
  return { text, find, children }
}
export type Translator = ReturnType<typeof makeTranslator>
