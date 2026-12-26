import { useMemo, useState, type ReactNode } from 'react'
import { glossary } from '../data/glossary'
import { lower } from '../data/countries'
import { both } from '../i18n'
import { Area, Text } from '../ui'

const norm = (s: string) => s.toLowerCase().replace(/[-\s]+/g, ' ')
const pattern = new RegExp('(?<![\\w-])(' + [...glossary].sort((a, b) => b.en.length - a.en.length).map(t => t.en.replace(/[- ]/g, '[-\\s]+')).join('|') + ')(?!\\w)', 'gi')

export function Reader() {
  const [text, setText] = useState('')
  const [on, setOn] = useState('')
  const [find, setFind] = useState('')
  const { out, seen } = useMemo(() => {
    const out: ReactNode[] = [], seen = new Set<string>(); let p = 0
    for (const m of text.matchAll(pattern)) {
      const t = glossary.find(g => norm(g.en) === norm(m[0]))!
      seen.add(t.en); out.push(text.slice(p, m.index), <button key={m.index} onClick={() => setOn(t.en)}>{m[0]}</button>); p = m.index + m[0].length
    }
    out.push(text.slice(p)); return { out, seen: [...seen] }
  }, [text])
  const pick = glossary.find(g => g.en === on), f = lower(find)
  const list = glossary.filter(g => !f || lower(both(g.tr) + ' ' + both(g.note) + ' ' + g.en).includes(f) || g.en.includes(find.toLowerCase().trim()))
  return <><h1>Metni anla</h1><p className="lead">BM kararını ya da konuşmayı yapıştır. Diplomatik kalıplar işaretlensin, dokununca Türkçesini gör.</p>
    <Area label="İngilizce metin" rows={7} value={text} onChange={v => { setText(v); setOn('') }} />
    {text.trim() && <><div className="answer" role="status">{pick ? <><b>{pick.en}: {pick.tr}</b><p>{pick.note}</p></> : seen.length ? `${seen.length} kalıp bulundu. Açıklaması için işaretli kelimeye dokun.` : 'Sözlükteki kalıplardan hiçbiri bu metinde yok.'}</div><div className="marked" lang="en">{out}</div></>}
    <h2>Diplomatik sözlük</h2><Text label="Sözlükte ara" type="search" value={find} onChange={setFind} />
    <dl className="gloss">{list.map(g => <div key={g.en}><dt>{g.en}: {g.tr}</dt><dd>{g.note}</dd></div>)}</dl>{!list.length && <p>Sonuç yok. Kelimenin kökünü dene.</p>}</>
}
