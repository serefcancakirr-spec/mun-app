import { useState } from 'react'
import { committees } from '../data/committees'
import { findCountry } from '../data/countries'
import { topicHref } from '../data/depth'
import { guides } from '../data/guides'
import { questionsFor } from '../data/roles'
import { specialOf } from '../data/special'
import { topics } from '../data/topics'
import { uid } from '../lib/logic'
import { noteHints } from '../lib/research'
import { tLines } from '../i18n'
import { useStore } from '../lib/store'
import type { Conference, Note } from '../lib/types'
import { Area, Copy, Text } from '../ui'
import { Agenda } from './Agenda'

const blank = { title: '', url: '', claim: '' }
function NoteForm({ start = blank, onSave, onCancel }: { start?: typeof blank; onSave: (n: typeof blank) => void; onCancel: () => void }) {
  const [n, setN] = useState(start)
  return <form className="panel" onSubmit={e => { e.preventDefault(); onSave({ title: n.title.trim(), url: n.url.trim(), claim: n.claim.trim() }) }}>
    <Text label="Kaynağın adı ve tarihi" required value={n.title} onChange={title => setN({ ...n, title })} />
    <Text label="Bağlantısı" type="url" placeholder="https://" value={n.url} onChange={url => setN({ ...n, url })} />
    <Area label="Ne öğrendin? Kendi cümlenle yaz" rows={3} value={n.claim} onChange={claim => setN({ ...n, claim })} />
    <div className="row"><button className="main" disabled={!n.title.trim() || !n.claim.trim()}>Notu kaydet</button><button type="button" onClick={onCancel}>Vazgeç</button></div>
  </form>
}

export function Research() {
  const { conf, setConf, remove } = useStore()
  const c = conf as Conference, sp = specialOf(c.committee), questions = questionsFor(c.committee)
  const [open, setOpen] = useState(() => Math.max(0, questions.findIndex((_, i) => !c.notes.some(n => n.q === i))))
  const [form, setForm] = useState<string | null>(null)
  const country = findCountry(c.country), com = committees.find(x => x.id === c.committee) ?? committees[0], k = c.keywords.trim()
  const alts = topics.find(t => t.tr === c.topic)?.keywords ?? []
  const save = (id: string, n: typeof blank) => { setConf({ notes: id ? c.notes.map(x => (x.id === id ? { ...x, ...n } : x)) : [...c.notes, { ...n, id: uid(), q: open }] }); setForm(null) }
  const all = questions.map((q, i) => q.title + '\n' + (c.notes.filter(n => n.q === i).map(n => `- ${n.title}${n.url ? ` (${n.url})` : ''}\n  ${n.claim}`).join('\n') || '- Eksik')).join('\n\n')
  const q = questions[open], mine = c.notes.filter(n => n.q === open), covered = new Set(c.notes.map(n => n.q))
  const row = (n: Note) => { const hints = noteHints(n, !!sp); return form === n.id
    ? <NoteForm key={n.id} start={n} onSave={x => save(n.id, x)} onCancel={() => setForm(null)} />
    : <div className="note" key={n.id}><h3>{/^https?:\/\//i.test(n.url) ? <a href={n.url} target="_blank" rel="noopener noreferrer">{n.title}</a> : n.title}</h3><p>{n.claim}</p>{hints.length ? <ul className="hints">{hints.map(h => <li key={h}>{h}</li>)}</ul> : <p className="ok">✓ Kaynak, tarih ve bilgi tamam.</p>}<div className="row"><button onClick={() => setForm(n.id)}>Düzenle</button><button onClick={() => remove('Not silindi.', d => ({ ...d, conferences: d.conferences.map(x => (x.id === c.id ? { ...x, notes: x.notes.filter(y => y.id !== n.id) } : x)) }))}>Sil</button></div></div> }
  return <><h1>Araştır</h1><p className="lead">{c.country}, {c.topic || 'konu'} için altı soru. Her birine en az bir kaynak bul.{guides[c.topic] && <> Konuyu bilmiyorsan önce <a href={topicHref(c.topic)}>konu rehberini</a> oku.</>} {sp && <>Burada bir ülkeyi değil, bir kişiyi araştırıyorsun.</>} Study guide’ın varsa önce <a href="#rehber/guide">onu çalış</a> ve <a href="#rehber/qtba">sorularını cevapla</a>. Nasıl arayacağını <a href="#rehber/arastirma">araştırma rehberinde</a> bulursun.</p>
    <Agenda />
    <Text label="İngilizce arama kelimeleri" value={c.keywords} onChange={keywords => setConf({ keywords })} />
    {alts.length > 1 && <div className="tabs">{alts.map(a => <button key={a} aria-pressed={a === k} onClick={() => setConf({ keywords: a })}>{a}</button>)}</div>}
    <div className="qnav">{questions.map((x, i) => { const n = c.notes.filter(y => y.q === i).length; return <button key={x.short} aria-pressed={i === open} className={n ? 'has' : ''} onClick={() => { setOpen(i); setForm(null) }}>{x.short}<small>{n ? `${n} not` : 'Eksik'}</small></button> })}</div>
    <div className="cols"><section><h2>{q.title}</h2><p>{q.goal}</p>
      {k ? <ul className="links">{q.links(country, k, com).map(l => <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a><small>{l.note ?? l.query}</small></li>)}</ul> : <p className="warn">Aramalar için yukarıya iki üç İngilizce kelime yaz.</p>}
      <details key={open}><summary>Adım adım nasıl bulunur?</summary><ol>{q.how.map(h => <li key={h}>{h}</li>)}</ol><p><b>Bulamazsan:</b> {q.stuck}</p><p><b>Örnek not:</b> {q.sample}</p></details></section>
      <section><h2>Notların</h2>{mine.map(row)}{!mine.length && form !== 'new' && <p>Bu soru için henüz not yok. Bir bağlantı aç, bulduğunu buraya yaz.</p>}
        {form === 'new' ? <NoteForm key={open} onSave={x => save('', x)} onCancel={() => setForm(null)} /> : <button className="main" onClick={() => setForm('new')}>Not ekle</button>}</section></div>
    {covered.size === questions.length && <p className="ok">✓ Altı sorunun hepsi için notun var. Sıra yazmakta: <a href="#yaz">notlarını metne çevir</a>.</p>}
    {c.notes.length > 0 && <div className="row"><Copy text={tLines(all)}>Bütün notları kopyala</Copy></div>}</>
}
